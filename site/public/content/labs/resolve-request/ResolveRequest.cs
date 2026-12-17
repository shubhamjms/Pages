using System;
using System.ServiceModel;
using Microsoft.Crm.Sdk.Messages;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Messages;
using Microsoft.Xrm.Sdk.Query;

namespace Learning.Plugins
{
    public sealed class ResolveRequest : IPlugin
    {
#if RESOLVE_REQUEST_OFFLINE_LAB
        private const string ApiName = "lab_ResolveRequest";
        private const string TableName = "lab_servicerequest";
        private const string StageColumn = "lab_requeststage";
        private const string SummaryColumn = "lab_resolutionsummary";
        private static readonly int? InProgressValue = 20;
        private static readonly int? ResolvedValue = 30;
        private static readonly int? SummaryLimit = 200;
#else
        private const string ApiName = "REPLACE_API_UNIQUE_NAME";
        private const string TableName = "REPLACE_REQUEST_TABLE_LOGICAL_NAME";
        private const string StageColumn = "REPLACE_REQUEST_STAGE_LOGICAL_NAME";
        private const string SummaryColumn = "REPLACE_RESOLUTION_SUMMARY_LOGICAL_NAME";
        private static readonly int? InProgressValue = null;
        private static readonly int? ResolvedValue = null;
        private static readonly int? SummaryLimit = null;
#endif

        public void Execute(IServiceProvider serviceProvider)
        {
            if (serviceProvider == null)
                throw new InvalidPluginExecutionException("API services are missing.");
            var context = serviceProvider.GetService(typeof(IPluginExecutionContext)) as IPluginExecutionContext;
            var trace = serviceProvider.GetService(typeof(ITracingService)) as ITracingService;
            if (context == null || trace == null)
                throw new InvalidPluginExecutionException("API context or tracing is missing.");
            trace.Trace("LEARN-RESOLVE Correlation={0} Stage={1} InTransaction={2}",
                context.CorrelationId, context.Stage, context.IsInTransaction);
            if (!InProgressValue.HasValue || !ResolvedValue.HasValue ||
                InProgressValue == ResolvedValue || !SummaryLimit.HasValue || SummaryLimit.Value < 1 ||
                ApiName.StartsWith("REPLACE_", StringComparison.Ordinal) ||
                TableName.StartsWith("REPLACE_", StringComparison.Ordinal) ||
                StageColumn.StartsWith("REPLACE_", StringComparison.Ordinal) ||
                SummaryColumn.StartsWith("REPLACE_", StringComparison.Ordinal))
                throw Fail(trace, "CONFIG", "Configure the API name, schema, stages, and summary length.");
            if (!string.Equals(context.MessageName, ApiName, StringComparison.Ordinal) ||
                context.Stage != 30 || context.Mode != 0 || !context.IsInTransaction ||
                context.UserId == Guid.Empty)
                throw Fail(trace, "CONTEXT", "Review the synchronous transactional API association and caller.");

            var inputs = context.InputParameters;
            var target = inputs.Contains("Target") ? inputs["Target"] as EntityReference : null;
            if (target == null || target.Id == Guid.Empty ||
                !string.Equals(target.LogicalName, TableName, StringComparison.OrdinalIgnoreCase))
                throw Fail(trace, "TARGET", "Supply the bound request record.");
            string rawSummary = inputs.Contains("ResolutionSummary") ? inputs["ResolutionSummary"] as string : null;
            string version = inputs.Contains("ExpectedRowVersion") ? inputs["ExpectedRowVersion"] as string : null;
            if (!ResolutionInput.IsRowVersion(version))
                throw Fail(trace, "VERSION", "Supply the observed SDK row-version string.");
            string summary;
            try
            {
                summary = ResolutionInput.NormalizeSummary(rawSummary, SummaryLimit.Value);
            }
            catch (ArgumentException error)
            {
                throw Fail(trace, "INPUT", error.Message);
            }
            var factory = serviceProvider.GetService(typeof(IOrganizationServiceFactory)) as IOrganizationServiceFactory;
            var service = factory == null ? null : factory.CreateOrganizationService(context.UserId);
            if (service == null)
                throw Fail(trace, "SERVICE", "A caller-scoped data service is required.");
            try
            {
                Run(context, trace, service, target, summary, version);
            }
            catch (FaultException<OrganizationServiceFault> error)
            {
                int code = error.Detail == null ? 0 : error.Detail.ErrorCode;
                trace.Trace("LEARN-RESOLVE service fault code={0}", code);
                throw new InvalidPluginExecutionException(code == -2147088254
                    ? "The request changed. Refresh and review it before deciding whether to try again."
                    : "The operation failed. Ask the learning owner to review access, availability, and the correlation trace.");
            }
        }

        private static void Run(IPluginExecutionContext context, ITracingService trace,
            IOrganizationService service, EntityReference target, string summary, string version)
        {
            var access = service.Execute(new RetrievePrincipalAccessRequest
            {
                Principal = new EntityReference("systemuser", context.UserId),
                Target = target
            }) as RetrievePrincipalAccessResponse;
            AccessRights required = AccessRights.ReadAccess | AccessRights.WriteAccess;
            if (access == null || (access.AccessRights & required) != required)
                throw Fail(trace, "ACCESS", "Read and Write access to this request are required.");
            Entity current = Read(service, target, trace);
            int stage = current.GetAttributeValue<OptionSetValue>(StageColumn).Value;
            string outcome;
            if (stage == ResolvedValue.Value)
            {
                if (!string.Equals(current.GetAttributeValue<string>(SummaryColumn), summary, StringComparison.Ordinal))
                    throw Fail(trace, "DIFFERENT", "The request is already resolved with different summary text.");
                outcome = "AlreadyResolved";
            }
            else
            {
                if (stage != InProgressValue.Value)
                    throw Fail(trace, "STATE", "Only an In Progress request can be resolved by this operation.");
                var change = new Entity(TableName, target.Id) { RowVersion = version };
                change[StageColumn] = new OptionSetValue(ResolvedValue.Value);
                change[SummaryColumn] = summary;
                service.Execute(new UpdateRequest
                {
                    Target = change,
                    ConcurrencyBehavior = ConcurrencyBehavior.IfRowVersionMatches
                });
                Entity saved = Read(service, target, trace);
                if (saved.GetAttributeValue<OptionSetValue>(StageColumn).Value != ResolvedValue.Value ||
                    !string.Equals(saved.GetAttributeValue<string>(SummaryColumn), summary, StringComparison.Ordinal))
                    throw Fail(trace, "VERIFY", "The update did not produce the agreed result; the API must fail.");
                outcome = "Resolved";
            }
            context.OutputParameters["RequestId"] = target.Id;
            context.OutputParameters["Outcome"] = outcome;
            trace.Trace("LEARN-RESOLVE completed outcome={0}", outcome);
        }

        private static Entity Read(IOrganizationService service, EntityReference target, ITracingService trace)
        {
            Entity row = service.Retrieve(TableName, target.Id, new ColumnSet(StageColumn, SummaryColumn));
            object stage;
            object summary;
            if (row == null || row.Id != target.Id ||
                !string.Equals(row.LogicalName, TableName, StringComparison.OrdinalIgnoreCase) ||
                !row.Attributes.TryGetValue(StageColumn, out stage) || !(stage is OptionSetValue))
                throw Fail(trace, "READ", "The request stage is unavailable or has an unexpected type.");
            row.Attributes.TryGetValue(SummaryColumn, out summary);
            if ((summary != null && !(summary is string)) || !ResolutionInput.IsRowVersion(row.RowVersion))
                throw Fail(trace, "READ", "Review readable column types and optimistic concurrency.");
            return row;
        }

        private static InvalidPluginExecutionException Fail(ITracingService trace, string code, string message)
        {
            trace.Trace("LEARN-RESOLVE rejected reason={0}", code);
            return new InvalidPluginExecutionException(message);
        }
    }
}
