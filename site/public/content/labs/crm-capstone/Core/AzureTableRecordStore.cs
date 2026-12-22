using Azure;
using Azure.Data.Tables;

namespace CrmCapstone;

public sealed class AzureTableRecordStore(TableClient table) : IRecordStore
{
    public async Task<Versioned<T>?> GetAsync<T>(string partition, Guid id, CancellationToken ct) where T : class
    {
        var result = await table.GetEntityIfExistsAsync<TableEntity>(partition, id.ToString("D"), cancellationToken: ct);
        if (!result.HasValue) return null;
        var entity = result.Value ?? throw new InvalidDataException("The Azure Table response has no entity.");
        var json = entity.GetString("Document")
            ?? throw new InvalidDataException("The Azure Table record has no Document.");
        return new Versioned<T>(LabJson.Read<T>(json), entity.ETag.ToString());
    }

    public async Task<bool> TryAddAsync<T>(string partition, Guid id, T value, CancellationToken ct) where T : class
    {
        try
        {
            await table.AddEntityAsync(Entity(partition, id, value), ct);
            return true;
        }
        catch (RequestFailedException error) when (error.Status == 409) { return false; }
    }

    public async Task<bool> TryReplaceAsync<T>(string partition, Guid id, T value, string version, CancellationToken ct) where T : class
    {
        try
        {
            await table.UpdateEntityAsync(Entity(partition, id, value), new ETag(version), TableUpdateMode.Replace, ct);
            return true;
        }
        catch (RequestFailedException error) when (error.Status is 404 or 412) { return false; }
    }

    public async Task<IReadOnlyList<T>> ListAsync<T>(string partition, CancellationToken ct) where T : class
    {
        List<T> result = [];
        await foreach (var entity in table.QueryAsync<TableEntity>(
            TableClient.CreateQueryFilter($"PartitionKey eq {partition}"), maxPerPage: 25, cancellationToken: ct))
        {
            result.Add(LabJson.Read<T>(entity.GetString("Document")
                ?? throw new InvalidDataException("The Azure Table record has no Document.")));
            if (result.Count > 100)
                throw new LabException("LabRecordLimit", 409, "The sandbox record limit is 100; use a paged production design.");
        }
        return result;
    }

    private static TableEntity Entity<T>(string partition, Guid id, T value)
    {
        var json = LabJson.Write(value);
        if (System.Text.Encoding.Unicode.GetByteCount(json) > 60_000)
            throw new LabException("LabPayloadLimit", 400, "The lab's stored payload limit was exceeded; use claim-check storage for larger documents.");
        return new TableEntity(partition, id.ToString("D")) { ["Document"] = json };
    }
}
