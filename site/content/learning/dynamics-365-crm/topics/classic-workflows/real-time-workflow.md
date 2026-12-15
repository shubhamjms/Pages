---
title: Build a real-time workflow
summary: Configure a synchronous create-time check, read the cancellation diagram, and verify that an invalid request isn't saved.
updated: "2026-12-15"
---

## What you'll build

**Northstar - Require Intake Reference** demonstrates how an **existing classic validation pattern** can stop a create operation. Use an isolated practice table with an optional text field named **Intake Reference**. Keep the field optional in the practice setup so a form-level required setting doesn't stop the test before it reaches the workflow. Use this example to understand legacy logic; choose a supported table-level business rule or plug-in for new validation when it better fits.

## Configure the start and the stop

| Where | What to set |
|---|---|
| **Create Workflow** | Choose the practice Service Request table and clear **Run this workflow in the background**. |
| **General → Start when** | **Record is created → After**. Clear other automatic start events. Don't make this an on-demand or child process. |
| **General → Scope / Execute as** | Pick the smallest approved automatic scope that includes the test rows. Choose **The user who made changes to the record** for this example and test with the intended user. |
| **Add Step → Check Condition** | Current request **Intake Reference → Does Not Contain Data**. |
| **Inside the If branch → Add Step → Stop Workflow** | Choose **Canceled**. Under **Set Properties**, enter `Enter an intake reference before creating the request.` |
| **Valid path** | Leave it empty. A valid request shouldn't be rewritten by this workflow. |

[See the labeled General tab and timing table](#/learn/dynamics-365-crm/classic-workflows/designer-settings#read-the-general-tab). **After** for creation means after the platform performs its create step, not after the transaction commits. The caller waits for the real-time workflow to finish. A supported **Canceled** result can still stop the entire create. An asynchronous workflow could only act after the fact.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: How Stop Workflow cancels an invalid create
    accDescr: The create operation reaches its real-time After workflow before commit. If the reference has no data, Stop Workflow Canceled returns the error and the new row is not saved. Otherwise the workflow allows the operation to continue.
    SAVE["Caller creates a request"] --> AFTER["Real-time workflow<br/>Record is created: After"]
    AFTER --> CHECK{"Intake Reference<br/>contains data?"}
    CHECK -->|No| CANCEL["Stop Workflow<br/>Status: Canceled"]
    CANCEL --> ERROR["Business Process Error<br/>New row not saved"]
    CHECK -->|Yes| ALLOW["Continue the operation<br/>Save if other checks pass"]
    classDef stop fill:#fff0ee,stroke:#a1434c,color:#842338;
    class CANCEL,ERROR stop
```

## Test one invalid and one valid create

Save and activate only the approved practice process. Use a user and test rows covered by Scope.

| Test | What you should observe |
|---|---|
| Create a request without Intake Reference | The caller sees the configured **Business Process Error**. Search by a unique test title and confirm that no new row was saved. |
| Create an otherwise valid request with `INTAKE-015` | The workflow does not cancel the save. Reopen the row and verify the reference. |
| Edit an existing row | The Create-only workflow doesn't run on Update. This lab intentionally does not enforce the same rule on later edits. |

**Don't confuse stopping with succeeding.** **Stop Workflow → Succeeded** ends the workflow but does not reject the create. **Does Not Contain Data** checks for absence; don't assume it enforces a policy about whitespace-only text. Run no external writes from this example. If the test fails for a permission reason or another validation rule, it doesn't prove your real-time workflow ran.

**References:** [Configure and cancel real-time workflows](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/configure-workflow-steps) · [Monitor real-time errors](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/monitor-manage-processes).
