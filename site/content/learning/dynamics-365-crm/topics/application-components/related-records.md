---
title: Related records
summary: "Follow SR-001 to its customer, then compare a lookup, Quick View, subgrid and the Related menu in labeled examples."
updated: "2026-12-03"
---

## What it is

**A lookup stores a link to a record. The other three features show related information without copying it.** Start on **SR-001**, follow its **Customer** link to **Contoso Ltd**, and look back at the requests that belong to that account.

| Component | Use it to | What it shows | Visual example |
|---|---|---|---|
| **Lookup** | Choose or open a referenced record | One row for a single-value lookup, such as **Customer** on SR-001. | [See the lookup](#/learn/dynamics-365-crm/application-components/related-records#lookup-and-row-selection) |
| **Quick View** | Read a few fields without opening the referenced row | A read-only preview, such as **Account Summary** on SR-001. | [See the Quick View](#/learn/dynamics-365-crm/application-components/related-records#quick-view-preview) |
| **Subgrid** | See multiple rows inside the form | A list such as **Open Requests** on the Contoso account. | [See the subgrid](#/learn/dynamics-365-crm/application-components/related-records#subgrid-inside-the-form) |
| **Related menu** | Open a related list on demand | Links such as **Related → Requests**. Choosing an entry opens a list instead of embedding it in the form body. | [See the Related menu](#/learn/dynamics-365-crm/application-components/related-records#related-menu) |

Use the expand icon to zoom in on a screenshot, or select **Read the labels** below it.

## What users see

### Lookup and row selection

On SR-001, **Customer** is an Account lookup. Its displayed value is **Contoso Ltd**, but the lookup references the specific Account row, not just its name. If the form allows opening the linked value and Casey can read it, selecting the existing link opens Contoso's Account form. **Opening that link is not the same as replacing the lookup value.**

```screenshot-callouts
image: ../../images/part07-learn-related-lookup.png
title: Select a row in a lookup
caption: Microsoft Learn running-app screenshot from Contoso School. The Teacher field on a Course works like Customer on our request. The names shown are Microsoft sample data.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-lookup
railSide: right
callouts:
  - y: 281
    title: Target table
    detail: The Teacher lookup offers rows from the Teachers table.
  - y: 331
    title: Candidate records
    detail: Pick the right existing record. Check another field if names match.
  - y: 458
    title: New is a separate action
    detail: Where available, it opens a form to create a row.
  - y: 504
    title: Search the lookup
    detail: Type in the field to find a candidate. The text is not the stored link.
```

### Quick View preview

**Account Summary** uses the Customer lookup to show a few Account fields on the request. An empty lookup means there is no Account to preview. To change the details, open the Account and edit it there, if allowed.

![Course illustration: the Customer lookup on SR-001 points to Contoso Ltd, and the read-only Account Summary shows values from that Account.](../../images/part07-quick-view-request.svg)\
*Teaching diagram using the course data, not a live app screenshot.*

### Subgrid inside the form

On the **Account** form, the **Open Requests** subgrid lists related request rows without leaving the current tab. The **relationship** limits the list to the current account; the **view** adds its own filters, columns, and sorting. A request can still be linked to Contoso even if the Open Requests filter excludes it.

```screenshot-callouts
image: ../../images/part07-learn-subgrid.png
title: Subgrid in a running app
caption: Microsoft Learn screenshot from Contoso School. The red box shows a Students subgrid inside the Teacher Main form. Compare the embedded list with the Related menu below.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-subgrid
callouts:
  - y: 372
    title: Parent record
    detail: This Main form is open for one Teacher, not for a Student.
  - y: 538
    title: General tab and Related
    detail: The subgrid stays on General. Related opens separate lists.
  - y: 914
    title: Students section
    detail: The form places the list in its own named section.
  - y: 1074
    title: View and commands
    detail: All students is the view label. Actions depend on the grid and access.
  - y: 1291
    title: Grid columns and rows
    detail: Name and Created On are list columns. Student A is a separate row.
```

### Related menu

On Contoso's Main form, **Related → Requests**, if configured, opens the account's associated Requests list. It starts from the same relationship as the related subgrid, but it doesn't have to use the subgrid's **Open Requests** view. Compare the active view and filters before deciding why two lists differ.

```screenshot-callouts
image: ../../images/part07-learn-form.png
title: Open the Related menu
caption: Microsoft Learn running-app screenshot of a Product form. The red number 2 marks Related; Reservations and Reviews are example list entries.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/navigation#working-with-row-views
callouts:
  - y: 139
    title: Related tab
    detail: Opens the menu for the current Product record.
  - y: 216
    title: Menu entries
    detail: Each entry opens an available list or feature, not a stored field.
  - y: 281
    title: Reservations
    detail: Choosing a related list shows rows for this record where accessible.
```

## What makers configure

In [the maker portal](https://make.powerapps.com), find the table in **Solutions → your solution → Tables**. Inspect the relationship under **Relationships** and inspect how it is shown under **Forms → Main form**. Changing the data model and changing how the form displays it are different operations.

| Choice | Why it matters |
|---|---|
| **Lookup column and control** | The Dataverse column defines which table it references. In the form designer, the lookup control can have a **Default view** and options such as **Allow users to change view** or clickthrough where supported. |
| **Quick View lookup + form** | Under **Components**, configure the lookup that supplies the row and the Quick View form that supplies its layout. See the [Quick View walkthrough](#/learn/dynamics-365-crm/application-components/forms#quick-view-example). |
| **Subgrid relationship + view** | With **Show related records** on, the chosen relationship limits the list to the current record; with it off, unrelated rows can appear. The **Default view** adds its own filters. See the [Forms subgrid walkthrough](#/learn/dynamics-365-crm/application-components/forms#subgrid-on-a-form) for the controls and settings. |
| **Related navigation** | Inspect whether the relationship is configured to appear and whether the form hides the item. The associated list can have a different view from the subgrid. Hiding an entry does not delete the relationship or protect the data. |

```screenshot-callouts
image: ../../images/part07-learn-quick-view.png
title: Configure a Quick View
caption: Microsoft Learn maker screenshot. The current Account has a Primary Contact lookup. The Contact Quick Form defines the displayed fields.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms#add-a-quick-view-control-to-a-main-form
railSide: right
callouts:
  - y: 100
    title: "Lookup: Primary Contact"
    detail: The lookup on the Main form points to the related record.
  - y: 172
    title: Contact Quick Form
    detail: Use this layout to show fields from the selected Contact.
```

```screenshot-callouts
image: ../../images/part07-learn-related-designer.png
title: Inspect Related navigation
caption: Microsoft Learn maker screenshot of the Contact Main form. Microsoft documents adding or editing a relationship here as a preview feature. If it is unavailable in your designer, inspect the table's Relationships instead.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-the-form-editor-legacy
railSide: right
callouts:
  - y: 219
    title: Related in the designer
    detail: Inspect what the current Main form displays in its menu.
  - y: 273
    title: Add relationship pane
    detail: In the preview designer, plus opens the relationship picker.
  - y: 402
    title: Search existing links
    detail: Look for the existing relationship before adding a new one.
  - y: 468
    title: New relationship
    detail: Creating one changes the table schema, not just the form layout.
```

## Example

### Follow the related records

1. On **SR-001**, read **Customer: Contoso Ltd** and confirm that **Account Summary** is only a preview.
2. Follow the saved Customer link to the **Contoso Ltd** Account form, if permitted. In the **Open Requests** subgrid, look for **SR-001** (*In progress*) and **SR-002** (*New*). Both match the course view and the same account relationship.
3. If **Related → Requests** is available, compare that list with the subgrid. A closed Contoso request might appear in the associated list if its view includes closed rows, even though it is absent from **Open Requests**.

#### Worked settings example

| Component | Settings to recognize |
|---|---|
| **Customer lookup on the request** | Target: **Account**. The course example is an Account-only lookup, not the Dataverse Customer type that can point to Account or Contact. |
| **Quick View on the request** | Lookup: **Customer**; related form: **Account Summary**. The displayed values still belong to Contoso's Account. |
| **Subgrid on the account** | **Show related records** on; table: **Service Request**; relationship: **Customer**; default view: **Open Requests**. Only open requests for that account should appear, subject to access. |
| **Related menu on the account** | Open the Requests entry for that relationship, if exposed. Check which associated view is active rather than assuming it matches the subgrid. |

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Where to find related data for SR-001
    accDescr: On the request, Customer links to Contoso and supplies the source for Account Summary. On the Account, the subgrid and Related menu show requests through that same relationship, but can use different views.
    R["SR-001: Customer lookup"] --> A["Contoso Ltd account"]
    R --> Q["On SR-001: Quick View preview"]
    A --> S["On Account: Open Requests subgrid"]
    A --> N["On Account: Related Requests list"]
```

**If rows are missing:** Check the Customer link, the selected view and its filters, and the user's access. Do not replace a lookup, create a row, or widen a view just to make the example match.

## Questions and answers

#### Does a link grant access to the target?

No. It references the row; data permissions determine whether you can read or change it.

#### Should I add a second lookup to show a list?

Not just to show a list. First inspect the existing relationship and whether a subgrid or Related list can use it.

## References

- [Dataverse relationships and lookups](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Choose a record in a lookup](https://learn.microsoft.com/en-us/power-apps/user/lookup-field) · [Configure the lookup control](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-lookup)
- [Quick View controls](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms)
- [Subgrid controls and properties](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-subgrid#configure-a-subgrid-component)
- [Related navigation in the form designer](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-the-form-editor-legacy)
