---
title: Related records
summary: "Choose between a lookup, a Quick View, a subgrid and the Related menu."
updated: "2026-12-03"
---

## What it is

**A lookup links records; a Quick View or subgrid presents information from those records.** The stored relationship and its presentation are separate.

| Component | Use it to | What it shows |
|---|---|---|
| **Lookup** | Choose or open a referenced record | One related row for an ordinary single-value lookup. |
| **Quick View** | Read a few facts without leaving the form | Read-only fields from a record referenced by a lookup. |
| **Subgrid** | See multiple rows while staying on the form | A list inside the form; it can be configured for related rows or a broader list. |
| **Related menu** | Open a larger related list on demand | Available related-record lists for this row. |

## What users see

![Microsoft Learn Teacher form with its Students subgrid marked by a red rectangle.](../../images/part07-learn-subgrid.png)\
*Microsoft Learn user view. **Top:** one Teacher record. **Red box:** an embedded list of Student rows. **Related** above the grid is a different way to open linked lists. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-subgrid) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Look at the row heading first, then the list label and its view. Even a read-only grid can provide commands that open or create records. Do not use a command just to test access. If a link is denied, record the issue rather than trying another user's account.

## What makers configure

In [the maker portal](https://make.powerapps.com), open the approved **table → Forms → Main form → Components**. The design determines which related information is visible and where:

![Microsoft Learn designer choosing Primary Contact and Contact Quick Form for a Quick View control.](../../images/part07-learn-quick-view.png)\
*Microsoft Learn maker view. **Lookup** chooses the source record. **Contact** chooses the read-only form used to display it. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms#add-a-quick-view-control-to-a-main-form) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

| Choice | Why it matters |
|---|---|
| **Quick View lookup + form** | Chooses which row and which details the embedded preview displays. A blank lookup may leave the preview empty. |
| **Subgrid: Show related records + Table/relationship** | Limits the list to rows connected to the current record by the selected relationship. Without this setting it can show unrelated rows. |
| **Subgrid: Default view + view selector** | Chooses the starting columns and filters, and whether users can switch to other allowed views. |
| **Label and display settings** | Help users understand what the component shows. Labels, filters and visibility are not access rules. |

See the [Forms subgrid walkthrough](#/learn/dynamics-365-crm/application-components/forms#subgrid-on-a-form) for the component's placement in the designer and a labeled running-app example.

## Example

### Follow the related records

From SR-001, Casey follows the **Customer** lookup to Contoso Ltd, if allowed. A Quick View might show the account's main phone; a Requests subgrid on the account might show several requests for Contoso.

#### Worked settings example

| Component | Settings to recognize |
|---|---|
| **Quick View on the request** | Lookup: **Customer**; related form: **Account Summary**. The intended value is Contoso's phone, not another editable copy. |
| **Subgrid on the account** | **Show related records** on; table: **Service Request**; relationship: **Customer**; default view: **Open Requests**. Only open requests for that account should appear, subject to access. |

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Lookup, quick view and subgrid present a relationship
    accDescr: The request references a customer account. A quick view shows the account summary; the account form can show a list of related requests.
    R["SR-001 lookup"] --> A["Contoso account"]
    A --> Q["Quick View: Account Summary"]
    A --> S["Related subgrid: Open Requests"]
```

## Questions and answers

#### Does a link grant access to the target?

No. It references the row; data permissions determine whether you can read or change it.

#### Should I add a second lookup to show a list?

Not just to show a list. First inspect the existing relationship and whether a subgrid or Related list can use it.

## References

- [Dataverse relationships and lookups](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Quick View controls](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms)
- [Subgrid controls and properties](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-subgrid#configure-a-subgrid-component)
