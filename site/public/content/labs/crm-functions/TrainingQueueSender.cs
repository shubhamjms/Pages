using System.Text.RegularExpressions;
using Azure.Core;
using Azure.Messaging.ServiceBus;

namespace CrmIntegrationTraining;

public static class TrainingQueueSender
{
    public const string QueueName = "training-orders";

    public static ServiceBusMessage CreateMessage(string operationId)
    {
        if (!Regex.IsMatch(operationId, @"\ATRAINING-[A-Za-z0-9-]{1,60}\z",
            RegexOptions.CultureInvariant, TimeSpan.FromSeconds(1)))
            throw new ArgumentException("Use a stable TRAINING- operation ID containing letters, digits, or hyphens.", nameof(operationId));

        var order = new TrainingOrder("TRAINING-1001", "TRAINING-C104", 2);
        var message = new ServiceBusMessage(BinaryData.FromObjectAsJson(order))
        {
            MessageId = operationId,
            CorrelationId = "TRAINING-TRACE-1001",
            ContentType = "application/json",
            Subject = "TrainingOrderValidation",
            TimeToLive = TimeSpan.FromMinutes(30)
        };
        message.ApplicationProperties["contractVersion"] = "training-order-v1";
        return message;
    }

    public static async Task SendAsync(
        string fullyQualifiedNamespace,
        string operationId,
        TokenCredential credential,
        CancellationToken cancellationToken)
    {
        if (!Regex.IsMatch(fullyQualifiedNamespace,
            @"\A[a-z][a-z0-9-]{4,48}[a-z0-9]\.servicebus\.windows\.net\z",
            RegexOptions.IgnoreCase | RegexOptions.CultureInvariant, TimeSpan.FromSeconds(1)))
            throw new ArgumentException("Provide a public-Azure Service Bus namespace host, without a scheme or path.", nameof(fullyQualifiedNamespace));

        var message = CreateMessage(operationId);
        await using var client = new ServiceBusClient(fullyQualifiedNamespace, credential);
        await using var sender = client.CreateSender(QueueName);
        await sender.SendMessageAsync(message, cancellationToken);
    }
}
