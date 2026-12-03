---
title: Activities and timeline
summary: "Read a timeline, recognize activities, notes and files, and see how Regarding and maker settings control what appears."
updated: "2026-12-03"
---

## What it is

**An activity is a record of work. The timeline is the control that shows it.** Use the timeline to see what happened, who was involved and what remains due. It does not show every record or replace auditing.

Start with the [running timeline](#/learn/dynamics-365-crm/application-components/timeline#read-the-history), then see [Regarding and participants](#/learn/dynamics-365-crm/application-components/timeline#regarding-and-participants), [notes and attachments](#/learn/dynamics-365-crm/application-components/timeline#notes-and-attachments), or [maker settings](#/learn/dynamics-365-crm/application-components/timeline#timeline-settings). Use the expand icon to zoom in or **Read the labels** below each screenshot.

| Item | When to use it |
|---|---|
| **Phone call** | Record a conversation, who called whom, and what was agreed. |
| **Task** | Track work due, such as requesting the Wi-Fi details by 11:00. |
| **Email or appointment** | Track a message or meeting and its participants, as supported. Keeping a record is separate from sending a message. |
| **Note** | Context that is not itself a tracked activity, with an attachment if allowed. |
| **Post** | An update shown in setups that support it. |

## What users see

### Read the history

```screenshot-callouts
image: ../../images/part07-learn-timeline.png
title: Read a timeline in the app
caption: Microsoft Learn screenshot from Customer Service Hub. The red box marks the timeline on an Account form. The Contacts list to its right is a separate subgrid.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/add-activities
callouts:
  - y: 82
    title: Open record
    detail: Check which record is open before reading its history.
  - y: 203
    title: Timeline controls
    detail: Search and filter narrow the list. Plus starts a new entry.
  - y: 235
    title: Quick note entry
    detail: The text box and paperclip belong to the note, not the Account fields.
  - y: 286
    title: Activity card
    detail: Read the type, subject and status. Expand it for more details.
  - y: 533
    title: Note card
    detail: A note can appear alongside activities but is not a task or call.
```

1. Check the record heading before reading the timeline. A different record can show a different history.
2. Read the item type, subject, and status. Expand the entry to check details. **Modified on** means when the entry changed, not necessarily when a call happened or when a task is due.
3. If an item is missing, check the search and filters before concluding that it was never logged.

```screenshot-callouts
image: ../../images/part07-learn-timeline-filter.png
title: Check active timeline filters
caption: Microsoft Learn screenshot of the timeline filter pane. This example selects Activities, Email, and Active. These selections narrow the timeline without changing or deleting any records.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/add-activities#filter-rows-on-timeline
railSide: right
callouts:
  - y: 80
    title: 1. Filter button
    detail: Opens the pane. A filled icon indicates filters are applied.
  - y: 166
    title: 5. Clear filters
    detail: Clears the pane's selections, not the underlying records.
  - y: 251
    title: 4. Record type
    detail: Activities is selected, so notes are not in this result.
  - y: 344
    title: 4. Activity type
    detail: Email is selected. Other types can be hidden by this filter.
  - y: 438
    title: 4. Activity status
    detail: Active is selected, so the list can omit closed activities.
```

### Regarding and participants

**Regarding** is a lookup to the record the activity is about. **Participants** are the people involved, such as the caller and recipient on a Phone Call. An activity's **Owner** is who owns that activity row. A contact can be a participant without being the record in Regarding or the owner.

![Teaching diagram: Casey and Alex are the participants on a completed Phone Call. Regarding points to SR-001, which remains In progress with a follow-up due by 11:00.](../../images/part07-timeline-regarding.svg)\
*Course illustration, not a live form. The Phone Call and the request are separate records with separate statuses.*

When opening an existing activity, inspect **Regarding** rather than inferring the link from the subject or participants. A call to Alex is not automatically about SR-001. Some account and contact timelines can also show related activities through [rollup settings](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-up-timeline-control#set-the-activity-rollup-type-in-timeline).

### Notes and attachments

A **note** stores context, such as “Waiting for non-sensitive error details.” It isn't a Task, and typing a time into a note doesn't give it a task due date. A **file attachment** belongs to a supported record: for example, attach a file to a note if notes and attachments are enabled, or to an email when the email form supports it. A [Dataverse File column](#/learn/dynamics-365-crm/data-components#column-types) is a different storage choice.

```screenshot-callouts
image: ../../images/part07-learn-timeline-note.png
title: Find notes and attachments
caption: Microsoft Learn screenshot of quick note entry. Inside the red box, the note text is on the left and the attachment paperclip is on the right.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/add-activities#add-a-note-or-post-to-a-row-on-timeline
callouts:
  - y: 81
    title: Search timeline
    detail: Searches existing history. It does not add a note.
  - y: 129
    title: Note box and paperclip
    detail: Enter note text or attach an approved file where supported.
```

In the read-only exercise, recognize these controls without adding a note, uploading or downloading a file, or sending a message.

## What makers configure

### Timeline settings

At [make.powerapps.com](https://make.powerapps.com), open **Solutions → your solution → Tables → table → Forms → Main form**. Select the existing **Timeline** component in the designer to inspect its properties. Do not add it if it is missing during the read-only exercise.

```screenshot-callouts
image: ../../images/part07-learn-timeline-settings.png
title: Timeline display options
caption: Microsoft Learn maker screenshot. These checkboxes configure the component, not the individual activities displayed in it.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-up-timeline-control#configure-the-timeline-component
callouts:
  - y: 85
    title: Name
    detail: Identifies this Timeline component on the form.
  - y: 159
    title: Records shown on page
    detail: Controls the first batch. Use Load more for additional entries.
  - y: 247
    title: Activities
    detail: Includes enabled activity types such as Phone Call and Task.
  - y: 284
    title: Notes
    detail: Includes notes when the table supports them.
  - y: 322
    title: Posts
    detail: Includes posts where supported and configured.
```

```screenshot-callouts
image: ../../images/part07-learn-timeline-advanced.png
title: Advanced timeline options
caption: Microsoft Learn maker screenshot. The red callouts show where to choose the quick-entry type and sort order; the checkboxes show which controls users can see.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-up-timeline-control#quick-entry-record-type-and-sort-order-default
callouts:
  - y: 97
    title: 1. Quick entry record type
    detail: Chooses whether the quick-entry area starts a note or a post.
  - y: 145
    title: 2. Sort default
    detail: Chooses the starting order the timeline uses to display history.
  - y: 171
    title: Enable filter pane
    detail: Lets users inspect or narrow the timeline's filters.
  - y: 230
    title: Enable search bar
    detail: Shows Search timeline above the entries.
```

| Where to check | What it controls |
|---|---|
| **Table properties** | Whether the table supports related activities or [notes and attachments](#/learn/dynamics-365-crm/application-components/tables#checkbox-reference). The Timeline component doesn't turn those table features on. |
| **Timeline → Record settings** | Which activity types are shown and which supported actions are available from the timeline. Check Phone Call and Task individually. |
| **Timeline → Advanced** | Starting sort, quick entry, search and filter controls. These settings are separate from an app user's active filters. |
| **Dataverse record access** | What the user can actually read or change. Enabling a type or an action on the timeline doesn't grant privileges. |

## Example

### Worked settings example

In this example, a **Phone Call** activity has **Regarding: SR-001** and participants Casey and Alex. The call is complete at **Day 5, 09:15**. The request **SR-001 remains In progress**. The next action is to obtain non-sensitive error details by **11:00**. Completing the call does not close the request.

| What Casey needs | What to check |
|---|---|
| Find the completed call | Confirm **Regarding: SR-001**, the call status, and that **Phone Call** is enabled. An **Active** activity filter can hide a completed call. |
| Track the follow-up | A separate **Task** could track the 11:00 deadline, with its own due time and **Regarding: SR-001**. A note can give context but is not a Task. |
| Confirm the request is still open | Read **In progress** on the request itself, not the badge on an activity card. See [Commands and record state](#/learn/dynamics-365-crm/application-components/commands). |

For the example Main form, show **Activities** and **Notes**, include **Phone Call** and **Task**, and make the filter pane available. If an expected call still doesn't appear, check the **form and type settings → search and filters → Regarding link → access**. These checks do not require changing the record.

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

- [Use the timeline in a running app](https://learn.microsoft.com/en-us/power-apps/user/add-activities) · [Filter timeline entries](https://learn.microsoft.com/en-us/power-apps/user/add-activities#filter-rows-on-timeline) · [Notes and attachments](https://learn.microsoft.com/en-us/power-apps/user/add-activities#add-a-note-or-post-to-a-row-on-timeline)
- [Dataverse activity records and participants](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/activity-entities)
- [Timeline display, record types and advanced settings](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/set-up-timeline-control#configure-the-timeline-component)
