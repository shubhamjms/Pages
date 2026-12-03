---
title: Views and grids
summary: "Recognize Personal, Public and System views, read the running app, and find the view settings in Power Apps."
updated: "2026-12-03"
---

## What it is

**A view defines the list. A grid displays it.** A view sets which records qualify, which columns appear and how rows are sorted. A grid renders the result. Changing a filter does not move or delete the records.

### Types of views

| Category | Who controls it? | When to use it |
|---|---|---|
| **Personal** | The owner, with sharing if permitted | A list for your own work, such as Casey's Follow-ups. A temporary filter is not a saved personal view. |
| **Public** | A maker or customizer; the app can include it | The same starting list for a team, such as Open Requests. Public does not mean everyone can read the rows. |
| **System** | A built-in definition for a particular feature | A lookup picker, related-record list, or search experience. These are not ordinary choices in a table's view picker. |

### System views and their jobs

| System subtype | Used when | What to check |
|---|---|---|
| **Quick Find** | The app uses Quick Find for table search | Which columns are searched versus which columns appear in the results. Grid keyword filtering and Quick Find are not always the same. |
| **Advanced Find** | An Advanced Find experience uses the table's default layout | Default result columns; this view can also supply starting columns for new views. |
| **Associated** | You open a related-record list for the current row | The table and relationship supplying the rows, not just the list name. |
| **Lookup** | You pick one related row for a lookup field | The columns in the picker that help distinguish similar names. |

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

![Microsoft Learn view picker with a search box, personal-view icons and a default public view.](../../images/part07-learn-view-selector.png)\
*Microsoft Learn user view picker. **Search views** finds a saved view name; **person icons** identify personal views; **Default** marks the starting view. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/grid-filters#view-selector) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Open the table page in the model-driven app. Select the arrow by the current view name. Depending on the app, you may see **My Views** and **System Views** groups, or a single list with icons. The picker label **System Views** can include shared Public views; it is not the maker's **View type** column. To save your own list, use the app's personal-view options if your permissions allow it.

### Find the request

![Numbered Microsoft Learn product grid showing row links, sorting, filters, commands and view search.](../../images/part07-learn-list.png)\
*Microsoft Learn grid anatomy. **3** open a row; **4** sort or filter a column; **5** inspect filters; **6** command bar; **7** search the view. Used with permission from Microsoft. [Source and full legend](https://learn.microsoft.com/en-us/power-apps/user/navigation#working-with-list-views) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

In the fictional support app, Casey chooses **Open Requests** and locates **SR-001** using Request, Customer and State. If the grid is empty, confirm the environment, selected view, filters and record access before assuming a row is missing. Clear temporary filters after the exercise; do not save or share a view just to match the example.

## What makers configure

### Inspect views in the maker portal

Go to [make.powerapps.com](https://make.powerapps.com), choose the approved environment, then open **Tables → your table → Views**. You can also open the table from **Solutions → your solution → Tables**. If the table or action is unavailable, check your environment and permissions rather than switching to production.

### Table views and the View type column

![Microsoft Learn maker portal showing six Car table views with Name, View type, Status and an Add view button.](../../images/part07-learn-views-list.png)\
*Microsoft Learn maker list. **Add view** creates a Public view; **View type** identifies the definition; **Default** is a setting. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views-app-designer#edit-public-views-through-tables) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

The sample shows **six existing views**: two Public and four System. It is not a maximum. **New view** (called Add view here) starts a public view. Personal views are managed in the running app and do not appear in this table's solution list.

### What opens in the view designer

![Microsoft Learn Active Accounts view designer with table columns on the left, a sample grid in the middle and sort and filter properties on the right.](../../images/part07-learn-view-designer.png)\
*Microsoft Learn maker view. **Left:** available table columns. **Middle:** column order and preview. **Right:** name, sorting and saved filters. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

| Setting | What it changes | Example |
|---|---|---|
| **Name and description** | Which list people can identify and what it is for | Open Requests; excludes closed work. |
| **Columns, order and width** | The details visible in the grid and how much space each has | Place Request, Customer and State first. |
| **Sort by / Then sort by** | The order among matching rows, not which rows qualify | Earliest follow-up first, then request number. |
| **Edit filters** | Which records qualify | Include only open requests; check AND versus OR when combining conditions. |
| **Quick Find find columns** | Where that search looks for matches | Search the request reference even if it is not in the displayed columns. |
| **Include in app / Default view** | Which public lists the specific app offers and which list starts by default | Make Open Requests available to the support app. Verify with a normal user. |

The maker's view preview is not a security test. An app user can still see fewer rows. App-specific choices belong in the **app designer → table view page → Views**, not in a personal filter. Only inspect the settings here; configuration and publishing are separate exercises.

### Worked settings example

A **saved view definition** records the source table, filter, displayed columns and sort order. The rows returned are data, not saved inside the view. A temporary filter need not change that definition.

![Microsoft Learn Save as new view panel showing the name and description of a personal view.](../../images/part07-learn-personal-view.png)\
*Microsoft Learn personal view example. **Name and Description** identify the user's saved view. Its columns and filters come from the changes made on the grid, not from this small dialog. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/grid-filters-advanced#save-your-edits-as-a-new-view) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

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

## Questions and answers

#### Why are some views absent from the running app?

Check the app's included views, the view category, your permissions and any personal sharing. Some system layouts are used only by their features.

#### Can a view filter secure confidential records?

No. Filters decide this list's results; data permissions decide whether a user can read a row at all.

## References

- [View categories and system views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views#types-of-views)
- [Columns, sorting and filters in the maker view designer](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views-app-designer#edit-public-views-through-tables)
- [Inspect the view picker and grid search](https://learn.microsoft.com/en-us/power-apps/user/grid-filters)
