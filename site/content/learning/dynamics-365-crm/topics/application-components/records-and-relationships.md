---
title: Records and relationships
summary: "Tell a row name from its ID, then understand how lookups and relationships connect records."
updated: "2026-12-03"
---

## What it is

**A record is one row. A relationship defines how rows can be linked.** The **primary name** helps a person recognize a row. The **row ID** uniquely identifies it in Dataverse. An **alternate key** can define a stable business identifier for appropriate integrations; it is not the primary name and is not the same as a duplicate-detection rule.

| Relationship | How to read it | Example |
|---|---|---|
| **One-to-many** | One parent can be referenced by many rows. | One account can have many requests. |
| **Many-to-one** | The same relationship, read from the lookup side. | Each request's Customer lookup points to one account in our design. |
| **Many-to-many** | Several rows can link to several other rows. | A request can have multiple tags, and the same tag can label different requests. |

## What users see

![Microsoft Learn form with the selected Related menu and an embedded record list.](../../images/part07-learn-form.png)\
*Microsoft Learn user form. **2** points to Related, a way to open linked lists. The form caption identifies the current row. A lookup points to a different row. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/navigation#working-with-row-views) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Open the existing request and inspect the customer link. A lookup, Quick View, subgrid and Related menu show different aspects of the link. See [Related records](#/learn/dynamics-365-crm/application-components/related-records) for those controls. Compare the intended record, not just its name, if multiple names match.

## What makers configure

At [make.powerapps.com](https://make.powerapps.com), open the approved **table → Relationships**. Inspect the lookup under **Columns** and any alternate keys under **Keys**. Confirm target table and direction before interpreting a relationship.

![Microsoft Learn many-to-one relationship pane with Current (Many) and Related (One) table fields.](../../images/part06-settings-lookup.png)\
*Microsoft Learn maker pane. **Current (Many)** is the side that stores the lookup; **Related (One)** is the target. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-1n-relationships-portal) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

- **Identity:** inspect the display name and configured keys separately. An alternate key must be active before relying on it; duplicate detection identifies candidates and is not a universal uniqueness constraint.
- **Relationship behavior:** a relationship can affect what happens to related rows on supported operations such as assignment or deletion. Inspect the exact cascading settings; never assume Delete simply removes a link.
- **Direct lookups versus informal Connections:** the Dataverse Connections feature can describe looser record associations. It is not an authenticated [service connection](#/learn/dynamics-365-crm/application-components/connections).

## Example

### Worked settings example

The Customer lookup on **SR-001** points to **Contoso Ltd**. Another request can reference the same Account row without copying the customer. In the example, SR-001 is the request reference, not the Dataverse row ID. A lookup label is not a permission grant.

**Definition:** inspect the Service Request **Customer** column's target (**Account**), the relationship name and the delete behavior. **Restrict Delete** on a supported relationship blocks deletion of the parent while dependent rows exist; it does not check whether a request is open. Under **Keys**, check whether a proposed business key such as Request Reference is actually active before relying on it.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Relationship definition and link on a real row
    accDescr: The metadata defines Customer as a lookup to Account. SR-001 stores a reference to the Contoso Ltd Account row, not a copy of that account.
    RULE["Definition: Customer lookup to Account"] --> LINK["SR-001 points to Contoso Ltd"]
```

## Questions and answers

#### Do one-to-many and many-to-one describe two separate links here?

No. They describe opposite directions of the same relationship.

#### Is a multiple-choice column a many-to-many relationship?

No. Choice options are selected values; a many-to-many relationship links separate records.

## References

- [Dataverse table names, primary name and keys](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/entity-metadata)
- [Types of relationships in Dataverse](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Many-to-one settings and relationship behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-1n-relationships-portal)
- [Part 09 - Alternate keys and duplicate detection](#/learn/dynamics-365-crm/dataverse-data-modeling#step-5-distinguish-alternate-keys-from-duplicate-detection-rules)
