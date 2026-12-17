---
title: Call a Custom API from an external service
summary: "Walk through Northstar's inbound integration: authenticate, read the current row, call the bound Action, and interpret the response."
updated: "2026-12-17"
---

## What the Custom API buys you

A partner service needs to tell Northstar a repair is finished. A direct `PATCH` can set fields, but it doesn't run the **Resolve Request** message. With the Custom API, the service asks for a business outcome and leaves Dataverse in charge of validating it. The model-driven app and Power Automate can call the same contract without reimplementing the rules.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: How a partner service resolves a Northstar request
    accDescr: The partner authenticates as an application user, reads the target row and version, calls Resolve Request, then checks the result or reconciles an unknown outcome.
    AUTH["1. Authenticate<br/>Application user in the target environment"] --> READ["2. Read the Service Request<br/>Get its row ID and ETag"]
    READ --> SEND["3. POST the bound Action<br/>Row ID, summary, observed version"]
    SEND --> VERIFY["4. Verify the response<br/>RequestId and Outcome, or handle the fault"]
```

## Make the inbound call

1. **Verify the caller.** For unattended execution, use a Microsoft Entra application identity mapped to a Dataverse application user in the target environment. Grant the reviewed execution privilege and minimum Read/Write and applicable column access. A valid token is not sufficient. See [caller identity and permissions](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/caller-identity).
2. **Read the target.** Resolve the approved business reference to the correct Service Request GUID. Read only the fields you need to make the decision. For this API, take the digits from the exact row's observed `W/"digits"` ETag for `ExpectedRowVersion`.
3. **Invoke by exact name.** Use the target environment's organization URL, the actual entity-set name and row GUID, and the fully qualified Action name. Send `ResolutionSummary` and `ExpectedRowVersion` in the JSON body. Do not send a second `Target`. Follow the [Web API request template](#/learn/dynamics-365-crm/custom-apis-and-business-operations/call-the-api#call-it-from-the-web-api-or-net-sdk).
4. **Read the business result.** Verify `RequestId` is the row you targeted. `Resolved` means the transition succeeded; `AlreadyResolved` means the saved summary already matched. For a known fault, follow the [failure guide](#/learn/dynamics-365-crm/custom-apis-and-business-operations/actions-for-integrations#handle-faults-without-repeating-a-write-blindly). If the write may have run but you lost the response, reconcile before retrying.

## What to verify before handing it to a partner

| Test | What you should observe |
|---|---|
| Approved caller with a current version and valid summary | `Resolved`, matching request ID, and the expected saved values. |
| Same request and same summary again, with access | `AlreadyResolved`, no second write. This is a state check, not an attempt receipt. |
| Forbidden caller, wrong stage, or stale version on a needed write | A fault, not success. Check that the operation didn't make the prohibited change. |
| Response lost after the write may have committed | A permitted re-read or durable receipt before any decision to retry. |

Use the [offline C# lab](#/learn/dynamics-365-crm/custom-apis-and-business-operations/end-to-end-code) to practice the contract first; credentials, authorization, HTTP response handling, and metadata need separate integration tests. If the partner only needs notification, see [events and callbacks](#/learn/dynamics-365-crm/custom-apis-and-business-operations/events-and-callbacks) instead.

**References:** [Authenticate to Dataverse with OAuth](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/authenticate-oauth) · [Invoke a bound Web API Action](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-actions).
