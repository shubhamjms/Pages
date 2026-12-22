using System.Net;
using System.Text.Json;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.DurableTask;
using Microsoft.DurableTask.Client;
using Microsoft.Extensions.Logging;

namespace CrmCapstone.Patterns;

public sealed class ReservationFunctions(ITrainingPatternService service, ILogger<ReservationFunctions> logger)
{
    [Function("StartTrainingReservation")]
    public async Task<HttpResponseData> Start(
        [HttpTrigger(AuthorizationLevel.Function, "post", Route = "patterns/reservations")] HttpRequestData request,
        [DurableClient] DurableTaskClient client, CancellationToken ct)
    {
        ReservationInput? input;
        try
        {
            input = await JsonSerializer.DeserializeAsync<ReservationInput>(request.Body, LabJson.Options, ct);
            if (input is null) throw new LabException("InvalidTrainingReservation", 400, "A request object is required.");
            TrainingPatternService.Validate(input);
        }
        catch (Exception error) when (error is JsonException or LabException)
        {
            logger.LogWarning("Training orchestration request rejected: {Category}.", error.GetType().Name);
            var failure = request.CreateResponse(HttpStatusCode.BadRequest);
            await failure.WriteAsJsonAsync(new { error = "InvalidTrainingReservation" }, ct);
            return failure;
        }
        var instanceId = await client.ScheduleNewOrchestrationInstanceAsync(
            "TrainingReservationWorkflow", input, cancellation: ct);
        logger.LogInformation("Scheduled instance {InstanceId} for business operation {BusinessOperationId}.", instanceId, input.OperationId);
        return await client.CreateCheckStatusResponseAsync(request, instanceId, ct);
    }

    [Function("TrainingReservationWorkflow")]
    public static async Task<ReservationOutcome> Orchestrate([OrchestrationTrigger] TaskOrchestrationContext context)
    {
        var input = context.GetInput<ReservationInput>()
            ?? throw new InvalidOperationException("The orchestration input is missing.");
        TrainingPatternService.Validate(input);
        var log = context.CreateReplaySafeLogger("TrainingReservationWorkflow");
        var options = TaskOptions.FromRetryPolicy(new RetryPolicy(3, TimeSpan.FromSeconds(2)));
        var reservation = await context.CallActivityAsync<ReservationResult>("ReserveTrainingStock", input, options);
        if (reservation.State != "Reserved") return new ReservationOutcome(input.OperationId, "AlreadyReleased");
        if (!input.RequireReview) return new ReservationOutcome(input.OperationId, "ReservedOnly");
        context.SetCustomStatus(new { stage = "WaitingForTrainingReview", input.OperationId });
        using var timerCancellation = new CancellationTokenSource();
        var reviewTask = context.WaitForExternalEvent<TrainingReview>("TrainingReview");
        var timer = context.CreateTimer(context.CurrentUtcDateTime.AddMinutes(2), timerCancellation.Token);
        var finished = await Task.WhenAny(reviewTask, timer);
        if (finished == reviewTask)
        {
            timerCancellation.Cancel();
            var review = await reviewTask;
            if (review.OperationId != input.OperationId)
                throw new InvalidOperationException("The review does not match the business operation. Investigate the reserved state.");
            if (review.Approve) return new ReservationOutcome(input.OperationId, "ReviewedReservationOnly");
        }
        log.LogInformation("Training reservation requires compensation for operation {BusinessOperationId}.", input.OperationId);
        await context.CallActivityAsync<ReservationResult>("ReleaseTrainingStock", input, options);
        return new ReservationOutcome(input.OperationId, finished == timer ? "ReleasedAfterTimeout" : "ReleasedAfterReview");
    }

    [Function("ReserveTrainingStock")]
    public Task<ReservationResult> Reserve([ActivityTrigger] ReservationInput input, CancellationToken ct) =>
        service.ReserveAsync(input, ct);

    [Function("ReleaseTrainingStock")]
    public Task<ReservationResult> Release([ActivityTrigger] ReservationInput input, CancellationToken ct) =>
        service.ReleaseAsync(input, ct);
}
