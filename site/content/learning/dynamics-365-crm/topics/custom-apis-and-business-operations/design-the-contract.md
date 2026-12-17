---
title: Design the Custom API contract
summary: Choose an Action or Function, decide what it is bound to, and define the inputs and results for Northstar's Resolve Request operation.
updated: "2026-12-17"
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

**Question 1: Is the caller asking Dataverse to do something, or just to answer a question?** This is the **Is Function** field. Decide this separately from which row or table the call points to.

| What the caller wants | What to select | Simple example |
|---|---|---|
| **Do something:** change a row, start work, or send a notification. | **Is Function = No** makes it an **Action** (`POST` in the Web API). An Action can also return data. | **Resolve Request** saves the resolution and returns the outcome. |
| **Answer a question:** calculate or return a result without making changes or starting work. | **Is Function = Yes** makes it a **Function** (`GET` in the Web API). Declare at least one response property. | **Get Resolution Readiness** answers “Can I resolve this request?” and leaves the row alone. |

For a normal row read or list, start with standard Dataverse operations. Use a Custom API Function when there is a reusable calculation or rule to run. If a cloud flow must use the Dataverse connector's **Perform a bound action** or **Perform an unbound action** card, choose an Action even for a read-only operation. Those cards don't call Functions.

Here, **Action** means the Web API operation type. See [Custom API vs. Custom Action](#/learn/dynamics-365-crm/custom-apis-and-business-operations/custom-api-vs-custom-action) for the difference between that type and a classic **Custom Process Action**.

## Choose what the call targets

**Question 2: What does the call point to?** Choose one option in **Binding Type**. **Global** means **unbound**; it is not a separate Yes/No field.

| Binding Type | Select it when the call points to… | What to fill in |
|---|---|---|
| **Global** | **No specific table or row.** Example: “Is the support desk open now?” | Leave **Bound Entity Logical Name** blank. Add explicit inputs if the operation needs them. |
| **Entity** | **One row** in a specific table. Example: “Resolve this Service Request.” | Enter the table's **logical name**. The caller identifies the row, and Dataverse supplies an implicit `Target` of type `EntityReference`. Don't define a second one. |
| **EntityCollection** | **A table's collection**, not one row. Example: “How many Service Requests qualify for assignment?” | Enter the table's **logical name**. There is no implicit `Target` or selected-row list. The code defines which rows to use; if the caller needs to specify particular rows, design an explicit input. |

In Power Automate, **Perform an unbound action** is for a **Global Action**. For the **Entity-bound** Resolve Request lab, choose **Perform a bound action** and supply the Service Request **Row ID**.

## Put the two choices together

| Example | Is Function | Binding Type | Why |
|---|---|---|---|
| **Check API Connection** | **No (Action)** | **Global** | A test call that needs no table or row and returns no output. An Action doesn't have to write. |
| **Is Support Open?** | **Yes (Function)** | **Global** | Uses the support schedule to return a yes/no answer, with no row as the target. |
| **Resolve Request** | **No (Action)** | **Entity** | Changes one Service Request. |
| **Get Resolution Readiness** | **Yes (Function)** | **Entity** | Checks the same row without changing it. Same binding, different purpose. |
| **Count Assignable Requests** | **Yes (Function)** | **EntityCollection** | Evaluates assignment rules across the Service Request table and returns a count. It doesn't assign anything. |

Only **Check API Connection** and **Resolve Request** are course exercises; the other rows illustrate choices. **Resolve Request** acts on the custom Service Request table: it doesn't close a standard Case or complete a business process flow. See the [labeled Power Apps form](#/learn/dynamics-365-crm/custom-apis-and-business-operations/api-settings#read-the-power-apps-definition-form) for where to select the options.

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
