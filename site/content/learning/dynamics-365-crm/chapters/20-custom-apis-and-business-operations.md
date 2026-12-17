---
title: 20 - Custom APIs and business operations
summary: Create your first Dataverse Custom API, build and test a plug-in-backed Action, then handle responses and errors in integrations.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
topicGroups:
  - title: 1. Start with the basics
    topics:
      - custom-api-vs-plug-in
      - first-custom-api
  - title: 2. Design Resolve Request
    topics:
      - api-components
      - design-the-contract
      - api-settings
      - request-and-response-fields
  - title: 3. Build, connect, and test
    topics:
      - implement-the-custom-api
      - end-to-end-code
      - create-the-api
      - connect-the-handler
      - call-the-api
  - title: 4. Use it in integrations
    topics:
      - actions-for-integrations
      - external-service-integration
      - events-and-callbacks
  - title: 5. Compare the alternatives
    topics:
      - custom-api-vs-custom-action
      - workflow-plugin-or-custom-api
sequenceTopics: true
legacyAnchors:
  start-here-18: start-here
  step-1-choose-an-action-binding-and-justified-business-boundary: step-1-choose-an-action-binding-and-justified-business-boundary
  step-2-write-the-exact-request-response-and-repeat-contract: step-2-write-the-exact-request-response-and-repeat-contract
  step-3-design-authorization-and-the-main-operation-association: step-3-design-authorization-and-the-main-operation-association
  step-4-validate-local-input-and-implement-the-caller-scoped-operation: step-4-validate-local-input-and-implement-the-caller-scoped-operation
  step-5-create-the-api-definition-and-associate-the-reviewed-build: step-5-create-the-api-definition-and-associate-the-reviewed-build
  step-6-invoke-the-same-contract-through-the-sdk-web-api-or-a-flow: step-6-invoke-the-same-contract-through-the-sdk-web-api-or-a-flow
  step-7-test-the-operation-failures-repeat-calls-and-concurrency: step-7-test-the-operation-failures-repeat-calls-and-concurrency
  step-8-complete-the-eight-item-custom-operation-evidence-pack: step-8-complete-the-eight-item-custom-operation-evidence-pack
  official-references-for-this-part-18: official-references-for-this-part
---

## Start here

A **Custom API** gives an app, flow, or integration one named operation to call. Instead of asking each caller to update several fields correctly, Northstar lets them say **“Resolve this request.”** Dataverse checks the rules and returns an outcome.

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: What happens when a caller asks Northstar to resolve a request
    accDescr: The caller sends one request row, a resolution summary, and the version it read. The plug-in checks the caller and the row, saves the change if allowed, and returns an outcome or an error.
    REQUEST["Caller<br/>Resolve this Service Request"] --> API["Custom API<br/>Receives the row, summary, and version"]
    API --> HANDLER["C# plug-in<br/>Checks permissions and updates if allowed"]
    HANDLER --> RESULT["Caller gets<br/>Resolved, AlreadyResolved, or an error"]
```

**New to Custom APIs?** Start with the first two pages. You don't need C# yet. The [full technical workshop](#/learn/dynamics-365-crm/custom-apis-and-business-operations#full-technical-workshop) is for when you're ready to build the complete example.

### 1. Start with the basics

1. [What is a Custom API?](#/learn/dynamics-365-crm/custom-apis-and-business-operations/custom-api-vs-plug-in) — See the difference between calling a named operation and saving a row normally.
2. [Create your first Custom API](#/learn/dynamics-365-crm/custom-apis-and-business-operations/first-custom-api) — Use **Check API Connection** to learn how a call works: no plug-in and no business writes. You'll need an approved practice solution and an authenticated caller.

### 2. Design Resolve Request

1. [See the solution components](#/learn/dynamics-365-crm/custom-apis-and-business-operations/api-components) — Find the API definition, inputs, outputs, and handler.
2. [Choose Action or Function, and binding](#/learn/dynamics-365-crm/custom-apis-and-business-operations/design-the-contract) — Decide what the operation does and what it points to. **Resolve Request** is an **Action** bound to one row.
3. [Read the labeled definition form](#/learn/dynamics-365-crm/custom-apis-and-business-operations/api-settings) — Know what to fill in and which choices lock after the first save.
4. [Define the inputs and outputs](#/learn/dynamics-365-crm/custom-apis-and-business-operations/request-and-response-fields) — Learn what the caller sends and what the handler returns.

### 3. Build, connect, and test

1. [Write the C# handler](#/learn/dynamics-365-crm/custom-apis-and-business-operations/implement-the-custom-api) — Follow the code from input validation to the returned outcome.
2. [Run the offline lab](#/learn/dynamics-365-crm/custom-apis-and-business-operations/end-to-end-code) — Test one successful call, a repeat, and failures without Dataverse.
3. [Register the assembly and create the API](#/learn/dynamics-365-crm/custom-apis-and-business-operations/create-the-api) — Follow labeled PRT screenshots from uploading the DLL to creating the API.
4. [Attach the handler](#/learn/dynamics-365-crm/custom-apis-and-business-operations/connect-the-handler) — Use the labeled **Plug-in Type** lookup, then verify the link. No separate main step.
5. [Call it and verify the result](#/learn/dynamics-365-crm/custom-apis-and-business-operations/call-the-api) — Follow one case from a JavaScript button, Power Automate, the Web API, or the SDK.

### 4. Use it in integrations

1. [Choose an Action and handle errors](#/learn/dynamics-365-crm/custom-apis-and-business-operations/actions-for-integrations) — Know when to call the API and what to do if a write times out.
2. [Call from an external service](#/learn/dynamics-365-crm/custom-apis-and-business-operations/external-service-integration) — Follow an inbound call from authentication through verification.
3. [Send events and callbacks](#/learn/dynamics-365-crm/custom-apis-and-business-operations/events-and-callbacks) — See how a later notification differs from the response to the original call.

### 5. Compare the alternatives

- [Custom API vs. classic Custom Process Action](#/learn/dynamics-365-crm/custom-apis-and-business-operations/custom-api-vs-custom-action) — Use this when you're maintaining or replacing an existing Action.
- [Workflow, plug-in, or Custom API?](#/learn/dynamics-365-crm/custom-apis-and-business-operations/workflow-plugin-or-custom-api) — Choose based on what should start the work.

## Full technical workshop

Use the eight steps below as the reference for the complete Resolve Request implementation. Review Part 08 solutions, Part 11 security, Part 16 C#/HTTP basics, and Part 18 plug-in registration as needed. The labeled Power Apps captures and Microsoft Learn screenshots are references, not evidence of a deployed Northstar API.

Already familiar with the design? Jump to the [C# implementation](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-4-validate-local-input-and-implement-the-caller-scoped-operation), [registration and deployment](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-5-create-the-api-definition-and-associate-the-reviewed-build), or the [test scenarios](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-7-test-the-operation-failures-repeat-calls-and-concurrency).

This example resolves the learning **custom Service Request table** by changing the approved **Request Stage** from In Progress to Resolved and storing a meaningful **Resolution Summary**. It does not close a standard Case, change system Status, complete a BPF, create an approval, or notify an external service.

The bounded policy permits callers who hold the API's reviewed execution privilege and have Read/Write access to the target row, subject to normal column permissions and validation. It does **not** implement a separate manager-only approval policy. If the requirement is stricter, design that additional server authorization before deploying.

API/plug-in creation, invocation, record reads/writes, connector activation and tracing all require separate environment approval. The examples can be compiled/tested with local SDK mocks without connecting to a tenant.

### Step 1 - Choose an action, binding, and justified business boundary

| Choice | Meaning | This example |
|---|---|---|
| Standard operation/configuration | Use existing capabilities when they meet the requirement | Do not replace standard Dynamics lifecycle operations with a custom field update |
| Action | Can change state; invoked with POST through Web API | Resolve Request is an action, not a function |
| Function | Read-oriented computation/retrieval, without intended side effects | Not appropriate for this write |
| Global binding | No implicit row target | A different contract would need its own target input |
| Entity binding | Bound to one row; implicit `Target` is an EntityReference | Bind to the actual custom request table |
| EntityCollection binding | Bound to a table collection | Does not automatically pass a selected EntityCollection to the plug-in |

Use a named operation when callers need one reviewed state-transition contract rather than independently composing writes and retry behavior. A custom API is not automatically more secure than a standard Update; its implementation and permissions determine the boundary.

The chosen action has no emails, external HTTP calls, child-record creation, or background work. Dataverse rollback cannot undo an external side effect. Business-event-only custom APIs are a separate advanced pattern, not the implementation for this synchronous write.

**Expected result:** a justified entity-bound action on the custom request table, with a precise business policy and no implied standard-product or external operation.

**Microsoft Learn:** [Custom API concepts, actions/functions, and bindings](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Web API actions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-actions); [Web API functions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-functions).

### Step 2 - Write the exact request, response, and repeat contract

Record the actual publisher prefix, API unique name, table logical name and Web API entity-set name. For example, `learn_ResolveRequest` is only a naming illustration; use the approved publisher's actual prefix.

| Direction | Exact parameter/property name | Type/meaning |
|---|---|---|
| Input, implicit | `Target` | EntityReference to the bound custom request row; generated by Entity binding |
| Input, required | `ResolutionSummary` | String; trim outside whitespace, require nonblank text within the actual column's maximum length |
| Input, required | `ExpectedRowVersion` | String; exact numeric SDK row-version token observed by the caller, not a timestamp or invented counter |
| Output | `RequestId` | Guid of the same target request |
| Output | `Outcome` | String: exactly `Resolved` or `AlreadyResolved` |

Parameter/property unique names and casing are part of the contract. Do not manually create a second `Target` parameter for an Entity-bound API. Required metadata alone does not prove a string contains useful text.

Define behavior before writing code:

- In Progress plus valid input: perform one conditional update to stage/summary using the supplied expected version.
- Already Resolved with **stored summary text exactly matching the normalized input**: return `AlreadyResolved` without another write, but still require the caller's row Read/Write access. Existing whitespace/case is not silently rewritten.
- Already Resolved with different summary, or another stage: reject; this operation is not a correction/reopen command.
- A stale version on a needed update: conflict, no blind overwrite. The same-state no-write branch deliberately does not require the old version to remain current.
- Unknown network outcome: inspect permitted stored state before retrying. Do not silently refresh the token and reissue a conflicting business decision.

Verify `IsOptimisticConcurrencyEnabled`, actual In Progress/Resolved numeric Choice values, summary MaxLength, readable/writable columns, and the behavior of Part 18/other Update handlers. The two options must differ.

This is **bounded same-state repeat handling**, not a durable idempotency key or exactly-once guarantee. A later reopen, another writer, asynchronous automation, or additional external side effects would need a separate lifecycle/deduplication design.

**Expected result:** an exact typed contract, accepted transition, normalization/version rules, and explicit repeat/conflict semantics.

**Microsoft Learn:** [API/parameter/response metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables); [Implicit Target and SDK invocation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Optimistic concurrency](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/optimistic-concurrency).

### Step 3 - Design authorization and the main-operation association

Keep three different checks visible:

1. **API execution privilege:** set Execute Privilege Name to an approved **existing** privilege verified from environment metadata. There is no supported mechanism for ordinary solution developers to invent a new privilege merely by entering its name.
2. **Data access:** create the organization service for the reviewed execution `UserId`, not a hard-coded/system user. Check the caller's Read/Write row rights even for the no-write repeat branch; normal SDK reads/writes still enforce their own permissions.
3. **Business authorization:** the agreed caller policy, allowed stage and summary/version requirements. A Guid, an API name, or a connection that authenticates is not authorization.

`IsPrivate` controls discoverability/support expectations, **not access security**. A caller who knows a private message can still compose an invocation. Likewise, Entity binding does not itself prove access to the target row.

For this bounded action, associate the main plug-in through the custom API's **Plugin Type** lookup. Do not add a separate ordinary message-processing step for its main implementation. The handler expects the API message at **MainOperation (30), synchronous**, and refuses to write if its actual context is not transactional.

Choose **Allowed Custom Processing Step Type = None** so other custom steps cannot extend this API message. This does not disable Part 18 or other handlers triggered by the child Update, nor does it mean those handlers cannot fail or change behavior.

Use the supported .NET Framework/SDK/package approach from Part 18. Custom API main plug-ins do not receive ordinary step configuration strings; the example therefore keeps verified mappings in the reviewed build. No credentials belong in that source.

**Expected result:** an explicit privilege/data/business policy and a correctly associated main handler, without relying on privacy, binding, or identity alone.

**Microsoft Learn:** [Privilege, privacy, extension, and main-handler rules](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Custom API metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables); [Service identity/impersonation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user); [Row access check](https://learn.microsoft.com/en-us/dotnet/api/microsoft.crm.sdk.messages.retrieveprincipalaccessrequest).

### Step 4 - Validate local input and implement the caller-scoped operation

Start with this independent helper in `ResolutionInput.cs`:

```csharp ResolutionInput.cs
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
```

`IsRowVersion` checks only token shape; it does not prove the token is current or belongs to the target. Preserve the observed token exactly. The API's update uses the server's concurrency mechanism to check it.

Add the following `ResolveRequest.cs` to the same approved plug-in project. Configure every `REPLACE_...` string and nullable mapping/length from actual metadata before environment association. The conditional `RESOLVE_REQUEST_OFFLINE_LAB` block is **only** for the [offline console lab](#/learn/dynamics-365-crm/custom-apis-and-business-operations/end-to-end-code); do not define that symbol in the deployable project.

```csharp ResolveRequest.cs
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
```

The service uses the actual reviewed execution user; the handler never accepts a caller-supplied user ID. Row rights are checked before retrieving business fields, including when a repeated call needs no write. Field permissions and child Update validation still apply.

The no-write branch proves the row-writer gate and readable result, not permission to change every secured column. Column update permission is exercised on the write branch; a stricter replay-authorization policy needs its own explicit field/business checks.

For a needed transition, the update includes **only two fields**, the actual row ID, and the supplied RowVersion with `IfRowVersionMatches`. It re-reads those two fields and refuses success if the observed result differs. Output is assigned only after the operation's branch completes. The handler requires a transactional context so a later verification failure must abort the child write; local mocks cannot prove platform rollback.

Only the narrow service-fault boundary maps failures to safe messages and numeric diagnostics. It does not retry, swallow an exception, log summaries/tokens, or turn failure into `AlreadyResolved`. There is no per-call cached state, duplicate custom API step, depth exemption, parallel work, external call, or automatic notification.

**Expected result:** locally compiled input/helper and SDK handler code with explicit authorization, state, concurrency, verification, and failure paths.

**Microsoft Learn:** [Implement a custom API main plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Caller-scoped services](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user); [Principal row access](https://learn.microsoft.com/en-us/dotnet/api/microsoft.crm.sdk.messages.retrieveprincipalaccessrequest); [Minimal reads](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/entity-operations-retrieve); [Conditional SDK updates](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/entity-operations-update-delete); [Concurrency faults](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/optimistic-concurrency).

### Step 5 - Create the API definition and associate the reviewed build

Stop without approval. Use the supported PRT custom API designer or solution experience in the **verified learning environment**, not a model-driven app created for internal CustomAPI tables.

| API setting | Bounded learning choice |
|---|---|
| Solution / unique name | Approved solution/prefix and exact message name matching the build |
| Binding Type / Bound Entity | Entity / actual custom request table logical name |
| Is Function | No: this is an action |
| Allowed Custom Processing Step Type | None |
| Plugin Type | Reviewed `Learning.Plugins.ResolveRequest` type in the registered assembly/package |
| Execute Privilege Name | Approved existing privilege name, verified separately from row/column permissions |
| Is Private | False for this discoverable learning contract; never used as the authorization check |
| Enabled for Workflow | No for this lab. Choose it at creation only if the API must be callable from a compatible classic workflow; it is not the Power Automate connector setting. |

1. Register the reviewed assembly/package using Part 18's supported framework/dependency process.
2. Create the API in the approved solution and select the main plug-in type. Do not register an extra main-operation processing step.
3. Add required String parameters `ResolutionSummary` and `ExpectedRowVersion`, and response properties `RequestId` (Guid) and `Outcome` (String).
4. Verify the implicit bound `Target`, exact casing/types, required flags, API privilege, and all immutable design choices before saving.
5. Include the API, both request parameters, both response properties, implementing assembly/type and schema dependencies in the solution; inspect the actual metadata in the target environment.

Many settings, including binding/function/extension choices, cannot be edited after creation. Do not delete/recreate a used API as a casual fix: callers, parameters, responses and dependencies may break. For released contracts, manage customization properties, supported consumers and compatible version changes deliberately.

**Expected result:** one correctly associated, solution-contained API definition matching the code/contract, or an explicit unperformed/Blocked deployment record.

**Microsoft Learn:** [PRT API designer](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-prt); [Solution/maker creation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-maker-portal); [Immutable metadata choices](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables); [API customization/version responsibilities](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api).

### Step 6 - Invoke the same contract through the SDK, Web API, or a flow

For a model-driven app caller, the [Part 17 Resolve Request action lab](#/learn/dynamics-365-crm/client-side-customization/javascript-custom-action) shows the same contract through `Xrm.WebApi.online.execute`, with a locally testable request and no deployment prerequisite for the mock.

For an approved SDK client, construct the request with this local helper; it creates no connection and does not execute anything:

```csharp ResolveRequestCall.cs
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
```

In the authorized client, obtain a permitted fresh row snapshot and its `Entity.RowVersion`, build the request using the **actual** unique/table names, and call the existing authenticated service's `Execute`. Inspect the response's exact `RequestId` and `Outcome`, then perform a permitted re-read of the stored fields. Do not put credentials in the helper, fabricate versions, or treat a returned sentence as a stored result.

The equivalent Web API request is an **illustrative template, not an executable URL**:

```http
POST [Organization URI]/api/data/v9.2/[ActualEntitySet]([ActualRowGuid])/Microsoft.Dynamics.CRM.[ActualApiUniqueName]
Accept: application/json
Content-Type: application/json
OData-Version: 4.0
OData-MaxVersion: 4.0

{
  "ResolutionSummary": "Synthetic issue explained",
  "ExpectedRowVersion": "[ObservedSdkRowVersionDigits]"
}
```

The entity-set name is metadata, not necessarily the table logical name with `s` appended. The target comes from the bound URL; do not duplicate `Target` in that body. Use the fully qualified operation name and an already approved authenticated API client. If using a Web API ETag as the source, extract the actual version token from the documented `W/"digits"` wrapper; do not send the wrapper or confuse it with a timestamp.

A successful response contains the declared Guid/String properties, possibly with OData metadata. Accept only the agreed outcomes for the matching request ID. HTTP success alone does not certify permissions, future row state, or unrelated automation.

For Power Automate, use the Dataverse **Perform a bound action** operation, actual table, row ID, API action, and mapped required strings. Review the connection's execution identity, metadata availability and supported types; a flow does not automatically run as the person who last edited the row. Protect row-version input and retry behavior, obtain activation/write approval, and verify stored data rather than only a green run icon.

**Expected result:** one consistent SDK/Web API/connector contract with correct binding, actual identity/version mapping, and inspected output plus persisted state.

**Microsoft Learn:** [Custom API SDK/Web API invocation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Bound Web API actions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-actions); [Conditional requests and ETags](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api); [Dataverse bound/unbound flow actions](https://learn.microsoft.com/en-us/power-automate/dataverse/bound-unbound).

### Step 7 - Test the operation, failures, repeat calls, and concurrency

Use the project's existing test convention. First test the exact helper/SDK adapter locally with a fake caller-scoped organization service; never use a real environment as a substitute for a unit-test fixture.

For a first offline check, put only `ResolutionInput.cs` and this `Program.cs` in an approved console test project, then run its build/run command, for example `dotnet run --project .\ResolutionInputChecks.csproj` for an SDK-style project. Keep the console entry point out of the deployable plug-in.

```csharp
using System;
using Learning.Plugins;

public static class Program
{
    private static void Check(bool value)
    {
        if (!value) throw new InvalidOperationException("Input contract check failed.");
    }

    private static void Reject(Action action)
    {
        try { action(); }
        catch (ArgumentException) { return; }
        throw new InvalidOperationException("Expected input rejection.");
    }

    public static void Main()
    {
        Check(ResolutionInput.NormalizeSummary("  abc  ", 3) == "abc");
        Reject(() => ResolutionInput.NormalizeSummary(" \t ", 3));
        Reject(() => ResolutionInput.NormalizeSummary("abcd", 3));
        Check(ResolutionInput.IsRowVersion("12345"));
        Check(!ResolutionInput.IsRowVersion("W/\"12345\""));
        Check(!ResolutionInput.IsRowVersion(""));
        Console.WriteLine("6 input helper checks passed.");
    }
}
```

These six checks cover normalization/length and token shape only. They do not prove that `12345` is a real row version or that any record was read or resolved. Extend testing to the actual SDK handler and request builder:

| Case | Expected local evidence |
|---|---|
| Summary null/empty/whitespace, too long, or wrong type | Explicit input failure; no update |
| Target missing/wrong table/empty GUID, version missing/wrong shape | Explicit contract failure |
| Wrong API message/stage/mode, nontransactional context, unconfigured mappings | Explicit setup failure before data work |
| Factory receives execution UserId | No null/system or caller-input impersonation |
| No Read/Write row access, including an already-matching row | No success outcome or write |
| Column update denied on a needed transition | SDK write fails; no success outputs |
| In Progress + valid summary/version | One minimal conditional Update, verified result, `Resolved` output |
| Already Resolved + stored text exactly equals trimmed input | `AlreadyResolved`, no second Update, rights still checked |
| Already Resolved + different summary; Open/unset/other stage | Explicit rejection, no overwrite |
| Stale expected version on needed transition | Concurrency fault, no success outputs or retry |
| Child Update/verification read fails or result differs | API fails; live transactional rollback must be separately proved |
| Repeat/nested invocation with the same handler instance | No retained caller/record state or depth-based exemption |
| SDK request builder | Exact message name and three input names/types; no execution |

Local tests must model the conditional-update check and count writes. They must not claim to emulate Dataverse security, transactions, locking, metadata validation, or the execution privilege gate completely.

With explicit approval, test the actual API using at least two non-admin personas: allowed row writer and denied/read-only caller. Verify API privilege denial separately from row/column access, missing parameters and business-state errors. A platform rejection before the handler runs is not evidence that the handler's state check executed.

Record one successful transition, same-state repeat, conflicting summary, stale-version conflict and a controlled child-operation failure. Compare request/response/correlation evidence with actual saved values and the absence of partial changes after failures. Prove two competing requests do not blindly overwrite one another; when a response is lost, inspect state before retrying and keep external effects out of this lab.

Test each actual client used: an SDK test does not certify Web API route/body mapping or a flow's connection identity. Capture only permitted synthetic data and sanitized reason/fault codes; time-limit tracing and restore prior settings. Measure against the project's approved synchronous-operation performance budget.

**Expected result:** separate local and approved runtime evidence for input, privilege/data access, state, write/response, replay, conflict, rollback and each used caller.

**Microsoft Learn:** [Concurrency behavior/faults](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/optimistic-concurrency); [Synchronous failure/rollback](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions); [Debug plug-ins](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/debug-plug-in); [Tracing controls](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing); [Performance guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/analyze-performance).

### Step 8 - Complete the eight-item custom-operation evidence pack

1. Requirement/alternatives, custom-table scope, approved caller policy, and no external side effects.
2. Actual API/binding/table/entity-set names, parameter/property types/casing, state/length/concurrency mappings, and repeat contract.
3. Execution privilege, privacy/extension choices, execution identity, and row/column authorization tests.
4. Reviewed helper/main-handler/request-builder source, supported SDK/framework/package versions, and local results.
5. Actual API/parameter/response/Plugin Type metadata and solution/dependency inventory; no duplicate main step.
6. Used SDK/Web API/flow clients, identities, request/response/correlation evidence, and persisted outcomes.
7. Conflict/replay/rollback/concurrency/performance results, remaining gaps/owners, and restored diagnostic settings.
8. Compatible contract/release/rollback plan and Ready or Blocked status.

For managed releases, protect the API and its request/response definitions with the reviewed managed properties. Adding optional fields and changing required names/types/binding have very different compatibility consequences. Do not remove a used API or silently repurpose an existing outcome.

Rollback must consider consumers and data as well as code: restore only approved components/associations, review in-flight clients and completed writes, and do not assume deleting an API reverses earlier business operations. Local success means **locally verified only** until live metadata, access, transaction and client tests actually run.

**Expected result:** a versioned, auditable operation contract and evidence pack with deployment/runtime gaps explicitly recorded, not inferred from a compiled class or returned message.

**Microsoft Learn:** [API solution/customization/compatibility guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api); [Definition tables and immutable fields](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables); [Build/package dependencies](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package); [Creation/association review](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-prt).

## Official references for this part

- [Custom API concepts, security, binding, implementation, invocation, and compatibility](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api)
- [API/request/response metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables)
- [PRT custom API designer](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-prt)
- [Solution/maker creation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-maker-portal)
- [Web API actions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-actions)
- [Web API functions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-functions)
- [Principal row access](https://learn.microsoft.com/en-us/dotnet/api/microsoft.crm.sdk.messages.retrieveprincipalaccessrequest)
- [Service identity/impersonation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user)
- [Minimal SDK reads](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/entity-operations-retrieve)
- [SDK updates and concurrency](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/entity-operations-update-delete)
- [Optimistic concurrency and faults](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/optimistic-concurrency)
- [Conditional Web API requests and ETags](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api)
- [Dataverse flow action invocation](https://learn.microsoft.com/en-us/power-automate/dataverse/bound-unbound)
- [Exceptions/rollback](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions)
- [Debugging](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/debug-plug-in)
- [Tracing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing)
- [Performance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/analyze-performance)
- [Build/package/dependencies](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package)

**Practice goal:** define/test the input, handler and invocation contract locally; only with explicit approval create/call the API and verify the eight evidence items against actual stored results.

**Readiness check:** distinguish execution privilege, identity, data access and business policy; demonstrate exact typed output, allowed/missing/denied/invalid/repeated/conflicting behavior, and verified transaction/client results. Do not claim privacy, success messages, same-state retries or local mocks prove universal authorization, rollback or exactly-once effects.
