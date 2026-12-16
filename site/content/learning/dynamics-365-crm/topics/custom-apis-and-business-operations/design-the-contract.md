---
title: Design the Custom API contract
summary: Choose an Action or Function, decide what it is bound to, and define the inputs and results for Northstar's Resolve Request operation.
updated: "2026-12-16"
---

## What is a Custom API?

A Custom API gives Dataverse a **named operation**. Instead of making each caller decide how to change the stage and summary, Northstar can give them one operation to call: **Resolve Request**. The **contract** says what to send and what comes back. The **handler** applies the rules.

For the difference between calling that operation and saving a row normally, see [Custom API vs. plug-in](#/learn/dynamics-365-crm/custom-apis-and-business-operations/custom-api-vs-plug-in).

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: The four pieces of the Resolve Request operation
    accDescr: A caller sends a request to a named API. Dataverse runs its main plug-in. The plug-in returns the declared result or an error.
    CALLER["1. Caller<br/>App, SDK client, or flow"] --> MESSAGE["2. Named message<br/>Resolve Request"]
    MESSAGE --> HANDLER["3. Main plug-in<br/>Check and resolve"]
    HANDLER --> RESULT["4. Result<br/>Request ID and outcome, or error"]
```

## Choose Action or Function

| Choice | What it means | Northstar example |
|---|---|---|
| **Action** (`Is Function = No`) | Call it with `POST` in the Web API. Use it for an operation that can change something. | **Resolve Request** updates the request, so it is an Action. |
| **Function** (`Is Function = Yes`) | Call it with `GET` in the Web API. It should not change data and must declare at least one response property. | **Get Resolution Readiness** could return a result without resolving the request. |

Use an Action if you need the Dataverse connector's standard **Perform a bound action** or **Perform an unbound action** card. Those cards don't call Functions.

Here, **Action** means the Web API operation type. See [Custom API vs. Custom Action](#/learn/dynamics-365-crm/custom-apis-and-business-operations/custom-api-vs-custom-action) for the difference between that type and a classic **Custom Process Action**.

## Choose what the call targets

| Binding | What the caller points to | What to remember |
|---|---|---|
| **Global** | No implicit table or row | Add explicit inputs if your operation needs to find a target. |
| **Entity** | One row of the selected table | Dataverse supplies an implicit `Target` of type `EntityReference`. Don't define a second one. |
| **EntityCollection** | The collection for a table | This binds the operation to an entity set; it does not automatically pass a selected list of rows to your code. |

**Northstar uses Entity binding:** the action targets one row of the **custom Service Request table**. It does not close a standard Case or complete a business process flow.

## Write the exact request and response

`learn_ResolveRequest` is an example unique name. Use the actual prefix of the solution publisher and keep the message name and member names consistent with the C# build and the caller.

| Direction | Exact name | Type | Where the value comes from |
|---|---|---|---|
| Implicit input | `Target` | EntityReference | The bound Service Request. The Web API gets it from the URL; an SDK caller provides it in the request. |
| Required input | `ResolutionSummary` | String | The caller supplies meaningful text. The handler trims it and checks the column's length limit. |
| Required input | `ExpectedRowVersion` | String | The version the caller observed for that same row. This is not a timestamp or a number to invent. |
| Output | `RequestId` | Guid | The ID of the row the caller targeted. |
| Output | `Outcome` | String | `Resolved` for a new transition, or `AlreadyResolved` when the saved summary already matches. |

If the needed write has a stale version, return a conflict rather than overwriting the newer row. If a repeat supplies a different summary to a resolved request, reject it. These are Northstar's business rules, not guarantees that come with every Custom API.

**Before creating it:** Check the [exact lab contract](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-2-write-the-exact-request-response-and-repeat-contract) and decide on [classic workflow compatibility](#/learn/dynamics-365-crm/custom-apis-and-business-operations/workflow-plugin-or-custom-api#call-a-custom-api-from-a-classic-workflow). Some settings are locked after the first save.

**References:** [Custom API actions, functions, and bindings](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api) · [Definition fields and types](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables).
