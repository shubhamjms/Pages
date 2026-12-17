using System;

namespace Learning.Plugins
{
    public static class ResolutionInput
    {
        public static string NormalizeSummary(string value, int maximumLength)
        {
            if (maximumLength < 1)
                throw new ArgumentOutOfRangeException(nameof(maximumLength));
            if (string.IsNullOrWhiteSpace(value))
                throw new ArgumentException("ResolutionSummary must contain text.");
            string normalized = value.Trim();
            if (normalized.Length > maximumLength)
                throw new ArgumentException("ResolutionSummary exceeds the approved column length.");
            return normalized;
        }

        public static bool IsRowVersion(string value)
        {
            if (string.IsNullOrEmpty(value)) return false;
            foreach (char character in value)
                if (character < '0' || character > '9') return false;
            return true;
        }
    }
}
