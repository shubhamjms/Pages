using System.Net;
using System.Text.Json;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.Extensions.Logging;

namespace CrmCapstone.Functions;

public sealed class HttpFunctions(
    IIntegrationService integration, IWarehouseService warehouse,
    DispatchSender sender, LabSettings settings, ILogger<HttpFunctions> logger)
{
    [Function("CaptureCrmContext")]
    public async Task<HttpResponseData> Capture(
        [HttpTrigger(AuthorizationLevel.Function, "post", Route = "capstone/context")] HttpRequestData request,
        CancellationToken ct)
    {
        try
        {
            using var reader = new StreamReader(request.Body);
            var truncated = request.Headers.TryGetValues("x-ms-dynamics-msg-size-exceeded", out _);
            var context = ExecutionContextDecoder.Decode(await reader.ReadToEndAsync(ct), settings.OperationColumn, truncated);
            if (context.Kind == ContextKind.NoBusinessChange)
                return await Reply(request, HttpStatusCode.OK, context, ct);
            var result = await integration.AcceptAsync(context.Intent!, ct);
            await sender.SendAsync(context.Intent!, ct);
            return await Reply(request, HttpStatusCode.Accepted, result, ct);
        }
        catch (LabException error) { return await Failure(request, error.Status, error.Code, ct); }
        catch (JsonException) { return await Failure(request, 400, "InvalidJsonContext", ct); }
    }

    [Function("SubmitCrmTrainingOrder")]
    public async Task<HttpResponseData> Submit(
        [HttpTrigger(AuthorizationLevel.Function, "post", Route = "capstone/orders/{id:guid}/submit")] HttpRequestData request,
        Guid id, CancellationToken ct)
    {
        try
        {
            var input = await JsonSerializer.DeserializeAsync<CreateSubmissionRequest>(request.Body, LabJson.Options, ct)
                ?? throw new LabException("InvalidSubmission", 400, "A submission body is required.");
            var result = await integration.SubmitAsync(id, input, ct);
            await sender.SendAsync(new IntegrationIntent(result.OperationId, result.OrderId, Guid.NewGuid()), ct);
            request.FunctionContext.GetLogger("SubmitCrmTrainingOrder").LogInformation("Submission captured as {State}.", result.State);
            return await Reply(request, HttpStatusCode.Accepted, result, ct);
        }
        catch (LabException error) { return await Failure(request, error.Status, error.Code, ct); }
        catch (JsonException) { return await Failure(request, 400, "InvalidSubmissionJson", ct); }
    }

    [Function("GetCrmOperation")]
    public async Task<HttpResponseData> Status(
        [HttpTrigger(AuthorizationLevel.Function, "get", Route = "capstone/operations/{id:guid}")] HttpRequestData request,
        Guid id, CancellationToken ct)
    {
        var result = await integration.GetAsync(id, ct);
        return result is null ? await Failure(request, 404, "OperationNotFound", ct)
            : await Reply(request, HttpStatusCode.OK, result, ct);
    }

    [Function("MockWarehouseAccept")]
    public async Task<HttpResponseData> Warehouse(
        [HttpTrigger(AuthorizationLevel.Function, "post", Route = "mock-warehouse/orders")] HttpRequestData request,
        CancellationToken ct)
    {
        try
        {
            var input = await JsonSerializer.DeserializeAsync<CreateWarehouseOrderRequest>(request.Body, LabJson.Options, ct)
                ?? throw new LabException("InvalidWarehouseContract", 400, "A warehouse body is required.");
            if (!request.Headers.TryGetValues("Idempotency-Key", out var values)
                || !Guid.TryParse(values.SingleOrDefault(), out var key) || key != input.OperationId)
                throw new LabException("IdempotencyKeyRequired", 400, "Idempotency-Key must match operationId.");
            var simulate = request.Headers.TryGetValues("X-Training-Failure", out var failures)
                && failures.SingleOrDefault() == "after-accept-once";
            if (simulate && !settings.AllowFailures)
                throw new LabException("FailureInjectionDisabled", 403, "Enable the approved training exercise explicitly.");
            var accepted = await warehouse.AcceptAsync(input, ct);
            if (simulate && accepted.Created)
                throw new LabException("SimulatedAfterAccept", 503, "The mock accepted the operation before simulating failure.");
            var response = await Reply(request, accepted.Created ? HttpStatusCode.Created : HttpStatusCode.OK, accepted.Result, ct);
            if (accepted.Created) response.Headers.Add("Location", $"/api/mock-warehouse/operations/{input.OperationId:D}");
            return response;
        }
        catch (LabException error) { return await Failure(request, error.Status, error.Code, ct); }
        catch (JsonException) { return await Failure(request, 400, "InvalidWarehouseJson", ct); }
    }

    [Function("MockWarehouseStatus")]
    public async Task<HttpResponseData> WarehouseStatus(
        [HttpTrigger(AuthorizationLevel.Function, "get", Route = "mock-warehouse/operations/{id:guid}")] HttpRequestData request,
        Guid id, CancellationToken ct)
    {
        var result = await warehouse.GetAsync(id, ct);
        return result is null ? await Failure(request, 404, "WarehouseOperationNotFound", ct)
            : await Reply(request, HttpStatusCode.OK, result, ct);
    }

    private async Task<HttpResponseData> Failure(HttpRequestData request, int status, string category, CancellationToken ct)
    {
        logger.LogWarning("Capstone HTTP request failed with {Category}; status {Status}.", category, status);
        return await Reply(request, (HttpStatusCode)status, new { status, title = category }, ct);
    }

    private static async Task<HttpResponseData> Reply(HttpRequestData request, HttpStatusCode status, object body, CancellationToken ct)
    {
        var response = request.CreateResponse(status);
        await response.WriteAsJsonAsync(body, ct);
        return response;
    }
}
