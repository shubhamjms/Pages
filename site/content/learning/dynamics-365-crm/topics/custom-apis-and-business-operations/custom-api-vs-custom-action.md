---
title: Custom API vs. Custom Action
summary: Compare a classic Custom Process Action with a Custom API, and learn what Action and Function mean in the Web API.
updated: "2026-12-16"
---

## What does Action mean here?

**Both a classic Custom Process Action and a Custom API can add a named operation to Dataverse.** The difference is how you define and implement that operation.

| Term | What it means |
|---|---|
| **Custom Process Action** (often called **Custom Action**) | The classic way to define a named Dataverse operation. Its main logic is a process you build in the classic workflow designer. |
| **Custom API** | The code-first way to define a named Dataverse operation and its typed inputs and outputs. A plug-in can implement the main logic. |
| **Action** in the Dataverse Web API | An operation invoked with `POST` that **can** change data. A classic Custom Process Action is always an Action. A Custom API is an Action when **Is Function = No**; otherwise it is a Function. |

An OData **Function** is called with `GET` and should not change data. And in Power Automate, an **action card** is just a flow step. The Dataverse **Perform a bound action** card can invoke a compatible Dataverse Action; it does not tell you how that Action was built.

## Same business operation, two implementations

Imagine Northstar needs a named operation, **Resolve Request**. Here are two alternative designs, not two steps of the same operation.

```flow-explorer
id: part20-custom-action-vs-api
title: The caller asks for a named operation in both designs
expanded: true
cases:
  - label: Classic Custom Process Action
    steps:
      - { label: Call Resolve Request, detail: The caller sends the declared inputs to the named Action. }
      - { label: Run the classic process, detail: Workflow designer steps check the request and perform the allowed updates. }
    outcome: The classic process definition owns the main logic.
  - label: Custom API configured as an Action
    steps:
      - { label: Call Resolve Request, detail: The caller sends the declared inputs to the named Action. }
      - { label: Run the main plug-in, detail: The class selected in Plug-in Type checks the request and performs the allowed updates. }
    outcome: The associated plug-in owns the main logic in this design.
```

| Question | Classic Custom Process Action | Custom API |
|---|---|---|
| **Where do you define it?** | In a classic process with category **Action**. | In a **Custom API** definition, with request parameters and response properties as needed. |
| **Where does the main logic live?** | In classic workflow steps. A custom workflow activity can add reusable C# logic without moving the whole process into code. | In the associated plug-in for an operation like Resolve Request. No separate message step is needed for that main handler. |
| **What can it expose?** | An Action only. It can be unbound or bound to one row. | An Action or Function. It can be unbound, bound to one row, or bound to a table collection. |
| **Can you require a specific privilege to call it?** | There is no equivalent **Execute Privilege Name** setting on the action definition. This does not bypass Dataverse security. | You can require an existing privilege through **Execute Privilege Name**. Still check permissions for the data the operation uses. |

## When to use each

- **Keep a working classic Custom Process Action** when an existing system relies on its workflow steps and it still meets the requirement. Don't replace it just because the name sounds older.
- **Choose a Custom API for a new code-first operation** when different callers need the same rules and result. Northstar uses one for **Resolve Request** because the handler checks the allowed status change, verifies the caller's row version before a needed write, and returns a defined outcome.
- **Use a Custom API as a Function** when callers need a read-only operation, such as **Get Resolution Readiness**. If the operation is called using the Dataverse connector's standard **Perform Action** cards, it must be an Action.

Before replacing a classic action, compare its callers, binding, inputs, outputs, permissions, and behavior on errors. A matching display name does **not** make a Custom API a drop-in replacement.

**Next:** [Choose Action or Function](#/learn/dynamics-365-crm/custom-apis-and-business-operations/design-the-contract#choose-action-or-function) · [See the classic Perform Action screen and compatibility notes](#/learn/dynamics-365-crm/custom-apis-and-business-operations/workflow-plugin-or-custom-api#call-a-custom-api-from-a-classic-workflow).

**References:** [Microsoft Learn: Compare Custom Process Actions and Custom APIs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-actions#compare-custom-process-action-and-custom-api) · [Microsoft Learn: Create and use Custom APIs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api).
