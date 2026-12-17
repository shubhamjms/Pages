---
title: Call and verify the Custom API
summary: See where to enter the row ID and inputs in Power Automate, the Web API, and the .NET SDK, then verify the result.
updated: "2026-12-16"
---

## Send one request to the same operation

The app, integration, or flow chooses **when** to call **Resolve Request**. Dataverse runs the same handler for the same named message. What changes is **how the caller passes the target row**.

| Caller | Where the target goes | Where the two strings go |
|---|---|---|
| **Power Automate** | **Row ID** on **Perform a bound action** | In the selected Action's parameter fields. |
| **Web API** | The entity set and row GUID in the URL | In the JSON body. Do not send another `Target` in that body. |
| **.NET SDK** | `Target` as an `EntityReference` | In `OrganizationRequest.Parameters` under the exact keys. |
| **Model-driven app JavaScript** | The bound `entity` in the execute request | In the request object, with matching metadata. See the [Part 17 JavaScript example](#/learn/dynamics-365-crm/client-side-customization/javascript-custom-action). |

Use the approved name, real GUID of a synthetic request, and the version observed for that same row. The diagrams and examples don't call an environment on their own.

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

Use the actual **entity-set name** and the fully qualified bound Action. When the observed version comes from a Dataverse ETag in the form `W/"digits"`, pass the digits required by this contract, not the wrapper. For .NET, build an `OrganizationRequest` with the unique name, put the `EntityReference` in `Target`, and call `Execute` on the approved service. See the [complete SDK request builder and Web API example](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-6-invoke-the-same-contract-through-the-sdk-web-api-or-a-flow).

## Check the result, not just the success status

| What the caller gets | What to verify |
|---|---|
| `Resolved` | The ID matches the request. A permitted re-read confirms the saved stage and summary. |
| `AlreadyResolved` | The stored summary already matches. This path does not write again. |
| Permission error or conflict | Do not treat it as success. Check access or the current row and get a new business decision if needed. |
| No response after a timeout | The write might have happened. Inspect the permitted stored state before considering a retry. |

**References:** [Perform a bound Dataverse action in a flow](https://learn.microsoft.com/en-us/power-automate/dataverse/bound-unbound) · [Invoke Custom APIs through the Web API or SDK](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api#invoking-custom-apis).
