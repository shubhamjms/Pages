using System.Text.Json;
using System.Text.Json.Serialization;

namespace CrmIntegrationTraining;

public sealed record TrainingOrder(
    [property: JsonPropertyName("orderNumber")] string? OrderNumber,
    [property: JsonPropertyName("customerNumber")] string? CustomerNumber,
    [property: JsonPropertyName("quantity")] int Quantity);

public static class OrderValidator
{
    private static readonly JsonSerializerOptions Options = new()
    {
        UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow
    };

    public static TrainingOrder? Parse(string json) =>
        JsonSerializer.Deserialize<TrainingOrder>(json, Options);

    public static IReadOnlyList<string> Validate(TrainingOrder? order)
    {
        List<string> errors = [];
        if (order is null)
        {
            errors.Add("An order object is required.");
            return errors;
        }
        if (order.OrderNumber?.StartsWith("TRAINING-", StringComparison.Ordinal) != true)
            errors.Add("orderNumber must start with TRAINING-.");
        if (order.CustomerNumber?.StartsWith("TRAINING-", StringComparison.Ordinal) != true)
            errors.Add("customerNumber must start with TRAINING-.");
        if (order.Quantity is < 1 or > 10)
            errors.Add("quantity must be between 1 and 10 for this lab.");
        return errors;
    }
}
