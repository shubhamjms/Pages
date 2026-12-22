using Microsoft.Extensions.Logging;

namespace CrmCapstone;

public sealed class IntegrationService(
    ICrmOrders crm, IRecordStore store, IWarehouseClient warehouse,
    TimeProvider clock, ILogger<IntegrationService> logger) : IIntegrationService
{
    public Task<CrmOrderResponse> GetOrderAsync(Guid id, CancellationToken ct) => crm.GetAsync(id, ct);

    public async Task<OperationResponse> SubmitAsync(Guid id, CreateSubmissionRequest request, CancellationToken ct)
    {
        var intent = new IntegrationIntent(request.OperationId, id, Guid.NewGuid());
        LabRules.Intent(intent);
        await crm.SubmitAsync(id, request.OperationId, request.ExpectedVersion, ct);
        return await AcceptAsync(intent, ct);
    }

    public async Task<OperationResponse> AcceptAsync(IntegrationIntent intent, CancellationToken ct)
    {
        LabRules.Intent(intent);
        var now = clock.GetUtcNow();
        var created = await store.TryAddAsync("operations", intent.OperationId, new OperationDocument(
            intent, IntegrationState.Pending, 0, null, null, null, null, null, null, now, now), ct);
        var existing = await RequiredAsync(intent.OperationId, ct);
        if (existing.Value.Intent.OrderId != intent.OrderId)
            throw new LabException("OperationConflict", 409, "The operation ID already belongs to a different CRM order.");
        if (created)
            logger.LogInformation("Integration {Step}; operation {BusinessOperationId}; CRM order {CrmOrderId}; correlation {BusinessCorrelationId}; state {BusinessState}; attempt {Attempt}.",
                "OperationState", intent.OperationId, intent.OrderId, intent.CorrelationId, existing.Value.State, 0);
        return Project(existing.Value);
    }

    public async Task<OperationResponse?> GetAsync(Guid id, CancellationToken ct)
    {
        var result = await store.GetAsync<OperationDocument>("operations", id, ct);
        return result is null ? null : Project(result.Value);
    }

    public async Task<IReadOnlyList<IntegrationIntent>> ReconcileAsync(CancellationToken ct)
    {
        var intents = await crm.PendingAsync(ct);
        foreach (var intent in intents) await AcceptAsync(intent, ct);
        logger.LogInformation("Reconciliation captured {Count} pending intents; it did not confirm warehouse completion.", intents.Count);
        return intents;
    }

    public async Task<OperationResponse> ProcessAsync(Guid id, bool simulateFailure, CancellationToken ct)
    {
        var current = await RequiredAsync(id, ct);
        if (current.Value.State is IntegrationState.Completed or IntegrationState.Rejected or IntegrationState.NeedsReview)
            return Project(current.Value);
        var now = clock.GetUtcNow();
        if (current.Value.LeaseUntil > now)
        {
            logger.LogInformation("Operation {OperationId} has an active processing lease.", id);
            return Project(current.Value);
        }
        if (current.Value.Attempts >= 5)
        {
            var exhausted = current.Value with { State = IntegrationState.NeedsReview, LastError = "AttemptLimit", UpdatedAt = now };
            if (!await store.TryReplaceAsync("operations", id, exhausted, current.Version, ct))
                throw Conflict();
            return Project(exhausted);
        }
        var owner = Guid.NewGuid().ToString("N");
        var claimed = current.Value with
        {
            State = IntegrationState.Processing, Attempts = current.Value.Attempts + 1,
            LeaseOwner = owner, LeaseUntil = now.AddMinutes(2), UpdatedAt = now
        };
        if (!await store.TryReplaceAsync("operations", id, claimed, current.Version, ct)) throw Conflict();
        current = await RequiredAsync(id, ct);
        using var scope = logger.BeginScope(new Dictionary<string, object>
        {
            ["BusinessOperationId"] = id.ToString("D"),
            ["CrmOrderId"] = current.Value.Intent.OrderId.ToString("D"),
            ["BusinessCorrelationId"] = current.Value.Intent.CorrelationId.ToString("D")
        });
        logger.LogInformation("Integration {Step}; operation {BusinessOperationId}; state {BusinessState}; attempt {Attempt}.",
            "ProcessingStarted", id, current.Value.State, current.Value.Attempts);

        async Task PersistAsync(OperationDocument value)
        {
            if (current.Value.LeaseOwner != owner
                || !await store.TryReplaceAsync("operations", id, value, current.Version, ct))
                throw Conflict();
            current = await RequiredAsync(id, ct);
        }

        async Task<OperationResponse> FailAsync(IntegrationState state, string category)
        {
            logger.LogWarning("Operation {OperationId} stopped with {Category}; state {State}.", id, category, state);
            logger.LogWarning("Integration {Step}; operation {BusinessOperationId}; state {BusinessState}; category {ErrorCategory}; attempt {Attempt}.",
                "OperationState", id, state, category, current.Value.Attempts);
            await PersistAsync(current.Value with
            {
                State = state, LastError = category, LeaseOwner = null, LeaseUntil = null, UpdatedAt = clock.GetUtcNow()
            });
            return Project(current.Value);
        }

        try
        {
            if (current.Value.Request is null)
            {
                var order = await crm.GetAsync(current.Value.Intent.OrderId, ct);
                LabRules.TrainingOrder(order);
                if (order.OperationId != id)
                    throw new LabException("NewerIntentExists", 409, "The source order no longer refers to this operation.");
                var request = new CreateWarehouseOrderRequest
                {
                    OperationId = id, CrmOrderId = order.OrderId, OrderNumber = order.Name,
                    CustomerId = order.CustomerId, Currency = order.Currency,
                    Lines = order.Lines.OrderBy(line => line.ProductId).ToArray(),
                    RequestedAt = current.Value.CreatedAt
                };
                LabRules.Warehouse(request);
                await PersistAsync(current.Value with { Request = request, UpdatedAt = clock.GetUtcNow() });
            }

            if (current.Value.ExternalOrderId is null && current.Value.RejectionCode is null)
            {
                try
                {
                    var result = await warehouse.SubmitAsync(current.Value.Request!, simulateFailure, ct);
                    await PersistAsync(current.Value with { ExternalOrderId = result.ExternalOrderId, UpdatedAt = clock.GetUtcNow() });
                    logger.LogInformation("Integration {Step}; operation {BusinessOperationId}; state {BusinessState}; attempt {Attempt}.",
                        "WarehouseResultStored", id, current.Value.State, current.Value.Attempts);
                }
                catch (UpstreamException error) when (error.Resource == "Warehouse" && error.Status is 400 or 409 or 422)
                {
                    await PersistAsync(current.Value with { RejectionCode = "WarehouseRejected", UpdatedAt = clock.GetUtcNow() });
                }
            }

            var rejected = current.Value.RejectionCode is not null;
            await crm.WriteOutcomeAsync(current.Value.Intent.OrderId, id,
                rejected ? "Rejected" : "Completed", current.Value.ExternalOrderId, ct);
            await PersistAsync(current.Value with
            {
                State = rejected ? IntegrationState.Rejected : IntegrationState.Completed,
                LeaseOwner = null, LeaseUntil = null, LastError = current.Value.RejectionCode, UpdatedAt = clock.GetUtcNow()
            });
            logger.LogInformation("Operation {OperationId} reached {State}.", id, current.Value.State);
            logger.LogInformation("Integration {Step}; operation {BusinessOperationId}; state {BusinessState}; attempt {Attempt}.",
                "OperationState", id, current.Value.State, current.Value.Attempts);
            return Project(current.Value);
        }
        catch (UpstreamException error) { return await FailAsync(IntegrationState.RetryPending, $"{error.Resource}Http{error.Status}"); }
        catch (HttpRequestException) { return await FailAsync(IntegrationState.RetryPending, "DependencyNetwork"); }
        catch (OperationCanceledException) when (!ct.IsCancellationRequested)
        { return await FailAsync(IntegrationState.RetryPending, "DependencyTimeout"); }
        catch (System.Text.Json.JsonException) { return await FailAsync(IntegrationState.NeedsReview, "DependencyJsonContract"); }
        catch (LabException error) when (error.Code != "ConcurrentProcessing")
        { return await FailAsync(IntegrationState.NeedsReview, error.Code); }
    }

    private async Task<Versioned<OperationDocument>> RequiredAsync(Guid id, CancellationToken ct) =>
        await store.GetAsync<OperationDocument>("operations", id, ct)
        ?? throw new LabException("OperationNotFound", 404, "The operation has not been captured.");

    private static OperationResponse Project(OperationDocument value) => new(
        value.Intent.OperationId, value.Intent.OrderId, value.State, value.Attempts,
        value.ExternalOrderId, value.LastError, value.UpdatedAt);

    private static LabException Conflict() => new("ConcurrentProcessing", 409, "The operation state changed concurrently; inspect its current state.");
}
