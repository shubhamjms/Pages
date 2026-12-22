using Azure.Core;
using Azure.Data.Tables;
using Azure.Identity;
using Azure.Storage.Blobs;
using Microsoft.Azure.Functions.Worker.Builder;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using CrmCapstone;
using CrmCapstone.Patterns;

if (args is ["--self-test"])
{
    await PatternChecks.RunAsync();
    return;
}

var streamMode = args is ["--read-training-stream", "--confirm-training"];
if (args.FirstOrDefault() == "--read-training-stream" && !streamMode)
    throw new ArgumentException("Use --read-training-stream --confirm-training only after configuring approved resources.");
var builder = FunctionsApplication.CreateBuilder(streamMode ? [] : args);
if (builder.Configuration["PatternLab:Confirmation"] != "I-CONFIRM-TRAINING-ONLY")
    throw new InvalidOperationException("The patterns host/stream reader requires explicit training confirmation. Run --self-test for offline checks.");
TokenCredential credential = builder.Environment.IsDevelopment()
    ? new DefaultAzureCredential(new DefaultAzureCredentialOptions { ExcludeInteractiveBrowserCredential = true })
    : new ManagedIdentityCredential();
IRecordStore store;
if (builder.Configuration["PatternLab:Store"] == "Sqlite" && builder.Environment.IsDevelopment())
{
    var local = new SqliteRecordStore(Path.Combine(AppContext.BaseDirectory, "data", "training-patterns.db"));
    await local.InitializeAsync(CancellationToken.None);
    store = local;
}
else if (builder.Configuration["PatternLab:Store"] == "AzureTable")
{
    var endpoint = Required("PatternLab:TableServiceUrl");
    if (!Uri.TryCreate(endpoint, UriKind.Absolute, out var uri) || uri.Scheme != "https"
        || uri.AbsolutePath != "/" || uri.Query.Length != 0 || uri.UserInfo.Length != 0 || uri.Fragment.Length != 0)
        throw new InvalidOperationException("Configure the approved HTTPS Azure Table service root.");
    var table = Required("PatternLab:TableName");
    if (!table.StartsWith("Training", StringComparison.Ordinal))
        throw new InvalidOperationException("Use a dedicated table whose name starts with Training.");
    store = new AzureTableRecordStore(new TableClient(uri, table, credential));
}
else throw new InvalidOperationException("Select Sqlite for development only or AzureTable for approved distributed training.");

builder.Services.AddSingleton(store);
builder.Services.AddSingleton<ITrainingPatternService, TrainingPatternService>();
builder.Services.Configure<Microsoft.Azure.Functions.Worker.WorkerOptions>(options =>
    options.Serializer = new Azure.Core.Serialization.JsonObjectSerializer(LabJson.Options));
if (streamMode)
{
    if (builder.Configuration["PatternLab:Store"] != "AzureTable")
        throw new InvalidOperationException("Cloud stream processing requires shared Azure Table receipts, not workstation-only state.");
    using var services = builder.Services.BuildServiceProvider();
    var blob = new Uri(Required("PatternLab:CheckpointContainerUrl"));
    if (blob.Scheme != "https" || blob.UserInfo.Length != 0 || blob.Query.Length != 0 || blob.Fragment.Length != 0
        || !blob.AbsolutePath.StartsWith("/training-", StringComparison.Ordinal))
        throw new InvalidOperationException("Use an HTTPS training checkpoint-container URL without embedded credentials.");
    using var stopping = new CancellationTokenSource();
    Console.CancelKeyPress += (_, eventArgs) => { eventArgs.Cancel = true; stopping.Cancel(); };
    await TrainingStreamProcessor.RunAsync(Required("PatternLab:StreamNamespace"),
        Required("PatternLab:EventHub"), Required("PatternLab:ConsumerGroup"),
        new BlobContainerClient(blob, credential), credential,
        services.GetRequiredService<ITrainingPatternService>(),
        services.GetRequiredService<ILoggerFactory>().CreateLogger("TrainingStream"), stopping.Token);
    return;
}
await builder.Build().RunAsync();

string Required(string name) =>
    !string.IsNullOrWhiteSpace(builder.Configuration[name]) ? builder.Configuration[name]!
    : throw new InvalidOperationException($"Configure {name} before enabling this training path.");
