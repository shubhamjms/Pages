---
title: Call it from a classic workflow
summary: Add Build Follow-up Note to a guarded workflow, map the input from the request, and save the activity's output in a separate step.
updated: "2026-12-16"
---

## Set up the parent workflow

Use an isolated copy of the [Part 15 on-demand background workflow](#/learn/dynamics-365-crm/classic-workflows/background-workflow). Name it **Northstar - Build Follow-up Note** so it isn't confused with the earlier fixed-text version. Use the same practice **Service Request** table, a text **Resolution Summary** input, and optional text **Follow-up Note** output column. Confirm that the note column can hold the summary plus the `Follow up: ` prefix.

| Parent setting | What to use |
|---|---|
| **Mode** | Background. The caller does not wait for the calculation and update. |
| **Available to Run** | Enable **As an on-demand process**. |
| **Start when** | Clear all automatic start events. |
| **Check Condition** | Current request **Follow-up Note → Does Not Contain Data**. Put both the activity and the update inside this branch. |

## Map the input into the activity

If you're unsure why the activity output and destination column are both called **Follow-up Note**, start with the [labeled parameter diagram](#/learn/dynamics-365-crm/custom-workflow-activities/input-and-output-parameters#follow-one-value-in-and-one-value-out).

1. Inside the blank-note branch, select **Add Step → Northstar → Build Follow-up Note**. Give the step a clear description, such as **Build note from summary**.
2. Select **Set Properties**, then click the value cell for **Resolution Summary**. In the **Form Assistant**, choose **Look for → Service Request → Resolution Summary**, then **Add → OK**. Save the input properties.
3. Check that the value contains a **dynamic token** for the current request, not the words `Resolution Summary` typed as fixed text. Leave the fallback empty so a missing summary is not hidden.

```screenshot-callouts
image: ../../images/part19-learn-workflow-add-step.png
title: Choose the registered activity
caption: Microsoft Learn reference shows Sample → Increment By 10. After registration, look for Northstar → Build Follow-up Note.
labelsExpanded: true
callouts:
  - y: 15
    title: Group and step name
    detail: The left menu opens the group. The right item adds the activity.
```

```screenshot-callouts
image: ../../images/part19-learn-workflow-map-input.png
title: Map a custom step input
caption: Microsoft Learn reference maps Account Credit Limit to a decimal input. In the Northstar lab use the text Resolution Summary from the current Service Request.
labelsExpanded: true
railSide: right
callouts:
  - y: 115
    title: Input value cell
    detail: Select the input you want to fill with a dynamic value.
  - y: 218
    title: Look for and field
    detail: Choose the current request, then its Resolution Summary column.
  - y: 250
    title: Add the value
    detail: Add the source to the list, then confirm with OK.
```

## Save the activity output on the request

Under the activity **in the same If branch**, add or reuse **Update Record** targeting the **current Service Request**. Open **Set Properties** and select the target **Follow-up Note** column. In **Form Assistant → Dynamic Values**, choose the **preceding activity step** under **Look for**, then its **Follow-up Note** output. Choose **Add → OK** and save. If you reuse the Part 15 step, remove the old fixed-text mapping first.

```screenshot-callouts
image: ../../images/part15-learn-workflow-map-field.png
title: Use the earlier step's output
caption: Reused Microsoft Learn reference shows a decimal output mapped to Credit Limit. For Northstar choose Build note from summary → Follow-up Note and map it to the request's text column.
labelsExpanded: true
railSide: right
callouts:
  - y: 83
    title: Destination field
    detail: Put the workflow output in the request's Follow-up Note field.
  - y: 177
    title: Look for and output
    detail: Choose the activity step, not the current request, as the source.
  - y: 410
    title: Confirm the mapping
    detail: Choose OK, then save the Update Record properties.
```

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: How Northstar maps the input and saves the output
    accDescr: If the request has no follow-up note, map Resolution Summary into the activity, then map its output into Update Record on the current request. Otherwise skip both steps.
    GUARD{"Follow-up Note is blank?"} -->|Yes| INPUT["1. Current row's Resolution Summary"]
    INPUT --> ACTIVITY["2. Build Follow-up Note"]
    ACTIVITY -->|Returned text| OUTPUT["3. Update Record<br/>Save Follow-up Note on the current row"]
    GUARD -->|No| SKIP["Keep the existing note<br/>Skip both steps"]
```

## Run the parent workflow

1. Save and activate only the approved practice copy. If you choose **Save and Close**, reopen the workflow before selecting **Activate**.
2. Select one saved synthetic request with a filled **Resolution Summary** and an empty **Follow-up Note**. Use **Flow → Run Workflow** where the app exposes that command, then choose **Northstar - Build Follow-up Note**. Select the workflow, not the name of the DLL or its C# step.
3. Use the [test and troubleshooting guide](#/learn/dynamics-365-crm/custom-workflow-activities/test-and-troubleshoot) to verify the **System Job** and the saved value.

```screenshot-callouts
image: ../../images/part19-learn-workflow-activate.png
title: Activate the parent workflow
caption: Microsoft Learn shows the classic editor toolbar. Save the workflow definition, then activate it so it can be run on demand.
labelsExpanded: true
railSide: right
callouts:
  - y: 15
    title: Save and Activate
    detail: Use Save to keep the definition. Activate makes it available to run.
```

```screenshot-callouts
image: ../../images/part15-learn-workflow-run-workflow.png
title: Find Run Workflow in the CRM app
caption: This older Dynamics 365 Sales Hub screenshot is a Microsoft Learn reference. It shows sample leads and a sample workflow. In the Northstar lab select one saved Service Request and choose Northstar - Build Follow-up Note instead.
labelsExpanded: true
railSide: right
callouts:
  - y: 45
    title: Flow menu
    detail: Open this menu in the app's command bar if it is available.
  - y: 205
    title: Run Workflow section
    detail: Choose the active on-demand workflow, not a cloud flow.
```

**References:** [Select the activity and map its arguments](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/tutorial-create-workflow-extension#test-your-assembly).
