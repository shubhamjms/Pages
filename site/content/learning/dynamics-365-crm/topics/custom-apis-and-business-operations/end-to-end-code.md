---
title: End-to-end C# lab
summary: Run the Resolve Request SDK caller and main plug-in locally, then see how to wire the same code to a Dataverse Custom API.
updated: "2026-12-16"
---

## What you'll build

The **Resolve Request** Custom API takes a Service Request row, a resolution summary, and the version that the caller saw. Its plug-in checks the request, updates it only when allowed, and returns `RequestId` and `Outcome`. This exercise runs the real C# handler with a fake Dataverse service. **It does not sign in, register anything, or update Dataverse.**

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Run the SDK caller and handler together
    accDescr: The SDK caller builds the named request. The main plug-in validates it and asks the local fixture to perform the version-checked write. The caller reads the response or gets an error.
    CALL["1. Build SDK request<br/>Target, summary, version"] --> HANDLER["2. Run ResolveRequest.Execute<br/>Check access, input, and state"]
    HANDLER --> ROW["3. Use the fake Dataverse service<br/>Verify any needed update"]
    ROW --> RESULT["4. Check the response<br/>RequestId and Outcome, or error"]
```

## Save and run the five files

Use Windows with a **.NET SDK** and the **.NET Framework 4.8 Developer Pack**. Save these five files with their exact names in one folder. If a link opens the file in the browser, use **Save as**. Restore uses the declared Dataverse SDK NuGet package, not a Dataverse connection.

| File | What to read first |
|---|---|
| [ResolutionInput.cs](./content/labs/resolve-request/ResolutionInput.cs) | Trims the summary, rejects blank or oversized input, and checks the shape of the version string. |
| [ResolveRequest.cs](./content/labs/resolve-request/ResolveRequest.cs) | Implements the Custom API's `IPlugin.Execute` method and sets the output values. |
| [ResolveRequestCall.cs](./content/labs/resolve-request/ResolveRequestCall.cs) | Builds the `OrganizationRequest` with the exact message name and three input keys. It does not execute the request. |
| [Program.cs](./content/labs/resolve-request/Program.cs) | Supplies a fake caller and row, runs the handler, and checks the result and write count. |
| [ResolveRequestLab.csproj](./content/labs/resolve-request/ResolveRequestLab.csproj) | Builds the console runner with the offline fixture enabled. This is not a deployable plug-in project. |

From that folder, run:

```powershell
dotnet run --project .\ResolveRequestLab.csproj
```

| Check | Expected result |
|---|---|
| Resolve a request with a valid summary and version | `Resolved`, exact request ID, one verified write with trimmed text. |
| Repeat the same resolution | `AlreadyResolved`, no second write. |
| Repeat with a different summary | Error; the saved summary is unchanged. |
| Repeat without write access | Error, even though a matching repeat would not write. |
| Submit a stale version | Conflict, no retry and no saved write. |
| Submit whitespace only | Input error before reading or writing the row. |
| Run outside a transaction | Context error before accessing the row. |
| Simulate a failure when checking the saved result | Error with no success outputs. **The fake does not model rollback.** |

Read the [full handler walkthrough](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-4-validate-local-input-and-implement-the-caller-scoped-operation) or the [SDK caller and Web API examples](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-6-invoke-the-same-contract-through-the-sdk-web-api-or-a-flow) in the chapter for the full listing and explanation.

## Connect the code to a real Custom API after approval

1. In a separate **signed .NET Framework 4.8 class library**, add only `ResolutionInput.cs` and `ResolveRequest.cs` from this lab and reference the Dataverse SDK. Do **not** register the console executable or define `RESOLVE_REQUEST_OFFLINE_LAB` in the deployable project.
2. Replace the `REPLACE_...` names and null configuration in `ResolveRequest.cs` with verified API and table names, Choice values, and summary length. The sample names `lab_...`, versions `100`/`101`, and Choice values `20`/`30` are for the fixture only. Build the signed Release DLL.
3. Use the [creation guide](#/learn/dynamics-365-crm/custom-apis-and-business-operations/create-the-api) to register the reviewed assembly first, then define an **Entity-bound Action**. Add required `String` inputs `ResolutionSummary` and `ExpectedRowVersion`; add `RequestId` (`Guid`) and `Outcome` (`String`) outputs. Dataverse supplies `Target`.
4. [Set or verify the API's Plug-in Type](#/learn/dynamics-365-crm/custom-apis-and-business-operations/connect-the-handler) as `Learning.Plugins.ResolveRequest`. Do not register a separate message step for its main implementation.
5. In a separately approved authenticated SDK client, use `ResolveRequestCall.Build` with the verified names and the version observed for the same row, then call `service.Execute`. Confirm the response ID and outcome and re-read the row. See [Call and verify the Custom API](#/learn/dynamics-365-crm/custom-apis-and-business-operations/call-the-api) for the equivalent Web API and Power Automate mappings.

Passing the console checks confirms the request, handler, and response agree **in the fixture**. Live metadata, permissions, transaction rollback, and integration behavior require their own tests.
