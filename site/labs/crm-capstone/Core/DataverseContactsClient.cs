using System.Text.Json;

namespace CrmCapstone;

/// <summary>A training contact and the ETag returned with its current representation.</summary>
public sealed record TrainingContactResponse(Guid ContactId, string LastName, string Version);

public sealed class DataverseContactsClient(DataverseTransport transport, LabSettings settings)
{
    public async Task<TrainingContactResponse> CreateAsync(CancellationToken ct)
    {
        settings.ConfirmSandbox(writes: true);
        var name = $"TRAINING-CRMAPI-{Guid.NewGuid():N}";
        using var response = await transport.SendAsync(HttpMethod.Post, "contacts",
            new { firstname = "Northstar", lastname = name }, null, ct, returnRepresentation: true);
        using var json = await JsonDocument.ParseAsync(await response.Content.ReadAsStreamAsync(ct), cancellationToken: ct);
        return Read(json.RootElement);
    }

    public async Task<TrainingContactResponse> GetAsync(Guid id, CancellationToken ct)
    {
        using var json = await transport.GetAsync($"contacts({id:D})?$select=contactid,lastname", ct);
        var contact = Read(json.RootElement);
        if (!contact.LastName.StartsWith("TRAINING-CRMAPI-", StringComparison.Ordinal))
            throw new LabException("NotATrainingContact", 403, "The contact does not have the dedicated workshop prefix.");
        return contact;
    }

    public async Task<TrainingContactResponse> UpdateAsync(Guid id, string expectedVersion, CancellationToken ct)
    {
        var current = await GetAsync(id, ct);
        if (current.Version != expectedVersion)
            throw new LabException("StaleContactVersion", 409, "Read the current contact before attempting a conditional update.");
        using var response = await transport.SendAsync(HttpMethod.Patch, $"contacts({id:D})",
            new { firstname = "Northstar updated" }, expectedVersion, ct);
        return await GetAsync(id, ct);
    }

    public async Task DeleteAsync(Guid id, string expectedVersion, CancellationToken ct)
    {
        var current = await GetAsync(id, ct);
        if (current.Version != expectedVersion)
            throw new LabException("StaleContactVersion", 409, "Read the current contact before attempting a conditional delete.");
        using var response = await transport.SendAsync(HttpMethod.Delete, $"contacts({id:D})",
            null, expectedVersion, ct);
    }

    private static TrainingContactResponse Read(JsonElement row) => new(
        DataverseTransport.Id(row, "contactid"), DataverseTransport.Text(row, "lastname"),
        DataverseTransport.Text(row, "@odata.etag"));
}
