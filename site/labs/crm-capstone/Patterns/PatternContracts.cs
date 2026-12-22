namespace CrmCapstone.Patterns;

/// <summary>Starts a reservation-only orchestration with optional synthetic review.</summary>
public sealed record ReservationInput(Guid OperationId, string OrderName, bool RequireReview);

/// <summary>A persisted synthetic reservation; it does not reserve real inventory.</summary>
public sealed record ReservationResult(Guid OperationId, string OrderName, string State);

/// <summary>Operator review must identify the same business operation.</summary>
public sealed record TrainingReview(Guid OperationId, bool Approve);

/// <summary>Final orchestration output describes only this synthetic reservation exercise.</summary>
public sealed record ReservationOutcome(Guid OperationId, string Outcome);

public sealed record AcceptedTrainingEvent(Guid OperationId, string OrderName);
public sealed record GridReceipt(Guid EventId, string Source, AcceptedTrainingEvent Data);
public sealed record ScannerObservation(Guid EventId, string DeviceId, decimal Reading, DateTimeOffset ObservedAt);

public interface ITrainingPatternService
{
    Task<ReservationResult> ReserveAsync(ReservationInput input, CancellationToken ct);
    Task<ReservationResult> ReleaseAsync(ReservationInput input, CancellationToken ct);
    Task<bool> RecordEventAsync(Guid eventId, string source, AcceptedTrainingEvent data, CancellationToken ct);
    Task RecordObservationAsync(string consumerGroup, string partition, ScannerObservation data, CancellationToken ct);
}
