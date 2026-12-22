using Microsoft.Extensions.Logging;

namespace CrmCapstone.Patterns;

public sealed class TrainingPatternService(IRecordStore store, ILogger<TrainingPatternService> logger) : ITrainingPatternService
{
    public const string EventSource = "/northstar/training-warehouse";
    public const string EventType = "Northstar.Training.OrderAccepted.v1";

    public static void Validate(ReservationInput input)
    {
        if (input.OperationId == Guid.Empty || input.OrderName?.StartsWith("TRAINING-", StringComparison.Ordinal) != true
            || input.OrderName.Length > 100)
            throw new LabException("InvalidTrainingReservation", 400, "A GUID operation and TRAINING- order name are required.");
    }

    public async Task<ReservationResult> ReserveAsync(ReservationInput input, CancellationToken ct)
    {
        Validate(input);
        var proposed = new ReservationResult(input.OperationId, input.OrderName, "Reserved");
        await store.TryAddAsync("pattern-reservations", input.OperationId, proposed, ct);
        var stored = await store.GetAsync<ReservationResult>("pattern-reservations", input.OperationId, ct)
            ?? throw new InvalidDataException("The reservation could not be read after persistence.");
        if (stored.Value.OrderName != input.OrderName)
            throw new LabException("ReservationIdentityConflict", 409, "The operation already belongs to another training order.");
        logger.LogInformation("Training reservation operation {BusinessOperationId}; state {State}.", input.OperationId, stored.Value.State);
        return stored.Value;
    }

    public async Task<ReservationResult> ReleaseAsync(ReservationInput input, CancellationToken ct)
    {
        Validate(input);
        var stored = await store.GetAsync<ReservationResult>("pattern-reservations", input.OperationId, ct)
            ?? throw new LabException("ReservationNotFound", 404, "The training reservation was not found.");
        if (stored.Value.OrderName != input.OrderName)
            throw new LabException("ReservationIdentityConflict", 409, "The order does not match the stored operation.");
        if (stored.Value.State == "Released") return stored.Value;
        var released = stored.Value with { State = "Released" };
        if (!await store.TryReplaceAsync("pattern-reservations", input.OperationId, released, stored.Version, ct))
            throw new LabException("ReservationVersionConflict", 409, "Another process changed this reservation.");
        logger.LogInformation("Training release operation {BusinessOperationId}.", input.OperationId);
        return released;
    }

    public async Task<bool> RecordEventAsync(Guid eventId, string source, AcceptedTrainingEvent data, CancellationToken ct)
    {
        if (eventId == Guid.Empty || source != EventSource)
            throw new LabException("InvalidTrainingEvent", 400, "The approved training source and GUID event ID are required.");
        Validate(new ReservationInput(data.OperationId, data.OrderName, false));
        var receipt = new GridReceipt(eventId, source, data);
        var added = await store.TryAddAsync("pattern-grid-receipts", eventId, receipt, ct);
        var stored = await store.GetAsync<GridReceipt>("pattern-grid-receipts", eventId, ct)
            ?? throw new InvalidDataException("The event receipt was not persisted.");
        if (stored.Value != receipt)
            throw new LabException("EventIdentityConflict", 409, "The same event identity was reused with different data.");
        logger.LogInformation("Training event {EventId}; operation {BusinessOperationId}; new receipt {Created}.",
            eventId, data.OperationId, added);
        return added;
    }

    public async Task RecordObservationAsync(string consumerGroup, string partition, ScannerObservation data, CancellationToken ct)
    {
        if (!consumerGroup.StartsWith("training-", StringComparison.Ordinal) || partition.Length is < 1 or > 10
            || partition.Any(character => !char.IsAsciiDigit(character))
            || data.EventId == Guid.Empty || data.DeviceId?.StartsWith("TRAINING-", StringComparison.Ordinal) != true
            || data.DeviceId.Length > 100 || data.ObservedAt == default)
            throw new LabException("InvalidTrainingObservation", 400, "Use the documented synthetic scanner and training consumer-group contract.");
        var key = $"pattern-stream-{consumerGroup}-{partition}";
        await store.TryAddAsync(key, data.EventId, data, ct);
        var stored = await store.GetAsync<ScannerObservation>(key, data.EventId, ct)
            ?? throw new InvalidDataException("The observation was not persisted.");
        if (stored.Value != data)
            throw new LabException("ObservationIdentityConflict", 409, "An event ID has conflicting observation data.");
    }
}
