---
title: What is a Custom API? How is it different from a plug-in?
summary: Compare calling a named Dataverse operation with running a plug-in on a standard operation, using one Service Request example.
updated: "2026-12-16"
---

## What is a Custom API?

A **Custom API** gives Dataverse a new operation that callers can ask for by name. Dataverse already knows how to **Update** a row. Northstar adds **Resolve Request** so an app or flow can ask for the whole business operation instead of deciding which fields to update on its own.

The API defines the **contract**: its name, what the caller sends, and what it can get back. For **Resolve Request**, the caller sends the request row, a resolution summary, and the version it saw. It gets back the request ID and an outcome, or an error. The **plug-in is the C# code** that carries out the operation in this example.

## Follow the same request two ways

```flow-explorer
id: part20-api-vs-update
title: A standard save vs. a named operation
expanded: true
cases:
  - label: Direct save - plug-in on Update
    steps:
      - { label: Save the Service Request, detail: The form or integration sends a standard Update. }
      - { label: Dataverse calls the matching plug-in step, detail: A synchronous step can reject a save that marks the request Resolved without a meaningful summary. }
    outcome: The caller did not ask for Resolve Request. Saving does not call that Custom API automatically.
  - label: Explicit call - Custom API
    steps:
      - { label: Call Resolve Request, detail: The app or flow sends the row, summary, and observed version to the named operation. }
      - { label: Dataverse runs its main plug-in, detail: The handler checks the request and updates the row only when the transition is allowed. }
    outcome: The caller receives the declared result, such as Resolved or AlreadyResolved, or an error.
```

| Question | Plug-in on a standard event | Custom API with a plug-in handler |
|---|---|---|
| **What starts it?** | Dataverse reaches a matching step on an existing operation, such as `Update`. | A caller asks for a named operation, such as `Resolve Request`. |
| **What do you configure?** | Register the class and a step with the message, stage, and mode. | Define the message, inputs, and outputs. Attach the class through **Plug-in Type**. No separate SDK message step is needed for the main handler. |
| **What is it good at?** | Applying a rule to the writes covered by the registered step, regardless of which form or integration sent them. | Giving several callers one operation and one result format, so they don't each implement the same process. |

## How they work together

**They are not replacements for each other.** “Create a Custom API” defines what callers can ask for. “Write a plug-in” defines what code Dataverse runs. In this example you do both.

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: A Custom API can use a plug-in and still go through Update checks
    accDescr: The caller invokes Resolve Request. Dataverse runs the main plug-in attached to the API. If it issues an Update, the matching standard Update plug-in steps can also run.
    CALL["Caller asks for<br/>Resolve Request"] --> API["Custom API<br/>Named contract"]
    API --> MAIN["Main plug-in<br/>Implements the contract"]
    MAIN -->|If it issues Update| UPDATE["Standard Update<br/>Matching plug-in steps can run"]
```

- **Use the Custom API** when an app, flow, or integration should explicitly ask to resolve the request and receive a defined result.
- **Use a plug-in on the relevant writes** when the rule must also hold for direct saves that don't call the API. Prefer a supported built-in rule if it can enforce the same requirement.
- **Use both** when you need the named operation *and* the validation on direct saves. Keep the write-time check in one clear place and test both paths.

**Next:** [Design the API contract](#/learn/dynamics-365-crm/custom-apis-and-business-operations/design-the-contract) or [compare Custom APIs with classic workflows and other choices](#/learn/dynamics-365-crm/custom-apis-and-business-operations/workflow-plugin-or-custom-api).

**References:** [Create and use Custom APIs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api) · [Dataverse event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework).
