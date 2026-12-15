---
title: Process bar buttons
summary: See the process bar and distinguish a selected stage, an active stage, and the status of the whole business process.
updated: "2026-12-15"
---

## Find the process bar on the Main form

Open a saved practice request in the published model-driven app. The bar names the process and shows its stages. The **active stage** is the saved point of progress. The **selected stage** is what you're looking at right now; just opening a flyout doesn't advance anything.

```screenshot-callouts
image: ../../images/part13-learn-runtime-bar.png
title: Read the process bar and flyout
caption: Microsoft Learn reference from a Challenge app. Track is the active stage in the example. On a Northstar request you will see names such as Intake and Assessment instead.
labelsExpanded: true
callouts:
  - y: 105
    title: Active stage
    detail: The emphasized stage is Track. This is the current point of progress.
  - y: 222
    title: Data steps
    detail: Edit the available fields or complete the applicable items here.
  - y: 287
    title: Next Stage
    detail: Try to advance. The left arrow in this example moves back.
```

## What each command does

| Command | What it changes | Try on a practice row |
|---|---|---|
| **Select a stage** | Opens that stage's flyout. It doesn't by itself change the active stage. | While Assessment is active, open Intake. Check that Assessment is still active. |
| **Next Stage** | Attempts to move to the next eligible stage on the active path. Required steps can block it. | Leave Assessment Summary empty, then fill it and retry. |
| **Previous Stage** | Moves back where the path permits. | From Work, move back; verify which prior stage the chosen route used. |
| **Set Active** | Makes an eligible completed stage active again. It isn't a shortcut to skip future stages. | Select a completed stage and look for **Set Active**. Verify the stage instead of assuming a preview changed it. |
| **Finish** | Completes the process instance when the final stage allows it. | Finish at Resolution and check **Request Stage** separately. It does not automatically become Resolved. |
| **Abandon Process / Reactivate Process** | Stops this process instance or resumes one when the command is available and access allows it. | Abandon a synthetic instance; confirm the Service Request row still exists. |
| **Switch Process** | Displays another available BPF on the same record. | Compare the process name and active stage before and after switching. |

Command labels and locations can vary with the app and client. Look in the process bar and its flyout or the form's **Process** command/menu (sometimes under **More commands**). The menu depends on available processes, state, and user access.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Selection, movement, and completion change different things
    accDescr: Viewing a stage changes the selection, moving changes the active stage, and finishing changes the process-instance status. None of these by themselves changes the custom Request Stage column.
    INPUT["User works in the process bar"]
    INPUT --> SELECT["Select a stage<br/>Change what is displayed"]
    INPUT --> MOVE["Next or Previous Stage<br/>Change active stage if allowed"]
    INPUT --> FINISH["Finish at the last stage<br/>Change process-instance status"]
```

**Remember:** A process definition is the template. A process instance remembers where one row is in that process. **Request Stage** is a separate business column on the Service Request.

**References:** [Work with business processes on a form](https://learn.microsoft.com/en-us/power-apps/user/work-with-business-processes) · [Process-instance status and switching](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview).
