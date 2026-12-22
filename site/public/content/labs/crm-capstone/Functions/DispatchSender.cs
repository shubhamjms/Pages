using Azure.Messaging.ServiceBus;
using Microsoft.Extensions.Logging;

namespace CrmCapstone.Functions;

public sealed class DispatchSender(ServiceBusClient client, LabSettings settings, ILogger<DispatchSender> logger) : IAsyncDisposable
{
    private readonly ServiceBusSender _sender = client.CreateSender(settings.Required("DispatchQueue"));

    public async Task SendAsync(IntegrationIntent intent, CancellationToken ct)
    {
        var message = new ServiceBusMessage(BinaryData.FromObjectAsJson(
            new DispatchEnvelope("crm-capstone-v1", intent.OperationId, intent.OrderId, intent.CorrelationId),
            LabJson.Options))
        {
            ContentType = "application/json",
            MessageId = $"{intent.OperationId:N}-{Guid.NewGuid():N}",
            CorrelationId = intent.CorrelationId.ToString("D"),
            Subject = "CrmCapstoneDispatch"
        };
        await _sender.SendMessageAsync(message, ct);
        logger.LogInformation("Dispatched operation {OperationId}. Broker acceptance is not business completion.", intent.OperationId);
    }

    public ValueTask DisposeAsync() => _sender.DisposeAsync();
}
