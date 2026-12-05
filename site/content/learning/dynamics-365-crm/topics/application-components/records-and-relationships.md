---
title: Records and relationships
summary: "Tell a row name from its ID, then understand how lookups and relationships connect records."
updated: "2026-12-04"
---

## What it is

**A record is one row. A relationship defines how rows can be linked.** The **primary name** helps a person recognize a row. The **row ID** uniquely identifies it in Dataverse. An **alternate key** can define a stable business identifier for appropriate integrations; it is not the primary name and is not the same as a duplicate-detection rule.

Start with the [lookup picker](#/learn/dynamics-365-crm/application-components/records-and-relationships#what-users-see), then inspect the [relationship definition](#/learn/dynamics-365-crm/application-components/records-and-relationships#what-makers-configure). Use **Read the labels** below each screenshot or expand it to zoom in.

| Relationship | How to read it | Example |
|---|---|---|
| **One-to-many** | One parent can be referenced by many rows. | One account can have many requests. |
| **Many-to-one** | The same relationship, read from the lookup side. | Each request's Customer lookup points to one account in our design. |
| **Many-to-many** | Several rows can link to several other rows. | A request can have multiple tags, and the same tag can label different requests. |

## What users see

```screenshot-callouts
image: ../../images/part07-learn-related-lookup.png
title: Tell the current row from the lookup
caption: Microsoft Learn screenshot from Contoso School. Algebra 1 is the Course open on the form. The Teacher picker shows a list of candidates, not a second copy of the Course.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-lookup
railSide: right
callouts:
  - y: 174
    title: Current record
    detail: Algebra 1 is the readable name of the open Course row.
  - y: 282
    title: Target table
    detail: This lookup offers Teacher records, not other Course records.
  - y: 331
    title: Candidate names
    detail: Names can repeat. Verify the intended row before choosing.
  - y: 504
    title: Search text
    detail: Pa is a search term. The link refers to a record, not that text.
```

Open the existing request and inspect the customer link. A lookup, Quick View, subgrid and Related menu show different aspects of the link. See [Related records](#/learn/dynamics-365-crm/application-components/related-records) for those controls. Compare the intended record, not just its name, if multiple names match.

## What makers configure

At [make.powerapps.com](https://make.powerapps.com), open the approved **table → Relationships**. Inspect the lookup under **Columns** and any alternate keys under **Keys**. Confirm target table and direction before interpreting a relationship.

```screenshot-callouts
image: ../../images/part06-settings-lookup.png
title: Read a many-to-one definition
caption: Microsoft Learn maker screenshot. Account is the current table in this separate sample. In our course, Service Request is the current table and Account is the target.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-1n-relationships-portal
callouts:
  - y: 281
    title: Current (Many)
    detail: The table that stores the lookup. Several rows can point to one target.
  - y: 340
    title: Related (One)
    detail: The target table. Each populated lookup points to one row in it.
  - y: 412
    title: Table picker
    detail: Chooses a table at design time, not an individual record.
```

- **Identity:** inspect the display name and configured keys separately. An alternate key must be active before relying on it; duplicate detection identifies candidates and is not a universal uniqueness constraint.
- **Relationship behavior:** a relationship can affect what happens to related rows on supported operations such as assignment or deletion. Inspect the exact cascading settings; never assume Delete simply removes a link.
- **Direct lookups versus informal Connections:** the Dataverse Connections feature can describe looser record associations. It is not an authenticated [service connection](#/learn/dynamics-365-crm/application-components/connections).

## Example

### Worked settings example

The Customer lookups on **SR-001** and **SR-002** both point to the **same Account row**, Contoso Ltd. Each request still has its own identity.

| What you see or inspect | What it means in this example |
|---|---|
| **Primary name** | “Laptop Wi-Fi issue” helps Casey recognize SR-001. A readable name alone does not prove which row it is. |
| **Request Reference** | **SR-001** is the business reference in the lesson, not a row ID. A maker could use a reference column as an alternate key only after verifying that the key exists and is active. |
| **Dataverse row ID** | The actual unique ID of the Service Request row. SR-002 has a different row ID even though its Customer lookup points to the same Account. |

**Definition:** inspect the Service Request **Customer** column's target (**Account**), the relationship name and the delete behavior. **Restrict Delete** on a supported relationship blocks deletion of the parent while dependent rows exist; it does not check whether a request is open. Under **Keys**, check whether a proposed business key such as Request Reference is actually active before relying on it.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Two requests reference one Account
    accDescr: Each Service Request has its own row ID. Both Customer lookups point to the same Contoso Ltd Account. From a request the relationship is many-to-one; from the Account it is one-to-many.
    FIRST["SR-001: Wi-Fi issue"] -->|Customer lookup| ACCOUNT["Contoso Ltd: one Account row"]
    SECOND["SR-002: Delivery follow-up"] -->|Customer lookup| ACCOUNT
```

As an app user, see [Related records](#/learn/dynamics-365-crm/application-components/related-records#follow-the-related-records) for how the same link powers a Quick View and a related list. A lookup does not grant permission to read the target.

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
