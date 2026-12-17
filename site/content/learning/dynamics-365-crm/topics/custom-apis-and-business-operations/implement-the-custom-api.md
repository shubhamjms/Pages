---
title: Implement the Custom API
summary: Walk through the Resolve Request C# handler from input validation to a version-checked write and a typed response.
updated: "2026-12-16"
---

## What goes in the C# project?

The **Custom API definition** tells Dataverse what callers can send and receive. The **handler** is an `IPlugin` class that runs when someone calls that API. In the Northstar example, `Learning.Plugins.ResolveRequest` changes an **In Progress** Service Request to **Resolved** and saves the resolution summary.

| File | What it owns |
|---|---|
| [ResolveRequest.cs](./content/labs/resolve-request/ResolveRequest.cs) | Reads the API request in `Execute`, checks the caller and row, performs the allowed write, and sets the response. |
| [ResolutionInput.cs](./content/labs/resolve-request/ResolutionInput.cs) | Trims the summary, rejects blank or oversized text, and checks the version string's format. |

These are the two files for the plug-in assembly. The caller and console runner are separate. The excerpts below show where to focus in the [full handler listing](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-4-validate-local-input-and-implement-the-caller-scoped-operation); they are not a second implementation to paste over it.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: The Resolve Request handler from inputs to outputs
    accDescr: The main plug-in reads and validates the input parameters, checks access and the saved request, then either verifies a needed update or rules that no write is needed. Only successful paths set output parameters.
    INPUT["1. Read InputParameters<br/>Target, summary, version"] --> CHECK["2. Check the caller and saved row"]
    CHECK -->|In Progress| WRITE["3. Update with version check<br/>Re-read the saved fields"]
    CHECK -->|Already resolved with same summary| REPEAT["Skip the write"]
    CHECK -->|Invalid input, access, or state| ERROR["Return an error"]
    WRITE -->|Verified| OUTPUT["4. Set OutputParameters<br/>RequestId and Outcome"]
    WRITE -->|Conflict or failure| ERROR
    REPEAT --> OUTPUT
```

## 1. Read and validate the inputs

Dataverse calls `Execute` at the Custom API's **MainOperation (30)**. The handler checks that the message matches and that this is a synchronous, transactional call. It reads the values Dataverse supplied:

```csharp
var inputs = context.InputParameters;
var target = inputs.Contains("Target") ? inputs["Target"] as EntityReference : null;
```

`Target` is the row reference supplied by **Entity** binding. The handler rejects a missing target, an empty ID, or the wrong table. It also reads `ResolutionSummary` and `ExpectedRowVersion` by their exact keys. A required string can still contain only spaces, so the input helper trims it and checks for meaningful text. Checking the version's format does **not** prove it's current; Dataverse checks that at the write.

## 2. Check who can act and what is saved

```csharp
var factory = serviceProvider.GetService(typeof(IOrganizationServiceFactory)) as IOrganizationServiceFactory;
var service = factory == null ? null : factory.CreateOrganizationService(context.UserId);
```

The service uses the **execution user**, not a user ID supplied by the caller. The API's execution privilege controls who can call the message; the handler separately checks **Read and Write** access to the request before reading its stage and summary. Dataverse still applies column permissions to reads and writes.

| What the handler finds | What it does |
|---|---|
| Request is **In Progress** | Try the version-checked transition to Resolved. |
| Already **Resolved** with the same saved summary | Return `AlreadyResolved` without writing again, but only after checking access. |
| Already **Resolved** with a different summary, or another stage | Return an error. This API is not a correction or reopen command. |

## 3. Write only when needed and verify the result

```csharp
var change = new Entity(TableName, target.Id) { RowVersion = version };
change[StageColumn] = new OptionSetValue(ResolvedValue.Value);
change[SummaryColumn] = summary;
service.Execute(new UpdateRequest
{
    Target = change,
    ConcurrencyBehavior = ConcurrencyBehavior.IfRowVersionMatches
});
```

This sends **only two fields** with the version the caller saw. A stale version on a needed write produces a conflict, not a blind overwrite or automatic retry. After the write, the handler re-reads both fields and fails if they don't match the intended result.

## 4. Return the declared outputs

```csharp
context.OutputParameters["RequestId"] = target.Id;
context.OutputParameters["Outcome"] = outcome;
```

Dataverse uses these values in the response. `RequestId` is a `Guid`; `Outcome` is either `Resolved` or `AlreadyResolved`. The handler sets them only after a successful branch. On failure it returns an error rather than a success-shaped response.

## Build, attach, and test

1. Put the two files in a signed **.NET Framework 4.8** class library referenced to the Dataverse SDK. Use the actual API name, table and column logical names, Choice values, and summary length in the deployment configuration. Do not define `RESOLVE_REQUEST_OFFLINE_LAB` in that project.
2. With environment approval, register the Release assembly. On the API definition, select `Learning.Plugins.ResolveRequest` in **Plug-in Type**. Do **not** register an extra message step for the main handler. See the [labeled setup screens](#/learn/dynamics-365-crm/custom-apis-and-business-operations/connect-the-handler#attach-the-class-to-the-message).
3. Before testing against Dataverse, run the [end-to-end C# lab](#/learn/dynamics-365-crm/custom-apis-and-business-operations/end-to-end-code). It checks success, repeat calls, and failures with a local fixture. Live permissions, stored results, and rollback need separate environment tests.
