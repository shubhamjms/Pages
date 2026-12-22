using System.Text.Json;

namespace CrmCapstone;

public static class ExecutionContextDecoder
{
    public static ContextResponse Decode(string json, string operationColumn, bool truncated = false)
    {
        if (truncated) throw Invalid("A truncated context must not be interpreted as a complete event.");
        using var document = JsonDocument.Parse(json);
        var root = document.RootElement;
        if (root.ValueKind != JsonValueKind.Object)
            throw Invalid("The context must be a JSON object.");
        HashSet<string> propertyNames = new(StringComparer.Ordinal);
        if (root.EnumerateObject().Any(property => !propertyNames.Add(property.Name)))
            throw Invalid("The context contains duplicate property names.");
        if (Text(root, "MessageName") != "Update" || Text(root, "PrimaryEntityName") != "salesorder"
            || Integer(root, "Stage") != 40 || Integer(root, "Mode") != 1)
            throw Invalid("This lab accepts asynchronous PostOperation salesorder Update context only.");

        var id = GuidValue(root, "PrimaryEntityId");
        var correlation = GuidValue(root, "CorrelationId");
        var input = Pairs(root, "InputParameters");
        if (!input.TryGetValue("Target", out var target)) throw Invalid("The Target input parameter is missing.");
        ValidateEntity(target, id);
        var attributes = Pairs(target, "Attributes");
        if (!attributes.ContainsKey(operationColumn))
            return new ContextResponse(ContextKind.NoBusinessChange, null, "The operation column was not included.");

        var pre = Pairs(root, "PreEntityImages");
        var post = Pairs(root, "PostEntityImages");
        if (!pre.TryGetValue("PreImage", out var before) || !post.TryGetValue("PostImage", out var after))
            throw Invalid("Configure both PreImage and PostImage aliases with the documented columns.");
        ValidateEntity(before, id);
        ValidateEntity(after, id);
        var beforeAttributes = Pairs(before, "Attributes");
        var afterAttributes = Pairs(after, "Attributes");
        if (!afterAttributes.TryGetValue("name", out var name)
            || name.ValueKind != JsonValueKind.String
            || name.GetString()?.StartsWith("TRAINING-", StringComparison.Ordinal) != true)
            throw Invalid("The PostImage must identify an explicitly named TRAINING- order.");

        var operation = AttributeGuid(afterAttributes, operationColumn, required: true)!.Value;
        var targetOperation = AttributeGuid(attributes, operationColumn, required: true);
        if (targetOperation != operation) throw Invalid("Target and PostImage operation identities disagree.");
        if (AttributeGuid(beforeAttributes, operationColumn, required: false) == operation)
            return new ContextResponse(ContextKind.NoBusinessChange, null, "The operation column was included but its value did not change.");

        return new ContextResponse(ContextKind.Intent,
            new IntegrationIntent(operation, id, correlation), "A new durable submission operation was observed.");
    }

    private static void ValidateEntity(JsonElement entity, Guid id)
    {
        if (Text(entity, "LogicalName") != "salesorder" || GuidValue(entity, "Id") != id)
            throw Invalid("An entity image or Target does not match the primary sales order.");
    }

    private static Dictionary<string, JsonElement> Pairs(JsonElement parent, string property)
    {
        if (!parent.TryGetProperty(property, out var array) || array.ValueKind != JsonValueKind.Array)
            throw Invalid($"The context must contain a {property} key/value array.");
        Dictionary<string, JsonElement> result = new(StringComparer.Ordinal);
        foreach (var item in array.EnumerateArray())
        {
            var key = Text(item, "key");
            if (!item.TryGetProperty("value", out var value) || !result.TryAdd(key, value))
                throw Invalid("A context key/value collection is malformed or has duplicate keys.");
        }
        return result;
    }

    private static Guid? AttributeGuid(Dictionary<string, JsonElement> attributes, string key, bool required)
    {
        if (!attributes.TryGetValue(key, out var value) || value.ValueKind == JsonValueKind.Null)
        {
            if (required) throw Invalid("The required text operation identifier is missing.");
            return null;
        }
        if (value.ValueKind != JsonValueKind.String || !Guid.TryParse(value.GetString(), out var id) || id == Guid.Empty)
            throw Invalid("The operation identifier must be a nonempty GUID stored as text.");
        return id;
    }

    private static string Text(JsonElement parent, string property) =>
        parent.ValueKind == JsonValueKind.Object && parent.TryGetProperty(property, out var value)
        && value.ValueKind == JsonValueKind.String && !string.IsNullOrWhiteSpace(value.GetString())
            ? value.GetString()! : throw Invalid($"The context requires a string {property}.");

    private static Guid GuidValue(JsonElement parent, string property) =>
        Guid.TryParse(Text(parent, property), out var id) && id != Guid.Empty
            ? id : throw Invalid($"The context requires a valid {property} GUID.");

    private static int Integer(JsonElement parent, string property) =>
        parent.TryGetProperty(property, out var value) && value.TryGetInt32(out var number)
            ? number : throw Invalid($"The context requires a numeric {property}.");

    private static LabException Invalid(string detail) => new("InvalidExecutionContext", 400, detail);
}
