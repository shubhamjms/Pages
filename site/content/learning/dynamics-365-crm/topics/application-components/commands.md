---
title: Commands and record state
summary: "Recognize actions, their targets, and the difference between ownership, status and access."
updated: "2026-12-03"
---

## What it is

**A command is an action for the current form, list or selection.** Some commands simply change the display; others change data or send information. Identify the target before using an action.

| Action | What it does |
|---|---|
| **Refresh** | Reloads what is displayed. It is not a write test. |
| **New / Save** | Adds a row or stores changes. AutoSave can save edits without you pressing Save. |
| **Assign** | Changes the owning user or team on a table that supports ownership. |
| **Activate / Deactivate** | Changes active state where supported; does not delete the row. |
| **Resolve / Close** | Performs a lifecycle action whose effect depends on the table and app. |
| **Delete / Export** | Removes data or copies it out, respectively. Neither is part of read-only inspection. |

**Owner** is who owns the row, where ownership applies. **Status** is its state; **Status Reason** is a more specific value associated with that state. Neither the state nor the owner alone tells you who has access.

## What users see

![Numbered Microsoft Learn Main form with the record-level command bar highlighted by callout 3.](../../images/part07-learn-form.png)\
*Microsoft Learn user view. **3** marks the command bar. The heading below it identifies the current record. On a main grid, commands might instead act on several selected rows. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/navigation#working-with-row-views) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Before any approved write, check the row, selection count, permitted action and expected effect. A hidden or disabled command is not a complete security rule, and a visible command is not permission. Do not try an action just to see an error.

## What makers configure

At [make.powerapps.com](https://make.powerapps.com), use **Apps → model-driven app → Edit → Pages → … beside the table view → Edit command bar**. Inspect which placement the command belongs to. Opening modern editing for the first time may offer to create a library; do not confirm that during inspection.

![Microsoft Learn Edit command bar dialog with Main grid, Main form, Subgrid view and Associated view locations.](../../images/part07-learn-command-designer.png)\
*Microsoft Learn maker view. **Left:** highlighted placement. **Right:** choose the command bar location. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer#open-the-command-designer-to-edit-a-command-bar) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

For a supported modern command, inspect **label/icon**, **action**, **visibility**, **order** and **tooltip/accessibility text**. Main grid, Main form, Subgrid view and Associated view can have different commands. App-specific modern commands are not the same as legacy commands; only supported commands can be edited in this designer. Plan a separate permission check for any action that reads or changes data.

## Example

### Worked settings example

Casey opens SR-001 and reads **Owner: Casey** and **In progress** in the sample app. **Assign** would change ownership; **Resolve** would be appropriate only after the required work and verification. Casey does neither during this tour.

For a hypothetical **Open request checklist** command, inspect **Location: Main form**, the **Label**, **Action** (open the checklist for the current request), and **Visibility** (for example, only when an existing row is open). That action does not change request state. If an action did write data, an app visibility rule would not authorize it.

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

## References

- [Command bar locations and modern commands](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/command-designer-overview#command-bar-locations)
- [Command designer settings](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer)
- [AutoSave](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/manage-auto-save#how-autosave-works)
- [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
