using System.Text.Json;
using Azure.Identity;
using CrmCapstone;

namespace CrmCapstone.LocalHost;

public static class ContactWorkshopCommands
{
    public static async Task RunAsync(string[] args, IConfiguration configuration, CancellationToken ct)
    {
        var settings = new LabSettings(configuration);
        settings.ConfirmSandbox(writes: false);
        using var http = new HttpClient(new HttpClientHandler { AllowAutoRedirect = false })
        { Timeout = TimeSpan.FromSeconds(20) };
        var client = new DataverseContactsClient(new DataverseTransport(http,
            new DefaultAzureCredential(new DefaultAzureCredentialOptions { ExcludeInteractiveBrowserCredential = true }),
            settings), settings);
        switch (args)
        {
            case ["create", "--confirm-training-write"]:
                var created = await client.CreateAsync(ct);
                Console.WriteLine(JsonSerializer.Serialize(created, LabJson.Options));
                break;
            case ["get", var readId] when Guid.TryParse(readId, out var readGuid):
                Console.WriteLine(JsonSerializer.Serialize(await client.GetAsync(readGuid, ct), LabJson.Options));
                break;
            case ["update", var updateId, var updateVersion, "--confirm-training-write"] when Guid.TryParse(updateId, out var updateGuid):
                Console.WriteLine(JsonSerializer.Serialize(await client.UpdateAsync(updateGuid, updateVersion, ct), LabJson.Options));
                break;
            case ["delete", var deleteId, var deleteVersion, "--confirm-training-delete"] when Guid.TryParse(deleteId, out var deleteGuid):
                await client.DeleteAsync(deleteGuid, deleteVersion, ct);
                Console.WriteLine("Only the verified TRAINING-CRMAPI- contact was deleted.");
                break;
            default:
                throw new ArgumentException("Use --crm-contacts create|get|update|delete with the documented GUID, ETag, and explicit write/delete confirmation.");
        }
    }
}
