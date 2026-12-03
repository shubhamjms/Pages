---
title: Activities and timeline
summary: "Tell calls, tasks, emails, notes and files apart, then see what links them to a record and what the timeline shows."
updated: "2026-12-03"
---

## What it is

**An activity is a record of work. The timeline is the control that shows it.** Use the timeline to see what happened, who was involved and what remains due. It does not show every record or replace auditing.

| Item | When to use it |
|---|---|
| **Phone call** | Record a conversation, who called whom, and what was agreed. |
| **Task** | Track work due, such as requesting the Wi-Fi details by 11:00. |
| **Email or appointment** | Track a message or meeting and its participants, as supported. Keeping a record is separate from sending a message. |
| **Note** | Context that is not itself a tracked activity, with an attachment if allowed. |
| **Post** | An update shown in setups that support it. |

**Regarding** points to the record the activity is about, such as SR-001. **Participants** are the people involved, such as Casey and Alex. These are different links. An attachment is a file on a supported note or activity, not the note itself or the same as a File column on the request table.

## What users see

### Read the history

![Microsoft Learn Account form with the timeline highlighted between the account information and a related contacts list.](../../images/part07-learn-timeline.png)\
*Microsoft Learn user view. **Red box:** timeline, not the whole form. **Top:** search, filter and actions. **Below:** separate calls, tasks, appointments and notes. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/add-activities) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Open the record. Check item type, participants and timestamp; expand the allowed item to read more. Review the timeline filter before deciding that an activity is missing. Attachments, notes and messages remain outside the inspection unless explicitly approved.

## What makers configure

At [make.powerapps.com](https://make.powerapps.com) open the approved **table → Forms → Main form**. Select the existing **Timeline** component; the settings pane shows what is enabled. Do not add a component if it is missing during this read-only exercise.

![Microsoft Learn Timeline settings pane with Name, Records shown on page and Activities, Notes and Posts checkboxes.](../../images/part07-learn-timeline-settings.png)\
*Microsoft Learn maker view. **Records shown on page** controls the batch displayed. **Record types to show** controls which categories are included. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-up-timeline-control#configure-the-timeline-component) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

- **Display options:** component name, records shown on the page, and record types to show.
- **Activity settings:** which activity types and supported commands or display options are enabled. Check table-level support for related activities and notes/attachments separately.
- **Advanced:** default order, quick entry, filter pane and search bar where supported. User filters and permissions still affect the result.

## Example

### Worked settings example

In this example, a **Phone Call** activity has **Regarding: SR-001** and participants Casey and Alex. The call is complete at **Day 5, 09:15**. The request **SR-001 remains In progress**. The next action is to obtain non-sensitive error details by **11:00**. A completed call is not a resolution.

**Timeline component settings:** on the request Main form, show **Activities** and **Notes**; include **Phone Call** and **Task** among the activity types; set newest first and enable the filter pane if the team needs it. Compare the saved component configuration with the user's active filters. **Regarding** and the call status are values on the activity, not Timeline properties.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: The call is complete but the request remains open
    accDescr: After a completed call, Casey still needs to follow up by 11:00. Completing the activity does not close the request.
    CALL["Call complete"] --> OPEN["Request still In progress"] --> NEXT["Follow up by 11:00"]
```

## Questions and answers

#### Does an empty timeline mean nobody contacted the customer?

No. Check the form, configured item types, filters, record link and access.

#### Does a timeline show all changes for auditing?

No. Timeline history and Dataverse auditing serve different purposes.

## References

- [Use the timeline in a running app](https://learn.microsoft.com/en-us/power-apps/user/add-activities)
- [Dataverse activity records and participants](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/activity-entities)
- [Timeline display, record types and advanced settings](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-up-timeline-control#configure-the-timeline-component)
