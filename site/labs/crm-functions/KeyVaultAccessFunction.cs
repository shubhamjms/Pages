using System.Net;
using Azure;
using Azure.Security.KeyVault.Secrets;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.Extensions.Logging;

namespace CrmIntegrationTraining;

public sealed class KeyVaultAccessFunction(
    SecretClient secrets,
    TrainingSettings settings,
    ILogger<KeyVaultAccessFunction> logger)
{
    [Function("CheckKeyVaultAccess")]
    public async Task<HttpResponseData> Run(
        [HttpTrigger(AuthorizationLevel.Function, "get", Route = "training/key-vault/check")]
        HttpRequestData request,
        CancellationToken cancellationToken)
    {
        var name = settings.Required("PartnerSecretName");
        try
        {
            await secrets.GetSecretAsync(name, cancellationToken: cancellationToken);
        }
        catch (RequestFailedException error) when (error.Status is 401 or 403 or 404 or 429)
        {
            logger.LogError("Key Vault access failed. Status {Status}; code {Code}.",
                error.Status, error.ErrorCode);
            return await Responses.Json(request, HttpStatusCode.BadGateway,
                new { error = "KeyVaultAccessFailed", upstreamStatus = error.Status },
                cancellationToken);
        }

        logger.LogInformation("Training Key Vault read succeeded. Secret values are not returned or logged.");
        return await Responses.Json(request, HttpStatusCode.OK,
            new { outcome = "SecretReadVerified", secretValueReturned = false }, cancellationToken);
    }
}
