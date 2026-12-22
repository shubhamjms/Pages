using CrmCapstone;
using Microsoft.Extensions.Logging.Abstractions;

namespace CrmCapstone.LocalHost;

public static class OperationalChecks
{
    public static async Task<int> RunAsync(IRecordStore store)
    {
        var ct = CancellationToken.None;
        var count = 0;
        void Check(bool condition, string name)
        {
            if (!condition) throw new InvalidOperationException($"Operational check failed: {name}");
            count++;
        }

        var clock = new ManualClock();
        var order = NewOrder();
        var crm = new ScenarioCrm(order) { FailWriteBackOnce = true };
        var warehouse = new ScenarioWarehouse(store, clock);
        var service = Service(crm, warehouse, store, clock);
        var op = order.OperationId!.Value;
        await service.AcceptAsync(new IntegrationIntent(op, order.OrderId, Guid.NewGuid()), ct);
        var first = await service.ProcessAsync(op, false, ct);
        Check(first.State == IntegrationState.RetryPending, "CRM write-back failure remains retryable");
        Check(first.ExternalOrderId is not null, "warehouse result persisted before failed CRM write-back");
        var recovered = await service.ProcessAsync(op, false, ct);
        Check(recovered.State == IntegrationState.Completed, "CRM-only retry completes");
        Check(warehouse.Calls == 1, "recorded warehouse acceptance is not resubmitted");
        Check(crm.Order.IntegrationState == "Completed", "source result eventually confirmed");

        order = NewOrder();
        crm = new ScenarioCrm(order);
        warehouse = new ScenarioWarehouse(store, clock) { FailAfterAcceptOnce = true };
        service = Service(crm, warehouse, store, clock);
        op = order.OperationId!.Value;
        await service.AcceptAsync(new IntegrationIntent(op, order.OrderId, Guid.NewGuid()), ct);
        await service.ProcessAsync(op, false, ct);
        crm.Order = crm.Order with { Lines = [new OrderLine(Guid.NewGuid(), 3, 999)] };
        var frozen = await service.ProcessAsync(op, false, ct);
        Check(frozen.State == IntegrationState.Completed, "retry uses the frozen request after source edits");
        Check(warehouse.LastQuantity == 2, "changed current source data does not alter an existing submission");

        order = NewOrder();
        crm = new ScenarioCrm(order);
        warehouse = new ScenarioWarehouse(store, clock) { StatusFailure = 503 };
        service = Service(crm, warehouse, store, clock);
        op = order.OperationId!.Value;
        await service.AcceptAsync(new IntegrationIntent(op, order.OrderId, Guid.NewGuid()), ct);
        for (var attempt = 0; attempt < 5; attempt++)
            Check((await service.ProcessAsync(op, false, ct)).State == IntegrationState.RetryPending,
                "temporary failures remain explicit before the attempt limit");
        var exhausted = await service.ProcessAsync(op, false, ct);
        Check(exhausted.State == IntegrationState.NeedsReview && exhausted.Attempts == 5,
            "attempt exhaustion is not silent success");
        Check(warehouse.Calls == 5, "attempt limit prevents a sixth destination call");

        order = NewOrder();
        crm = new ScenarioCrm(order);
        warehouse = new ScenarioWarehouse(store, clock) { StatusFailure = 422 };
        service = Service(crm, warehouse, store, clock);
        op = order.OperationId!.Value;
        await service.AcceptAsync(new IntegrationIntent(op, order.OrderId, Guid.NewGuid()), ct);
        Check((await service.ProcessAsync(op, false, ct)).State == IntegrationState.Rejected,
            "permanent warehouse rejection is terminal");
        await service.ProcessAsync(op, false, ct);
        Check(warehouse.Calls == 1 && crm.Order.IntegrationState == "Rejected",
            "permanent rejection is not retried indefinitely");

        order = NewOrder();
        crm = new ScenarioCrm(order);
        warehouse = new ScenarioWarehouse(store, clock);
        service = Service(crm, warehouse, store, clock);
        op = order.OperationId!.Value;
        await service.AcceptAsync(new IntegrationIntent(op, order.OrderId, Guid.NewGuid()), ct);
        var record = await store.GetAsync<OperationDocument>("operations", op, ct)
            ?? throw new InvalidOperationException("Expected captured operation.");
        await store.TryReplaceAsync("operations", op, record.Value with
        {
            State = IntegrationState.Processing, LeaseOwner = "stopped-worker",
            LeaseUntil = clock.GetUtcNow().AddMinutes(2)
        }, record.Version, ct);
        Check((await service.ProcessAsync(op, false, ct)).State == IntegrationState.Processing,
            "active lease prevents competing processing");
        Check(warehouse.Calls == 0, "active lease means no destination call");
        clock.Advance(TimeSpan.FromMinutes(3));
        Check((await service.ProcessAsync(op, false, ct)).State == IntegrationState.Completed,
            "expired lease can be reclaimed");

        order = NewOrder();
        crm = new ScenarioCrm(order);
        warehouse = new ScenarioWarehouse(store, clock) { FailAfterAcceptOnce = true };
        service = Service(crm, warehouse, store, clock);
        op = order.OperationId!.Value;
        await service.AcceptAsync(new IntegrationIntent(op, order.OrderId, Guid.NewGuid()), ct);
        await service.ProcessAsync(op, false, ct);
        crm.Order = crm.Order with { OperationId = Guid.NewGuid() };
        Check((await service.ProcessAsync(op, false, ct)).State == IntegrationState.NeedsReview,
            "a newer CRM operation stops the old write-back");
        Check(crm.Order.IntegrationState == "Pending", "older result did not overwrite the source");
        Console.WriteLine($"{count} additional operational checks passed using fake dependencies and a manual clock.");
        return count;
    }

    private static IntegrationService Service(ICrmOrders crm, IWarehouseClient warehouse,
        IRecordStore store, TimeProvider clock) =>
        new(crm, store, warehouse, clock, NullLogger<IntegrationService>.Instance);

    private static CrmOrderResponse NewOrder() => new(
        Guid.NewGuid(), "TRAINING-operational-check", "TRAINING-operational-check",
        Guid.NewGuid(), "GBP", [new OrderLine(Guid.NewGuid(), 2, 850)],
        "W/\"1\"", Guid.NewGuid(), "Pending", null);

    private sealed class ManualClock : TimeProvider
    {
        private DateTimeOffset _now = new(2026, 12, 22, 12, 0, 0, TimeSpan.Zero);
        public override DateTimeOffset GetUtcNow() => _now;
        public void Advance(TimeSpan duration) => _now += duration;
    }

    private sealed class ScenarioCrm(CrmOrderResponse order) : ICrmOrders
    {
        public CrmOrderResponse Order { get; set; } = order;
        public bool FailWriteBackOnce { get; set; }
        public Task<CrmOrderResponse> GetAsync(Guid id, CancellationToken ct) => Task.FromResult(Order);
        public Task SubmitAsync(Guid id, Guid operationId, string expectedVersion, CancellationToken ct) =>
            throw new NotSupportedException("This exercise starts with an existing captured intent.");
        public Task<IReadOnlyList<IntegrationIntent>> PendingAsync(CancellationToken ct) =>
            Task.FromResult<IReadOnlyList<IntegrationIntent>>([]);
        public Task WriteOutcomeAsync(Guid id, Guid operationId, string outcome, string? externalId, CancellationToken ct)
        {
            if (Order.OperationId != operationId)
                throw new LabException("NewerIntentExists", 409, "A newer source operation exists.");
            if (FailWriteBackOnce)
            {
                FailWriteBackOnce = false;
                throw new UpstreamException("Dataverse", 503);
            }
            Order = Order with { IntegrationState = outcome, ExternalOrderId = externalId };
            return Task.CompletedTask;
        }
    }

    private sealed class ScenarioWarehouse(IRecordStore store, TimeProvider clock) : IWarehouseClient
    {
        private readonly MockWarehouseService _service = new(store, clock, NullLogger<MockWarehouseService>.Instance);
        public bool FailAfterAcceptOnce { get; set; }
        public int? StatusFailure { get; set; }
        public int Calls { get; private set; }
        public decimal LastQuantity { get; private set; }
        public async Task<WarehouseOrderResponse> SubmitAsync(CreateWarehouseOrderRequest request, bool simulateFailure, CancellationToken ct)
        {
            Calls++;
            LastQuantity = request.Lines[0].Quantity;
            if (StatusFailure is { } status) throw new UpstreamException("Warehouse", status);
            var accepted = await _service.AcceptAsync(request, ct);
            if (accepted.Created && FailAfterAcceptOnce)
            {
                FailAfterAcceptOnce = false;
                throw new UpstreamException("Warehouse", 503);
            }
            return accepted.Result;
        }
    }
}
