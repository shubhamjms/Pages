using System.Net;
using System.Net.Http.Headers;
using System.Text.Json;
using Azure.Core;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.Extensions.Logging;

namespace CrmIntegrationTraining;

public sealed class DataverseIdentityFunction(
    TrainingSettings settings,
    TokenCredential credential,
    IHttpClientFactory clients,
    ILogger<DataverseIdentityFunction> logger)
{
    [Function("CheckDataverseIdentity")]
    public async Task<HttpResponseData> Run(
        [HttpTrigger(AuthorizationLevel.Function, "get", Route = "training/dataverse/whoami")]
        HttpRequestData request,
        CancellationToken cancellationToken)
    {
        var root = settings.HttpsRoot("DataverseUrl");
        var scope = $"{root.GetLeftPart(UriPartial.Authority)}/.default";
        var token = await credential.GetTokenAsync(
            new TokenRequestContext([scope]), cancellationToken);
        using var outgoing = new HttpRequestMessage(HttpMethod.Get,
            new Uri(root, "api/data/v9.2/WhoAmI()"));
        outgoing.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token.Token);
        outgoing.Headers.Accept.ParseAdd("application/json");
        using var result = await clients.CreateClient("Dataverse").SendAsync(
            outgoing, HttpCompletionOption.ResponseHeadersRead, cancellationToken);
        if (!result.IsSuccessStatusCode)
        {
            logger.LogError("Dataverse identity check failed with HTTP {Status}.", (int)result.StatusCode);
            return await Responses.Json(request, HttpStatusCode.BadGateway,
                new { error = "DataverseIdentityCheckFailed", upstreamStatus = (int)result.StatusCode },
                cancellationToken);
        }

        using var data = await JsonDocument.ParseAsync(
            await result.Content.ReadAsStreamAsync(cancellationToken),
            cancellationToken: cancellationToken);
        if (!data.RootElement.TryGetProperty("UserId", out var user)
            || !user.TryGetGuid(out var userId))
        {
            logger.LogError("Dataverse returned an unexpected WhoAmI result.");
            return await Responses.Json(request, HttpStatusCode.BadGateway,
                new { error = "UnexpectedDataverseResult" }, cancellationToken);
        }
        return await Responses.Json(request, HttpStatusCode.OK,
            new { outcome = "ReadOnlyIdentityCheck", userId }, cancellationToken);
    }
}
