using System.Net;
using System.Text;
using System.Text.Json.Nodes;
using Azure.Core;
using CrmCapstone;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Logging.Abstractions;

namespace CrmCapstone.LocalHost;

public static class LabChecks
{
    public static async Task RunAsync()
    {
        var directory = Path.Combine(Path.GetTempPath(), $"crm-capstone-checks-{Guid.NewGuid():N}");
        Directory.CreateDirectory(directory);
        var count = 0;
        void Check(bool condition, string name)
        {
            if (!condition) throw new InvalidOperationException($"Capstone check failed: {name}");
            count++;
        }
        try
        {
            var file = Path.Combine(directory, "checks.db");
            var store = new SqliteRecordStore(file);
            await store.InitializeAsync(CancellationToken.None);
            var crm = new LocalCrmOrders(store, NullLogger<LocalCrmOrders>.Instance);
            await crm.SeedAsync(CancellationToken.None);
            var warehouse = new MockWarehouseService(store, TimeProvider.System, NullLogger<MockWarehouseService>.Instance);
            var client = new FailOnceWarehouseClient(warehouse);
            var service = new IntegrationService(crm, store, client, TimeProvider.System, NullLogger<IntegrationService>.Instance);
            var order = await crm.GetAsync(LocalCrmOrders.FirstOrderId, CancellationToken.None);
            Check(order.Version == "W/\"1\"", "seeded version");
            var operation = Guid.NewGuid();
            var submission = new CreateSubmissionRequest { OperationId = operation, ExpectedVersion = order.Version };
            var pending = await service.SubmitAsync(order.OrderId, submission, CancellationToken.None);
            Check(pending.State == IntegrationState.Pending, "durable pending acceptance");
            var duplicate = await service.SubmitAsync(order.OrderId, submission, CancellationToken.None);
            Check(duplicate.OperationId == operation, "duplicate submission reuses intent");
            var first = await service.ProcessAsync(operation, true, CancellationToken.None);
            Check(first.State == IntegrationState.RetryPending && first.Attempts == 1, "uncertain acceptance retained");
            var accepted = await warehouse.GetAsync(operation, CancellationToken.None);
            Check(accepted is not null, "warehouse effect persisted before failure");
            var result = await service.ProcessAsync(operation, false, CancellationToken.None);
            Check(result.State == IntegrationState.Completed && result.Attempts == 2, "same operation safely retries");
            Check(result.ExternalOrderId == accepted!.ExternalOrderId, "existing warehouse identity reused");
            Check((await crm.GetAsync(order.OrderId, CancellationToken.None)).IntegrationState == "Completed", "CRM result written");
            Check((await store.ListAsync<WarehouseRecord>("warehouse", CancellationToken.None)).Count == 1, "one warehouse effect");
            Check((await service.ProcessAsync(operation, false, CancellationToken.None)).Attempts == 2, "terminal repeat is no-op");
            var reopened = new SqliteRecordStore(file);
            Check((await reopened.GetAsync<OperationDocument>("operations", operation, CancellationToken.None))?.Value.State
                == IntegrationState.Completed, "state survives store recreation");
            var secondOrder = await crm.GetAsync(LocalCrmOrders.SecondOrderId, CancellationToken.None);
            Check(await FailsAsync(() => crm.SubmitAsync(secondOrder.OrderId, Guid.NewGuid(), "W/\"0\"", CancellationToken.None)),
                "stale CRM version rejected");
            var missed = Guid.NewGuid();
            await crm.SubmitAsync(secondOrder.OrderId, missed, secondOrder.Version, CancellationToken.None);
            Check(await service.GetAsync(missed, CancellationToken.None) is null, "missed notification not yet captured");
            Check((await service.ReconcileAsync(CancellationToken.None)).Any(intent => intent.OperationId == missed),
                "reconciliation captures durable source intent");
            Check((await service.ProcessAsync(missed, false, CancellationToken.None)).State == IntegrationState.Completed,
                "reconciled work processes");
            var stored = await store.GetAsync<OperationDocument>("operations", operation, CancellationToken.None);
            Check(!await store.TryReplaceAsync("operations", operation, stored!.Value, "0", CancellationToken.None),
                "stale operation-store revision rejected");
            Check(await FailsAsync(() => service.AcceptAsync(new IntegrationIntent(operation, secondOrder.OrderId, Guid.NewGuid()),
                CancellationToken.None)), "operation identity cannot move to another order");

            var fixture = await File.ReadAllTextAsync(Path.Combine(AppContext.BaseDirectory, "Fixtures", "salesorder-update.json"));
            var decoded = ExecutionContextDecoder.Decode(fixture, "learn_integrationoperationid");
            Check(decoded.Kind == ContextKind.Intent && decoded.Intent?.OperationId.ToString("D")
                == "44444444-4444-4444-8444-444444444444", "native key/value context decoded");
            var unchanged = JsonNode.Parse(fixture)!;
            unchanged["PreEntityImages"]![0]!["value"]!["Attributes"]![1]!["value"] =
                "44444444-4444-4444-8444-444444444444";
            Check(ExecutionContextDecoder.Decode(unchanged.ToJsonString(), "learn_integrationoperationid").Kind
                == ContextKind.NoBusinessChange, "included but unchanged attribute skipped");
            Check(Fails(() => ExecutionContextDecoder.Decode(fixture, "learn_integrationoperationid", true)),
                "truncated context rejected");
            var missing = JsonNode.Parse(fixture)!;
            missing["PostEntityImages"] = new JsonArray();
            Check(Fails(() => ExecutionContextDecoder.Decode(missing.ToJsonString(), "learn_integrationoperationid")),
                "missing image rejected");

            var configuration = new ConfigurationBuilder().AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Lab:Mode"] = "Sandbox",
                ["Lab:SandboxConfirmation"] = "I-CONFIRM-THIS-IS-A-SANDBOX",
                ["Lab:DataverseUrl"] = "https://sandbox.crm.dynamics.com/"
            }).Build();
            var settings = new LabSettings(configuration);
            Check(Fails(() => settings.ConfirmSandbox(writes: true)), "sandbox writes gated");
            var credential = new FakeCredential();
            var requests = 0;
            using var http = new HttpClient(new StubHandler(_ =>
            {
                requests++;
                return Json(requests == 1
                    ? """{"value":[{"name":"first"}],"@odata.nextLink":"https://sandbox.crm.dynamics.com/api/data/v9.2/contacts?$skiptoken=next"}"""
                    : """{"value":[{"name":"second"}]}""");
            }));
            var transport = new DataverseTransport(http, credential, settings);
            Check((await transport.PagesAsync("contacts?$select=name", CancellationToken.None)).Count == 2,
                "paging follows and combines both pages");
            Check(credential.Scope == "https://sandbox.crm.dynamics.com/.default", "correct resource token scope");
            using var untrustedHttp = new HttpClient(new StubHandler(_ =>
                Json("""{"value":[],"@odata.nextLink":"https://not-approved.invalid/next"}""")));
            Check(await FailsAsync(() => new DataverseTransport(untrustedHttp, credential, settings)
                .PagesAsync("contacts", CancellationToken.None)), "untrusted next link rejected");
            using var throttledHttp = new HttpClient(new StubHandler(_ => new HttpResponseMessage(HttpStatusCode.TooManyRequests)));
            try
            {
                await new DataverseTransport(throttledHttp, credential, settings).GetAsync("contacts", CancellationToken.None);
                throw new InvalidOperationException("Expected explicit throttling failure.");
            }
            catch (UpstreamException error) { Check(error.Status == 429, "throttling preserved, not silently defaulted"); }
            count += await OperationalChecks.RunAsync(store);
            Console.WriteLine($"{count} capstone checks passed. SQLite, mocked CRM/warehouse and fake HTTP only; no Azure or Dataverse was contacted.");
        }
        finally
        {
            SqliteConnection.ClearAllPools();
            Directory.Delete(directory, recursive: true);
        }
    }

    private static bool Fails(Action action)
    {
        try { action(); }
        catch (LabException) { return true; }
        return false;
    }

    private static async Task<bool> FailsAsync(Func<Task> action)
    {
        try { await action(); }
        catch (LabException) { return true; }
        return false;
    }

    private static HttpResponseMessage Json(string value) => new(HttpStatusCode.OK)
    { Content = new StringContent(value, Encoding.UTF8, "application/json") };

    private sealed class FailOnceWarehouseClient(IWarehouseService service) : IWarehouseClient
    {
        public async Task<WarehouseOrderResponse> SubmitAsync(CreateWarehouseOrderRequest request, bool simulateFailure, CancellationToken ct)
        {
            var result = await service.AcceptAsync(request, ct);
            if (result.Created && simulateFailure) throw new UpstreamException("Warehouse", 503);
            return result.Result;
        }
    }

    private sealed class StubHandler(Func<HttpRequestMessage, HttpResponseMessage> response) : HttpMessageHandler
    {
        protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken ct)
        {
            ct.ThrowIfCancellationRequested();
            return Task.FromResult(response(request));
        }
    }

    private sealed class FakeCredential : TokenCredential
    {
        public string? Scope { get; private set; }
        public override AccessToken GetToken(TokenRequestContext requestContext, CancellationToken cancellationToken) =>
            throw new NotSupportedException();
        public override ValueTask<AccessToken> GetTokenAsync(TokenRequestContext requestContext, CancellationToken cancellationToken)
        {
            Scope = requestContext.Scopes.Single();
            return ValueTask.FromResult(new AccessToken("offline-test-token", DateTimeOffset.UtcNow.AddMinutes(5)));
        }
    }
}
