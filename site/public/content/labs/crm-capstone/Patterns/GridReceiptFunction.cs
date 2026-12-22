using System.Text.Json;
using Azure.Messaging;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Extensions.Logging;

namespace CrmCapstone.Patterns;

public sealed class GridReceiptFunction(ITrainingPatternService service, ILogger<GridReceiptFunction> logger)
{
    public static (Guid Id, AcceptedTrainingEvent Data) Decode(CloudEvent envelope)
    {
        if (envelope.Type != TrainingPatternService.EventType || envelope.Source != TrainingPatternService.EventSource
            || !Guid.TryParse(envelope.Id, out var id) || id == Guid.Empty || envelope.Data is null
            || envelope.DataContentType != "application/json")
            throw new LabException("InvalidTrainingCloudEvent", 400, "The documented source, type, content type and GUID event ID are required.");
        var data = envelope.Data.ToObjectFromJson<AcceptedTrainingEvent>(LabJson.Options)
            ?? throw new LabException("InvalidTrainingCloudEvent", 400, "The data object is required.");
        TrainingPatternService.Validate(new ReservationInput(data.OperationId, data.OrderName, false));
        return (id, data);
    }

    [Function("RecordTrainingGridEvent")]
    public async Task Run([EventGridTrigger] CloudEvent envelope, CancellationToken ct)
    {
        try
        {
            var decoded = Decode(envelope);
            await service.RecordEventAsync(decoded.Id, envelope.Source, decoded.Data, ct);
        }
        catch (Exception error) when (error is LabException or JsonException)
        {
            logger.LogWarning("Training CloudEvent rejected with {Category}; inspect event delivery and recovery.", error.GetType().Name);
            throw;
        }
    }
}
