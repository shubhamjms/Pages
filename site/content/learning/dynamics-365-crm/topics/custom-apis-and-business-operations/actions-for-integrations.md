---
title: Actions for integrations, callbacks, and errors
summary: Choose the right Dataverse operation, distinguish an immediate response from a later callback, and recover safely when a write has an unknown outcome.
updated: "2026-12-17"
---

## When should an integration call an Action?

Use an Action when the caller wants **one named business operation**, not just a row change. Northstar's portal, app, and flow can all call **Resolve Request** instead of each deciding how to validate the stage, save the summary, and handle a repeat.

| Scenario | Choose | Why |
|---|---|---|
| Read a request or edit an ordinary field | **Standard CRUD** | No custom message is needed for routine row operations. |
| Calculate resolution readiness without saving anything | **Custom API Function** if a standard read isn't enough | It's a read-only operation with a declared result. |
| Resolve a request from several callers | **Custom API Action** | One typed contract owns the checks, write, and outcome. |
| Reject an invalid save, even when the caller sends a direct Update | **Plug-in on the standard event** | Direct Update does not call Resolve Request or apply its checks. |
| An existing integration already calls a working classic Action | **Keep the Custom Process Action** unless there's a reason to migrate | Check existing callers, parameters, security, and faults before changing it. |
| Notify a partner after a resolution or wait for an external system | **Flow, queue, or configured webhook** | Separate external delivery and recovery from the short Dataverse transaction. |

See [standard operations vs. a Custom API](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/choose-an-operation) and [Custom API vs. Custom Action](#/learn/dynamics-365-crm/custom-apis-and-business-operations/custom-api-vs-custom-action) for the selection rules in more depth.

For the practical paths, see [call a Custom API from an external service](#/learn/dynamics-365-crm/custom-apis-and-business-operations/external-service-integration) and [subscribe to an Action or send a callback](#/learn/dynamics-365-crm/custom-apis-and-business-operations/events-and-callbacks).

## Response, client callback, or later notification?

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Immediate Action response and separate asynchronous completion
    accDescr: In Northstar today the caller receives the Resolve Request result or fault in the same call. In a separate asynchronous design the caller receives a job ID, and a worker later records completion for polling or notification.
    SYNC["Northstar today<br/>Caller sends Resolve Request"] --> RESOLVE["Dataverse validates and resolves"]
    RESOLVE --> RESPONSE["Same call<br/>Result or fault"]
    ASYNC["Separate design for long work<br/>Caller submits a request"] --> ACCEPT["Save a job<br/>Return its ID, not completion"]
    ACCEPT --> WORK["After commit<br/>Worker processes and saves status"]
    WORK --> NOTIFY["Later<br/>Caller polls, or receives a notification"]
```

- **Response to this call:** Web API returns a response or an error; .NET SDK `Execute` returns a result or throws a fault. Read the actual `RequestId` and `Outcome` before you report success. In Power Automate, put the next business step on the action's success path and configure a separate **run after** path for failure or timeout.
- **JavaScript callback:** `.then(...)` or `await` handles the response in the model-driven app. That code runs in the caller, not as a second request from Dataverse. See the [working JavaScript caller](#/learn/dynamics-365-crm/client-side-customization/javascript-custom-action).
- **Later callback:** When a partner needs the result after longer work, design that separately. A job ID means **accepted, not completed**. Let the partner poll an authorized status endpoint or deliver a notification to an authenticated, preconfigured receiver. Keep a stable operation ID to match the job, retries, and notification; handle duplicate deliveries at the receiver. Save the final status so a missed notification can be reconciled. The Northstar lab sends **no webhook or completion notification**.

## Handle faults without repeating a write blindly

| What happened | What to do |
|---|---|
| Blank summary, missing input, or invalid transition | Fix the input or business state first. Don't retry the same invalid command. |
| Caller lacks the required access | Check the calling identity, API execution privilege, and applicable row and column access. Don't elevate the caller to bypass the error. |
| Version conflict | Re-read the same row. Decide again using the new state; don't just replace the version and resubmit the old decision. |
| Throttled or temporarily unavailable **read** | Retry within a time and attempt limit; honor `Retry-After` when supplied and within budget. See the [Part 21 paging guide](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/query-and-page). |
| Timeout, lost response, or transport failure after sending a **write** | Treat it as an **unknown outcome**. Re-read the row or consult a durable operation receipt before deciding whether to retry. Never apply a read retry policy to a write. |

**Server-side:** Return an actionable `InvalidPluginExecutionException` for an expected business rejection. Never report `Resolved` after a failed write or expose raw exception details to the caller. A fault from a synchronous plug-in rolls back Dataverse work in its transaction; it cannot undo a message or other side effect already sent to a different system. Keep external delivery out of the synchronous handler. Use approved diagnostics to record the operation/correlation ID and error category, not tokens or the resolution text.

**Northstar example:** A call times out after sending `Replaced the charger.` If an authorized re-read finds **Resolved** with the matching summary, the desired state is already present; don't write it again. That's not proof of which call saved it. If the summary differs, the version changed, or you can't read the row, don't automatically resubmit. An integration that must identify the exact attempt needs a durable receipt and a repeat-safe contract keyed by operation ID. The lab's `AlreadyResolved` path checks matching **state**, not a delivery receipt.

**References:** [Handle exceptions in a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/handle-exceptions) · [Model-driven app `execute` callbacks](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/online/execute) · [Dataverse business events and delivery options](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/business-events).
