---
title: Views and grids
summary: "Compare Personal, Public and System views, label the maker and app screens, and see how Open Requests works on a page and in a subgrid."
updated: "2026-12-03"
---

## What it is

**A view defines the list. A grid displays it.** A view sets which records qualify, which columns appear and how rows are sorted. A grid renders the result. Changing a filter does not move or delete the records.

Start with the [running grid](#/learn/dynamics-365-crm/application-components/views#find-the-request), then compare the [view types](#/learn/dynamics-365-crm/application-components/views#types-of-views), the [maker designer](#/learn/dynamics-365-crm/application-components/views#what-opens-in-the-view-designer), and the [Open Requests example](#/learn/dynamics-365-crm/application-components/views#worked-settings-example). Use the expand icon to zoom in or **Read the labels** below each screenshot.

### Types of views

| Category | Who controls it? | When to use it |
|---|---|---|
| **Personal** | The owner, with sharing if permitted | A list for your own work, such as Casey's Follow-ups. See [save a Personal view](#/learn/dynamics-365-crm/application-components/views#save-a-personal-view). |
| **Public** | A maker or customizer; the app can include it | A shared starting list such as Open Requests. See [table views in the maker portal](#/learn/dynamics-365-crm/application-components/views#table-views-and-the-view-type-column). Public does not mean everyone can read the rows. |
| **System** | A built-in definition for a particular feature | A lookup picker, related-record list, or search experience. See [the four common System views](#/learn/dynamics-365-crm/application-components/views#system-views-and-their-jobs). |

### System views and their jobs

| System subtype | Used when | What to check |
|---|---|---|
| **Quick Find** | You search in a feature that uses the table's Quick Find view. | Put **Request Reference** and **Title** in **Find by** (also called Find columns). Use **View columns** to pick what the result displays, for example Request and State. |
| **Advanced Find** | You inspect the built-in layout used by legacy Advanced Find results and as a starting layout for some new views. | Use **Request** and **State** as useful starting columns. In **modern Advanced Find**, choosing a table opens its default grid view and the **Edit filters** pane; don't look for an Advanced Find View option in the normal picker. |
| **Associated** | You open a related-record list from a record's **Related** menu. | On an account, inspect the Requests list and the relationship that ties requests to that account. A subgrid may be configured with a different default view. |
| **Lookup** | You choose a row for a lookup field. | In the **Customer** picker, show Account Name plus Account Number to tell similar names apart. A specific lookup control can use a different starting view. |

![Four system view examples: Quick Find searches request references; Advanced Find starts a filtered list; Associated shows rows linked to the open account; Lookup picks one account.](../../images/part07-system-views.svg)\
*Teaching diagram using the course example. A System view supports a feature; its name isn't a list the user has to select.*

Active and Inactive are often names of **Public** views. **Default** is a starting view setting, not a fourth category.

## What users see

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: What each part of the list screen controls
    accDescr: The view picker chooses a saved list, the search or filters narrow matching rows, and the grid displays results under column headings.
    PICK["View picker: choose the list"] --> FILTER["Search or filters: narrow results"] --> GRID["Grid: rows under column headings"]
```

### The view selector in the running app

```screenshot-callouts
image: ../../images/part07-learn-view-selector.png
title: Choose a view in the app
caption: Microsoft Learn screenshot of the model-driven app view selector for Products.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/grid-filters#view-selector
callouts:
  - y: 55
    title: Current view
    detail: The arrow opens the list of available views.
  - y: 89
    title: Search views
    detail: Search for a view by name, not for individual records.
  - y: 124
    title: Personal view icon
    detail: The person icon identifies a Personal view.
  - y: 180
    title: Default
    detail: Marks the starting view shown for this user.
  - y: 238
    title: Manage and share views
    detail: Use this for your saved views, where permissions allow.
```

Open the table page in the model-driven app. Select the arrow by the current view name. Depending on the app, you may see **My Views** and **System Views** groups, or a single list with icons. The picker label **System Views** can include shared Public views; it is not the maker's **View type** column. To save your own list, use the app's personal-view options if your permissions allow it.

### Find the request

```screenshot-callouts
image: ../../images/part07-learn-list.png
title: Read the running grid
caption: Microsoft Learn Products grid. The arrows align with the controls and the red numbers identify them in the original. Some grids have a different toolbar or omit the alphabet bar.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/navigation#working-with-list-views
callouts:
  - y: 61
    title: 6. Command bar
    detail: Actions available for this list or the selected rows.
  - y: 91
    title: View, 5. Filter, 7. Search
    detail: Pick a list on the left. Add filters or search for rows on the right.
  - y: 121
    title: 4. Column menu
    detail: Sort or filter using a specific column.
  - y: 146
    title: 2. Select or 3. Open
    detail: The checkbox selects the row. The name opens the record on a form.
  - y: 330
    title: 8. Alphabet bar
    detail: Where shown, narrow the list by the first character.
```

In the fictional support app, Casey chooses **Open Requests**, checks Request, Customer and State for **SR-001**, then [opens the same record on its Main form](#/learn/dynamics-365-crm/application-components/forms#open-the-same-record). If **Filter by keyword** is available, it narrows the current view and keeps its columns. If the box says **Quick Find**, it searches the table's Quick Find view and can return a different set of columns. Neither is the same as **Search views**, which finds list names.

If a row is missing, check the selected view, temporary filters, and your access to the record. Clear temporary filters after the exercise; don't save or share a view just to match the example.

### Save a personal view

Changing filters, columns, or sort on the grid doesn't by itself create a saved view. In an approved exercise, start from **Open Requests**, filter to **Owner = Casey**, show **Next Follow-up**, then choose **Save as new view** and name it **Casey's Follow-ups**. Casey can return to it later without changing the team's Public view. Sharing a saved list does not share the underlying records.

```screenshot-callouts
image: ../../images/part07-learn-personal-view.png
title: Save a Personal view
caption: Microsoft Learn screenshot of Save as new view. The filters and columns come from the grid edits; they aren't entered in this dialog.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/grid-filters-advanced#save-your-edits-as-a-new-view
callouts:
  - y: 97
    title: Name
    detail: Give your saved list a name you will recognize.
  - y: 145
    title: Description
    detail: Explain the purpose or criteria of the list.
  - y: 228
    title: Save or Cancel
    detail: Save a separate Personal view or leave without saving it.
```

## What makers configure

### Inspect views in the maker portal

Go to [make.powerapps.com](https://make.powerapps.com), choose the approved environment, then open **Tables → your table → Views**. You can also open the table from **Solutions → your solution → Tables**. If the table or action is unavailable, check your environment and permissions rather than switching to production.

### Table views and the View type column

```screenshot-callouts
image: ../../images/part07-learn-views-list.png
title: Find view types in the maker
caption: Microsoft Learn screenshot from make.powerapps.com. The Views tab lists definitions for the Car table, not data rows.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views-app-designer#edit-public-views-through-tables
callouts:
  - y: 25
    title: Add view
    detail: Starts a new Public view for this table.
  - y: 205
    title: Name, View type, Status
    detail: View type identifies its job. Status shows whether it is active.
  - y: 248
    title: Active Cars
    detail: This is a Public view. Default is a setting, not a view type.
  - y: 321
    title: System view examples
    detail: Match each job by its View type, not by guessing from its name.
```

The sample shows **six existing views**: two Public and four System. It is not a maximum. **New view** (called Add view here) starts a public view. Personal views are managed in the running app and do not appear in this table's solution list.

### What opens in the view designer

```screenshot-callouts
image: ../../images/part07-learn-view-designer.png
title: Edit a view in Power Apps
caption: Microsoft Learn maker preview for Active Accounts, using sample data. Add columns from the left pane; in the middle, use column headers to reorder or resize. The labels on the right explain the saved settings.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views
railSide: right
callouts:
  - y: 239
    title: Name
    detail: The name users look for in the app's view selector.
  - y: 343
    title: Description
    detail: Document what this view is for.
  - y: 525
    title: Sort by / Then sort by
    detail: Set the order of matching rows. The next sort breaks ties.
  - y: 725
    title: Filter by
    detail: The saved condition shows only Active accounts in this example.
  - y: 792
    title: Edit filters
    detail: Open the expression builder to inspect conditions and groups.
```

| Setting | What it changes | Example |
|---|---|---|
| **Name and description** | Which list people can identify and what it is for | Open Requests; excludes closed work. |
| **Columns, order and width** | The details visible in the grid and how much space each has | Place Request, Customer and State first. |
| **Sort by / Then sort by** | The order among matching rows, not which rows qualify | Earliest follow-up first, then request number. |
| **Edit filters** | Which records qualify | Include only open requests; check AND versus OR when combining conditions. |
| **Quick Find find columns** | Where that search looks for matches | Search the request reference even if it is not in the displayed columns. |
| **Include in app / Default view** | Availability in a specific app and the starting view are separate choices | Include Open Requests in the support app, then verify which list opens for the intended user. |

The maker's view preview is not a security test. An app user can still see fewer rows. Only inspect the settings here; configuration and publishing are separate exercises.

### Filter conditions and groups

A filter condition has a **column**, an **operator**, and, when needed, a **value**. **AND** requires all its conditions; **OR** requires at least one. For example, Casey's follow-up list could use **Owner = Casey AND (State = New OR State = In progress)**. Without the group, the filter could include requests assigned to someone else.

```screenshot-callouts
image: ../../images/part07-learn-view-filter-builder.png
title: Read a saved filter
caption: Microsoft Learn maker screenshot of Edit filters. The sample filters accounts, not service requests.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-view-filters#add-a-group-condition-to-a-filter
callouts:
  - y: 64
    title: Outer AND
    detail: Each top-level condition must pass, including the nested group.
  - y: 116
    title: Column, operator, value
    detail: In this row, Status is the column, Equals the operator, and Active the value.
  - y: 253
    title: Nested OR
    detail: At least one condition inside the shaded group must match.
  - y: 493
    title: Add a row or group
    detail: Choose a single condition or group conditions together.
```

### View availability and defaults

1. **Table start:** In the maker table's **Views**, find **Set as default view** for an active Public view. This is different from the **Default** badges on built-in System views.
2. **App inclusion:** In the modern app designer, open **Pages → table view page → Views**. Inspect which definitions are **In this app** and which can be added. If a valid Public view isn't offered in the running app, check inclusion and publication before making another view.
3. **User preference:** In the running app, a user can set their own default where supported. This does not change the maker's default for others.

```screenshot-callouts
image: ../../images/part07-learn-view-default.png
title: Set a table default view
caption: Microsoft Learn maker screenshot of Account Views. The Public view menu is open. No default was changed in this exercise.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/specify-default-views
callouts:
  - y: 163
    title: View type column
    detail: Confirm that the view you want to set is Public.
  - y: 365
    title: Set as default view
    detail: The menu sets the table's starting Public view.
  - y: 541
    title: Current default
    detail: The badge on My Active Accounts marks the current Public default.
```

### Worked settings example

A **saved view definition** records the source table, filter, displayed columns and sort order. The rows returned are data, not saved inside the view. A temporary filter need not change that definition.

| View example | What to set or inspect | What changes for the user |
|---|---|---|
| **Personal: Casey's Follow-ups** | Start from Open Requests. Use **Edit filters** for Casey's work, **Edit columns** to include Follow-up, sort earliest first, then **Save as new view** only in an approved exercise. | Casey can reuse those settings; the team view is unchanged. |
| **Public: Open Requests** | In the maker designer shown above, inspect Name, Request/Customer/State columns, open-state filter, sort by Follow-up, and whether the app includes the view. | The team has a consistent starting list of permitted rows. |
| **System: Quick Find** | Inspect Find columns for Request Reference or Title. Separately inspect the displayed columns in the result. | Search can match a field even when the result does not display it. |
| **System: Advanced Find** | Inspect the table's default result columns, such as Request Reference and State. | Supplies a starting layout for the applicable Advanced Find experience. |
| **System: Associated** | Inspect the related Requests list for the Account relationship; include Request Reference and State. | Helps users read requests linked to Contoso, not every account's requests. |
| **System: Lookup** | Inspect the picker columns for Account Name plus a distinguishing field such as Account Number. | Helps users select the right Contoso record when names look alike. |

**Teaching diagram: the settings and the results are separate**

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: How Open Requests produces a grid
    accDescr: The public view selects open rows, orders them by follow-up, and displays the Request, Customer and State columns. The grid only shows permitted matching rows.
    VIEW["Public view: Open Requests"] --> FILTER["Filter: open requests"]
    FILTER --> ORDER["Sort: earliest follow-up"]
    ORDER --> GRID["Grid: Request, Customer, State"]
```

Compare the **personal dialog**, **public view designer** and **system view type list** rather than expecting all three to open from the same menu.

**Try it on paper:** Set the fictional **Open Requests** view to **State = New OR State = In progress**. Sort by **Next Follow-up** (earliest first), then by **Request**. If the viewer can read all the sample rows, here's what to expect:

| Sample row | Open Requests page | Contoso's Requests subgrid |
|---|---|---|
| **SR-001** · Contoso Ltd · In progress | **Appears.** The state matches. | **Appears.** State and Customer both match. |
| **SR-002** · Contoso Ltd · New | **Appears.** The state matches. | **Appears.** It also belongs to Contoso. |
| A closed request for Contoso | **Excluded by the view.** | **Excluded by the view.** The relationship still exists. |
| An open request for another account | **Appears.** The view has no Customer filter. | **Excluded by the relationship.** It's not linked to Contoso. |

The [Contoso subgrid](#/learn/dynamics-365-crm/application-components/forms#subgrid-on-a-form) uses the **same view plus the current Account relationship**. In both places, Dataverse permissions can further limit what Casey sees. A view filter is not a security rule.

## Questions and answers

#### Why are some views absent from the running app?

Check the app's included views, the view category, your permissions and any personal sharing. Some system layouts are used only by their features.

#### Can a view filter secure confidential records?

No. Filters decide this list's results; data permissions decide whether a user can read a row at all.

## References

- [View categories and system views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views#types-of-views)
- [Columns, sorting and filters in the maker view designer](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views-app-designer#edit-public-views-through-tables)
- [Inspect the view picker and grid search](https://learn.microsoft.com/en-us/power-apps/user/grid-filters)
- [Build filter groups in the view designer](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-view-filters)
- [Set a table default](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/specify-default-views) · [Manage views in an app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-add-remove-forms-views-dashboards#manage-views-and-charts)
- [Use modern Advanced Find](https://learn.microsoft.com/en-us/power-apps/user/advanced-find#search-for-rows-and-create-personal-views-with-modern-advanced-find)
