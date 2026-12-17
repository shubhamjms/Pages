---
title: Workflow, plug-in, or Custom API?
summary: Choose between a classic process, a reusable workflow activity, and a named operation, and learn when a classic workflow can call a Custom API.
updated: "2026-12-16"
---

This page is a reference for choosing a tool. If you're new to Custom APIs, [start with the basics](#/learn/dynamics-365-crm/custom-apis-and-business-operations#1-start-with-the-basics) first.

## Start with what should call the logic

**A workflow decides what happens next. A Custom API gives callers one named operation to ask for.** A plug-in is code that can run on a Dataverse operation or implement a Custom API. These tools can work together; they are not interchangeable.

| Option | What starts it | Use it when |
|---|---|---|
| **Classic workflow** | A configured event, an on-demand command, or a parent workflow starts the process. Its conditions decide which steps run. | You are maintaining an existing classic process and need to branch, update records, or call steps. |
| **Custom workflow activity** | A classic workflow or supported classic process reaches a `CodeActivity` step. | Several classic processes need the same calculation with mapped inputs and outputs, such as building a follow-up note. |
| **Plug-in on a standard event** | A supported Dataverse message matches its registered step. | A rule must apply to the operation, such as validating a save from a form or integration. |
| **Classic Custom Process Action** | A caller asks for a named Dataverse Action. | An existing named action already has business logic in the classic workflow designer. It can reuse a custom workflow activity. |
| **Custom API** | A caller invokes its named Action or Function. | An app, flow, or integration needs a shared, typed operation, typically with a plug-in as the main handler. |
| **Power Automate cloud flow** | A trigger or explicit call starts a flow. | You need orchestration across systems, such as sending a Teams notification after the request is resolved. |

```flow-explorer
id: part20-who-calls-the-logic
title: Three different reasons for code to run
expanded: true
cases:
  - label: Plug-in reacts to Update
    steps:
      - { label: Save the row, detail: Dataverse receives a matching Update operation. }
      - { label: Run the registered step, detail: Synchronous validation can reject the save. }
    outcome: The caller doesn't need to know a separate operation name.
  - label: Workflow activity calculates a note
    steps:
      - { label: Reach the custom step, detail: The parent workflow supplies the row's summary. }
      - { label: Return the text, detail: A later workflow step decides whether to save it. }
    outcome: The activity does not run unless its parent reaches it.
  - label: Custom API resolves a request
    steps:
      - { label: Call Resolve Request, detail: The client explicitly asks Dataverse for this named operation. }
      - { label: Execute its main handler, detail: The API checks the request and returns an outcome or error. }
    outcome: Direct Update does not call this API automatically.
```

**What fits best for Northstar?** Use the **Custom API** to give supported callers one Resolve Request contract. If a separate rule must also hold when callers update the table directly, enforce it on the supported write paths; naming a Custom API does not prevent an authorized direct update. Keep the existing workflow activity when all you need is a reusable calculation in a classic workflow.

## Call a Custom API from a classic workflow

If the requirement is specifically to call a **Custom API** from the classic workflow designer, plan for it before the API is saved:

1. Use a creation method that exposes **Enabled for Workflow**, such as the Power Apps creation form, and set it to **Yes**. The PRT designer does not expose it, and it cannot be changed after save.
2. Use an **Action** (`Is Function = No`). The argument types must be supported by classic workflow. For example, `String` and `Guid` are supported; `Entity`, `EntityCollection`, and `StringArray` are not. `EntityReference` arguments require Entity binding.
3. Verify that the approved action appears under **Add Step → Perform Action** in the eligible classic workflow. Choose the action and use **Set Properties** to map the target and required inputs. Test the actual caller identity and results. The main Northstar lab calls from an app, SDK, or cloud flow; it does not require this classic workflow variant.

```screenshot-callouts
image: ../../images/part20-learn-api-classic-action.png
title: See how the classic workflow calls an action
caption: Microsoft Learn reference shows a classic workflow calling Approval Process, a Custom Process Action. It shows where the Action choice and Set Properties appear; it is not a screenshot of the Northstar API.
labelsExpanded: true
railSide: right
callouts:
  - y: 326
    title: Workflow trigger
    detail: The parent workflow decides when it starts.
  - y: 439
    title: Add Step
    detail: Add a Perform Action step where the call belongs.
  - y: 526
    title: Action and Set Properties
    detail: Choose the eligible action and map its arguments here.
```

## Custom API or classic Custom Process Action?

- **Classic Custom Process Action:** Use the classic designer to define a named Action with workflow steps and optional custom workflow activities. It cannot define an OData Function.
- **Custom API:** Define the message and typed contract directly. For a coded operation, associate the main plug-in through **Plug-in Type**. It supports Action or Function and can require an existing execution privilege.

Do not replace an existing action just to change its label. Compare its callers, inputs, outputs, authorization, side effects, and expected errors before migrating. The [Custom API vs. Custom Action guide](#/learn/dynamics-365-crm/custom-apis-and-business-operations/custom-api-vs-custom-action) shows both implementations side by side.

**References:** [Compare Custom Process Actions and Custom APIs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-actions#compare-custom-process-action-and-custom-api) · [Enable a Custom API for classic workflow](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api#use-a-custom-api-in-a-workflow) · [See the classic Perform Action step](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/invoke-custom-actions-workflow-dialog).
