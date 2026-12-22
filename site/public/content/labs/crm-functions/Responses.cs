using System.Net;
using Microsoft.Azure.Functions.Worker.Http;

namespace CrmIntegrationTraining;

public static class Responses
{
    public static async Task<HttpResponseData> Json(
        HttpRequestData request, HttpStatusCode status, object body,
        CancellationToken cancellationToken)
    {
        var response = request.CreateResponse(status);
        await response.WriteAsJsonAsync(body, cancellationToken);
        return response;
    }
}
