---
title: Troubleshooting and migration
summary: Find the right job or error log, prevent repeated work, and decide whether to keep or replace a classic workflow.
updated: "2026-12-15"
---

## Look in the right place

| What you see | Where to check |
|---|---|
| **Background** work is delayed or failed | Open **System Jobs** and filter to type **Workflow**, or open the definition's **Process Session** tab. Verify the job's row, status, and time before changing anything. |
| **Real-time** save fails | Read the caller's **Business Process Error**. Check **Process Session** for errors if **Keep logs for workflow jobs that encountered errors** was enabled. Don't look for a background job or expect a successful real-time run to be logged. |
| A job succeeded but the field didn't change | Confirm that the condition matched and the target field and row were correct. A no-op can be a valid success. |
| No job appears after an automatic event | Verify **Active**, the table, mode, Scope, trigger, selected fields, and owner permissions. Also check job-retention settings. |
| No workflow appears in the run menu | Verify **As an on-demand process**, activation, the saved row's table, and whether that user and app can run it. |

```screenshot-callouts
image: ../../images/part15-learn-workflow-job-retention.png
title: Check background job retention
caption: Microsoft Learn reference shows the background job-retention checkbox. It is not the real-time error-log option.
labelsExpanded: true
railSide: right
callouts:
  - y: 152
    title: Mode is background
    detail: This is a queued workflow. Look for its System Job.
  - y: 251
    title: Delete completed jobs
    detail: Successful jobs can be cleaned up. Check retention before diagnosing.
```

## Prevent a loop before you fix one

If a workflow starts when **Request Stage** changes, don't also write **Request Stage** on every run. Limit watched columns to the real event and add a condition that becomes false once the work is done. Look for other workflows or plug-ins that write the same values. A platform loop error is evidence to investigate, not a retry strategy.

**Before retrying:** Check the row and any created tasks, messages, or approvals. A failed or canceled job does not prove that earlier work had no effect. If a job is still waiting, check the wait condition and who owns recovery. Do not pause, delete, or resume live jobs just to test the lesson.

## Decide whether to replace it

| Existing workflow | What you would do |
|---|---|
| Queued follow-up, email, or approval | Consider a [Power Automate cloud flow](#/learn/dynamics-365-crm/power-automate-cloud-flows). Match event, identity, side effects, and retry behavior before switching. |
| Rejects an invalid save immediately | Preserve synchronous validation. Evaluate a supported table rule or synchronous plug-in. An after-save cloud flow won't prevent the original write. |
| Uses a Wait Condition or calls a child | Map the wait, deadline, and existing queued work explicitly. Rewrite the caller and reused logic as needed; don't assume a child workflow is a cloud child flow. |
| Uses a CodeActivity | Inventory the dependency and replace or deliberately expose its logic through a supported operation. A cloud flow cannot add that activity directly. |

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: A controlled classic workflow cutover
    accDescr: Document current triggers and side effects, test the replacement in isolation, account for waiting jobs, and switch under an approved plan with a rollback owner.
    INVENTORY["1. Inventory<br/>Triggers, callers, and writes"] --> TEST["2. Test in isolation<br/>Compare actual outcomes"]
    TEST --> QUEUE["3. Account for queued work<br/>Confirm rollback owner"]
    QUEUE --> CUTOVER["4. Switch under approval<br/>Avoid duplicate side effects"]
```

**Before cutover:** Record which automation owns each event. Verify already-running jobs separately from turning off new starts, and run a test with a matching row and a nonmatching row. Hold the change if the replacement doesn't preserve required timing or data permissions.

**References:** [Background job monitoring](https://learn.microsoft.com/en-us/power-automate/monitor-manage-processes) · [Real-time error monitoring](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/monitor-manage-processes) · [Workflow best practices](https://learn.microsoft.com/en-us/power-automate/best-practices-workflow-processes) · [Replacement guidance](https://learn.microsoft.com/en-us/power-automate/replace-workflows-with-flows).
