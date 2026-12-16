using System;
using Microsoft.Xrm.Sdk;

public static class ResolveRequestCall
{
    public static OrganizationRequest Build(string apiName, string tableName,
        Guid requestId, string summary, string observedVersion)
    {
        if (string.IsNullOrWhiteSpace(apiName) || string.IsNullOrWhiteSpace(tableName) ||
            requestId == Guid.Empty)
            throw new ArgumentException("Supply the verified API, table, and request identifier.");
        return new OrganizationRequest(apiName)
        {
            ["Target"] = new EntityReference(tableName, requestId),
            ["ResolutionSummary"] = summary,
            ["ExpectedRowVersion"] = observedVersion
        };
    }
}
