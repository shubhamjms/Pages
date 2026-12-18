using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace CrmIntegrationTraining;

public sealed class TrainingSettings(
    IConfiguration configuration,
    ILogger<TrainingSettings> logger)
{
    public string Required(string name)
    {
        var value = configuration[name];
        if (!string.IsNullOrWhiteSpace(value)) return value;
        logger.LogError("Required training setting {Setting} is missing.", name);
        throw new InvalidOperationException($"Configure the {name} app setting.");
    }

    public Uri HttpsRoot(string name)
    {
        var value = Required(name);
        if (Uri.TryCreate(value, UriKind.Absolute, out var uri)
            && uri.Scheme == Uri.UriSchemeHttps
            && uri.AbsolutePath == "/"
            && uri.UserInfo.Length == 0
            && uri.Query.Length == 0
            && uri.Fragment.Length == 0)
            return uri;
        logger.LogError("Training setting {Setting} must be an HTTPS service root.", name);
        throw new InvalidOperationException($"Configure {name} with an HTTPS service root.");
    }
}
