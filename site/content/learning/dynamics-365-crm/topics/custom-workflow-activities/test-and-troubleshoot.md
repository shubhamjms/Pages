---
title: Test and troubleshoot
summary: Verify the code, the designer mappings, and the saved record separately. Diagnose missing steps, errors, or success without a write.
updated: "2026-12-16"
---

## Test the workflow and the row

Use a different saved **Service Request** for each case. Reopen or refresh the row after the background job finishes. These are **expected results**, not proof of a run in your environment.

| Before the run | Expected System Job | Expected saved result |
|---|---|---|
| Summary is `  Replaced the charger.  `; note is blank | Succeeded | `Follow up: Replaced the charger.` |
| Summary is missing or spaces only; note is blank | Failed with the activity's validation message | Note stays blank. The later **Update Record** step does not run. |
| Note already says `Call on Friday.`; summary may be blank | Succeeded | Original note stays. The workflow never calls the activity or the update. |
| Run again after a successful note update | Succeeded | Same note. There is no duplicate prefix because the blank-note branch is skipped. |

```flow-explorer
id: part19-activity-outcomes
title: Read the job result together with the saved note
expanded: true
cases:
  - label: Valid input
    steps:
      - { label: Activity returns text, detail: It trims the summary and adds the prefix. }
      - { label: Update Record saves the output, detail: Verify the exact text on the refreshed request. }
    outcome: The code and the workflow mapping both did their jobs.
  - label: Invalid input
    steps:
      - { label: Activity throws the validation error, detail: Open the background job to read it. }
      - { label: Update Record never runs, detail: The original request remains saved with its note blank. }
    outcome: A failed background job does not undo the existing request.
  - label: Note already exists
    steps:
      - { label: Blank-note condition is false, detail: The workflow does not invoke the activity. }
      - { label: Reopen the request, detail: Check that the existing note was preserved. }
    outcome: A successful job may intentionally perform no write.
```

Find background runs in the workflow's **Process Session** tab or **System Jobs**. Use the parent workflow name, row, and time to locate the run. Job retention can remove successful entries. If a separate real-time process calls an activity, check the operation's error and any retained real-time error log instead of expecting a queued job. This lab uses a background workflow only.

## Diagnose the first missing link

| Symptom | Check first |
|---|---|
| Activity type not listed in PRT | Did you load the signed Release DLL with the public `CodeActivity` class? Check the actual DLL path and framework. |
| Type registered but not under **Add Step** | Check the environment, **Name**, and **WorkflowActivityGroupName** on the activity type. Close and reopen the workflow designer. |
| Workflow not offered on the request | Check the primary table, activation, on-demand setting, app command, and the user's access. |
| Activity reports a missing summary | Inspect the actual source row and confirm the input uses the current request's field token, not a literal or the wrong related row. |
| Job succeeds but note stays blank | Check whether the If branch matched. In **Update Record**, verify the target row and the output token from the activity. Returning an output does not save it. |
| Activity returns text but the update fails | Check the destination column length and the caller's permission to update that row. Read the failure before retrying. |

## Change it safely

- Keep the class and its input/output names and types stable for a compatible fix. Test an **assembly update** against existing callers before releasing it. For a breaking change, prefer a new activity type and migrate callers deliberately.
- Keep the assembly and its calling workflows in the deployment solution. Review dependencies before renaming, replacing, or unregistering anything.
- For a Power Automate migration, decide whether the calculation can be rewritten as an expression or needs a supported Dataverse operation such as a [Custom API](#/learn/dynamics-365-crm/custom-apis-and-business-operations). A `CodeActivity` is not a native cloud-flow step.

**References:** [Workflow activity registration and debugging](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/workflow-extensions) · [Find background System Jobs](https://learn.microsoft.com/en-us/power-automate/monitor-manage-processes) · [Monitor real-time workflows](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/monitor-manage-processes).
