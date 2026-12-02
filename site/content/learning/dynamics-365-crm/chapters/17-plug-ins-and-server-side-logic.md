---
title: 17 - Plug-ins and server-side logic
summary: build/test the pure rule and SDK adapter locally; with explicit approval, register the two reviewed steps and verify selected form/import/API operations plus the eight evidence items.
type: chapter
level: intermediate
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-17: start-here
  step-1-justify-the-server-rule-and-bound-the-supported-operations: step-1-justify-the-server-rule-and-bound-the-supported-operations
  step-2-prepare-the-project-actual-mappings-and-execution-identity: step-2-prepare-the-project-actual-mappings-and-execution-identity
  step-3-understand-pipeline-stages-sparse-target-values-and-images: step-3-understand-pipeline-stages-sparse-target-values-and-images
  step-4-write-the-independent-validation-helper: step-4-write-the-independent-validation-helper
  step-5-connect-the-rule-to-a-stateless-iplugin-adapter: step-5-connect-the-rule-to-a-stateless-iplugin-adapter
  step-6-register-exact-steps-minimal-images-and-solution-components: step-6-register-exact-steps-minimal-images-and-solution-components
  step-7-test-the-helper-sparse-adapter-and-actual-entry-points: step-7-test-the-helper-sparse-adapter-and-actual-entry-points
  step-8-complete-the-eight-item-server-validation-evidence-pack: step-8-complete-the-eight-item-server-validation-evidence-pack
  official-references-for-this-part-17: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Plug-in event processing and validation
    OPERATION["Record operation"] --> PIPELINE["Event pipeline"]
    PIPELINE --> PLUGIN["Plug-in logic"]
    PLUGIN --> RESULT["Validated result"]
```

**Prerequisites:** C# foundations, Dataverse modeling, security, and solutions. JavaScript completion is not required.

**Planned topics:**

- **Server foundations:** pipeline stages, transactions, execution identity, and supported plug-in tooling.
- **Validation example:** merge sparse request values with a pre-image, then reject an invalid resolution without issuing another write.
- **Verification:** precise registrations, local tests, actual form/import/API evidence, tracing, repeats, and performance.

## Start here

A Dataverse plug-in is server-side .NET code invoked by a **registered message-processing step**. Compiling a class does not make it run; registering an assembly does not by itself define which message, table, stage, or identity invokes it.

Reuse the custom **Request Stage** single Choice and **Resolution Summary** text column from Part 12. The learning policy is:

> When the effective Request Stage is Resolved, Resolution Summary must contain non-whitespace text.

This is not a system Status/Status Reason transition, a BPF stage, an approval, or a call to a standard Case-resolution message. Use a synthetic request on the approved custom table, not a Dynamics application table with different lifecycle rules.

This lesson includes local code/tests and an **approval-gated registration lab**. Creating steps, enabling tracing, importing fixtures, changing records, and testing through APIs all need explicit approval. Authoring the lesson performs none of those environment actions.

## Step 1 - Justify the server rule and bound the supported operations

| Mechanism | Appropriate question | Limit for this example |
|---|---|---|
| Standard configuration/table business rule | Can supported declarative validation meet the complete requirement? | Prefer it when it suffices; review Part 12 rather than duplicate it |
| Part 16 form reminder | How can the user get immediate guidance? | Browser-only guidance does not enforce imports/API operations |
| Cloud flow/asynchronous step | What can happen after the original operation? | A later failure cannot reject an already committed original save |
| Synchronous plug-in | Must the current supported write fail when the policy is violated? | Requires correct message/table/stage/image configuration and testing |
| Custom API | Is a named reusable business operation required? | Covered separately in Part 18 |

For this lab, document why whitespace-aware validation and effective values across the selected entry points need code. Do not remove existing business rules or grant broader privileges merely to make the plug-in appear responsible for a result.

The bounded implementation handles **Create and Update** on the approved custom standard table. An import or client request is covered only when its actual operation reaches that pipeline without authorized bypass. Microsoft documents merged single/bulk message pipelines, but bulk operations still require their own table/client tests; do not register this single-Target adapter directly on a `Targets` collection message.

Review defaults, earlier/later plug-ins, specialized operations, concurrent writers, and privileged bypass. In particular, verify that an omitted Request Stage on Create has an approved **non-Resolved default** and that no later component changes either policy field after this check. Otherwise extend/review the design before deployment. This is not a proof of a database-wide invariant under every privileged or concurrent code path.

**Expected result:** an agreed server-validation requirement, selected entry points, known pipeline dependencies, and a justified configuration-versus-code decision.

**Microsoft Learn:** [Plug-in/event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework); [Exception behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions); [Single/bulk plug-in pipelines](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plugin-multiple-operation); [Privileged bypass boundary](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/bypass-custom-business-logic).

## Step 2 - Prepare the project, actual mappings, and execution identity

Record the environment, solution/publisher, custom table logical name, both column logical names/types, stored numeric Resolved value, existing defaults/data, and approved test personas. Display labels and sample Choice numbers are not executable metadata.

1. Use approved Power Platform tools/CLI or the project's existing plug-in template in a user-owned local source folder.
2. Verify the supported target, SDK package/version, build tooling, output assembly/package, and signing/dependency approach.
3. Keep the validation helper and adapter in the same plug-in project/namespace; exclude the console test entry point from the deployable project.
4. Build and review locally before any tenant login, registration, or push.

Current Microsoft guidance supports **.NET Framework 4.6.2 through 4.8** for plug-in assemblies and recommends **.NET Framework 4.8** for new plug-in projects. This is not a modern `.NET`/`.NET Core` plug-in target. Recheck the supported tooling/runtime guidance when building; a Part 15 console application's target is not automatically suitable.

`Microsoft.CrmSdk.CoreAssemblies` supplies SDK references. The platform supplies its core SDK assemblies at runtime; do not upload private copies or use ILMerge as a shortcut. Standalone assembly signing and dependent-assembly packaging have different documented rules. Follow the generated/project packaging approach rather than mixing them.

Use the approved **Calling User** step context for this exercise. Record `UserId` versus `InitiatingUserId` when diagnosing execution; they are not interchangeable under impersonation. The sample reads only Target/pre-image data and creates no organization service. If later logic must retrieve related data, deliberately create the service for the reviewed identity, request only needed columns, and test denied access. Do not silently switch to a privileged/system identity.

All `REPLACE_...` strings and the `null` Resolved mapping below must be configured from verified metadata before registration. Leave missing approval/tooling/mapping explicitly Blocked.

**Expected result:** a reproducible supported local build plan, verified schema/defaults, packaging record, and least-privilege execution-identity decision.

**Microsoft Learn:** [Write a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in); [Supported framework targets](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/supported-customizations); [Build/package constraints](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package); [Power Platform CLI plug-in commands](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/plugin); [Impersonation and identity](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user).

## Step 3 - Understand pipeline stages, sparse Target values, and images

| Stage | What to understand | Decision for this bounded lab |
|---|---|---|
| PreValidation | Usually before the initial transaction; nested operations may already be in one | Microsoft generally recommends early rejection here when sufficient |
| PreOperation | Before the main operation, inside its transaction | The example checks the merged working values here; rejection causes rollback |
| MainOperation | Platform operation | Not a general custom validation registration point |
| PostOperation, synchronous | After the main operation but still in its transaction | Avoid a second Update merely to correct the same row |
| PostOperation, asynchronous | Separate later execution outside the original transaction | Not a gate that can reject the original committed write |

The example deliberately uses **synchronous PreOperation (20)** to study a minimal pre-image and Target together after any reviewed earlier preprocessing. This is a tradeoff, not a blanket recommendation: rejection here incurs rollback cost. If early validation is sufficient, design/test a PreValidation version instead; do not just move the step while leaving its code/assumptions unchanged. Inspect `IsInTransaction` rather than assuming all PreValidation executions are outside a transaction.

On Update, `Target` is a **sparse payload**, not a complete record. An absent key means "not supplied in this payload"; a key explicitly present with null means "clear this value." Never use null-coalescing to replace an explicit clear with the old value.

| Operation/input | Effective values to validate |
|---|---|
| Update supplies only Resolved stage | New stage plus existing summary from the pre-image |
| Update supplies only summary | Existing stage plus new summary, including an explicit null |
| Update supplies both | Both Target values take precedence |
| Create | Supplied values plus the reviewed default assumptions; there is no pre-image |

For Update, register a **Pre Image** with alias `Before`, selecting exactly the two policy columns. A pre-image is a snapshot supplied by the step configuration, not a live query. A Post Image is available only in the appropriate PostOperation context; it cannot replace the pre-image in this PreOperation adapter.

Null-valued columns can be absent from an image's attribute dictionary. Absence alone does not tell code whether the column was null or mistakenly excluded from the image projection. Inspect the actual registered image columns and test summary-only updates on an already Resolved row; merely finding an image named `Before` is insufficient.

**Expected result:** an explained stage/transaction choice and exact merge/image contract that preserves explicit nulls and does not invent existing values.

**Microsoft Learn:** [Pipeline stages/transactions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework); [Images, aliases, and availability](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in); [Execution context](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/understand-the-data-context); [Rejection/rollback guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions).

## Step 4 - Write the independent validation helper

Save this source as `ResolutionRule.cs` in the local project. It has no Dataverse connection, SDK service, or external side effect:

```csharp
namespace Learning.Plugins
{
    public static class ResolutionRule
    {
        public static bool NeedsSummary(int? stage, string summary, int resolved)
        {
            return stage == resolved && string.IsNullOrWhiteSpace(summary);
        }
    }
}
```

Predict the outcomes before running tests:

| Stage | Summary | Expected result |
|---|---|---|
| Resolved | Null, empty, or whitespace-only | NeedsSummary is true; adapter must reject |
| Resolved | Meaningful synthetic text | False; this rule permits continuation |
| Open/non-Resolved | Blank | False; other requirements still apply |
| Unset | Blank | False; review Create default/required-field behavior separately |

The helper does not decode `OptionSetValue`, merge payloads, verify registration, authorize a user, or prove that a write committed. Those responsibilities belong to the adapter/platform and their own tests. Null stage here is not a way to guess a missing pre-image or an unreviewed server default.

**Expected result:** a small, explainable rule with deterministic blank/whitespace and stage behavior, independently testable without an environment.

**Microsoft Learn:** [C# methods](https://learn.microsoft.com/en-us/dotnet/csharp/methods); [IsNullOrWhiteSpace](https://learn.microsoft.com/en-us/dotnet/api/system.string.isnullorwhitespace); [Separate plug-in execution responsibilities](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in).

## Step 5 - Connect the rule to a stateless IPlugin adapter

Save this as `ValidateRequestResolution.cs` alongside the helper. Replace the three schema strings and the Resolved number from the approved mapping sheet; do not register the deliberately unconfigured source.

```csharp
using System;
using Microsoft.Xrm.Sdk;

namespace Learning.Plugins
{
    public sealed class ValidateRequestResolution : IPlugin
    {
        private const string TableName = "REPLACE_REQUEST_TABLE_LOGICAL_NAME";
        private const string StageColumn = "REPLACE_REQUEST_STAGE_LOGICAL_NAME";
        private const string SummaryColumn = "REPLACE_RESOLUTION_SUMMARY_LOGICAL_NAME";
        private static readonly int? ResolvedValue = null;

        public void Execute(IServiceProvider serviceProvider)
        {
            if (serviceProvider == null)
                throw new InvalidPluginExecutionException("Plug-in services are missing.");
            var context = serviceProvider.GetService(typeof(IPluginExecutionContext))
                as IPluginExecutionContext;
            var trace = serviceProvider.GetService(typeof(ITracingService))
                as ITracingService;
            if (context == null || trace == null)
                throw new InvalidPluginExecutionException("Plug-in context or tracing is missing.");

            trace.Trace("LEARN-RESOLUTION Correlation={0} Message={1} Stage={2} Depth={3} InTransaction={4}",
                context.CorrelationId, context.MessageName, context.Stage,
                context.Depth, context.IsInTransaction);
            if (!ResolvedValue.HasValue || TableName.StartsWith("REPLACE_", StringComparison.Ordinal) ||
                StageColumn.StartsWith("REPLACE_", StringComparison.Ordinal) ||
                SummaryColumn.StartsWith("REPLACE_", StringComparison.Ordinal))
                throw Reject(trace, "CONFIG", "Configure the learning table, columns, and numeric Resolved value.");

            bool create = string.Equals(context.MessageName, "Create", StringComparison.OrdinalIgnoreCase);
            bool update = string.Equals(context.MessageName, "Update", StringComparison.OrdinalIgnoreCase);
            if ((!create && !update) || context.Stage != 20 || context.Mode != 0 ||
                !string.Equals(context.PrimaryEntityName, TableName, StringComparison.OrdinalIgnoreCase))
                throw Reject(trace, "REGISTRATION", "Review the learning plug-in's table, message, stage, and mode.");
            if (!context.InputParameters.Contains("Target") ||
                !(context.InputParameters["Target"] is Entity))
                throw Reject(trace, "TARGET", "The learning step requires a single Entity Target.");
            var target = (Entity)context.InputParameters["Target"];
            if (!string.Equals(target.LogicalName, TableName, StringComparison.OrdinalIgnoreCase))
                throw Reject(trace, "TABLE", "The learning Target table does not match its registration.");

            Entity before = null;
            if (update)
            {
                if (!context.PreEntityImages.Contains("Before") ||
                    context.PreEntityImages["Before"] == null)
                    throw Reject(trace, "IMAGE", "Configure the Before pre-image with both policy columns.");
                before = context.PreEntityImages["Before"];
            }
            object stage = EffectiveValue(target, before, StageColumn);
            object summary = EffectiveValue(target, before, SummaryColumn);
            if ((stage != null && !(stage is OptionSetValue)) ||
                (summary != null && !(summary is string)))
                throw Reject(trace, "TYPE", "Review the learning Choice/text column mappings.");

            int? stageNumber = stage == null ? (int?)null : ((OptionSetValue)stage).Value;
            if (ResolutionRule.NeedsSummary(stageNumber, (string)summary, ResolvedValue.Value))
                throw Reject(trace, "SUMMARY", "Add a resolution summary before setting Request Stage to Resolved.");
            trace.Trace("LEARN-RESOLUTION accepted by this rule.");
        }

        private static object EffectiveValue(Entity target, Entity before, string column)
        {
            object value;
            if (target.Attributes.TryGetValue(column, out value))
                return value;
            if (before != null && before.Attributes.TryGetValue(column, out value))
                return value;
            return null;
        }

        private static InvalidPluginExecutionException Reject(
            ITracingService trace, string code, string message)
        {
            trace.Trace("LEARN-RESOLUTION rejected: {0}", code);
            return new InvalidPluginExecutionException(message);
        }
    }
}
```

The instance holds no per-execution record/service/context state. Only fixed mappings are static/read-only; platform-cached instances must not retain one invocation's data for the next.

The adapter checks its registration contract, overlays Target keys on `Before`, and validates SDK value types before calling the helper. Returning null from the merge means neither source supplied a value; it is not an error fallback or a fabricated successful record. The Step 3 image/default prerequisites remain mandatory.

Expected policy/setup failures throw `InvalidPluginExecutionException` with a plain, useful message and a sanitized trace reason. Unexpected failures are not swallowed or turned into successful writes. A successful return only permits the pipeline to continue; another component may still reject or alter the operation.

There are **zero organization-service queries, zero extra writes, no external calls, and no parallel/async work** in this adapter. In particular, do not call `Update` on the same row or add `if (Depth > 1) return;`: depth is diagnostic context, not a valid general-purpose exemption from business validation.

**Expected result:** a locally built, stateless SDK adapter that rejects invalid effective values explicitly while leaving the approved operation unchanged when valid.

**Microsoft Learn:** [IPlugin implementation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in); [Stateless implementations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/develop-iplugin-implementations-stateless); [Meaningful synchronous exceptions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions); [Depth cautions](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.iexecutioncontext.depth).

## Step 6 - Register exact steps, minimal images, and solution components

Stop here without explicit environment/deployment approval. Registration can begin rejecting real operations immediately; prepare isolated synthetic fixtures, the actual mapping/build, impact review, and rollback first.

Using approved tools and credentials, verify the target environment, register the reviewed assembly/package, then configure:

| Property | Create step | Update step |
|---|---|---|
| Message | Create | Update |
| Primary table | Actual custom request logical name | Same actual table |
| Stage/mode | PreOperation / Synchronous | PreOperation / Synchronous |
| Run in user's context | Approved Calling User | Approved Calling User |
| Execution order | Reviewed unique order relative to other steps | Reviewed unique order relative to other steps |
| Filtering attributes | Not an Update filter | Both actual Request Stage and Resolution Summary logical names |
| Pre-image | None: no row exists yet | Pre Image alias `Before`, containing exactly both policy columns |
| Deployment/isolation | Supported configuration for the actual online environment/project | Same reviewed configuration |

1. Verify the class, message/table, stage/mode, rank, identity, and enabled status rather than accepting defaults.
2. For Update filtering, either listed column being **included in the payload** triggers the step. It is not proof its value changed. Do not include the primary key or filter only on stage: summary-only clears must also be checked.
3. Review all earlier/later writers of both columns. A later Target mutation can invalidate an earlier check; ordering is part of the design, not a magic assurance.
4. Add the actual assembly/package, processing steps, image definitions/dependencies, and related schema to the project solution through supported tooling. Assembly registration alone does not prove the steps/images will move with the solution.
5. Inspect exported/imported component configuration in the approved target and verify actual runtime invocation. Do not create duplicate steps while troubleshooting.

If existing invalid Resolved rows predate the rule, an unrelated update may not trigger a filtered step. Inventory/remediate old invalid data with approval; this validation is not a bulk repair job.

**Expected result:** two precisely documented, solution-contained registrations and a minimal verified image, or explicit unperformed/Blocked deployment evidence.

**Microsoft Learn:** [Register steps, images, identity, and solution components](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in); [Filtering-attribute semantics](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/include-filtering-attributes-plugin-registration); [Avoid duplicate registration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/do-not-duplicate-plugin-step-registration); [Impersonation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user).

## Step 7 - Test the helper, sparse adapter, and actual entry points

For a first local check, put only the helper and the following `Program.cs` in an approved console test project. Build/run it with that project's supported tools, for example `dotnet run --project .\ResolutionRuleChecks.csproj` for an SDK-style project. Do not deploy this console entry point with the plug-in.

```csharp
using System;
using Learning.Plugins;

public static class Program
{
    private static void Check(bool condition)
    {
        if (!condition)
            throw new InvalidOperationException("Resolution rule check failed.");
    }

    public static void Main()
    {
        const int resolved = 900000001;
        Check(ResolutionRule.NeedsSummary(resolved, null, resolved));
        Check(ResolutionRule.NeedsSummary(resolved, "", resolved));
        Check(ResolutionRule.NeedsSummary(resolved, " \t\r\n", resolved));
        Check(!ResolutionRule.NeedsSummary(resolved, "Synthetic issue explained", resolved));
        Check(!ResolutionRule.NeedsSummary(900000000, null, resolved));
        Check(!ResolutionRule.NeedsSummary(null, null, resolved));
        Console.WriteLine("6 helper checks passed.");
    }
}
```

The two numbers are **synthetic test values**, not recommended environment Choice mappings. Six passing helper checks are only the first layer. Compile the actual adapter against the approved SDK and use the project's test convention/mocked execution context to verify:

| Adapter case | Expected outcome |
|---|---|
| Create Resolved with blank/whitespace summary | Policy exception |
| Create Resolved with meaningful summary | This rule permits continuation |
| Update only stage to Resolved, old summary present | Before summary is used; continuation permitted |
| Update only stage to Resolved, old summary null | Policy exception |
| Clear summary with explicit null/whitespace on already Resolved row | Policy exception; do not fall back to old text |
| Update both to Resolved plus meaningful summary | Target wins over old values |
| Reopen and clear summary together | This rule permits continuation; other rules still apply |
| Missing Target/image, wrong message/table/stage/mode/type, or unconfigured mapping | Explicit configuration failure, not silent success |
| Repeated execution, including a nested depth | Same relevant validation, no cached state or duplicate writes |

Then, only with approval, run normal and negative cases through the **actual main form, bounded import, and SDK/Web API client** as non-admin personas. Include partial updates, default/omitted values, field-access restrictions, and a denied operation. A permission failure is not proof that this policy ran.

For each attempted write, record the operation/payload category, persona, correlation evidence, expected/actual result, and a permitted re-read of the stored row. A rejected Update must leave the prior persisted values intact; a rejected Create must not leave the intended row. Reconcile imports by actual created/updated/rejected counts and row errors; import success banners alone are insufficient.

Test relevant bulk/upsert/specialized paths and concurrent writers separately if the application uses them. Do not claim untested paths are enforced or solve concurrent cross-field updates by adding a depth exemption or blindly retrying failed writes.

Use approved, time-bounded tracing and sanitized correlation/reason data; do not trace summaries, tokens, or whole Target/image payloads. Tracing settings affect the environment and storage, and profiler captures can contain data: approve them, restrict access, and restore the previous settings afterward.

Agree a **numeric per-execution performance budget** before live tests, for example at most 500 ms for this tiny lab adapter. Measure at least ten representative executions and record actual maximum/durations against that agreed budget; this example budget is not a platform guarantee. Microsoft's guidance recommends keeping plug-ins under two seconds; the broader operation limit is not a performance target. A local helper stopwatch does not certify tenant performance.

**Expected result:** distinct helper/SDK-adapter and actual form/import/API results, with stored-row verification, identity, failure, repeat, and measurable performance evidence.

**Microsoft Learn:** [Debug plug-ins](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/debug-plug-in); [Logging/tracing and retention](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing); [Performance guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/analyze-performance); [Bulk-operation plug-ins](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plugin-multiple-operation); [Exception/rollback behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions).

## Step 8 - Complete the eight-item server-validation evidence pack

1. Policy, configuration alternatives, selected entry points, existing validation, and concurrency/bypass/default limitations.
2. Actual table/column/Choice mappings, supported target/SDK/build/package versions, and approved environment/personas.
3. Pure helper/source tests and the reviewed stateless adapter, with no secrets or unneeded service writes.
4. Create/Update step inventory: stage, mode, rank, identity, filters, exact `Before` alias/columns, and dependencies.
5. Local adapter tests proving sparse merge, explicit-null precedence, errors, repeat behavior, and no depth-based exemption.
6. Actual form/import/API evidence, allowed/denied access, correlation IDs, and persisted-state/import reconciliation.
7. Trace/privacy settings, measured durations versus the numeric budget, outstanding targets/issues, and owners.
8. Solution/export/import verification, approved rollback procedure, and Ready or Blocked status.

If another rule rejects first, record that fact; do not disable safeguards just to obtain a plug-in screenshot. A local pass cannot prove deployed registration, platform transactions, permissions, bulk behavior, or tenant performance.

Rollback must be approved and scoped to this customization: review affected users/operations, disable or restore only the intended custom steps/package through the solution process, and restore trace settings. Removing an assembly from a solution is not the same as unregistering it. Do not unregister unrelated/shared components or Microsoft system steps.

**Expected result:** an auditable, accurately scoped server-rule implementation record, with unperformed deployment/runtime checks explicitly Blocked rather than assumed complete.

**Microsoft Learn:** [Registration, solution inclusion, updates, and disabling](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in); [Packaging/dependencies](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package); [Statelessness](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/develop-iplugin-implementations-stateless); [Tracing controls](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing).

## Official references for this part

- [Event framework and pipeline stages](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Synchronous/asynchronous exceptions and rollback](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions)
- [Write a plug-in and SDK services](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plug-in)
- [Supported framework targets](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/supported-customizations)
- [Build/package/signing/dependency constraints](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package)
- [Power Platform CLI plug-in commands](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/plugin)
- [Execution context](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/understand-the-data-context)
- [Steps, images, identities, solution inclusion, and rollback](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in)
- [C# methods](https://learn.microsoft.com/en-us/dotnet/csharp/methods)
- [IsNullOrWhiteSpace](https://learn.microsoft.com/en-us/dotnet/api/system.string.isnullorwhitespace)
- [Stateless implementations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/develop-iplugin-implementations-stateless)
- [Depth property cautions](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.iexecutioncontext.depth)
- [Filtering attributes](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/include-filtering-attributes-plugin-registration)
- [Avoid duplicate steps](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/do-not-duplicate-plugin-step-registration)
- [Impersonation and service identity](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/impersonate-a-user)
- [Debugging/profiling](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/debug-plug-in)
- [Logging/tracing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing)
- [Performance guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/analyze-performance)
- [Single/bulk operation pipelines](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plugin-multiple-operation)
- [Privileged bypass limitations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/bypass-custom-business-logic)

**Practice goal:** build/test the pure rule and SDK adapter locally; with explicit approval, register the two reviewed steps and verify selected form/import/API operations plus the eight evidence items.

**Readiness check:** prove the relevant effective-value and explicit-null cases, actual registration/identity/transaction behavior, stored results, and measured performance without recursion, extra writes, guessed defaults/images, or blanket cross-entry-point claims. No environment operations are implied by this authored lesson.
