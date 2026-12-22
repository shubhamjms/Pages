using Azure.Core;
using Azure.Data.Tables;
using Azure.Identity;
using Azure.Messaging.ServiceBus;
using CrmCapstone;
using CrmCapstone.Functions;
using Microsoft.Azure.Functions.Worker.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;

var builder = FunctionsApplication.CreateBuilder(args);
var settings = new LabSettings(builder.Configuration);
settings.ConfirmSandbox(writes: true);
builder.Services.AddSingleton(settings);
builder.Services.AddSingleton(TimeProvider.System);
builder.Services.AddSingleton<TokenCredential>(_ => builder.Environment.IsDevelopment()
    ? new DefaultAzureCredential(new DefaultAzureCredentialOptions { ExcludeInteractiveBrowserCredential = true })
    : new ManagedIdentityCredential());
builder.Services.AddHttpClient("Dataverse", client => client.Timeout = TimeSpan.FromSeconds(15))
    .ConfigurePrimaryHttpMessageHandler(() => new HttpClientHandler { AllowAutoRedirect = false });
builder.Services.AddHttpClient("Warehouse", client => client.Timeout = TimeSpan.FromSeconds(15))
    .ConfigurePrimaryHttpMessageHandler(() => new HttpClientHandler { AllowAutoRedirect = false });
builder.Services.AddSingleton<IRecordStore>(provider => new AzureTableRecordStore(new TableClient(
    settings.HttpsRoot("OperationStorageUrl"), settings.Required("OperationTable"),
    provider.GetRequiredService<TokenCredential>())));
builder.Services.AddSingleton<ICrmOrders>(provider => new DataverseOrdersClient(new DataverseTransport(
    provider.GetRequiredService<IHttpClientFactory>().CreateClient("Dataverse"),
    provider.GetRequiredService<TokenCredential>(), settings), settings));
builder.Services.AddSingleton<IWarehouseService, MockWarehouseService>();
builder.Services.AddSingleton<IWarehouseClient>(provider => new HttpWarehouseClient(
    provider.GetRequiredService<IHttpClientFactory>().CreateClient("Warehouse"),
    settings.WarehouseRoot(local: false), settings.WarehouseKey(local: false)));
builder.Services.AddSingleton<IIntegrationService, IntegrationService>();
builder.Services.AddSingleton(provider => new ServiceBusClient(
    settings.Required("DispatchNamespace"), provider.GetRequiredService<TokenCredential>()));
builder.Services.AddSingleton<DispatchSender>();
await builder.Build().RunAsync();
