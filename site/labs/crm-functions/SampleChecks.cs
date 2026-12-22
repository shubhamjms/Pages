using System.Text.Json;

namespace CrmIntegrationTraining;

public static class SampleChecks
{
    public static void Run()
    {
        const string valid = """{"orderNumber":"TRAINING-1001","customerNumber":"TRAINING-C104","quantity":2}""";
        var order = OrderValidator.Parse(valid);
        Check(OrderValidator.Validate(order).Count == 0, "valid synthetic order");
        Check(OrderValidator.Validate(null).Count != 0, "null rejected");
        Check(OrderValidator.Validate(order! with { OrderNumber = "REAL-1001" }).Count != 0, "non-training order rejected");
        Check(OrderValidator.Validate(order! with { CustomerNumber = null }).Count != 0, "customer required");
        Check(OrderValidator.Validate(order! with { Quantity = 0 }).Count != 0, "zero rejected");
        Check(OrderValidator.Validate(order! with { Quantity = 11 }).Count != 0, "lab upper bound enforced");
        Check(ThrowsJson("""{"orderNumber":"TRAINING-1","unknown":true}"""), "unknown member rejected");
        Check(ThrowsJson("{"), "malformed JSON rejected");
        var message = TrainingQueueSender.CreateMessage("TRAINING-SUB-1001-01");
        Check(message.MessageId == "TRAINING-SUB-1001-01", "operation ID preserved in MessageId");
        Check(message.CorrelationId == "TRAINING-TRACE-1001", "correlation preserved");
        Check(message.ContentType == "application/json", "message content type");
        Check(OrderValidator.Validate(OrderValidator.Parse(message.Body.ToString())).Count == 0,
            "sender body matches training consumer");
        Check(RejectsNonTrainingOperation(), "non-training message ID rejected");
        Console.WriteLine("13 local checks passed: 8 validation and 5 message-contract checks. No Azure service was contacted.");
    }

    private static bool RejectsNonTrainingOperation()
    {
        try { TrainingQueueSender.CreateMessage("REAL-1001"); }
        catch (ArgumentException) { return true; }
        return false;
    }

    private static bool ThrowsJson(string json)
    {
        try { OrderValidator.Parse(json); }
        catch (JsonException) { return true; }
        return false;
    }

    private static void Check(bool condition, string name)
    {
        if (!condition) throw new InvalidOperationException($"Training check failed: {name}");
    }
}
