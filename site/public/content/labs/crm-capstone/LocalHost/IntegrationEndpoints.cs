using System.Text.Json;
using CrmCapstone;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

namespace CrmCapstone.LocalHost;

public static class IntegrationEndpoints
{
    public static void MapIntegration(this WebApplication app)
    {
        var group = app.MapGroup("/api/lab").WithTags("CRM integration training");
        group.MapGet("/orders/{id:guid}", async Task<Ok<CrmOrderResponse>> (
            Guid id, IIntegrationService service, CancellationToken ct) =>
            TypedResults.Ok(await service.GetOrderAsync(id, ct)))
            .WithName("GetTrainingCrmOrder").WithSummary("Read a training order and its current version")
            .WithDescription("Local mode reads a seeded mock. Sandbox mode uses explicitly configured Dataverse access.")
            .ProducesProblem(403).ProducesProblem(404).ProducesProblem(502);

        group.MapPost("/orders/{id:guid}/submit", async Task<Results<Accepted<OperationResponse>, Ok<OperationResponse>>> (
            Guid id, CreateSubmissionRequest request, IIntegrationService service, CancellationToken ct) =>
        {
            var result = await service.SubmitAsync(id, request, ct);
            return result.State is IntegrationState.Completed or IntegrationState.Rejected
                ? TypedResults.Ok(result)
                : TypedResults.Accepted($"/api/lab/operations/{result.OperationId:D}", result);
        })
            .WithName("SubmitTrainingCrmOrder").WithSummary("Record a durable training submission")
            .WithDescription("Requires a stable operation ID and source version. Acceptance does not process the warehouse.")
            .ProducesValidationProblem().ProducesProblem(403).ProducesProblem(404).ProducesProblem(409).ProducesProblem(502);

        group.MapGet("/operations/{id:guid}", async Task<Results<Ok<OperationResponse>, NotFound<ProblemDetails>>> (
            Guid id, IIntegrationService service, CancellationToken ct) =>
        {
            var result = await service.GetAsync(id, ct);
            return result is null
                ? TypedResults.NotFound(new ProblemDetails { Status = 404, Title = "Operation not found" })
                : TypedResults.Ok(result);
        })
            .WithName("GetTrainingOperation").WithSummary("Read operation status without processing it")
            .WithDescription("Distinguishes pending, retryable, rejected, and completed work.");

        group.MapPost("/operations/{id:guid}/process", async Task<Results<Ok<OperationResponse>, Accepted<OperationResponse>, Conflict<ProblemDetails>>> (
            Guid id, ProcessOperationRequest request, LabSettings settings,
            IIntegrationService service, CancellationToken ct) =>
        {
            if (request.SimulateAfterAcceptFailure && !settings.AllowFailures)
                throw new LabException("FailureInjectionDisabled", 403, "Explicitly enable failure injection in the training environment.");
            var result = await service.ProcessAsync(id, request.SimulateAfterAcceptFailure, ct);
            if (result.State == IntegrationState.NeedsReview)
                return TypedResults.Conflict(new ProblemDetails
                {
                    Status = 409, Title = "Operation needs review",
                    Detail = "Inspect its status and safe error category before recovery."
                });
            return result.State is IntegrationState.Completed or IntegrationState.Rejected
                ? TypedResults.Ok(result)
                : TypedResults.Accepted($"/api/lab/operations/{result.OperationId:D}", result);
        })
            .WithName("ProcessTrainingOperation").WithSummary("Process or safely repeat one captured operation")
            .WithDescription("Uses a conditional lease, frozen payload, destination idempotency, and conditional CRM result update.")
            .ProducesValidationProblem().ProducesProblem(403).ProducesProblem(404);

        group.MapPost("/reconcile", async Task<Ok<ReconciliationResponse>> (
            IIntegrationService service, CancellationToken ct) =>
        {
            var intents = await service.ReconcileAsync(ct);
            return TypedResults.Ok(new ReconciliationResponse(intents.Count, "CapturedOnly"));
        })
            .WithName("ReconcileTrainingIntents").WithSummary("Capture pending source intents")
            .WithDescription("Does not call the warehouse; demonstrates recovery of a missed notification.")
            .ProducesProblem(403).ProducesProblem(502);

        group.MapPost("/context/preview", (
            JsonElement body, LabSettings settings, CancellationToken ct,
            [FromHeader(Name = "x-ms-dynamics-msg-size-exceeded")] string? truncated) =>
        {
            ct.ThrowIfCancellationRequested();
            return TypedResults.Ok(ExecutionContextDecoder.Decode(body.GetRawText(),
                settings.OperationColumn, truncated is not null));
        })
            .WithName("PreviewDataverseContext").WithSummary("Decode context without sending or processing work")
            .WithDescription("The representative fixture is synthetic. NoBusinessChange is an explicit result.")
            .Produces<ContextResponse>().ProducesProblem(400);
    }
}
