---
title: Workflow steps and actions
summary: Use the Add Step menu, build branches, and map fixed and dynamic field values with the Form Assistant.
updated: "2026-12-15"
---

## Choose the step that matches the job

Select the line or branch where the work belongs, then choose **Add Step**. Check the indentation: a step *inside* the condition runs only when it matches. A workflow **Stage** can organize the steps in the designer; it isn't a stage on the form.

```screenshot-callouts
image: ../../images/part15-learn-workflow-conditions.png
title: Read a condition and the action inside it
caption: Microsoft Learn reference shows an older Opportunity workflow with two hierarchical discount checks. Northstar uses Does Not Contain Data on a text field instead. Do not copy the table, scope, or triggers here.
labelsExpanded: true
railSide: right
callouts:
  - y: 284
    title: Background mode
    detail: This checked box means the workflow uses a queued job.
  - y: 466
    title: Add Step
    detail: Insert a condition or action at the selected point.
  - y: 530
    title: Check Condition
    detail: The blue condition link opens its field and operator choices.
  - y: 579
    title: Indented action
    detail: Update runs for this branch. Set Properties maps the fields.
```

The labeled illustrations below group the documented **Add Step** options by purpose. They aren't screenshots of one menu: the selected branch, the workflow mode, and installed components affect what the editor can offer.

## 1. Organize and branch

![Add Step organization and branching: Stage groups steps; Check Condition introduces If; Conditional Branch adds Otherwise If; Default Action adds Otherwise.](../../images/part15-workflow-branch-steps.svg)

| Step | Where to add it and what to choose |
|---|---|
| **Stage** | Add a named group to organize the process. If you use stages, put the workflow steps inside them. A stage does not change when the workflow starts. |
| **Check Condition** | Select where the decision belongs. Open the condition link and choose a row, field, operator, and value where required. For Northstar choose **Follow-up Note → Does Not Contain Data**. |
| **Conditional Branch** | Select an existing check and add **Otherwise, if** with another test. Its steps apply when the earlier branch did not match and the new test does. |
| **Default Action** | Add **Otherwise** after the preceding check or branch. Use it for the fallback, not for something that should run on every path. |

## 2. Change a record or perform an action

![Add Step record actions and their settings: Create Record, Update Record, Assign Record, Change Status, Send Email, and Perform Action.](../../images/part15-workflow-record-steps.svg)

| Step | What to set | Northstar check |
|---|---|---|
| **Create Record** | Choose the new record's table and supply its fields through **Set Properties**. | A follow-up task would be a new row; check that a retry will not create a duplicate. |
| **Update Record** | Choose the current row or an eligible related or earlier-created row. Set only the fields you intend to change. | Fill **Follow-up Note** inside the blank-note branch. |
| **Assign Record** | Choose the target and a permitted new owner. | Verify the resulting owner and access. This does not assign a security role. |
| **Change Status** | Choose the target and a supported status or status reason. | Check the allowed transition. This isn't how you set Northstar's custom **Request Stage** column. |
| **Send Email** | Configure the sender, recipients, and message or appropriate template. | Preview with test data only. A later failure does not retract a delivered message. |
| **Perform Action** | Where offered, choose a compatible Dataverse action and map its inputs. | Check the action's table, arguments, and permissions. Installed apps and solutions affect the available choices. |

## 3. Reuse, wait, or stop

![Add Step process controls: Start Child Workflow; Wait Condition and Parallel Wait Branch for background only; Stop Workflow with Succeeded or Canceled; and any installed custom step.](../../images/part15-workflow-control-steps.svg)

| Step | Where it fits | What to configure |
|---|---|---|
| **Start Child Workflow** | Compatible background or real-time workflows. | Activate a child with **As a child process** selected. Choose the supported target row and child workflow. Avoid parent-child loops. |
| **Wait Condition** | Background only. | Set the condition the job should wait for, such as a review field being filled. The caller isn't waiting for that job. |
| **Parallel Wait Branch** | An alternative to an existing background wait. | Select the wait and add another condition, such as a deadline. This isn't a way to run unrelated steps concurrently. |
| **Stop Workflow** | Background or real-time. | Choose **Succeeded** or **Canceled** and optionally set a message. **Canceled** can block a triggering real-time operation; it cannot undo an already completed save for a background job. |
| **Custom step** | Only if a compatible custom workflow activity is installed. | Choose the activity's group and step, map its inputs, and use any output later in the workflow. See [Part 19](#/learn/dynamics-365-crm/custom-workflow-activities). |

**Choose a step that works at the selected event timing.** For example, use the [real-time After Create lab](#/learn/dynamics-365-crm/classic-workflows/real-time-workflow) to check a newly created row and cancel an invalid create. For a **Before Delete** guard, check the existing row and stop if needed; don't add a step that tries to update it after deletion.

## Set Properties: fixed value or dynamic value?

Choose **Update Record**, select the correct target, then choose **Set Properties**. To set a **fixed value**, type directly into the target field. To insert a **dynamic value**, select the target field and use **Form Assistant → Dynamic Values**. Choose the source under **Look for**, select an eligible field or earlier step output, then **Add → OK → Save and Close**. The yellow placeholder is resolved at runtime; it isn't a literal string.

```screenshot-callouts
image: ../../images/part15-learn-workflow-map-field.png
title: Map a value with Form Assistant
caption: Microsoft Learn shows a sample Account update using an earlier activity's decimal output. In Northstar, type the fixed follow-up note, or select a suitable text value for a dynamic mapping.
labelsExpanded: true
railSide: right
callouts:
  - y: 82
    title: Target field and token
    detail: The yellow token points to a value resolved when the workflow runs.
  - y: 173
    title: Look for and source field
    detail: Choose a row or earlier step and a compatible value from it.
  - y: 225
    title: Add
    detail: Add the value before placing it in the target field.
  - y: 377
    title: Default value
    detail: Check the fallback. Do not fill missing data with a misleading default.
```

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: A condition controls which actions run
    accDescr: If the existing follow-up note is blank, use Update Record and Set Properties to set the note. Otherwise skip the update and keep the original note.
    IF{"Check Condition<br/>Follow-up Note has no data?"}
    IF -->|True| UPDATE["Update Record<br/>Target: current request"]
    UPDATE --> FIELD["Set Properties<br/>Map Follow-up Note only"]
    IF -->|False| KEEP["No update<br/>Existing note stays"]
```

For a step that supplies an output to later actions, see [Part 19 - Custom workflow activities](#/learn/dynamics-365-crm/custom-workflow-activities).

**References:** [Background steps and operators](https://learn.microsoft.com/en-us/power-automate/configure-workflow-steps) · [Real-time steps and cancellation](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/configure-workflow-steps) · [Perform Action and custom steps](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/workflow-extensions#when-to-create-a-workflow-extension).
