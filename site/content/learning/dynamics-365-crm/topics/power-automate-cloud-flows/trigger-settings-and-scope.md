---
title: Trigger settings and Dataverse scope
summary: Configure a Dataverse row trigger, compare the four ownership scopes, and learn which filters run before a flow starts.
updated: "2026-12-15"
---

## Read the trigger card

Open the **Microsoft Dataverse → When a row is added, modified or deleted** card. The Northstar approval starts on **Modified**: the request already exists, and an authorized submitter changes **Approval State** to Requested. The settings below are illustrative; verify names, stored values, and permissions in your approved environment before turning on the flow.

```screenshot-callouts
image: ../../images/part14-learn-trigger.png
title: Dataverse trigger parameters
caption: Microsoft Learn reference of the new designer. These fields are blank; use the examples below to decide what belongs in each one.
labelsExpanded: true
railSide: right
callouts:
  - y: 103
    title: Parameters and Settings
    detail: Use Parameters for connector fields. Use Settings for run behavior.
  - y: 197
    title: Change type
    detail: Choose Modified for the approval example.
  - y: 263
    title: Table name
    detail: Choose the approved Service Request table.
  - y: 331
    title: Scope
    detail: Limit which owned rows this trigger should monitor.
  - y: 400
    title: Select columns
    detail: Match logical column names present in the update.
  - y: 460
    title: Filter rows
    detail: Check stored values with an OData expression.
```

| Parameter | What it checks | Northstar setting |
|---|---|---|
| **Change type** | Create, update, or delete, depending on the selected option. The Dataverse message in the trigger output can be `Create`, `Update`, or `Delete`. | **Modified** only. Don't treat a delete like an update that can be re-read. |
| **Table name** | The Dataverse table whose row event is monitored. | **Service Request**, not Account or the BPF instance table. A relationship change is not generally a row trigger for this table. |
| **Scope** | Limits which rows can trigger under the ownership scope. | Use the narrowest scope that covers the approved work. |
| **Select columns** | On updates, fires the column filter when **any listed column is present** in the update payload. It does not compare old vs. new values. | `ns_approvalstate` (example logical name). Use supported scalar columns, not lookups; this filter doesn't apply to create/delete and isn't supported on virtual tables. |
| **Filter rows** | An OData check against saved row values for the update. | `ns_approvalstate eq 100000001` if that is the verified integer for Requested. Don't type `$filter=` or copy the display label. |

## Compare the four Dataverse scopes

These examples assume user/team-owned request rows. Scope is about **row ownership**, not who edited the row. It neither grants broader data access nor decides which identity each action uses.

| Scope | Which rows are in scope? |
|---|---|
| **User** | Rows owned by the user in the trigger's configured context. |
| **Business Unit** | Rows owned within that user's business unit. |
| **Parent: Child Business Unit** | Rows owned within that business unit and its child business units. |
| **Organization** | Rows across this environment's organization, not across every environment in the tenant. |

Check registration rights on **Callback Registration** separately from permission to read or update requests. Don't broaden production permissions to make a practice flow run. Test the approved scope using one eligible row and one row outside it.

## Know when each filter happens

```flow-explorer
id: part14-trigger-checks
title: Three updates, three expected results
expanded: true
cases:
  - label: Only the title is included
    steps:
      - { label: Update the row, detail: Approval State isn't in the request. }
      - { label: Check Select columns, detail: No selected column is present. }
    outcome: The example trigger does not start a run.
  - label: Approval State is sent as Draft
    steps:
      - { label: Check Select columns, detail: Approval State is present. }
      - { label: Check Filter rows, detail: Draft doesn't match the stored Requested value. }
    outcome: The example trigger does not start a run.
  - label: Requested is sent again with the same value
    steps:
      - { label: Both connector filters can match, detail: The row can already be Requested. }
      - { label: Re-read inside the flow, detail: Check that the same authorized attempt still needs processing. }
    outcome: A run can start; the flow must still prevent duplicate side effects.
```

## Add a trigger condition in Settings

1. Open the flow in the designer and select its **trigger card**, not an action below it.
2. Select **Settings → Trigger conditions → + Add**. In the classic designer, open the trigger's **... → Settings**, then choose **Add** under **Trigger Conditions**.
3. Enter an expression that starts with **`@`** and returns true or false. In the classic designer, select **Done**. Save and test only in the approved practice environment.

```screenshot-callouts
image: ../../images/part14-learn-trigger-conditions.png
title: Add an expression on the trigger
caption: Microsoft Learn reference uses a SharePoint trigger. On the Dataverse trigger, look for the equivalent Settings and Trigger conditions controls.
labelsExpanded: true
railSide: right
callouts:
  - y: 137
    title: Settings tab
    detail: This is not the Parameters tab where Filter rows lives.
  - y: 315
    title: Concurrency control
    detail: Controls overlapping runs. It is not a trigger condition.
  - y: 431
    title: Add a condition
    detail: Select Add and enter a Boolean expression that starts with @.
```

For Northstar, keep **Requested** in the OData **Filter rows** parameter. Use a **trigger condition** to check for a usable attempt ID in the trigger payload. Replace the sample logical name and verify that the trigger actually supplies the text field; this expression does not fetch missing data.

```text
@not(empty(trim(coalesce(triggerBody()?['ns_approvalattemptid'], ''))))
```

Read it from the inside out: get the attempt ID → replace null or missing with `''` → remove surrounding spaces → pass only if something remains.

**AND:** If you add two separate condition entries, **both must be true**. In this example the Dataverse **Filter rows** and the nonblank-ID condition must also both pass.

**OR:** Put alternatives in **one** entry. For example, if a separate requirement allows either of two source values and the trigger exposes a text **Submission Channel** column, use:

```text
@or(equals(triggerBody()?['ns_submissionchannel'], 'Portal'), equals(triggerBody()?['ns_submissionchannel'], 'Agent Desk'))
```

Don't add this optional example if there is no channel requirement. These are workflow expressions, not OData; do not paste them into **Filter rows**. Likewise, `ns_approvalstate eq 100000001` belongs under **Parameters → Filter rows**, not in **Trigger conditions**.

| Try an in-scope Modified event with Approval State in the payload | What to expect |
|---|---|
| Requested + `SR-014-A1` present in the payload | The example filters pass. The flow still re-reads the row before deciding whether to process the attempt. |
| Requested + empty, missing, or spaces-only attempt ID | Trigger condition is false; no normal run starts. |
| Draft + valid attempt ID | OData Filter rows excludes the event. |
| Requested + repeat of `SR-014-A1` | A run can still start; it must not create another approval for the same attempt. |

When a trigger condition is false, no run is created for it. A **Condition action** is different: it branches **inside** a run and can read current state after **Get a row by ID**. If no run appears, check that the flow is on, the trigger connection is healthy, and the event matches **Change type**, **Scope**, **Select columns**, and **Filter rows**. Inspect a known matching test run's trigger output for the actual property name and type. If needed, use a separate no-side-effect diagnostic flow; don't remove filters from a live automation to debug it. A trigger condition does not grant permission, detect a value transition, or guarantee that state hasn't changed since the event.

## Settings to check only when needed

| Where | Setting | When to change it |
|---|---|---|
| Trigger **Settings** | **Concurrency control** | Keep the default unless you've measured a need to cap overlapping runs. A limit of one serializes runs of this flow only, including long waits, and queues can fill. Check whether the trigger can be changed back before enabling it. |
| Trigger **Settings** | **Split On**, where offered | Use it to create separate runs for items in a trigger array. Use **Apply to each** instead to repeat work within one run. Leave it alone for the single-row example. |
| Trigger **Settings**, where offered | **Secure Inputs / Secure Outputs** | Use them where supported to hide sensitive values from run history. Verify any later card that copies those values; the toggles don't grant access or prevent downstream disclosure. |
| Dataverse **Parameters → Advanced parameters** | **Delay until** | Give the trigger a UTC timestamp if the run should start later. A **Delay until** action pauses an already-started run. |
| Dataverse **Parameters → Advanced parameters** | **Run as** | Use **Flow owner**, **Row owner**, or **Modifying user** only with the documented privileges and supported per-action configuration. This is separate from Scope and doesn't switch Outlook or Teams identity. |

**References:** [Add trigger conditions](https://learn.microsoft.com/en-us/power-automate/customize-triggers) · [Dataverse parameters and Run As](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger) · [Trigger troubleshooting](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-run-issues/triggers-troubleshoot) · [Concurrency and flow limits](https://learn.microsoft.com/en-us/power-automate/limits-and-config) · [Secure run data](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/use-secure-inputs-outputs-triggers).
