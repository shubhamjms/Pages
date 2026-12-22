using System.Net.Http.Json;
using System.Security.Cryptography;
using System.Text;
using Microsoft.Extensions.Logging;

namespace CrmCapstone;

public sealed class MockWarehouseService(IRecordStore store, TimeProvider clock, ILogger<MockWarehouseService> logger) : IWarehouseService
{
    public async Task<WarehouseAcceptance> AcceptAsync(CreateWarehouseOrderRequest request, CancellationToken ct)
    {
        LabRules.Warehouse(request);
        var fingerprint = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(LabJson.Write(request))));
        var response = new WarehouseOrderResponse(request.OperationId, request.CrmOrderId,
            $"WH-{request.OperationId:N}", clock.GetUtcNow());
        var created = await store.TryAddAsync("warehouse", request.OperationId, new WarehouseRecord(fingerprint, response), ct);
        var existing = await store.GetAsync<WarehouseRecord>("warehouse", request.OperationId, ct)
            ?? throw new InvalidDataException("A warehouse write could not be read back.");
        if (existing.Value.Fingerprint != fingerprint)
            throw new LabException("IdempotencyConflict", 409, "The same operation ID was reused for a different warehouse payload.");
        logger.LogInformation("Mock warehouse operation {OperationId}; Created {Created}.", request.OperationId, created);
        return new WarehouseAcceptance(existing.Value.Result, created);
    }

    public async Task<WarehouseOrderResponse?> GetAsync(Guid operationId, CancellationToken ct) =>
        (await store.GetAsync<WarehouseRecord>("warehouse", operationId, ct))?.Value.Result;
}

public sealed class HttpWarehouseClient(HttpClient http, Uri root, string? key) : IWarehouseClient
{
    public async Task<WarehouseOrderResponse> SubmitAsync(CreateWarehouseOrderRequest request, bool simulateFailure, CancellationToken ct)
    {
        using var message = new HttpRequestMessage(HttpMethod.Post, new Uri(root, "orders"));
        message.Content = JsonContent.Create(request, options: LabJson.Options);
        message.Headers.Add("Idempotency-Key", request.OperationId.ToString("D"));
        if (key is not null) message.Headers.Add("x-functions-key", key);
        if (simulateFailure) message.Headers.Add("X-Training-Failure", "after-accept-once");
        using var response = await http.SendAsync(message, HttpCompletionOption.ResponseHeadersRead, ct);
        if (!response.IsSuccessStatusCode) throw new UpstreamException("Warehouse", (int)response.StatusCode);
        var result = await response.Content.ReadFromJsonAsync<WarehouseOrderResponse>(LabJson.Options, ct);
        if (result is null || result.OperationId != request.OperationId || result.CrmOrderId != request.CrmOrderId
            || string.IsNullOrWhiteSpace(result.ExternalOrderId))
            throw new UpstreamException("WarehouseResultContract", 502);
        return result;
    }
}
