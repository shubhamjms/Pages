---
title: Commands and record state
summary: "Identify what a command acts on, what it changes, and how Owner, Status and Status Reason differ."
updated: "2026-12-03"
---

## What it is

**A command is an action for the current form, list or selection.** Some commands simply change the display; others change data or send information. Identify the target before using an action.

Jump to the [running app](#/learn/dynamics-365-crm/application-components/commands#form-and-grid-commands), [record state](#/learn/dynamics-365-crm/application-components/commands#owner-status-and-status-reason), or the [command designer](#/learn/dynamics-365-crm/application-components/commands#open-the-command-designer). Use the expand icon to zoom in or **Read the labels** below each screenshot.

| Action | What to expect before you select it |
|---|---|
| **Refresh** | Reloads what is displayed. Don't rely on it to undo changes that were already saved. |
| **New** | Opens the experience for a new record, such as a Main form or Quick Create. Opening the form is not the same as saving a new record. |
| **Save / Save & Close** | Saves changes to the record; **Save & Close** also leaves the editor after a successful save. AutoSave can store edits even when you don't press Save. |
| **Assign** | Changes the owning user or team on a table that supports ownership. This can affect access, but it's not the same as sharing a row. |
| **Activate / Deactivate** | Changes the row's active state where supported. The row still exists, even if an Active-only view no longer lists it. |
| **Resolve / Close** | Applies a table-specific lifecycle action, such as Resolve Case or completing a Task. Don't assume every custom table has that command. |
| **Delete / Export** | Deletes records or copies data out, respectively. Neither belongs in a read-only inspection. |

## What users see

### Form and grid commands

```screenshot-callouts
image: ../../images/part07-learn-command-runtime.png
title: Form and subgrid command bars
caption: Microsoft Learn screenshot from Contoso School. The open record is a Course. The Students subgrid has its own bar, so Deactivate in the two bars does not target the same record.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/the-power-apps-grid-control
railSide: right
callouts:
  - y: 193
    title: Form command bar
    detail: Save, Assign and Deactivate here act on the open Course.
  - y: 361
    title: Record header
    detail: Algebra 1 is the open record. Check its name before acting.
  - y: 1032
    title: Students subgrid commands
    detail: The lower bar acts on Student rows, not on the Course.
  - y: 1246
    title: Selected row
    detail: The checkmark selects Student A for row-specific grid actions.
```

```screenshot-callouts
image: ../../images/part07-learn-command-main-grid.png
title: Commands on the main grid
caption: Microsoft Learn screenshot of the My Active Accounts grid. The actions are on the top bar. The red outline at the bottom marks the jump bar, which filters rather than changes records.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/grid-filters#jump-bar
callouts:
  - y: 19
    title: Main grid command bar
    detail: New needs no selected row. Check the selection for row actions.
  - y: 69
    title: Current view
    detail: My Active Accounts supplies the list, not the selected rows.
  - y: 155
    title: Record link
    detail: Select an Account name to open its form.
  - y: 395
    title: Jump bar
    detail: Narrows the list by letter. It does not change any rows.
```

Before any approved write, check the row, selection count, permitted action and expected effect. A hidden or disabled command is not a complete security rule, and a visible command is not permission. Do not try an action just to see an error.

### Owner, Status and Status Reason

| Field | What it tells you | Example for a custom request table |
|---|---|---|
| **Owner** | Who owns the row, on a user- or team-owned table. Access also depends on roles, privilege scope, teams and sharing. | **Casey** owns SR-001. |
| **Status** (`statecode`) | The broad state. A typical custom table has **Active** and **Inactive**. Standard application tables can have different states. | **Active** means the request is still in the active set. |
| **Status Reason** (`statuscode`) | A more specific option linked to a Status. Allowed reasons depend on the table and state. | **In progress** could be a reason under **Active** if configured that way. |

![Teaching diagram for SR-001: Owner Casey identifies ownership, Active is the example Dataverse Status, and In progress is an example Status Reason under Active.](../../images/part07-command-record-state.svg)\
*Course illustration, not a live form or a required schema. An app may display the business wording “In progress” from a separate Choice column instead. Inspect the actual column before making assumptions.*

The [completed Phone Call](#/learn/dynamics-365-crm/application-components/timeline#worked-settings-example) has its own status. It does not change the request's Status or Status Reason. If the table uses [Status Reason transitions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-status-reason-transitions), the next reason may also be restricted by the current one.

## What makers configure

### Open the command designer

At [make.powerapps.com](https://make.powerapps.com), use **Apps → model-driven app → Edit → Pages → … beside the table view → Edit command bar**. Inspect which placement the command belongs to. Opening modern editing for the first time may offer to create a library; do not confirm that during inspection.

```screenshot-callouts
image: ../../images/part07-learn-command-entry.png
title: Find Edit command bar
caption: Microsoft Learn screenshot of the modern app designer using sample Accounts. Edit command bar is on the page menu in the designer, not in the running app.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer#open-the-command-designer-to-edit-a-command-bar
callouts:
  - y: 348
    title: App preview
    detail: The buttons here are a preview. Look in Pages to edit their setup.
  - y: 666
    title: Accounts view menu
    detail: Open the three-dot menu beside the table's view page.
  - y: 835
    title: Edit command bar
    detail: Opens the command locations for the selected table in this app.
```

```screenshot-callouts
image: ../../images/part07-learn-command-designer.png
title: Choose a command bar location
caption: Microsoft Learn maker screenshot. Main grid is selected. Changing that bar does not change the other three locations.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer#open-the-command-designer-to-edit-a-command-bar
railSide: right
callouts:
  - y: 247
    title: Main grid
    detail: The full-page list of this table, such as Open Requests.
  - y: 315
    title: Main form
    detail: The top bar on the open record, such as SR-001.
  - y: 383
    title: Subgrid view
    detail: The embedded list, such as Requests on the Contoso form.
  - y: 452
    title: Associated view
    detail: The list opened from Related, such as Related then Requests.
```

**Choose the table whose rows the bar acts on.** For the Requests subgrid on the Contoso form, inspect **Service Request → Subgrid view**, not the Account Main form bar. The [Related records lesson](#/learn/dynamics-365-crm/application-components/related-records#related-menu) shows how the associated list differs from the embedded subgrid.

### Command settings

| Setting | What to inspect |
|---|---|
| **Label and icon** | Describe what the button actually does. “Open request checklist” is clearer than “Continue.” |
| **Action** | What runs on selection: a supported Power Fx formula or JavaScript function, depending on the command. Confirm whether it opens something, changes rows, or sends information. |
| **Visibility** | Whether the command is shown, for example only when an existing record is open. A visibility rule is not authorization. |
| **Order** | Where it appears relative to other commands in this bar. |
| **Tooltip and accessibility text** | Explain the action on hover and give it a meaningful name for assistive technology. |

```screenshot-callouts
image: ../../images/part07-learn-command-action.png
title: Read the command action
caption: Microsoft Learn maker screenshot of a JavaScript action. Use it to recognize the properties; the built-in function shown is not a template for custom code.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer#use-javascript-for-actions
callouts:
  - y: 53
    title: Action type
    detail: Run JavaScript is selected here. A command can also run Power Fx.
  - y: 127
    title: Library
    detail: The JavaScript web resource that supplies the function.
  - y: 177
    title: Function name
    detail: The function the command calls when selected.
  - y: 261
    title: Parameters
    detail: Pass inputs such as a selected control or the table context.
```

Modern commands created here can be app-specific. Classic commands aren't editable in the modern command designer. Check the [user's permissions](#/learn/dynamics-365-crm/security-and-administration) and server-side rules separately from the command's visibility.

## Example

### Worked settings example

Casey opens **SR-001** and reads **Owner: Casey** and **In progress**. The earlier call is complete, but the non-sensitive error details are still due by **11:00**. **Assign** would change ownership; it would not complete that follow-up. **Deactivate** would change the record's state where supported; it would not show that the Wi-Fi problem was fixed. Casey does neither during this tour.

For a hypothetical **Open request checklist** command, choose **Location: Main form** and design the **Action** to open the checklist for the current saved request. Show it only when an existing row is open. The checklist should not change ownership or status. In a separate approved exercise, verify the target and test on a saved record with no pending edits: some commands save the form before running.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Settings for a request checklist command
    accDescr: The command is placed on the Main form, uses the current saved request and opens its checklist without changing the request state.
    PLACE["Location: Main form"] --> BUTTON["Label: Open request checklist"] --> ACTION["Action: open checklist for SR-001"]
```

## Questions and answers

#### Is pressing Cancel a reliable way to undo all changes?

No. AutoSave can already have stored an edit. Leave fields untouched during inspection.

#### Does hiding a button stop someone changing the data elsewhere?

No. The command's visibility affects the app display. Dataverse security and server rules control allowed operations.

#### Did a deactivated row get deleted because it disappeared from the list?

No. Disappearing from a view does not prove deletion. Deactivate changes state where supported. Check the view's active-state filter and your record access before assuming a row is gone.

## References

- [Command bar locations and modern commands](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview#command-bar-locations)
- [Command designer settings](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer)
- [Status and Status Reason](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-status-reason-transitions#what-is-the-connection-between-status-and-status-reason-columns)
- [AutoSave](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/manage-auto-save#how-autosave-works)
- [What can save before a command runs](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/commanding-use-powerfx#autosave)
- [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
