---
title: Call and verify the Custom API
summary: Follow one Resolve Request case from a model-driven app button, Power Automate, the Web API, and the .NET SDK.
updated: "2026-12-17"
---

## Send one request to the same operation

**Case: the charger on Service Request SR-042 was replaced.** The request is **In Progress**, and the technician has saved the summary `Replaced the charger.` An app button, a flow, or an external service can ask Dataverse to **Resolve Request**. Each sends the row's GUID, the same summary, and the version just read for that row. The same plug-in runs regardless of which client called it.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Four ways to call the same Resolve Request operation
    accDescr: A model-driven app button, cloud flow, Web API client, or SDK client invokes the same message. The associated plug-in implements the rule, and the result goes back to the caller.
    JS["Model-driven app button<br/>JavaScript execute"] --> API["Resolve Request<br/>Same named Dataverse Action"]
    FLOW["Power Automate<br/>Perform a bound action"] --> API
    HTTP["External HTTP client<br/>Web API POST"] --> API
    SDK[".NET client<br/>SDK Execute"] --> API
    API --> HANDLER["Same main plug-in<br/>Checks caller, row, and version"]
    HANDLER --> RESULT["Result to caller<br/>RequestId and Outcome, or a fault"]
```

| Caller | Where the target goes | Where the two strings go |
|---|---|---|
| **Power Automate** | **Row ID** on **Perform a bound action** | In the selected Action's parameter fields. |
| **Web API** | The entity set and row GUID in the URL | In the JSON body. Do not send another `Target` in that body. |
| **.NET SDK** | `Target` as an `EntityReference` | In `OrganizationRequest.Parameters` under the exact keys. |
| **Model-driven app JavaScript** | The bound `entity` in the execute request | In the request object, with matching metadata. See the [Part 17 JavaScript example](#/learn/dynamics-365-crm/client-side-customization/javascript-custom-action). |

Use the approved name and an authenticated caller. Choose **one** route for the first live practice call. If you want all four callers to get a first-time `Resolved` result, use separate synthetic **In Progress** rows. Calling again on the same row with the same summary and proper access is a repeat test, not a second resolution.

## Call it from a model-driven app button

1. Use the [Part 17 JavaScript action lab](#/learn/dynamics-365-crm/client-side-customization/javascript-custom-action) to test `requestAction.js` offline. For an approved live exercise, verify the table logical name, Custom API unique name, and summary column, then upload and publish the script web resource.
2. In the app designer, open the Service Request **Main form** command bar. Create a **Resolve request** command with **Run JavaScript**. Select your `requestAction.js` library. Enter `NorthstarTraining.RequestAction.resolve` without parentheses and pass `PrimaryControl` as parameter 1 so the function knows which form is open. Save and publish the command only in the approved practice app.
3. Open an approved saved request with no unsaved changes. The script reads the saved summary and row version, asks for confirmation, then calls the Action. Cancelling sends no Action. After a successful call, reopen the row to check its stage and summary.

```screenshot-callouts
image: ../../images/part07-learn-command-action.png
title: Wire the form command to JavaScript
caption: Microsoft Learn reference shows a different command. Use the same fields but enter the Northstar library and function. Use PrimaryControl for this Main form example, not the grid parameters shown.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer#use-javascript-for-actions
labelsExpanded: true
callouts:
  - y: 54
    title: Action
    detail: Choose Run JavaScript for the Resolve request button.
  - y: 126
    title: Library
    detail: Select the published requestAction.js script web resource.
  - y: 175
    title: Function name
    detail: Enter the full function name from step 2, without parentheses.
  - y: 261
    title: Parameter 1
    detail: Use PrimaryControl. It supplies the current Main form.
```

The line that sends the request is from the tested Part 17 library. `ResolveRequest` supplies the bound `entity` and the two named inputs. Its `getMetadata` tells Dataverse that `entity` is the row binding and `operationType: 0` is an Action.

```javascript
const response = await Xrm.WebApi.online.execute(new ResolveRequest(id, summary, version));
```

This is the send line, not a standalone script. Use the [full JavaScript and mock test](#/learn/dynamics-365-crm/client-side-customization/javascript-custom-action#step-2-write-the-suggested-solution) for the read, confirmation, and response handling. Don't use `updateRecord()` to bypass the Action.

## Call it from Power Automate

1. In a practice flow, add **Microsoft Dataverse → Perform a bound action**. Don't choose **Perform an unbound action** for this example.
2. Select your **Service Request** table, the exact **Resolve Request** action, and the request's **Row ID**. Use the actual GUID, not a display reference such as `SR-001`.
3. Map `ResolutionSummary` and `ExpectedRowVersion` from approved earlier inputs or a verified read. The fields appear according to the action's metadata. Do not substitute the run time or a made-up version.
4. Review the connection identity, permission, and retry settings before running it. The connector does not automatically use the identity of whoever last edited the row.

```screenshot-callouts
image: ../../images/part20-learn-api-bound-action.png
title: Find the target and inputs in Power Automate
caption: Microsoft Learn reference shows a built-in Predict action on AI Models. Use the same card for Northstar, but choose Service Request, your Resolve Request action, and its own inputs.
labelsExpanded: true
callouts:
  - y: 101
    title: Table name
    detail: Pick the custom Service Request table used in the API binding.
  - y: 155
    title: Action Name
    detail: Choose the registered Resolve Request action, not Predict.
  - y: 209
    title: Row ID
    detail: Pass the GUID of the same request you read.
  - y: 292
    title: Action-specific inputs
    detail: Map ResolutionSummary and ExpectedRowVersion for this lab.
```

If the action is missing, verify the environment, table, **Entity** binding, Action/Function setting, and discoverable metadata. Recheck the connector card after selecting the right table. **Enabled for Workflow** is for the *classic Dataverse workflow designer*; it is not the switch for this connector card.

## Call it from the Web API or .NET SDK

For the Web API, use an approved authenticated client against the learning environment. This is a template, not a runnable URL:

```http
POST [Org URI]/api/data/v9.2/[EntitySet]([RowGuid])/Microsoft.Dynamics.CRM.[ApiUniqueName]
Content-Type: application/json

{
  "ResolutionSummary": "Replaced the charger.",
  "ExpectedRowVersion": "[ObservedVersionDigits]"
}
```

Use the actual **entity-set name** and the fully qualified bound Action. When the observed version comes from a Dataverse ETag in the form `W/"digits"`, pass the digits required by this contract, not the wrapper.

For .NET, use the [complete SDK request builder](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-6-invoke-the-same-contract-through-the-sdk-web-api-or-a-flow). It creates an `OrganizationRequest` and puts the `EntityReference` in `Target` plus both strings in the parameters. After retrieving the row and its `RowVersion`, pass the request to your approved, already authenticated SDK client:

```csharp
var request = ResolveRequestCall.Build(apiName, tableLogicalName, rowId, summary, observedVersion);
var response = service.Execute(request);
```

The Web API caller checks the JSON response; the SDK caller checks `response.Results`. The model-driven app uses the signed-in user and a flow uses its Dataverse connection, so test each caller's approved access.

## Check the result, not just the success status

| What the caller gets | What to verify |
|---|---|
| `Resolved` | The ID matches the request. A permitted re-read confirms the saved stage and summary. |
| `AlreadyResolved` | The stored summary already matches. This path does not write again. |
| Permission error or conflict | Do not treat it as success. Check access or the current row and get a new business decision if needed. |
| No response after a timeout | The write might have happened. Inspect the permitted stored state before considering a retry. |

Next, see [Actions for integrations, callbacks, and errors](#/learn/dynamics-365-crm/custom-apis-and-business-operations/actions-for-integrations) for when to use the Action and how callers should handle faults and uncertain writes.

**References:** [Perform a bound Dataverse action in a flow](https://learn.microsoft.com/en-us/power-automate/dataverse/bound-unbound) · [Invoke Custom APIs through the Web API or SDK](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api#invoking-custom-apis).
