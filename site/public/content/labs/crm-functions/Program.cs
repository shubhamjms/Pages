using Azure.Core;
using Azure.Identity;
using Azure.Security.KeyVault.Secrets;
using CrmIntegrationTraining;
using Microsoft.Azure.Functions.Worker.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

if (args is ["--self-test"])
{
    SampleChecks.Run();
    return;
}

if (args is ["--send-training-message", var namespaceHost, var operationId, "--confirm-training"])
{
    await TrainingQueueSender.SendAsync(namespaceHost, operationId,
        new DefaultAzureCredential(new DefaultAzureCredentialOptions
        {
            ExcludeInteractiveBrowserCredential = true
        }), CancellationToken.None);
    Console.WriteLine("Service Bus accepted the synthetic message for training-orders. No warehouse result is implied.");
    return;
}

if (args.FirstOrDefault() == "--send-training-message")
    throw new ArgumentException("Usage: --send-training-message <namespace-host> <TRAINING-operation-id> --confirm-training. This sends to an approved training-orders queue.");

var builder = FunctionsApplication.CreateBuilder(args);
builder.Services.AddSingleton<TrainingSettings>();
builder.Services.AddSingleton<TokenCredential>(_ =>
    builder.Environment.IsDevelopment()
        ? new DefaultAzureCredential(new DefaultAzureCredentialOptions
        {
            ExcludeInteractiveBrowserCredential = true
        })
        : new ManagedIdentityCredential());
builder.Services.AddHttpClient("Dataverse", client =>
    client.Timeout = TimeSpan.FromSeconds(30));
builder.Services.AddSingleton(provider => new SecretClient(
    provider.GetRequiredService<TrainingSettings>().HttpsRoot("KeyVaultUri"),
    provider.GetRequiredService<TokenCredential>()));

await builder.Build().RunAsync();
