---
title: Designer settings and scope
summary: Find the workflow in a solution, read the classic designer, and choose the correct table, triggers, scope, and identity.
updated: "2026-12-15"
---

## Open or create a Workflow process

In the approved practice environment, open **Power Apps → Solutions → your solution → New → Automation → Process → Workflow**. For an existing workflow, find it under **Processes** and inspect it first. An active workflow must be deactivated before editing; don't deactivate a shared process to follow the lesson.

```screenshot-callouts
image: ../../images/part15-learn-workflow-create.png
title: Choose Workflow, table, and mode
caption: Microsoft Learn reference shows the older Create Process dialog. Entity means Table. The sample uses Account and cleared the background box. In the lab use Service Request and choose the appropriate mode.
labelsExpanded: true
railSide: right
callouts:
  - y: 93
    title: Process name
    detail: Give the workflow a name that states what it does.
  - y: 123
    title: Category and Entity
    detail: Pick Workflow and the table it should run on.
  - y: 151
    title: Run in the background
    detail: Check for queued work. Clear for a real-time workflow.
  - y: 187
    title: Blank process or template
    detail: Start blank for the labs. A template creates a copy.
  - y: 464
    title: OK or Create
    detail: Open the workflow designer. This does not activate it.
```

## Read the General tab

```screenshot-callouts
image: ../../images/part15-learn-workflow-settings.png
title: Read the workflow properties
caption: Microsoft Learn reference shows an Account real-time workflow. The screenshot does not open the timing dropdowns. Use the labeled timing chart below for the documented options by event.
labelsExpanded: true
callouts:
  - y: 106
    title: Activate As
    detail: Use Process for an executable workflow, not Process Template.
  - y: 182
    title: Available to Run
    detail: On-demand and child options choose additional ways to start.
  - y: 268
    title: Scope
    detail: This filters rows for automatic starts. It does not grant access.
  - y: 293
    title: Timing and event checkbox
    detail: Check the event you need. Set its timing where the editor allows it.
  - y: 366
    title: Record fields change
    detail: Use Select to choose only the columns that should start it.
  - y: 390
    title: Delete is Before only
    detail: The row still exists when a real-time delete check runs.
  - y: 437
    title: Execute as
    detail: Real-time workflows can use the owner or the modifying user.
```

| Setting | Ask this before activation |
|---|---|
| **Table / Entity** | Is this the primary table the process should run on, not a related table? |
| **Activate As** | Is it an executable **Process** or a **Process Template** for future copies? |
| **Available to Run** | Is manual or child execution intended? Clear options you don't need. |
| **Start when** | Is the correct automatic event checked? For **Record fields change**, verify the selected fields. Changing the custom **Request Stage** Choice is not the same as a system **Record status changes** event. |
| **Execute as / Owner** | Real-time workflows expose **Execute as**. Check **Administration** for ownership. An automatic background workflow uses the owner's context; an on-demand background run is constrained by the user who starts it. Test the actual identity rather than relying on a maker's access. |
| **Job or log retention** | Check what the environment keeps. Background jobs and real-time error logs are not the same thing. |

## Compare the four automatic scopes

For user/team-owned tables, inspect the ownership of a matching row and use the smallest approved scope. Organization-owned tables offer only **Organization**.

| Scope | How far the automatic process applies |
|---|---|
| **User** | Rows owned by the workflow owner. |
| **Business Unit** | Rows in the owner's business unit. |
| **Parent: Child Business Units** | Rows in that business unit and its child units. |
| **Organization** | Eligible rows across the environment's organization. |

**Scope is not identity.** Scope determines which automatic events are eligible; execution context determines whose permissions the actions use. Don't broaden one to work around the other.

## Before and After are not background settings

In the **General** tab of a draft real-time workflow, find **Options for Automatic Processes → Start when**. Check the event and set its timing if it offers a choice. For **Record fields change**, select the specific columns too. Some timings are fixed and some older screens display the controls differently. The chart summarizes the documented choices; it is not a screenshot of a single open menu.

![Start when options for all five real-time events: Create is After only; status changes, assignment, and field changes offer Before or After; Delete is Before only.](../../images/part15-workflow-event-timing.svg)

| Start when | Before | After | Example of what to check |
|---|---|---|---|
| **Record is created** | Not available | Fixed | Check the new Service Request after the create step runs. See the [create-time validation lab](#/learn/dynamics-365-crm/classic-workflows/real-time-workflow). |
| **Record status changes** | Available | Available | Use Before for a check that should run before the platform applies a status change. Use After if the condition needs the resulting status. |
| **Record is assigned** | Available | Available | Use Before for a guard on the existing record. Use After when the check needs the resulting owner. |
| **Record fields change** | Available | Available | Use **Select** for columns such as Priority. Verify what values your specific condition sees at the chosen timing. |
| **Record is deleted** | Fixed | Not available | Run a check while the row still exists. Do not configure a step that assumes the deleted row can be updated afterwards. |

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Before and After are relative to the Dataverse operation
    accDescr: For a supported event, Before runs in PreOperation, the platform performs the operation, and After runs in synchronous PostOperation. Commit comes later if the operation succeeds.
    subgraph TX["Synchronous operation"]
        direction LR
        BEFORE["Before<br/>PreOperation"] --> CORE["Dataverse<br/>main operation"]
        CORE --> AFTER["After<br/>PostOperation"]
    end
    AFTER -->|Operation succeeds| COMMIT["Commit"]
    BEFORE -. Canceled .-> HALT["Operation stopped"]
    AFTER -. Canceled .-> HALT
    classDef stop fill:#fff0ee,stroke:#a1434c,color:#842338;
    class HALT stop
```

**After does not mean after commit.** A real-time **After** workflow can still cancel a supported operation with **Stop Workflow → Canceled**. A background workflow runs as a queued job and cannot cancel the completed operation. Review triggers, timing, wait steps, and callers before converting a workflow.

**References:** [Dataverse real-time workflows](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/overview-realtime-workflows) · [Synchronous timing and Stop Workflow](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/configure-workflow-steps) · [Classic designer properties and security context (on-premises reference)](https://learn.microsoft.com/en-us/dynamics365/customerengagement/on-premises/customize/workflow-processes?view=op-9-1).
