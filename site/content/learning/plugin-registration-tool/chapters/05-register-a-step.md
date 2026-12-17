---
title: 05 - Register a step
summary: Set every step field so the handler runs for the right message, table, stage, mode, user, and order.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## Open the dialog from the handler

Right-click the plug-in type and select **Register New Step**. Opening it from the type fills **Event Handler** with that class. Opening it from a service endpoint or webhook uses that endpoint as the handler instead. The field list is the same idea, with the exceptions in the endpoint chapters.

A step is one combination of message, table, stage, and handler. A second message or table needs its own step. Registering the assembly did not create this record.

```screenshot-callouts
image: ../images/prt-step-dialog.png
title: Read the step form
caption: Microsoft Learn example of an Account Create step in asynchronous PostOperation. The labels identify the controls. Use the field table below for the message, table, stage, and mode you actually need.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework
labelsExpanded: true
callouts:
  - y: 132
    title: Message
    detail: Choose the operation that invokes this handler.
  - y: 164
    title: Primary Entity
    detail: Use the verified logical name of the table.
  - y: 230
    title: Filtering Attributes
    detail: On Update, list the columns that must be in the request.
  - y: 263
    title: Event handler
    detail: Pick the class, endpoint, or webhook this step calls.
  - y: 341
    title: Identity and order
    detail: Check the calling user and the rank in this stage.
  - y: 460
    title: Stage and mode
    detail: Asynchronous is valid only for PostOperation.
  - y: 489
    title: Deployment
    detail: Choose Server for this online registration.
  - y: 531
    title: Async job cleanup
    detail: Deletes successful system jobs, not the business row.
  - y: 604
    title: Register New Step
    detail: Review the scope before you register the step.
```

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Step registration decisions
    accDescr: Choose the message and table first. Add filtering attributes for Update. Then set the user, order, stage, and mode. Asynchronous mode is only valid for PostOperation.
    MSG["Message and primary table"] --> FILTER{"Update or another filtered message?"}
    FILTER -->|Yes| ATTR["Filtering attributes, excluding the primary key"]
    FILTER -->|No| USER["Calling User unless impersonation is approved"]
    ATTR --> USER
    USER --> ORDER["Unique execution order in this stage"]
    ORDER --> STAGE{"Where must it run?"}
    STAGE -->|"Reject before the transaction"| PRE["PreValidation, synchronous"]
    STAGE -->|"Change Target before the write"| PREOP["PreOperation, synchronous"]
    STAGE -->|"After the core operation"| POST{"Must the caller wait?"}
    POST -->|Yes| SYNC["PostOperation, synchronous"]
    POST -->|No| ASYNC["PostOperation, asynchronous"]
```

## General fields

| Field | What it asks | How to set it |
| --- | --- | --- |
| **Message** | The Dataverse operation that invokes the handler. | Choose the operation the code handles, such as `Create`, `Update`, or `Delete`. Do not choose a message the class does not expect. |
| **Primary Entity** | The table whose rows invoke the step. | Use the logical name, such as `account` or the verified custom table. Leave it blank only when you intentionally want a core message to run for every table that supports it. |
| **Secondary Entity** | A leftover field for deprecated messages whose target was an array of references. | Leave it blank for current Create, Update, and Delete steps. |
| **Filtering Attributes** | For `Update`, `OnExternalUpdated`, and similar messages, columns that must be present in the request. | Select only the columns the step cares about. A listed column triggers the step when it is included, even if its value did not change. Never include the primary key. It is always present and would defeat the filter. |
| **Event Handler** | The class or endpoint that receives the context. | Confirm the namespace and class. A second class in the same assembly is not a harmless substitute. |
| **Step Name** | The display name of the `SdkMessageProcessingStep`. | The tool prefills it. Replace it with a name that states the handler, message, and table. |
| **Run in User's Context** | Whose privileges the step uses. | Keep **Calling User** unless an approved design requires impersonation. A more privileged user can hide a security bug and can change data the caller could not change. |
| **Execution Order** | Order among steps in the same stage, message, and table. Lower numbers run first. | Do not leave every step at the default. Equal ranks do not have a guaranteed order. |
| **Description** | Text stored with the step. | The tool prefills it. Replace it with the business reason. |

## Stage of execution

| Option | When it runs | Use it for |
| --- | --- | --- |
| **PreValidation** | Before the main operation. For the initial call, this is normally outside the database transaction and before the security check. A nested call can already be inside the caller's transaction. | Reject input early when the decision does not need the transaction. |
| **PreOperation** | Before the main operation and inside the transaction. | Change values on `Target` so the original operation saves them. Avoid canceling here because the rollback is expensive. |
| **PostOperation** | After the main operation. Synchronous steps are still inside the transaction. Asynchronous steps run later, outside it. | Read the result, start later work, or fail a synchronous step while rollback is still possible. |

**MainOperation** is not a choice for a standard Create or Update step. Dataverse performs that stage. A custom API or a virtual-table provider has its own extension point. It is not selected in this dialog.

## Execution mode

| Option | What the caller experiences | Restriction |
| --- | --- | --- |
| **Synchronous** | The operation waits for this step. An exception can fail the operation. | Valid for PreValidation, PreOperation, and PostOperation. |
| **Asynchronous** | Dataverse queues a system job. The original operation can complete before the job runs. | Register it only on **PostOperation**. |

There is one special case: a plug-in registered on `Create` of `systemuser` that performs an update must use asynchronous mode.

## Deployment and configuration

| Field | What it means | How to set it |
| --- | --- | --- |
| **Server** | The step runs on the Dataverse server. | Select it for online Dataverse. |
| **Offline** | The step runs in the Dynamics 365 for Outlook client while offline. | Leave it cleared unless that offline client is an approved target. Do not infer that a model-driven app works offline because this box is selected. |
| **Unsecure Configuration** | A string passed to the plug-in constructor for this step. It is visible with the registration. | Leave it empty unless the class has a constructor that reads it. |
| **Secure Configuration** | A second constructor string. It is not included when the step is exported in a solution. | Leave it empty unless the class expects it. Do not put a secret here and assume the managed solution will carry it. |
| **Delete AsyncOperation if successful** | Removes the system job after an asynchronous step succeeds. | Relevant to asynchronous steps. It does not delete the business row. Leave it unset for a synchronous step. |

Select **Register New Step** only after the message, table, handler, stage, and mode agree. Then refresh the tree and confirm the step sits under the intended type.

## Still to capture

The step dialog above is labeled. The filtering-attributes picker, with the primary key left unselected, still needs a live capture.

Source: [Register a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in).
