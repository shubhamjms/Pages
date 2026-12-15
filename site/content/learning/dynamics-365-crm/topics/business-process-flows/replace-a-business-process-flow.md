---
title: Edit, switch, or replace a process
summary: Distinguish editing the same definition, switching one request, and rolling out a new version without discarding existing progress.
updated: "2026-12-15"
---

## Choose what you want to change

| What needs to change? | Use | What stays separate? |
|---|---|---|
| Rename a step or make a small change to the process everyone uses | **Edit the existing definition** | Review any effect on work already in progress. |
| Show a different available process on one existing request | **Switch Process** on that request | The request stays the same. The old instance retains its process state and can be switched back to when available. |
| Start new requests on a redesigned process without disrupting work already underway | **Create a separate version and set process order** | Changing the order does not move existing instances to the new definition. |

## Edit the same definition

Open **Solutions → your solution → Processes** and open the BPF. Edit the appropriate stage, step, or condition. Select **Apply → Validate**, then **Update** when editing an active definition, or **Save** when working on a draft. Reopen the published app and check one new request and one in-progress request. For major changes, such as removing a stage that agents are using, prefer testing a separate version before changing the existing design.

## Switch one existing request

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Where to switch the process on a request
    accDescr: Save the open request. In its Process command choose Switch Process. Select the other eligible process and confirm. Then verify the process name and active stage on the same record.
    ROW["1. Open the request<br/>Save your edits"] --> MENU["2. Process menu<br/>Switch Process"] --> PICK["3. Select the other<br/>available process"] --> CHECK["4. Verify its name<br/>and active stage"]
```

1. Open the saved practice request while signed in as the intended agent. Save or discard unsaved edits before switching.
2. In the form's **Process** command/menu (check **More commands** if needed), choose **Switch Process**. Select the other process and confirm. If it isn't listed, check activation, app inclusion, and the agent's process access.
3. Check the process name on the bar and its active stage. You are either using an existing instance of the chosen process or starting another one; the old stage is **not copied** into the new definition. Switch back and verify the old progress if both processes are still available.

**Developer note:** For an explicit, user-initiated client switch, `formContext.data.process.setActiveProcess` takes a **definition ID** and reloads the form, losing unsaved data. To select a specific accessible **instance ID**, see `setActiveProcessInstance`. Don't put an unconditional switch in **On Load**: a switch reloads the form and may call On Load again. Don't use the deprecated `SetProcess` message or try to switch by writing the old `processid`/`stageid` fields on the business record.

## Replace the default without moving old requests

Example: Northstar splits **Assessment** into two stages in **Northstar Service Request v2**. Keep **v1** available during the pilot so agents can finish requests already on it.

```flow-explorer
id: part13-replacement
title: Roll out v2 without overwriting v1 progress
expanded: true
cases:
  - label: A new request
    steps:
      - { label: Activate v2, detail: Include it where needed and grant the pilot role process access. }
      - { label: Set process order, detail: Put v2 ahead of v1 for eligible users. }
    outcome: Check which definition an ordinary agent actually gets on a new row.
  - label: A request already on v1
    steps:
      - { label: Open it before the change, detail: Record the current process and stage. }
      - { label: Reopen after the reorder, detail: Verify that the old instance and its progress are still available. }
    outcome: A change to the default does not migrate stage history.
  - label: A request selected for migration
    steps:
      - { label: Agree on the destination, detail: Decide what v2 stage is supported and which data needs review. }
      - { label: Test one request, detail: Verify permissions, field values, active stage, and the fallback to v1. }
    outcome: Move more rows only after the migration plan and pilot are approved.
```

Use **Order Process Flow** in the designer command bar. For a new row, the default is chosen from the active processes eligible for the current user and app; process order doesn't grant permission. To roll back the pilot default, restore the previous order and app availability as appropriate. Review any instances that were started on v2 separately. Retire v1 only once the owners confirm that agents no longer need it. Don't delete, abandon, or deactivate an old process as a shortcut to migrate its rows.

```screenshot-callouts
image: ../../images/part13-learn-action-step.png
title: Find the process order command
caption: Microsoft Learn reference. The designer command bar shows Order Process Flow for an active Opportunity process. Its order dialog isn't open in this image.
labelsExpanded: true
railSide: right
callouts:
  - y: 44
    title: Order Process Flow
    detail: Use this command for the new-row default, not to switch existing rows.
```

**References:** [Edit and order processes](https://learn.microsoft.com/en-us/power-automate/create-business-process-flow) · [Instance behavior and supported migration APIs](https://learn.microsoft.com/en-us/power-automate/developer/business-process-flows-code) · [Client switch by definition](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-data-process/activeprocess/setactiveprocess) and [by instance](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-data-process/setactiveprocessinstance).
