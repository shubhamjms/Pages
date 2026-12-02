---
title: 07 - Application components
summary: inspect the approved app and complete the six-observation log; perform a synthetic write workflow only when explicitly authorized and verify its saved result.
type: chapter
level: beginner
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-7: start-here
  step-1-recognize-the-application-components: step-1-recognize-the-application-components
  step-2-open-the-correct-app-and-find-the-relevant-page: step-2-open-the-correct-app-and-find-the-relevant-page
  step-3-inspect-a-view-and-its-grid: step-3-inspect-a-view-and-its-grid
  step-4-open-the-same-record-on-its-form: step-4-open-the-same-record-on-its-form
  step-5-inspect-lookups-and-related-record-experiences: step-5-inspect-lookups-and-related-record-experiences
  step-6-read-activities-notes-and-the-timeline: step-6-read-activities-notes-and-the-timeline
  step-7-understand-commands-ownership-and-status-before-acting: step-7-understand-commands-ownership-and-status-before-acting
  step-8-complete-the-application-component-observation-log: step-8-complete-the-application-component-observation-log
  official-references-for-this-part-7: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Data records and application components
    TABLE["Table"] --> COLUMNS["Columns"]
    TABLE --> RECORDS["Records"]
    RECORDS --> FORMS["Forms"]
    RECORDS --> VIEWS["Views"]
```

**Prerequisites:** Parts 01-06 and access to a model-driven application.

**Planned topics:**

- **Data fundamentals:** what tables, columns, records, relationships, and lookups mean.
- **Application fundamentals:** how forms, views, grids, navigation, commands, charts, and dashboards present shared data.
- Navigation, record creation, editing, deactivation, and status changes.
- Search, filtering, sorting, and views.
- Accounts, contacts, lookups, and related records.
- Activities, timelines, notes, and attachments.
- Ownership, assignment, permission errors, and everyday user responsibilities.
- **Same-record walkthrough:** inspect one sample service request on its form, locate it in an Open Requests view, and inspect related records through a subgrid or timeline.
- **Form / view comparison:** a form presents one record; a view selects records and columns for a list. They use the same underlying data rather than independent copies.
- **Security awareness:** hiding a column on a form is not a security rule, and different users may have different access to the same underlying records.
- **Understanding check:** identify the interface component and the data component separately when navigating the sample app.

## Start here

The earlier parts explained the business, platform, and data. This part shows how a person **finds and works with information through a model-driven application**.

Use the approved application and synthetic sample records from Part 04. The default walkthrough is read-only inspection. Learn what create/edit/assign/status commands mean, but perform writes only when the owner has explicitly approved the action and sample data.

If application or record access is missing, record the issue as Blocked and request help. Do not customize the app, create tables, change security, or use production records to complete this beginner inspection.

## Step 1 - Recognize the application components

| Component | What it helps the user do |
|---|---|
| App navigation | Move between the app's areas, pages, tables, and dashboards |
| View | Define a list of records, displayed columns, and filters |
| Grid | Display the record list and supported list interactions |
| Form | Work with an individual record |
| Lookup or quick-view experience | Reference or display related-record information |
| Subgrid | Show a record list within another record's form |
| Timeline | Present configured notes, posts, and activities associated with a record |
| Command bar | Offer supported actions for the current list or record |
| Chart or dashboard | Present configured visual summaries and work information |

These are interface components. The table, column, record, and relationship concepts from Part 06 describe the underlying information.

**Expected result:** distinguish what presents the information from the data it presents.

**Microsoft Learn:** [Application-component glossary](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-glossary).

## Step 2 - Open the correct app and find the relevant page

1. Open the approved app link or select the assigned application.
2. Confirm the app name, account, and environment against the Part 04 arrangement.
3. Use the app's navigation to find the relevant table/page, such as Accounts, Contacts, or the available request/case area.
4. Note which areas/pages are present; app configuration and permissions affect what is available.
5. If the expected page is absent, verify the target and ask the owner rather than editing navigation.

The same Dataverse table can appear in more than one app or area. Switching applications does not automatically create another copy of its records.

**Expected result:** reach the intended page in the approved app and explain how app navigation differs from changing environment or creating a table.

**Microsoft Learn:** [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation).

## Step 3 - Inspect a view and its grid

Find an approved sample customer or request through an available view:

1. Record the selected view's name and the kind of records it shows.
2. Identify three displayed columns.
3. Use a permitted temporary search, filter, or sort to locate the sample.
4. Observe how the list changes without assuming the underlying records were created or deleted.
5. Clear temporary filtering when needed and find the record again.

An Open Requests view is an example, not a promise that every app has that exact name. Use the configured equivalent and do not create or save a public view just to match the tutorial.

If the list is empty, consider filtering, record access, available data, and whether you are in the correct app/environment. An empty list is not evidence that all records were deleted.

**Expected result:** explain a view's selection/columns and a grid's display, and find the sample through permitted list interactions.

**Microsoft Learn:** [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation).

## Step 4 - Open the same record on its form

Select the sample record's supported link to open its form.

1. Identify the record's readable name and enough approved information to recognize the same entry later.
2. Inspect available tabs, sections, fields/controls, and notifications.
3. Identify the customer/contact lookup or other relevant related information.
4. Notice required/read-only indicators where present, without trying to unlock or edit fields.
5. Return to the view and confirm that you are looking at the same record.

The form presents an individual record; the view lists records. They are not separate databases. Different forms may display different columns while using the same underlying record.

**Expected result:** trace one record between its form and view and separate the displayed interface from the stored values.

**Microsoft Learn:** [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation).

## Step 5 - Inspect lookups and related-record experiences

Use an available permitted relationship in the sample app:

- **Lookup:** identify the related record being referenced, such as the customer account.
- **Quick view:** where configured, inspect selected information from a related record.
- **Subgrid:** identify which kind of records the embedded list displays and how they relate to the current record.
- **Related navigation:** where available, open a permitted related-record list using the app's supported navigation.

Not every form includes every component. Note unavailable features and use the agreed sample app; do not add subgrids, controls, or relationships during this inspection.

Related-record navigation still respects access. If a link opens an access-denied message, record the issue; do not assume the relationship grants permission or ask for unrestricted administrator access.

**Expected result:** identify a real relationship and its presentation component rather than treating all visible information as copied text on one form.

**Microsoft Learn:** [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships); [Application-component glossary](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-glossary).

## Step 6 - Read activities, notes, and the timeline

Inspect an existing permitted activity or note associated with the sample record, if that experience is configured.

1. Identify the item type, such as a task, phone call, email, appointment, or note.
2. Identify who was involved, when it happened, and what business work it describes.
3. Distinguish that history item from the request's current status and next action.
4. Note any configured timeline filters or visibility limitations.
5. Keep attachments and customer information within the approved learning scope.

A timeline displays configured information; it is not proof of a complete audit history or every customer interaction. Different users/configurations may show different items.

Do not send emails, create activities, add attachments, or post notes merely to make the timeline look like an example.

**Expected result:** explain a permitted history item and how it helps another employee understand the customer work.

**Microsoft Learn:** [Timeline and activities](https://learn.microsoft.com/en-us/power-apps/user/add-activities).

## Step 7 - Understand commands, ownership, and status before acting

| Operation | What it can do | Inspection boundary |
|---|---|---|
| Create or New | Add a record | Do not create data without approved write practice |
| Edit or Save | Update record information | Changes may be saved explicitly or by configured autosave |
| Assign | Change ownership | Requires appropriate permissions and can affect access/work |
| Activate or Deactivate | Change an applicable record's active state | Not the same as deleting the record |
| Resolve or Close | Perform an application-specific lifecycle action | Availability and effect depend on the app/table/process |
| Delete | Remove data | Not part of this inspection |
| Export | Copy information into another file or system | Needs separate approval and data-handling consideration |

A visible command is not proof that every operation is authorized or appropriate. Observe its meaning without executing it to test your rights.

Owner, Status, and Status Reason describe different things, and their behavior depends on the table/application. The owner is not necessarily the only person with access; security roles, teams, sharing, and other controls also matter.

**Optional approved write practice:** if the owner explicitly authorizes a synthetic record workflow, agree the values and allowed actions first, create/edit through supported UI, verify the saved record and relationships, and find it again. Assignment, lifecycle changes, deletion, exports, and external communication need their own approval when not already in scope. Otherwise keep this walkthrough read-only.

**Expected result:** explain basic record operations, ownership, and status without causing unapproved writes or treating form visibility as security.

**Microsoft Learn:** [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation); [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

## Step 8 - Complete the application-component observation log

Produce **six observations**:

1. Approved app name, environment context, and the page/table visited.
2. View name, three displayed columns, and a permitted search/filter/sort observation.
3. The same sample record identified on its form and in the view.
4. One lookup/related record and the interface component used to inspect it.
5. One available activity/note or related-history observation; record configuration/access limitations if the agreed sample does not expose a timeline.
6. Observed ownership/status information, one command's meaning, allowed/prohibited actions, and any unresolved access issue.

Use synthetic information and redacted identifiers where appropriate. A missing core app/record permission remains Blocked; an optional component's absence should be documented, not fixed by unapproved customization.

Explain how tables, columns, records, and relationships differ from forms, views, grids, navigation, and timeline controls.

**Expected result:** a complete six-observation log showing that you can navigate and explain the sample without making unapproved changes. Any separately approved write exercise must record what changed and how the saved result was verified.

**Microsoft Learn:** [Model-driven navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation); [Timeline and activities](https://learn.microsoft.com/en-us/power-apps/user/add-activities).

## Official references for this part

- [Model-driven app navigation, lists, and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation)
- [Model-driven application-component glossary](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-glossary)
- [Timeline and activity overview](https://learn.microsoft.com/en-us/power-apps/user/add-activities)
- [Dataverse table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)

**Practice goal:** inspect the approved app and complete the six-observation log; perform a synthetic write workflow only when explicitly authorized and verify its saved result.

**Readiness check:** navigate to the same record through form/view/related experiences, distinguish UI components from data, explain history/ownership/status and commands, and account for every observation/access issue. Do not change configuration, security, production data, or external communications to pass.
