using System.Net;
using System.Text.Json;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.Extensions.Logging;

namespace CrmIntegrationTraining;

public sealed class ValidateOrderFunction(ILogger<ValidateOrderFunction> logger)
{
    [Function("ValidateTrainingOrder")]
    public async Task<HttpResponseData> Run(
        [HttpTrigger(AuthorizationLevel.Function, "post", Route = "training/orders/validate")]
        HttpRequestData request,
        CancellationToken cancellationToken)
    {
        TrainingOrder? order;
        try
        {
            using var reader = new StreamReader(request.Body);
            order = OrderValidator.Parse(await reader.ReadToEndAsync(cancellationToken));
        }
        catch (JsonException)
        {
            logger.LogWarning("Training request rejected: invalid JSON contract.");
            return await Responses.Json(request, HttpStatusCode.BadRequest,
                new { error = "InvalidJsonContract" }, cancellationToken);
        }

        var errors = OrderValidator.Validate(order);
        if (errors.Count != 0)
        {
            logger.LogWarning("Training request rejected: {ErrorCount} validation errors.", errors.Count);
            return await Responses.Json(request, HttpStatusCode.BadRequest,
                new { error = "ValidationFailed", details = errors }, cancellationToken);
        }

        logger.LogInformation("Synthetic order validation succeeded. No warehouse call was made.");
        return await Responses.Json(request, HttpStatusCode.OK,
            new { outcome = "ValidatedOnly", warehouseCalled = false }, cancellationToken);
    }
}
