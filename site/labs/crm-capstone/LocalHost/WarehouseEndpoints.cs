using CrmCapstone;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

namespace CrmCapstone.LocalHost;

public static class WarehouseEndpoints
{
    public static void MapWarehouse(this WebApplication app)
    {
        var group = app.MapGroup("/api/mock-warehouse").WithTags("Mock warehouse - loopback training only");
        group.MapPost("/orders", async Task<Results<Created<WarehouseOrderResponse>, Ok<WarehouseOrderResponse>>> (
            CreateWarehouseOrderRequest request, HttpRequest http, LabSettings settings,
            IWarehouseService service, CancellationToken ct) =>
        {
            if (!Guid.TryParse(http.Headers["Idempotency-Key"], out var key) || key != request.OperationId)
                throw new LabException("IdempotencyKeyRequired", 400, "Idempotency-Key must match operationId.");
            var failure = http.Headers["X-Training-Failure"].ToString();
            if (failure.Length != 0 && failure != "after-accept-once")
                throw new LabException("UnknownFailureExercise", 400, "The requested failure exercise is unsupported.");
            if (failure.Length != 0 && !settings.AllowFailures)
                throw new LabException("FailureInjectionDisabled", 403, "Explicitly enable failure injection for this exercise.");
            var accepted = await service.AcceptAsync(request, ct);
            if (accepted.Created && failure == "after-accept-once")
                throw new LabException("SimulatedAfterAccept", 503, "The mock persisted acceptance, then simulated failure. Resolve the same operation.");
            return accepted.Created
                ? TypedResults.Created($"/api/mock-warehouse/operations/{request.OperationId:D}", accepted.Result)
                : TypedResults.Ok(accepted.Result);
        })
            .WithName("CreateMockWarehouseOrder").WithSummary("Idempotently accept a synthetic warehouse order")
            .WithDescription("New operation: 201 with Location. Same identity/payload: existing result. Changed payload: 409.")
            .ProducesValidationProblem().ProducesProblem(403).ProducesProblem(409).ProducesProblem(503);

        group.MapGet("/operations/{id:guid}", async Task<Results<Ok<WarehouseOrderResponse>, NotFound<ProblemDetails>>> (
            Guid id, IWarehouseService service, CancellationToken ct) =>
        {
            var result = await service.GetAsync(id, ct);
            return result is null
                ? TypedResults.NotFound(new ProblemDetails { Status = 404, Title = "Mock warehouse operation not found" })
                : TypedResults.Ok(result);
        })
            .WithName("GetMockWarehouseOperation").WithSummary("Resolve an uncertain mock warehouse result")
            .WithDescription("Returns the persisted synthetic acceptance result for this operation.");
    }
}
