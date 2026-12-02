---
title: 05 - What is Dataverse?
summary: "Understand where business data lives, how it is structured, and how apps use it."
type: chapter
level: beginner
updated: "2026-12-02"
draft: false
legacyAnchors:
  start-here-5: start-here
  step-1-understand-the-problem-dataverse-helps-solve: dataverse
  step-2-recognize-the-basic-building-blocks: tables
  step-3-separate-business-data-from-metadata: data-and-metadata
  step-4-follow-related-records-rather-than-repeated-names: one-customer-two-requests
  step-5-understand-security-logic-and-auditing: access-rules-and-auditing
  step-6-distinguish-dataverse-from-the-components-around-it: dataverse-and-the-surrounding-components
  step-7-correct-common-beginner-assumptions: questions-and-answers
  step-8-complete-the-dataverse-understanding-exercise: quick-check
  official-references-for-this-part-5: official-references-for-this-part
---

## Start here

An app needs somewhere to keep its business information. It also needs to know **what that information means, how it connects, and who may use it**.

### Dataverse

**A managed business-data platform.** Microsoft Dataverse stores and manages data for business apps, together with its structure, relationships and platform controls.

Microsoft manages the underlying service. You still design the data, configure appropriate access and govern its use. It is not the app's screen or an unrestricted SQL database for learners to administer.

### Tables

**A defined kind of information.** A table describes its columns and holds individual rows of that information.

- **Standard tables** provide common business building blocks.
- **Custom tables** can represent additional information your organization needs.
- A table's presence does not mean every Dynamics 365 application is installed or licensed.

### Columns and records

**A column is one piece of information; a record is one complete entry.** All rows in a table use that table's column definitions.

A column has a type, such as text, date or Choice. A record stores values in those columns. Another entry is another row, not another table.

Older documentation may say **entity** for table, **field/attribute** for column, and **record** for row. Some APIs still use those names.

### Relationships

**Connections between records.** A relationship defines how rows can be linked; a lookup value refers to a particular related record.

The readable name helps people recognize the record. The record's identity, not its name alone, distinguishes it.

### Data and metadata

**Data is the information stored in records. Metadata describes its structure and settings.**

Changing a stored value changes data. Changing a column's type, choices or relationship definition changes metadata/configuration and may affect many records.

### Access, rules and auditing

- **Access:** roles, privileges, ownership, teams, sharing and column protections affect what users may do.
- **Combined grants:** permissions from another role or team may still allow access; an extra restrictive-looking role does not automatically remove it.
- **Rules:** design and test validation for its intended entry points. Form-only behavior is not a universal data-access control.
- **Auditing:** configure what is audited, who may inspect it and how long it is retained. A complete audit history is not automatic.

Managed storage does not remove privacy, capacity, identity or operational responsibilities.

### Dataverse and the surrounding components

| Component | Its job |
|---|---|
| Dataverse | Store/manage business data, definitions and platform controls |
| Form | Display a record and let an authorized user interact with it |
| App | Organize the screens and working experience |
| Cloud flow | Run configured automation through permitted connections |
| Solution | Package configuration and components for moving between environments |
| Report or spreadsheet | Present, analyze or exchange information with its own access/handling checks |

> **Keep the roles separate:** a screen is not the database, and a solution export is not a general backup of customer records.

## Example - one customer and two requests

Northstar supports Contoso's laptops. Casey owns **SR-001**, the Wi-Fi request, which remains **In progress**. This learning example also includes a second fictional request, **SR-002**, for delivery follow-up.

These are illustrations, not records we created. The Service Request table below is a teaching design, not an installed Customer Service case table.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: The screen and stored business data have different roles
    accDescr: In this fictional example, Casey uses a model-driven form to work with a request stored in Dataverse. App and data permissions still apply.
    PERSON["Casey"] --> UI["Request form"]
    UI --> DATA["Dataverse request record"]
```

### Read a table

This fictional **Service Request** table has two rows. **Priority** is a column; **High** is one value in it.

| Request | Title | Priority | Customer reference | State |
|---|---|---|---|---|
| SR-001 | Laptop Wi-Fi issue | High | CUST-01 | In progress |
| SR-002 | Delivery follow-up | Normal | CUST-01 | New |

**SR-001, SR-002 and CUST-01 are teaching labels, not real GUIDs or technical schema names.** The states and choices shown belong to this fictional design.

### Recognize the Microsoft table designer

![Microsoft Learn Dataverse table designer showing table cards and relationships above, with Housekeeping Staff sample rows and column headings below.](../images/part05-learn-table-designer.png)

*Screenshot copyright Microsoft. Used with permission from Microsoft. [Microsoft Learn source](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal) - [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Unmodified image.*

Look at the **table cards and connecting lines above**, then the **column headings and individual rows below**. These are Microsoft's housekeeping samples, not our Contoso data. The controls are shown for recognition, not instructions to edit anything. Expand the image for detail.

### Separate the values from the definitions

| Item | Answer | Why |
|---|---|---|
| Stored title "Laptop Wi-Fi issue" | Data | A value on one request |
| SR-001's current priority High | Data | Its selected value |
| SR-001's reference to customer CUST-01 | Data | The related record selected on that request |
| Permitted Priority choices Low, Normal and High | Metadata | Defines the available options |
| Priority being a Choice column | Metadata | Defines the column type |
| The request-to-customer relationship definition | Metadata | Defines how those kinds of records can be linked |

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: A column definition describes a record's value
    accDescr: The Priority column and its allowed choices are metadata. The High value selected for request SR-001 is data.
    DEFINITION["Metadata: Priority choices"] -->|Describes| VALUE["Data: SR-001 priority High"]
```

### One customer, two requests

Customer **CUST-01** is displayed as **Contoso Ltd**. Both request rows refer to that one customer record; do not make a new customer just because another request arrives.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart TD
    accTitle: One customer record is linked to two separate requests
    accDescr: Teaching customer CUST-01, displayed as Contoso Ltd, is referenced by both SR-001 and SR-002. These are not technical GUID examples. Names alone do not establish record identity.
    CUSTOMER["CUST-01: Contoso Ltd"] --> REQUEST1["SR-001: Wi-Fi issue"]
    CUSTOMER --> REQUEST2["SR-002: Delivery follow-up"]
```

This is **one customer with many requests**, viewed here as two. Each request is still a separate record with its own identity.

### Use the data without confusing access

The same underlying information can support different experiences when connected deliberately. Each needs its own permissions and connections checked; what is displayed can also depend on filters and refresh.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart TD
    accTitle: Shared data does not grant identical access
    accDescr: Dataverse information can be used by an app, configured automation or a report. Connections, operations and viewer access need separate checks. No automation or reporting is created in this lesson.
    DATA["Dataverse information"] --> APP["App interface"]
    DATA --> FLOW["Configured cloud flow"]
    DATA --> REPORT["Report"]
```

## Questions and answers

#### Is Dataverse the same as Power Apps?

No. Dataverse manages business data and platform definitions; Power Apps provides app-building tools and experiences.

#### Is a table one customer's entry?

No. One customer's entry is a row. The table defines that kind of information and holds its rows.

#### Do identical names always mean the same record?

No. Use the actual record identity and relationships, not the display name alone.

#### Is changing a request's current priority a data change?

Yes. Changing High to another permitted value changes that request's data.

#### Is changing the allowed Priority choices a metadata change?

Yes. It changes configuration that can affect more than one record.

#### Does a new form create a new database?

No. A form presents information; it does not create an independent copy of the customer data.

#### Does exporting a solution back up all customer records?

No. Configuration packaging and business-data backup or migration are separate responsibilities.

#### Does maker or app access give access to every record?

No. Check the actual data privileges, records and permitted operations.

#### Does hiding a column on a form secure its data?

No. Use and verify the appropriate platform and column-access controls.

### Quick check

#### If two forms open the same request, are they editing separate copies?

Not when they reference the same Dataverse record. Each user's permissions still apply, and a screen may need refreshing to show a change.

Check your understanding with four short outputs:

- Explain the **six classifications** in the worked table.
- Describe **one customer and two requests** without relying on names alone.
- Distinguish **Dataverse, form, app and solution** in your own words.
- Name **one access check** for a person or interface using the information.

Use the worked answers above. No database/table creation, data edits, security changes or automation is required. This concept exercise does not resolve missing Part 04 environment access.

## Official references for this part

**Microsoft Learn:** **Dataverse basics** - [Introduction and terminology](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro).

**Microsoft Learn:** **Columns** - [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields).

**Microsoft Learn:** **Definitions and identity** - [Table names, keys and metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/entity-metadata).

**Microsoft Learn:** **Related records** - [Table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships).

**Microsoft Learn:** **Access** - [Ownership and role access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds); [column security](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).

**Microsoft Learn:** **Behavior and history** - [Business rules and scope](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule); [configured auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing).

**Microsoft Learn:** **Recognize the UI** - [Table designer and screenshot source](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal); [app navigation, lists and forms](https://learn.microsoft.com/en-us/power-apps/user/navigation). Read these for context; editing requires separate approval.

**Microsoft Learn:** **Packaging** - [Solutions and their components](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview).
