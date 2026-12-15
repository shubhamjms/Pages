---
title: Workflow types and triggers
summary: Compare background and real-time execution, and distinguish automatic, on-demand, and child workflows.
updated: "2026-12-15"
---

## First choose when the work happens

The background checkbox controls **execution mode**. The caller either waits for the workflow or continues while a job is queued. It does not tell you what starts the workflow.

| Question | Background workflow | Real-time workflow |
|---|---|---|
| What does the caller wait for? | The original operation, not the queued workflow. | The synchronous operation, including the workflow. |
| Can this workflow stop the original save? | **No.** The queued job runs separately. | **Yes**, for a supported synchronous event using **Stop Workflow → Canceled**. Simply being real-time does not cancel anything. |
| Can it use a Wait Condition? | Yes, for a supported condition; plan how to handle jobs that stay waiting. | No. Remove wait steps before considering a conversion. |
| Where do I look when it fails? | **System Jobs** or the workflow's **Process Session** tab. | The caller sees the error; use **Process Session** for logged errors if retention was enabled. |
| Northstar example | Fill an optional follow-up note after someone runs the workflow. | Reject a new request with no intake reference during the create operation. |

```flow-explorer
id: classic-workflow-modes
title: Follow the caller and the workflow
expanded: true
cases:
  - label: Background - the caller does not wait
    steps:
      - { label: Save or run on demand, detail: The configured trigger or command submits the work. }
      - { label: Dataverse queues a System Job, detail: The workflow evaluates its condition when the job runs. }
      - { label: Verify the field after the job, detail: Reopen the request and compare the stored note. }
    outcome: The workflow cannot undo the original completed operation.
  - label: Real-time - the caller waits
    steps:
      - { label: Create a request, detail: The configured synchronous workflow runs before the operation finishes. }
      - { label: Check the intake reference, detail: An invalid request reaches Stop Workflow with status Canceled. }
      - { label: Confirm the result, detail: The caller gets the message and the invalid row is not saved. }
    outcome: Use this only when the operation must wait for the outcome.
```

## Then choose what starts the workflow

| How it starts | Where to configure it | Northstar example |
|---|---|---|
| **Automatic** | **Start when**: choose supported create, status change, assignment, field change, or delete events. For field changes, use **Select** to narrow the fields. | Evaluate a new request at creation. |
| **On demand** | **Available to Run → As an on-demand process**. The workflow must be active and available to the user on the correct table. | An agent runs **Fill Follow-up Note** on one saved request. |
| **Child** | Enable **As a child process** on the child. In the parent, add **Start Child Workflow** and select an eligible active workflow for the intended record and mode. | Two classic processes call the same reusable note logic, rather than copying all its steps. |

These are launch paths, not three execution modes. An on-demand-only process should have its automatic event boxes cleared. A **process template** is also not a fourth launch path: it is a starting point for creating a copy. Editing a template does not update workflows already created from it.

## Choose between older and newer tools

| Need | Start with |
|---|---|
| Guide someone through stages in an app | **Business process flow**, Part 13. |
| Build new background automation, approvals, or service-to-service notifications | **Power Automate cloud flow**, Part 14, when it can meet the requirement. |
| Understand a synchronous or queued process already installed in Dynamics 365 | Inspect the **classic workflow**. Identify timing and side effects before changing it. |
| Add a no-code validation on supported fields | Try an appropriate **business rule** first. For more complex server validation, see **plug-ins**, Part 18. |
| Extend an existing classic workflow's **Add Step** menu with C# | **Custom workflow activity**, Part 19. It is called by the workflow, not registered against a row event. |

**References:** [Background workflow overview](https://learn.microsoft.com/en-us/power-automate/workflow-processes) · [Real-time workflows](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/overview-realtime-workflows) · [Compare classic workflows and Power Automate](https://learn.microsoft.com/en-us/power-automate/replace-workflows-with-flows).
