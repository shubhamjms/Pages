using System.ComponentModel.DataAnnotations;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace CrmCapstone;

public enum IntegrationState { Pending, Processing, RetryPending, NeedsReview, Completed, Rejected }
public enum ContextKind { Intent, NoBusinessChange }

/// <summary>One synthetic order line used by the sandbox integration.</summary>
public sealed record OrderLine(Guid ProductId, decimal Quantity, decimal UnitPrice);

/// <summary>A CRM order snapshot, including the version required for conditional changes.</summary>
public sealed record CrmOrderResponse(
    Guid OrderId, string Name, string OrderNumber, Guid CustomerId, string Currency,
    IReadOnlyList<OrderLine> Lines, string Version, Guid? OperationId,
    string IntegrationState, string? ExternalOrderId);

/// <summary>Creates a durable submission intent on an approved training order.</summary>
public sealed record CreateSubmissionRequest
{
    [Required] public required Guid OperationId { get; init; }
    [Required, MaxLength(120)] public required string ExpectedVersion { get; init; }
}

/// <summary>Controls an explicitly permitted local failure exercise.</summary>
public sealed record ProcessOperationRequest
{
    public bool SimulateAfterAcceptFailure { get; init; }
}

/// <summary>The frozen, idempotent request sent to the mock warehouse.</summary>
public sealed record CreateWarehouseOrderRequest
{
    [Required] public required Guid OperationId { get; init; }
    [Required] public required Guid CrmOrderId { get; init; }
    [Required, MaxLength(120)] public required string OrderNumber { get; init; }
    [Required] public required Guid CustomerId { get; init; }
    [Required, RegularExpression("[A-Z]{3}")] public required string Currency { get; init; }
    [Required, MinLength(1), MaxLength(5)] public required OrderLine[] Lines { get; init; }
    public required DateTimeOffset RequestedAt { get; init; }
}

/// <summary>The mock warehouse's persisted acceptance result.</summary>
public sealed record WarehouseOrderResponse(Guid OperationId, Guid CrmOrderId, string ExternalOrderId, DateTimeOffset AcceptedAt);

/// <summary>A safe operation-status projection without credentials or stored source payloads.</summary>
public sealed record OperationResponse(
    Guid OperationId, Guid OrderId, IntegrationState State, int Attempts,
    string? ExternalOrderId, string? ErrorCategory, DateTimeOffset UpdatedAt);

/// <summary>A reconciliation result reports capture, not downstream business completion.</summary>
public sealed record ReconciliationResponse(int Captured, string Outcome);

/// <summary>A decoded event either supplies a durable intent or explicitly has no new business change.</summary>
public sealed record ContextResponse(ContextKind Kind, IntegrationIntent? Intent, string Explanation);

public sealed record IntegrationIntent(Guid OperationId, Guid OrderId, Guid CorrelationId);
public sealed record DispatchEnvelope(string ContractVersion, Guid OperationId, Guid OrderId, Guid CorrelationId);
public sealed record WarehouseAcceptance(WarehouseOrderResponse Result, bool Created);
public sealed record WarehouseRecord(string Fingerprint, WarehouseOrderResponse Result);
public sealed record Versioned<T>(T Value, string Version) where T : class;
public sealed record OperationDocument(
    IntegrationIntent Intent, IntegrationState State, int Attempts,
    string? LeaseOwner, DateTimeOffset? LeaseUntil,
    CreateWarehouseOrderRequest? Request, string? ExternalOrderId,
    string? RejectionCode, string? LastError,
    DateTimeOffset CreatedAt, DateTimeOffset UpdatedAt);

public static class LabJson
{
    public static readonly JsonSerializerOptions Options = new(JsonSerializerDefaults.Web)
    {
        PropertyNameCaseInsensitive = false,
        Converters = { new JsonStringEnumConverter() }
    };

    public static string Write<T>(T value) => JsonSerializer.Serialize(value, Options);
    public static T Read<T>(string value) where T : class =>
        JsonSerializer.Deserialize<T>(value, Options)
        ?? throw new InvalidDataException("A stored lab document is null.");
}

public sealed class LabException(string code, int status, string safeDetail) : Exception(safeDetail)
{
    public string Code { get; } = code;
    public int Status { get; } = status;
    public string SafeDetail { get; } = safeDetail;
}

public sealed class UpstreamException(string resource, int status) : Exception($"{resource} returned HTTP {status}.")
{
    public string Resource { get; } = resource;
    public int Status { get; } = status;
}

public interface IRecordStore
{
    Task<Versioned<T>?> GetAsync<T>(string partition, Guid id, CancellationToken ct) where T : class;
    Task<bool> TryAddAsync<T>(string partition, Guid id, T value, CancellationToken ct) where T : class;
    Task<bool> TryReplaceAsync<T>(string partition, Guid id, T value, string version, CancellationToken ct) where T : class;
    Task<IReadOnlyList<T>> ListAsync<T>(string partition, CancellationToken ct) where T : class;
}

public interface ICrmOrders
{
    Task<CrmOrderResponse> GetAsync(Guid id, CancellationToken ct);
    Task SubmitAsync(Guid id, Guid operationId, string expectedVersion, CancellationToken ct);
    Task WriteOutcomeAsync(Guid id, Guid operationId, string outcome, string? externalId, CancellationToken ct);
    Task<IReadOnlyList<IntegrationIntent>> PendingAsync(CancellationToken ct);
}

public interface IWarehouseClient
{
    Task<WarehouseOrderResponse> SubmitAsync(CreateWarehouseOrderRequest request, bool simulateFailure, CancellationToken ct);
}

public interface IWarehouseService
{
    Task<WarehouseAcceptance> AcceptAsync(CreateWarehouseOrderRequest request, CancellationToken ct);
    Task<WarehouseOrderResponse?> GetAsync(Guid operationId, CancellationToken ct);
}

public interface IIntegrationService
{
    Task<CrmOrderResponse> GetOrderAsync(Guid id, CancellationToken ct);
    Task<OperationResponse> SubmitAsync(Guid id, CreateSubmissionRequest request, CancellationToken ct);
    Task<OperationResponse> AcceptAsync(IntegrationIntent intent, CancellationToken ct);
    Task<OperationResponse?> GetAsync(Guid id, CancellationToken ct);
    Task<OperationResponse> ProcessAsync(Guid id, bool simulateFailure, CancellationToken ct);
    Task<IReadOnlyList<IntegrationIntent>> ReconcileAsync(CancellationToken ct);
}
