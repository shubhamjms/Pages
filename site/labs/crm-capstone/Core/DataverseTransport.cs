using System.Net;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using Azure.Core;

namespace CrmCapstone;

public sealed class DataverseTransport(HttpClient http, TokenCredential credential, LabSettings settings)
{
    private Uri ApiRoot
    {
        get
        {
            settings.ConfirmSandbox(writes: false);
            return new Uri(settings.HttpsRoot("DataverseUrl"), "api/data/v9.2/");
        }
    }

    public async Task<HttpResponseMessage> SendAsync(
        HttpMethod method, string path, object? body, string? version, CancellationToken ct,
        bool returnRepresentation = false)
    {
        var root = ApiRoot;
        var uri = new Uri(root, path);
        if (uri.GetLeftPart(UriPartial.Authority) != root.GetLeftPart(UriPartial.Authority)
            || !uri.AbsolutePath.StartsWith(root.AbsolutePath, StringComparison.Ordinal)
            || uri.UserInfo.Length != 0 || uri.Fragment.Length != 0)
            throw new LabException("UntrustedDataverseLink", 400, "A continuation link attempted to leave the configured Dataverse API.");
        if (method != HttpMethod.Get) settings.ConfirmSandbox(writes: true);
        var token = await credential.GetTokenAsync(new TokenRequestContext(
            [$"{root.GetLeftPart(UriPartial.Authority)}/.default"]), ct);
        using var request = new HttpRequestMessage(method, uri);
        request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token.Token);
        request.Headers.Accept.ParseAdd("application/json");
        request.Headers.Add("OData-Version", "4.0");
        request.Headers.Add("OData-MaxVersion", "4.0");
        if (version is not null) request.Headers.TryAddWithoutValidation("If-Match", version);
        if (returnRepresentation) request.Headers.Add("Prefer", "return=representation");
        if (body is not null) request.Content = new StringContent(LabJson.Write(body), Encoding.UTF8, "application/json");
        var response = await http.SendAsync(request, HttpCompletionOption.ResponseHeadersRead, ct);
        if (response.IsSuccessStatusCode) return response;
        var status = (int)response.StatusCode;
        response.Dispose();
        throw new UpstreamException("Dataverse", status);
    }

    public async Task<JsonDocument> GetAsync(string path, CancellationToken ct)
    {
        using var response = await SendAsync(HttpMethod.Get, path, null, null, ct);
        return await JsonDocument.ParseAsync(await response.Content.ReadAsStreamAsync(ct), cancellationToken: ct);
    }

    public async Task<IReadOnlyList<JsonElement>> PagesAsync(string path, CancellationToken ct)
    {
        List<JsonElement> rows = [];
        string? next = path;
        HashSet<string> visited = new(StringComparer.Ordinal);
        while (next is not null)
        {
            if (!visited.Add(next) || visited.Count > 20)
                throw new LabException("InvalidPaging", 502, "The lab encountered a repeated or excessive continuation sequence.");
            using var page = await GetAsync(next, ct);
            if (!page.RootElement.TryGetProperty("value", out var value) || value.ValueKind != JsonValueKind.Array)
                throw new UpstreamException("DataverseContract", (int)HttpStatusCode.BadGateway);
            rows.AddRange(value.EnumerateArray().Select(item => item.Clone()));
            if (rows.Count > 100)
                throw new LabException("LabRecordLimit", 409, "The workshop is limited to 100 rows; it does not silently truncate an export.");
            next = page.RootElement.TryGetProperty("@odata.nextLink", out var link)
                ? link.GetString() ?? throw new UpstreamException("DataverseContinuation", 502)
                : null;
        }
        return rows;
    }

    public static string Text(JsonElement element, string property) =>
        element.TryGetProperty(property, out var value) && value.ValueKind == JsonValueKind.String
            && !string.IsNullOrWhiteSpace(value.GetString())
            ? value.GetString()! : throw new UpstreamException("DataverseRequiredColumn", 502);

    public static Guid Id(JsonElement element, string property) =>
        Guid.TryParse(Text(element, property), out var id) && id != Guid.Empty
            ? id : throw new UpstreamException("DataverseIdentifier", 502);
}
