using System.Text.Json;
using Azure.Messaging.ServiceBus;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace CrmIntegrationTraining;

public sealed class QueueValidationFunction(ILogger<QueueValidationFunction> logger)
{
    [Function("ValidateTrainingQueueMessage")]
    public async Task Run(
        [ServiceBusTrigger("%TrainingQueue%", Connection = "TrainingBus",
            AutoCompleteMessages = false)]
        ServiceBusReceivedMessage message,
        ServiceBusMessageActions actions,
        CancellationToken cancellationToken)
    {
        TrainingOrder? order;
        try
        {
            order = OrderValidator.Parse(message.Body.ToString());
        }
        catch (JsonException)
        {
            logger.LogWarning("Training queue message rejected: invalid JSON contract.");
            await actions.DeadLetterMessageAsync(message,
                deadLetterReason: "InvalidTrainingJson",
                deadLetterErrorDescription: "Expected the documented synthetic training contract.",
                cancellationToken: cancellationToken);
            return;
        }

        if (OrderValidator.Validate(order).Count != 0)
        {
            logger.LogWarning("Training queue message rejected: validation failed.");
            await actions.DeadLetterMessageAsync(message,
                deadLetterReason: "InvalidTrainingOrder",
                deadLetterErrorDescription: "Synthetic identifiers and lab quantity limits are required.",
                cancellationToken: cancellationToken);
            return;
        }

        logger.LogInformation("Synthetic message validated only. Completing MessageId {MessageId}.",
            message.MessageId);
        await actions.CompleteMessageAsync(message, cancellationToken);
    }
}
