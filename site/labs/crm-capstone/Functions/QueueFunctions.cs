using System.Text.Json;
using Azure.Messaging.ServiceBus;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace CrmCapstone.Functions;

public sealed class QueueFunctions(
    IIntegrationService integration, DispatchSender sender, LabSettings settings, ILogger<QueueFunctions> logger)
{
    [Function("CaptureNativeCrmMessage")]
    public async Task Capture(
        [ServiceBusTrigger("%NativeContextQueue%", Connection = "NativeBus", AutoCompleteMessages = false)]
        ServiceBusReceivedMessage message, ServiceBusMessageActions actions, CancellationToken ct)
    {
        ContextResponse context;
        try
        {
            context = ExecutionContextDecoder.Decode(message.Body.ToString(), settings.OperationColumn,
                message.ApplicationProperties.ContainsKey("MessageMaxSizeExceeded"));
        }
        catch (LabException error)
        {
            logger.LogWarning("Native CRM message rejected: {Category}.", error.Code);
            await actions.DeadLetterMessageAsync(message, deadLetterReason: error.Code, cancellationToken: ct);
            return;
        }
        catch (JsonException)
        {
            logger.LogWarning("Native CRM message rejected: InvalidJsonContext.");
            await actions.DeadLetterMessageAsync(message, deadLetterReason: "InvalidJsonContext", cancellationToken: ct);
            return;
        }
        if (context.Intent is { } intent)
        {
            await integration.AcceptAsync(intent, ct);
            await sender.SendAsync(intent, ct);
        }
        else logger.LogInformation("Native CRM event has no new submission operation.");
        await actions.CompleteMessageAsync(message, ct);
    }

    [Function("ProcessCrmOperation")]
    public async Task Process(
        [ServiceBusTrigger("%DispatchQueue%", Connection = "DispatchBus", AutoCompleteMessages = false)]
        ServiceBusReceivedMessage message, ServiceBusMessageActions actions, CancellationToken ct)
    {
        DispatchEnvelope envelope;
        try
        {
            envelope = JsonSerializer.Deserialize<DispatchEnvelope>(message.Body.ToString(), LabJson.Options)
                ?? throw new LabException("InvalidDispatch", 400, "Dispatch cannot be null.");
            if (envelope.ContractVersion != "crm-capstone-v1")
                throw new LabException("InvalidDispatchVersion", 400, "Unsupported dispatch contract.");
            LabRules.Intent(new IntegrationIntent(envelope.OperationId, envelope.OrderId, envelope.CorrelationId));
        }
        catch (LabException error)
        {
            logger.LogWarning("Dispatch rejected: {Category}.", error.Code);
            await actions.DeadLetterMessageAsync(message, deadLetterReason: error.Code, cancellationToken: ct);
            return;
        }
        catch (JsonException)
        {
            logger.LogWarning("Dispatch rejected: InvalidDispatchJson.");
            await actions.DeadLetterMessageAsync(message, deadLetterReason: "InvalidDispatchJson", cancellationToken: ct);
            return;
        }
        var current = await integration.GetAsync(envelope.OperationId, ct);
        if (current is null || current.OrderId != envelope.OrderId)
        {
            logger.LogWarning("Dispatch identity does not match a captured operation.");
            await actions.DeadLetterMessageAsync(message, deadLetterReason: "UncapturedOrMismatchedOperation", cancellationToken: ct);
            return;
        }
        var result = await integration.ProcessAsync(envelope.OperationId, simulateFailure: false, ct);
        if (result.State == IntegrationState.NeedsReview)
        {
            await actions.DeadLetterMessageAsync(message, deadLetterReason: result.ErrorCategory ?? "NeedsReview", cancellationToken: ct);
            return;
        }
        if (result.State is not (IntegrationState.Completed or IntegrationState.Rejected))
            throw new LabException("OperationNotCompleted", 503, "Retain/redeliver work that has not reached a terminal business outcome.");
        await actions.CompleteMessageAsync(message, ct);
    }

    [Function("ReconcilePendingCrmOrders")]
    public async Task Reconcile([TimerTrigger("0 */5 * * * *")] TimerInfo timer, CancellationToken ct)
    {
        var intents = await integration.ReconcileAsync(ct);
        var dispatched = 0;
        foreach (var intent in intents)
        {
            var state = await integration.GetAsync(intent.OperationId, ct);
            if (state?.State is IntegrationState.Completed or IntegrationState.Rejected or IntegrationState.NeedsReview)
                continue;
            await sender.SendAsync(intent, ct);
            dispatched++;
        }
        logger.LogInformation("Reconciliation dispatched {Count} intents; IsPastDue {IsPastDue}.", dispatched, timer.IsPastDue);
    }
}
