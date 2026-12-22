using CrmCapstone;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

namespace CrmCapstone.LocalHost.Middleware;

public sealed class ApiExceptionHandler(ILogger<ApiExceptionHandler> logger) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext context, Exception error, CancellationToken ct)
    {
        if (error is OperationCanceledException && context.RequestAborted.IsCancellationRequested) return false;
        var (status, title, detail) = error switch
        {
            LabException known => (known.Status, known.Code, known.SafeDetail),
            UpstreamException => (502, "DependencyFailed", "Inspect safe dependency status and operation telemetry."),
            BadHttpRequestException bad => (bad.StatusCode, "InvalidHttpRequest", "The HTTP request does not match the documented body or media type."),
            System.Text.Json.JsonException => (400, "InvalidJsonContract", "The request does not match the documented JSON contract."),
            _ => (500, "TrainingHostFailure", "The host could not complete the request; inspect its logs.")
        };
        logger.LogError(error, "Training request failed with {Category}; HTTP {Status}.", title, status);
        context.Response.StatusCode = status;
        await context.Response.WriteAsJsonAsync(new ProblemDetails
        {
            Status = status, Title = title, Detail = detail, Instance = context.Request.Path
        }, options: null, contentType: "application/problem+json", cancellationToken: ct);
        return true;
    }
}
