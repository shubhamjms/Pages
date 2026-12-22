using System.Text.Json;

namespace CrmCapstone;

public sealed class DataverseOrdersClient(DataverseTransport transport, LabSettings settings) : ICrmOrders
{
    public async Task<CrmOrderResponse> GetAsync(Guid id, CancellationToken ct)
    {
        using var page = await transport.GetAsync(
            $"salesorders({id:D})?$select=name,ordernumber,_customerid_value,_transactioncurrencyid_value,{settings.OperationColumn},{settings.StateColumn},{settings.ExternalIdColumn}", ct);
        var row = page.RootElement;
        var name = DataverseTransport.Text(row, "name");
        if (!name.StartsWith("TRAINING-", StringComparison.Ordinal))
            throw new LabException("NotATrainingOrder", 403, "The selected source order is not explicitly named TRAINING-.");
        using var currency = await transport.GetAsync(
            $"transactioncurrencies({DataverseTransport.Id(row, "_transactioncurrencyid_value"):D})?$select=isocurrencycode", ct);
        var detailRows = await transport.PagesAsync(
            $"salesorderdetails?$select=salesorderdetailid,quantity,priceperunit,_productid_value&$filter=_salesorderid_value eq {id:D}", ct);
        var lines = detailRows.Select(line => new OrderLine(DataverseTransport.Id(line, "_productid_value"),
            Number(line, "quantity"), Number(line, "priceperunit"))).OrderBy(line => line.ProductId).ToArray();
        Guid? operation = null;
        if (row.TryGetProperty(settings.OperationColumn, out var op) && op.ValueKind != JsonValueKind.Null)
        {
            if (!Guid.TryParse(op.GetString(), out var parsed) || parsed == Guid.Empty)
                throw new LabException("InvalidSourceOperation", 409, "The source operation column is not a valid GUID string.");
            operation = parsed;
        }
        var result = new CrmOrderResponse(id, name, DataverseTransport.Text(row, "ordernumber"),
            DataverseTransport.Id(row, "_customerid_value"),
            DataverseTransport.Text(currency.RootElement, "isocurrencycode"), lines,
            DataverseTransport.Text(row, "@odata.etag"), operation,
            OptionalText(row, settings.StateColumn) ?? "Ready", OptionalText(row, settings.ExternalIdColumn));
        LabRules.TrainingOrder(result);
        return result;
    }

    public async Task SubmitAsync(Guid id, Guid operationId, string expectedVersion, CancellationToken ct)
    {
        settings.ConfirmSandbox(writes: true);
        var order = await GetAsync(id, ct);
        if (order.OperationId == operationId) return;
        if (order.Version != expectedVersion || order.IntegrationState == "Pending")
            throw new LabException("StaleOrPendingOrder", 409, "Use the current ETag and resolve an existing pending operation first.");
        using var response = await transport.SendAsync(HttpMethod.Patch, $"salesorders({id:D})",
            new Dictionary<string, object?>
            {
                [settings.OperationColumn] = operationId.ToString("D"),
                [settings.StateColumn] = "Pending",
                [settings.ExternalIdColumn] = null
            }, expectedVersion, ct);
    }

    public async Task WriteOutcomeAsync(Guid id, Guid operationId, string outcome, string? externalId, CancellationToken ct)
    {
        settings.ConfirmSandbox(writes: true);
        var order = await GetAsync(id, ct);
        if (order.OperationId != operationId)
            throw new LabException("NewerIntentExists", 409, "This result must not overwrite a newer CRM submission.");
        using var response = await transport.SendAsync(HttpMethod.Patch, $"salesorders({id:D})",
            new Dictionary<string, object?>
            {
                [settings.StateColumn] = outcome,
                [settings.ExternalIdColumn] = externalId
            }, order.Version, ct);
    }

    public async Task<IReadOnlyList<IntegrationIntent>> PendingAsync(CancellationToken ct)
    {
        var rows = await transport.PagesAsync(
            $"salesorders?$select=salesorderid,{settings.OperationColumn}&$filter=startswith(name,'TRAINING-') and {settings.StateColumn} eq 'Pending' and {settings.OperationColumn} ne null", ct);
        return rows.Select(row => new IntegrationIntent(DataverseTransport.Id(row, settings.OperationColumn),
            DataverseTransport.Id(row, "salesorderid"), Guid.NewGuid())).ToArray();
    }

    private static decimal Number(JsonElement row, string property) =>
        row.TryGetProperty(property, out var value) && value.TryGetDecimal(out var result)
            ? result : throw new UpstreamException("DataverseNumericColumn", 502);

    private static string? OptionalText(JsonElement row, string property) =>
        row.TryGetProperty(property, out var value) && value.ValueKind != JsonValueKind.Null
            ? value.GetString() : null;
}
