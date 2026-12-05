---
title: Navigation
summary: "Find pages in a running model-driven app and connect them to the maker's navigation tree."
updated: "2026-12-04"
---

## What it is

**Navigation gets you to the right page.** It does not change your environment, create a table, or grant access to data. Use it when you need to move between work areas, lists, dashboards or other pages in one app.

Compare the [running app sidebar](#/learn/dynamics-365-crm/application-components/navigation#what-users-see) with the [maker's Pages tree](#/learn/dynamics-365-crm/application-components/navigation#what-makers-configure). Use **Read the labels** below each screenshot or expand it to zoom in.

| Label | Meaning | Example |
|---|---|---|
| **Area** | A top-level collection of work | Service |
| **Group** | A heading that organizes links | Customer work |
| **Subarea / page** | A destination you select | Requests |

## What users see

```screenshot-callouts
image: ../../images/part07-learn-related-lookup.png
title: Find your way in the app
caption: Microsoft Learn screenshot from Contoso School. Courses is selected in the sidebar. Algebra 1 is the open record on the right, and the outlined Teacher lookup is inside its form, not in the app navigation.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-lookup
callouts:
  - y: 20
    title: App name
    detail: Contoso School identifies the app. It is not the environment name.
  - y: 74
    title: Navigation toggle
    detail: Expand or collapse the menu without changing your record.
  - y: 166
    title: Recent and Pinned
    detail: Shortcuts to pages or records, where the app exposes them.
  - y: 292
    title: Navigation group
    detail: School assets groups table pages used for the same work.
  - y: 353
    title: Courses page
    detail: A link to the Courses list, not to one particular Course row.
```

Verify the app name and environment first. Open navigation, choose an area if the app has an area switcher, then select the page. Home, Recent and Pinned are shortcuts and may be hidden by the app. A page missing from the sidebar does not prove that the underlying table is missing.

## What makers configure

At [make.powerapps.com](https://make.powerapps.com), choose the environment, then inspect **Apps → model-driven app → Edit → Pages → Navigation**. You can also reach the app from its solution.

```screenshot-callouts
image: ../../images/part07-learn-command-entry.png
title: Read the maker Pages tree
caption: Microsoft Learn screenshot of the Contoso Sales app designer. The Pages tree is on the left and the grid preview is on the right. The outlined Edit command bar action is covered in the Commands lesson.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-command-designer#open-the-command-designer-to-edit-a-command-bar
callouts:
  - y: 482
    title: Navigation
    detail: This tree is where makers arrange groups and destinations.
  - y: 666
    title: Accounts view
    detail: A table page that opens the Accounts list.
  - y: 759
    title: Accounts form
    detail: Defines the record screen opened from the Accounts list.
  - y: 1015
    title: Move down
    detail: Reorders the page link. It does not reorder the stored rows.
  - y: 1106
    title: Remove from navigation
    detail: Removes the menu link. It does not delete the Dataverse table.
```

The maker chooses the page type and destination, label, order and group. **Navigation → … → Settings** controls Home, Recent, Pinned, collapsible groups and multiple areas where supported. The **All other pages** list shows components such as forms and views; not every component is a sidebar link. Preview is a layout check, not proof of what another user can open.

## Example

### Worked settings example

In Northstar's fictional app, Casey follows **Service → Customer work → Requests**. That opens the table page. Casey selects the [Open Requests view](#/learn/dynamics-365-crm/application-components/views#find-the-request), then opens **SR-001** on its [Main form](#/learn/dynamics-365-crm/application-components/forms#open-the-same-record). Those are three separate choices: which page, which list, and which row.

**App navigation settings:** use **Service** as the area if multiple areas are enabled, **Customer work** as the group, and **Requests** as the label for a table page targeting **Service Request**. Putting it above another page changes the menu order. Renaming that link does not rename the Dataverse table.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: From the app menu to one record
    accDescr: The Service area contains the Customer work group. The Requests page shows a Service Request list. Selecting Open Requests narrows the rows; opening SR-001 shows its Main form.
    PAGE["Page: Requests"] --> LIST["View: Open Requests"] --> FORM["Main form: SR-001"]
```

## Questions and answers

#### If a page is absent, should I add it?

No. First confirm the app, environment and your access. A maker can compare the published navigation with the intended design.

#### Does moving a link move data?

No. Navigation changes the route to a page, not the stored records.

## References

- [Navigation in the running app](https://learn.microsoft.com/en-us/power-apps/user/navigation)
- [App designer and navigation settings](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/app-designer-overview#navigation-pane-options)
- [Configure areas, groups and pages](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/app-navigation)
