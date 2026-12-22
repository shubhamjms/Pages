using Microsoft.Extensions.Logging;

namespace CrmCapstone;

public sealed class LocalCrmOrders(IRecordStore store, ILogger<LocalCrmOrders> logger) : ICrmOrders
{
    public static readonly Guid FirstOrderId = Guid.Parse("11111111-1111-4111-8111-111111111111");
    public static readonly Guid SecondOrderId = Guid.Parse("22222222-2222-4222-8222-222222222222");

    public async Task SeedAsync(CancellationToken ct)
    {
        foreach (var id in new[] { FirstOrderId, SecondOrderId })
        {
            var name = id == FirstOrderId ? "TRAINING-NS-1001" : "TRAINING-NS-1002";
            var seed = new CrmOrderResponse(id, name, name,
                Guid.Parse("33333333-3333-4333-8333-333333333333"), "GBP",
                [new OrderLine(Guid.Parse("aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"), 2, 850)],
                "", null, "Ready", null);
            await store.TryAddAsync("crm", id, seed, ct);
        }
    }

    public async Task<CrmOrderResponse> GetAsync(Guid id, CancellationToken ct)
    {
        var stored = await store.GetAsync<CrmOrderResponse>("crm", id, ct)
            ?? throw new LabException("OrderNotFound", 404, "The training order was not found.");
        return stored.Value with { Version = $"W/\"{stored.Version}\"" };
    }

    public async Task SubmitAsync(Guid id, Guid operationId, string expectedVersion, CancellationToken ct)
    {
        var stored = await store.GetAsync<CrmOrderResponse>("crm", id, ct)
            ?? throw new LabException("OrderNotFound", 404, "The training order was not found.");
        LabRules.TrainingOrder(stored.Value);
        if (stored.Value.OperationId == operationId) return;
        if (expectedVersion != $"W/\"{stored.Version}\""
            || stored.Value.IntegrationState == "Pending")
            throw new LabException("StaleOrPendingOrder", 409, "Read the current version and resolve any pending submission first.");
        if (!await store.TryReplaceAsync("crm", id, stored.Value with
        {
            OperationId = operationId, IntegrationState = "Pending", ExternalOrderId = null
        }, stored.Version, ct))
            throw new LabException("ConcurrentOrderChange", 409, "The training order changed while it was being submitted.");
        logger.LogInformation("Local CRM intent recorded for operation {OperationId}.", operationId);
    }

    public async Task WriteOutcomeAsync(Guid id, Guid operationId, string outcome, string? externalId, CancellationToken ct)
    {
        var stored = await store.GetAsync<CrmOrderResponse>("crm", id, ct)
            ?? throw new LabException("OrderNotFound", 404, "The training order was not found.");
        if (stored.Value.OperationId != operationId)
            throw new LabException("NewerIntentExists", 409, "A newer CRM operation must not be overwritten by this result.");
        if (!await store.TryReplaceAsync("crm", id, stored.Value with
        {
            IntegrationState = outcome, ExternalOrderId = externalId
        }, stored.Version, ct))
            throw new UpstreamException("LocalCrmConcurrency", 412);
    }

    public async Task<IReadOnlyList<IntegrationIntent>> PendingAsync(CancellationToken ct) =>
        (await store.ListAsync<CrmOrderResponse>("crm", ct))
            .Where(order => order.IntegrationState == "Pending" && order.OperationId.HasValue)
            .Select(order => new IntegrationIntent(order.OperationId!.Value, order.OrderId, Guid.NewGuid()))
            .ToArray();
}
