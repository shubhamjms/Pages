---
title: Build a background workflow
summary: Fill a blank note on demand, then check the queued job and the result on the request.
updated: "2026-12-15"
---

## What you'll build

**Northstar - Fill Follow-up Note** fills an empty note on a saved **Service Request**. It leaves the agent's existing note alone. Use a practice table with an optional text column named **Follow-up Note**. The steps show expected results, not a workflow already deployed in your environment.

| Property | Lab setting |
|---|---|
| **Table** | Service Request |
| **Run this workflow in the background** | Checked |
| **Activate As** | Process |
| **As an on-demand process** | Checked |
| **As a child process** | Cleared for this lab |
| **Start when** | Clear all automatic event checkboxes, including **Record is created** if it is already checked |

## Add the condition and update

1. Create the process in your approved solution using the [designer setup guide](#/learn/dynamics-365-crm/classic-workflows/designer-settings). Review the settings above before building the steps.
2. Select **Add Step → Check Condition**. Open the condition link and select **current Service Request → Follow-up Note → Does Not Contain Data**. Save the condition.
3. Select the line *inside* the If branch and choose **Add Step → Update Record**. Select the current Service Request as the target and open **Set Properties**.
4. Set only **Follow-up Note** to `Review the request at the next follow-up.` Save the properties. Don't add an unconditional update after the If branch.

```screenshot-callouts
image: ../../images/part15-learn-workflow-add-step.png
title: Set the target of an Update Record step
caption: Microsoft Learn reference shows the Account target. In this lab choose the current Service Request and set only Follow-up Note.
labelsExpanded: true
railSide: right
callouts:
  - y: 17
    title: Step description
    detail: Name this step so its purpose is obvious in the designer.
  - y: 43
    title: Target and Set Properties
    detail: Pick the current row, then choose which column to change.
```

## Activate and run on one test row

Save and review the process. Activate it only in the approved practice environment. Open or select a **saved synthetic request**, then use the app's workflow command to run **Northstar - Fill Follow-up Note**. Some model-driven apps show **Run Workflow** inside the **Flow** menu. If the command is missing, verify the workflow's table, activation, on-demand setting, app command availability, and the user's access. Don't grant Admin just to make the menu appear.

```screenshot-callouts
image: ../../images/part15-learn-workflow-run-workflow.png
title: Locate an on-demand workflow
caption: Microsoft Learn reference of an older Sales Hub list. The sample workflow is Recalculate probability. For Northstar select only one practice request and choose your own workflow.
labelsExpanded: true
railSide: right
callouts:
  - y: 45
    title: Flow menu
    detail: Look for the workflow command in the app command bar.
  - y: 188
    title: Run Workflow section
    detail: This lists classic workflows available to run on demand.
```

## Verify the job and the saved record

```flow-explorer
id: classic-background-outcomes
title: Two test rows, same workflow
expanded: true
cases:
  - label: A blank note gets a default
    steps:
      - { label: Run on one saved request, detail: Leave Follow-up Note blank before you start. }
      - { label: Wait for the System Job, detail: Open the workflow's Process Session or filter System Jobs to Workflow. }
      - { label: Reload the request, detail: Confirm the note now says Review the request at the next follow-up. }
    outcome: The blank field was filled by the queued job.
  - label: An existing note is preserved
    steps:
      - { label: Run on a second saved request, detail: Keep its existing note, such as Call the customer Tuesday. }
      - { label: Compare the saved text, detail: The condition is false, so Update Record should not run. }
    outcome: The workflow can succeed without changing the note.
```

Also edit a practice request **without** running the workflow. No new job should appear from that edit. Re-running the workflow on a filled note should leave it alone. These are sequential checks; this example is not a concurrency lock against two workers editing the same row.

**References:** [Configure background steps](https://learn.microsoft.com/en-us/power-automate/configure-workflow-steps) · [Monitor background jobs](https://learn.microsoft.com/en-us/power-automate/monitor-manage-processes) · [On-demand command reference](https://learn.microsoft.com/en-us/dynamics365/customerengagement/on-premises/customize/workflow-processes?view=op-9-1).
