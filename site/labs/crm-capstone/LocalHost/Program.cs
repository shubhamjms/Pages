using System.Text.Json.Serialization;
using Azure.Identity;
using CrmCapstone;
using CrmCapstone.LocalHost;
using CrmCapstone.LocalHost.Middleware;

if (args is ["--self-test"])
{
    await LabChecks.RunAsync();
    return;
}

var builder = WebApplication.CreateBuilder(args.FirstOrDefault() == "--crm-contacts" ? [] : args);
if (args.FirstOrDefault() == "--crm-contacts")
{
    try { await ContactWorkshopCommands.RunAsync(args[1..], builder.Configuration, CancellationToken.None); }
    catch (LabException error)
    {
        Console.Error.WriteLine($"Contact workshop stopped: {error.Code}. {error.SafeDetail}");
        Environment.ExitCode = 1;
    }
    catch (UpstreamException error)
    {
        Console.Error.WriteLine($"Contact workshop stopped: {error.Resource} HTTP {error.Status}. Inspect the target identity and permitted operation.");
        Environment.ExitCode = 1;
    }
    return;
}
var settings = new LabSettings(builder.Configuration);
var listen = new Uri(builder.Configuration["Lab:ListenUrl"] ?? "http://127.0.0.1:5088");
if (!listen.IsLoopback || listen.Scheme != "http" || listen.AbsolutePath != "/"
    || listen.UserInfo.Length != 0 || listen.Query.Length != 0 || listen.Fragment.Length != 0)
    throw new InvalidOperationException("The unauthenticated training host must bind to an HTTP loopback root.");
builder.WebHost.UseUrls(listen.GetLeftPart(UriPartial.Authority));
var store = new SqliteRecordStore(builder.Configuration["Lab:DataFile"]
    ?? Path.Combine(AppContext.BaseDirectory, "data", "training-capstone.db"));
await store.InitializeAsync(CancellationToken.None);
builder.Services.AddSingleton<IRecordStore>(store);
builder.Services.AddSingleton(settings);
builder.Services.AddSingleton(TimeProvider.System);
builder.Services.AddHttpClient("Warehouse", client => client.Timeout = TimeSpan.FromSeconds(15))
    .ConfigurePrimaryHttpMessageHandler(() => new HttpClientHandler { AllowAutoRedirect = false });
builder.Services.AddHttpClient("Dataverse", client => client.Timeout = TimeSpan.FromSeconds(15))
    .ConfigurePrimaryHttpMessageHandler(() => new HttpClientHandler { AllowAutoRedirect = false });
builder.Services.AddSingleton<ICrmOrders>(provider =>
{
    if (!settings.Sandbox) return new LocalCrmOrders(store, provider.GetRequiredService<ILogger<LocalCrmOrders>>());
    settings.ConfirmSandbox(writes: false);
    var transport = new DataverseTransport(provider.GetRequiredService<IHttpClientFactory>().CreateClient("Dataverse"),
        new DefaultAzureCredential(new DefaultAzureCredentialOptions { ExcludeInteractiveBrowserCredential = true }), settings);
    return new DataverseOrdersClient(transport, settings);
});
builder.Services.AddSingleton<IWarehouseClient>(provider => new HttpWarehouseClient(
    provider.GetRequiredService<IHttpClientFactory>().CreateClient("Warehouse"),
    settings.WarehouseRoot(local: true, listen), key: null));
builder.Services.AddSingleton<IWarehouseService, MockWarehouseService>();
builder.Services.AddSingleton<IIntegrationService, IntegrationService>();
builder.Services.AddExceptionHandler<ApiExceptionHandler>();
builder.Services.AddProblemDetails();
builder.Services.AddValidation();
builder.Services.AddOpenApi();
builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.PropertyNameCaseInsensitive = false;
    options.SerializerOptions.NumberHandling = JsonNumberHandling.Strict;
    options.SerializerOptions.AllowDuplicateProperties = false;
    options.SerializerOptions.UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow;
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());
});
var app = builder.Build();
app.UseExceptionHandler();
app.UseStatusCodePages();
app.Use(async (context, next) =>
{
    if (context.Connection.RemoteIpAddress is not { } remote || !System.Net.IPAddress.IsLoopback(remote))
        throw new LabException("LoopbackOnly", 403, "This training host accepts local clients only.");
    var origin = context.Request.Headers.Origin.ToString();
    if (origin.Length != 0 && origin != listen.GetLeftPart(UriPartial.Authority))
        throw new LabException("CrossOriginDenied", 403, "Cross-origin browser requests are not allowed for the training host.");
    await next(context);
});
if (app.Environment.IsDevelopment()) app.MapOpenApi();
if (app.Services.GetRequiredService<ICrmOrders>() is LocalCrmOrders local)
    await local.SeedAsync(CancellationToken.None);
app.MapIntegration();
app.MapWarehouse();
app.Logger.LogInformation("Training host mode {Mode}. Binding is loopback-only. No Azure resource is created.",
    settings.Sandbox ? "ExplicitDataverseSandbox" : "LocalMocks");
await app.RunAsync();
