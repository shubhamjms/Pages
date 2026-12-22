using System.Text.RegularExpressions;
using Microsoft.Extensions.Configuration;

namespace CrmCapstone;

public sealed class LabSettings(IConfiguration configuration)
{
    public bool Sandbox => configuration["Lab:Mode"] switch
    {
        null or "Local" => false,
        "Sandbox" => true,
        _ => throw new LabException("InvalidConfiguration", 503, "Lab:Mode must be Local or Sandbox.")
    };
    public bool AllowFailures => bool.TryParse(configuration["Lab:AllowFailureInjection"], out var enabled) && enabled;
    public string OperationColumn => Column("OperationColumn", "learn_integrationoperationid");
    public string StateColumn => Column("StateColumn", "learn_integrationstate");
    public string ExternalIdColumn => Column("ExternalIdColumn", "learn_externalorderid");

    public string Required(string name)
    {
        var value = configuration[$"Lab:{name}"];
        return !string.IsNullOrWhiteSpace(value)
            ? value : throw new LabException("MissingConfiguration", 503, $"Configure the Lab:{name} setting.");
    }

    public Uri HttpsRoot(string name)
    {
        if (Uri.TryCreate(Required(name), UriKind.Absolute, out var uri)
            && uri.Scheme == "https" && uri.AbsolutePath == "/"
            && uri.Query.Length == 0 && uri.Fragment.Length == 0 && uri.UserInfo.Length == 0)
            return uri;
        throw new LabException("InvalidConfiguration", 503, $"Lab:{name} must be an HTTPS resource root.");
    }

    public Uri WarehouseRoot(bool local, Uri? localRoot = null)
    {
        if (local && localRoot is { IsLoopback: true }) return new Uri(localRoot, "api/mock-warehouse/");
        var uri = HttpsRoot("WarehouseUrl");
        return new Uri(uri, "api/mock-warehouse/");
    }

    public string? WarehouseKey(bool local)
    {
        if (local) return null;
        var key = Required("WarehouseKey");
        if (key.StartsWith("@Microsoft.KeyVault(", StringComparison.Ordinal))
            throw new LabException("UnresolvedSecretReference", 503, "Resolve the warehouse key reference before starting the lab.");
        return key;
    }

    public void ConfirmSandbox(bool writes)
    {
        if (!Sandbox || configuration["Lab:SandboxConfirmation"] != "I-CONFIRM-THIS-IS-A-SANDBOX")
            throw new LabException("SandboxNotConfirmed", 403, "Real Dataverse access requires explicit sandbox confirmation.");
        if (writes && !string.Equals(configuration["Lab:AllowWrites"], "true", StringComparison.OrdinalIgnoreCase))
            throw new LabException("WritesNotEnabled", 403, "Dataverse writes are disabled for this lab.");
    }

    private string Column(string setting, string fallback)
    {
        var value = configuration[$"Lab:{setting}"] ?? fallback;
        if (!Regex.IsMatch(value, @"\A[a-z][a-z0-9]*_[a-z][a-z0-9_]{1,80}\z",
            RegexOptions.CultureInvariant, TimeSpan.FromSeconds(1)))
            throw new LabException("InvalidColumnMapping", 503, $"Configure a logical custom column name for Lab:{setting}.");
        return value;
    }
}

public static class LabRules
{
    public static void Intent(IntegrationIntent intent)
    {
        if (intent.OperationId == Guid.Empty || intent.OrderId == Guid.Empty || intent.CorrelationId == Guid.Empty)
            throw new LabException("InvalidIntent", 400, "Operation, order, and correlation identifiers must be nonempty GUIDs.");
    }

    public static void TrainingOrder(CrmOrderResponse order)
    {
        if (order.Name?.StartsWith("TRAINING-", StringComparison.Ordinal) != true)
            throw new LabException("NotATrainingOrder", 403, "Only explicitly named TRAINING- orders are permitted.");
        if (order.OrderId == Guid.Empty || order.CustomerId == Guid.Empty || order.Currency is null || order.Lines is null
            || !Regex.IsMatch(order.Currency, @"\A[A-Z]{3}\z", RegexOptions.CultureInvariant, TimeSpan.FromSeconds(1))
            || order.Lines.Count is < 1 or > 5
            || order.Lines.Any(line => line is null || line.ProductId == Guid.Empty || line.Quantity is <= 0 or > 10 || line.UnitPrice < 0))
            throw new LabException("InvalidTrainingOrder", 400, "The order must satisfy the documented sandbox line, identity, and currency rules.");
    }

    public static void Warehouse(CreateWarehouseOrderRequest request)
    {
        if (request.OrderNumber?.StartsWith("TRAINING-", StringComparison.Ordinal) != true
            || request.OperationId == Guid.Empty || request.CrmOrderId == Guid.Empty
            || request.CustomerId == Guid.Empty || request.RequestedAt == default || request.Currency is null || request.Lines is null
            || !Regex.IsMatch(request.Currency, @"\A[A-Z]{3}\z", RegexOptions.CultureInvariant, TimeSpan.FromSeconds(1))
            || request.Lines.Length is < 1 or > 5
            || request.Lines.Any(line => line is null || line.ProductId == Guid.Empty || line.Quantity is <= 0 or > 10 || line.UnitPrice < 0))
            throw new LabException("InvalidWarehouseContract", 400, "Only the documented synthetic warehouse contract is permitted.");
    }
}
