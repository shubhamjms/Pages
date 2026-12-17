---
title: How a custom workflow activity works
summary: Follow a request from Run Workflow to the background job, the C# calculation, and the separate Update Record step.
updated: "2026-12-16"
---

## What starts the activity?

Think of a **custom workflow activity** as a reusable C# step in the classic workflow designer. Registering the DLL makes the step available under **Add Step**. It does not start the activity automatically, and it does not add a button for users to run the DLL directly.

In the Northstar lab, the user selects **Run Workflow** on a saved request. The **parent workflow** runs in the background. When it reaches the custom step, Dataverse supplies the mapped input and calls `Execute`. The activity returns a note. Only the next workflow step, **Update Record**, writes it back to the row.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: What runs when the user selects Run Workflow
    accDescr: The user's command queues the parent workflow. If the note is blank, the workflow calls the activity, receives the output, and updates the row. Otherwise it skips both steps.
    CLICK["1. User chooses Run Workflow<br/>on the saved request"] --> JOB["2. Dataverse runs<br/>the background job"]
    JOB --> CHECK{"Follow-up Note blank?"}
    CHECK -->|Yes| CODE["3. Custom step calls Execute<br/>Input: Resolution Summary"]
    CODE -->|Returns note text| WRITE["4. Update Record<br/>Save Follow-up Note"]
    CHECK -->|No| SKIP["Skip the activity and the update"]
    classDef code fill:#e6f4fb,stroke:#1f7599,color:#173b57;
    class CODE code
```

## See the two steps in the designer

```screenshot-callouts
image: ../../images/part19-learn-workflow-two-steps.png
title: One step calculates; the next step saves
caption: Microsoft Learn reference uses a decimal calculation on Account. Its first step returns a value; the second saves it. Northstar uses the same two-step pattern on a Service Request. The sample screenshot does not show the Northstar blank-note branch.
labelsExpanded: true
railSide: right
callouts:
  - y: 19
    title: Add Step
    detail: Add the custom step before the Update Record step.
  - y: 77
    title: 1. Call the activity
    detail: Set Properties supplies the value the C# needs.
  - y: 130
    title: 2. Update the record
    detail: Set Properties maps the earlier output onto the target row.
```

| Who does what? | In the Northstar example |
|---|---|
| **Parent workflow** | Decides when to run, checks for a blank note, and passes the current row's summary to the activity. |
| **C# activity** | Trims the input, adds the `Follow up: ` prefix, and returns it. If the input is blank, the activity reports an error instead. |
| **Update Record** | Takes the activity's output and saves it. If you leave this step out, the output is not saved by this activity. |

**What if the parent is real-time?** The activity runs as part of the calling process, not according to its own schedule. Our example uses a background workflow, so errors are checked in the **System Job**. A real-time caller can surface an error to the user during the operation. Don't infer the execution mode from the C# class.

Next, [see what the input and output parameters mean](#/learn/dynamics-365-crm/custom-workflow-activities/input-and-output-parameters).

**References:** [How custom activities are invoked](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/workflow-extensions) · [Microsoft's two-step workflow example](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/tutorial-create-workflow-extension#test-your-assembly).
