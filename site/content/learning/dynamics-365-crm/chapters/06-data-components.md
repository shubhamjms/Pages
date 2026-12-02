---
title: 06 - Data components
summary: "Choose suitable columns, connect records, and distinguish readable names from technical identity."
type: chapter
level: beginner
updated: "2026-12-02"
draft: false
legacyAnchors:
  start-here-6: start-here
  step-1-turn-the-business-story-into-kinds-of-information: separate-the-kinds-of-information
  step-2-separate-table-column-record-and-value: table-column-record-and-value
  step-3-choose-a-data-type-that-matches-the-meaning: column-types
  step-4-distinguish-choices-from-lookups: choice-and-choices
  step-5-read-relationships-from-both-sides: relationships
  step-6-separate-readable-names-from-technical-identity: names-and-record-ids
  step-7-check-candidate-data-and-avoid-unsafe-assumptions: check-candidate-values
  step-8-complete-the-data-component-worksheet: quick-check
  official-references-for-this-part-6: official-references-for-this-part
---

## Start here

Part 05 explained where business data lives. Now decide **what each piece means, how it should be stored, and which records it connects**.

### Separate the kinds of information

A customer organization, a contact person and a piece of work are different kinds of information. Reuse suitable standard tables rather than creating a new table for every sentence. Application availability and licensing still need checking.

### Table, column, record and value

**A table defines a kind of information; a column defines one attribute; a record is one entry; a value is what that entry holds.**

Another entry is another row. Changing one row's value does not redefine the column for every row.

### Column types

**The type describes what a column stores.** Choose it for the meaning of the information, not merely how you want the screen to look.

- **Text / multiline text:** short words or longer explanations.
- **Whole number / decimal:** integer counts or quantities that allow fractions.
- **Currency:** monetary amounts, with the appropriate currency context.
- **Date and time:** dates or scheduled times, with the correct behavior and display format.
- **Yes/No / File:** a two-option answer or a supported file value, not just a filename.

> **Defaults and requirements:** a default is only a starting value. Required settings and formats do not automatically enforce every rule through every app or API. Design and test the appropriate validation.

### Choice and Choices

**Choice selects one defined option; Choices allows several defined options.** Both select from a list of options, not a table of related business records.

Use them when fixed options match the business meaning. Multiple selected options are not, by themselves, a many-to-many table relationship.

### Lookup columns

**A lookup references a related record.** It is not simply a text value repeating that record's displayed name.

Check the allowed target table. Some platform lookups support more than one table type; a label alone does not tell you the target.

### Customer columns

**Customer is a special lookup type.** A populated value refers to one **Account or Contact**, not both.

It is not a new Customer table. A column merely labelled Customer can instead be an ordinary single-target lookup.

### Relationships

**Relationships define how rows can be linked.** One-to-many and many-to-one are opposite views of the same connection; many-to-many is a different association.

- **1:N:** one referenced row can have many related rows.
- **N:1:** a populated lookup on a referencing row points to one related row.
- **N:N:** rows can have several peer associations in both directions.

Deletion, assignment and access behavior need deliberate configuration. A relationship alone does not tell you what will cascade or who can read the records.

### Names and record IDs

**Readable names help people; technical names and record IDs serve different purposes.**

- **Display name:** the label people see.
- **Schema/logical names:** component identifiers used by platform features and code.
- **Entity set name:** the collection identifier used by the Web API.
- **Primary name value:** a readable value that helps identify a row on screen.
- **Record ID:** the row's identity, normally a GUID, a unique identifier.

A primary name is not necessarily unique. Inspect actual metadata; do not guess an API name by pluralizing a label. Alternate keys and duplicate-detection rules require their own design and checks.

## Example - design the request data

Keep the same fictional story: **Contoso Ltd** is the customer, **Alex Taylor** is its contact, and **SR-001** is Casey's Wi-Fi request, still **In progress**. **SR-002** is the additional delivery follow-up.

| Information | Learning design |
|---|---|
| Customer organization | Reuse a suitable Account table |
| Customer person | Reuse a suitable Contact table |
| Service work | Hypothetical Service Request table, not a promise of an installed case-management app |

**CUST-01, CUST-02, SR-001 and SR-002 are teaching labels, not real GUIDs or technical schema names.** Nothing here creates tables, imports records or changes the earlier request.

### Propose the columns

These are proposed learning inputs, not saved observations or a new appointment.

| Column | Type | Proposed value | Check |
|---|---|---|---|
| Title | Text | Laptop Wi-Fi issue | Nonblank; respect the configured length |
| Devices affected | Whole number | 1 | A valid integer count, not 2.5 |
| Priority | Choice | High | One of Low, Normal, High |
| Customer | Lookup to Account | CUST-01, displayed as Contoso Ltd | Verify the actual target record, not just the name |
| Follow-up | Date and time: User local | 2026-12-03 11:00 UTC | Confirm the intended instant and viewer time zone |
| On-site visit needed | Yes/No | No | Confirm the business meaning; No is a value |

In this proposed **User local** design, **11:00 UTC becomes 16:30 at UTC+05:30**. Date-only display does not remove time-zone conversion; date/time **behavior** and **format** are separate settings.

### Compare an option with a record reference

Priority **High** is an option. Customer **CUST-01** is a record reference. This worksheet's customer lookup targets **Account**.

A Customer-type alternative would allow one Account or Contact. That is different from this Account-only lookup; no schema change is performed here.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart TD
    accTitle: A choice option and a lookup target are different things
    accDescr: In this fictional design, request SR-001 selects High from fixed Priority choices. Its Customer lookup references Account record CUST-01. High is not another customer record.
    REQUEST["SR-001"] --> PRIORITY["Choice: High option"]
    REQUEST --> CUSTOMER["Lookup: CUST-01 record"]
```

### Read the relationship both ways

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart TD
    accTitle: One customer and two requests show the same relationship from two sides
    accDescr: Customer CUST-01 is related to requests SR-001 and SR-002. From the customer this is one-to-many; each populated request lookup is the many-to-one perspective.
    CUSTOMER["CUST-01: Contoso Ltd"] --> REQUEST1["SR-001: Wi-Fi issue"]
    CUSTOMER --> REQUEST2["SR-002: Delivery follow-up"]
```

- From the customer: **1:N**, one customer to many requests.
- From a request: **N:1**, its customer lookup refers to one account.

These are two perspectives, not two unrelated relationships.

### Recognize a many-to-many design

Suppose **Tag** is a related table. One request can have several tags; the same tag can describe several requests.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart LR
    accTitle: Requests and tag records can have many-to-many associations
    accDescr: SR-001 is associated with Wi-Fi and Warranty tag records. SR-002 also has the Warranty tag. These are associations between table rows, not multiple options in a Choices column.
    REQUEST1["SR-001"] --- WIFI["Tag record: Wi-Fi"]
    REQUEST1 --- WARRANTY["Tag record: Warranty"]
    REQUEST2["SR-002"] --- WARRANTY
```

Here, tags are **records**, not Choices options. The lines show associations, not an instruction to run an operation.

### Check names and identity

| Purpose | Standard Account example |
|---|---|
| Display label | Account, possibly localized |
| Schema name | `Account` |
| Logical name | `account` |
| Web API entity set | `accounts` |
| Primary name value | Contoso Ltd |
| Record identity | The actual row ID; CUST-01 is only our teaching reference |

These standard examples do not define the names of a custom table. Inspect actual names and the intended publisher conventions before later development.

```mermaid
---
config:
  theme: neutral
  themeVariables: {primaryColor: "#f4f5f4", primaryBorderColor: "#a4aca7", lineColor: "#66706a"}
  htmlLabels: false
  flowchart: {nodeSpacing: 18, rankSpacing: 24, padding: 10}
---
flowchart TD
    accTitle: The same displayed name can belong to different records
    accDescr: This hypothetical ambiguity check shows two different customer records displayed as Contoso Ltd. Their identities differ. The existing request design still refers to CUST-01; no second customer is created here.
    NAME["Displayed name: Contoso Ltd"] --> FIRST["Record: CUST-01"]
    NAME --> SECOND["Different record: CUST-02"]
```

A second record with the same name is a **hypothetical ambiguity check**, not a new customer to create. Verify the intended ID.

### Check candidate values

| Candidate | Problem | Better check |
|---|---|---|
| Priority Extreme | Not in Low/Normal/High | Verify an allowed option |
| Devices affected 2.5 | A fractional count | Confirm a valid whole number |
| Customer name matches two accounts | Ambiguous identity | Resolve the intended related record |
| Follow-up "next Friday" | Date, time and time zone unclear | Agree an exact value and behavior |
| Missing Title | Does not meet the proposed requirement | Check the value and actual enforcement |

Ownership and Status/Status Reason are separate from Priority. Not every table has the same ownership behavior, and being the owner does not mean exclusive access.

### Recognize column properties

Use this reference for **all twelve types taught here**, including Customer. Each row has properties, key advanced controls, documented limits and two enlarged previews.

**Shared panels show common controls, not a separate screenshot for every type.** The advanced preview is a classic Text example; its length 100 is a sample setting, not a platform limit. UI versions and available controls vary.

Limits are ceilings or selection rules; configured ranges, clients and controls can impose lower limits. Auditing/security need their prerequisites. Business Required is not universal server-side validation. Microsoft's columns are not our proposed columns; Multi Select Choice means Choices. No changes are authorized here.

```field-settings
images:
  common:
    image: ../images/part06-learn-column-properties.png
    width: 1545
    height: 1935
    source: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-manage-fields
    alt: Microsoft documentation shared New Column panel, with Text selected and other data types listed.
    caption: Shared column panel; Text shown.
  date-time:
    image: ../images/part06-settings-datetime.png
    width: 3815
    height: 1955
    source: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-manage-fields
    alt: Microsoft documentation Review Date column with Date and Time selected in the properties pane.
    caption: Date/time column example.
  choice:
    image: ../images/part06-settings-choice.png
    width: 1561
    height: 1947
    source: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal#choice-column-options
    alt: Microsoft documentation choice properties with Multi Select Choice selected and a list of shared choices.
    caption: Shared choice panel; multiple selection shown.
  lookup:
    image: ../images/part06-settings-lookup.png
    width: 1562
    height: 520
    source: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-1n-relationships-portal
    alt: Microsoft documentation many-to-one relationship pane showing the related table selector for a lookup.
    caption: Lookup relationship example.
  advanced:
    image: ../images/part06-settings-advanced.png
    width: 1021
    height: 716
    source: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-solution-explorer
    alt: Microsoft classic Text column properties showing security, auditing, searchability, format and a sample maximum length of 100.
    caption: Shared classic Text properties; sample length 100.
fields:
  - id: text
    image: common
    advancedImage: advanced
    settings:
      - Choose Text and the appropriate format, such as plain text, email or URL.
      - Set Maximum length to match the business meaning.
      - Review required level and description; app validation still needs testing.
    advanced:
      - Review searchable, auditing and column-security options where supported.
      - Inspect format, description and any supported calculated behavior before changes.
    limits:
      - Single-line Text supports up to 4,000 characters; a configured limit can be lower.
      - A Text Area format is still single-line Text storage, not the larger Multiline Text type.
    references:
      - label: Text settings
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal#text
      - label: Text platform limits
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-solution-explorer#column-data-types
  - id: multiline-text
    image: common
    advancedImage: advanced
    settings:
      - Choose Multiline Text for longer explanations.
      - Set Maximum length and review the supported plain/rich-text control.
      - Review required level and description.
    advanced:
      - Check plain/rich-text control support and search requirements.
      - Review audit/security eligibility and the intended storage/privacy behavior.
    limits:
      - Multiline Text supports up to 1,048,576 characters; the configured maximum can be lower.
      - Control, formatting and client behavior must fit the column definition.
    references:
      - label: Multiline settings
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal#other-data-types
      - label: Multiline platform limits
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-solution-explorer#column-data-types
  - id: whole-number
    image: common
    advancedImage: advanced
    settings:
      - Choose Whole Number and an integer format for counts.
      - Set Minimum value and Maximum value.
      - Review required level; do not use Duration for a device count.
    advanced:
      - Review the number format, default and configured range validation.
      - Check supported calculations, audit/security eligibility and dependencies.
    limits:
      - The platform integer range is -2,147,483,648 to 2,147,483,647.
      - Configured minimum/maximum and the selected format can impose narrower bounds.
    references:
      - label: Whole-number formats
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal#whole-number
      - label: Number settings
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal#number-column-options
      - label: Integer platform limits
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-solution-explorer#column-data-types
  - id: decimal
    image: common
    advancedImage: advanced
    settings:
      - Choose Decimal Number for a quantity that allows fractions.
      - Set Decimal places and Minimum/Maximum values.
      - Check the app's supported precision and rounding.
    advanced:
      - Choose precision deliberately and test rounding in the actual app.
      - Review range settings and any supported calculated/formula behavior.
    limits:
      - The platform range is -100,000,000,000 to 100,000,000,000, with up to 10 decimal places.
      - App/control number handling can be less precise; verify actual saved values.
    references:
      - label: Decimal settings
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal#number-column-options
      - label: Number-type guidance
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields#using-the-right-type-of-number
      - label: Decimal metadata limits
        url: https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.metadata.decimalattributemetadata?view=dataverse-sdk-latest
  - id: currency
    image: common
    advancedImage: advanced
    settings:
      - Choose Currency and an allowed value range.
      - Choose the precision source, such as organization, currency or column precision.
      - Verify the record's currency; an amount alone is incomplete.
    advanced:
      - Review pricing/currency/column precision and the currency conversion context.
      - Check read-only base-currency companion values and allowed calculations.
    limits:
      - The documented money range is -922,337,203,685,477 to 922,337,203,685,477.
      - Specific currency precision is 0-4 decimal places; app/control precision can be lower.
    references:
      - label: Currency settings
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields#using-currency-columns
      - label: Money platform limits
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-solution-explorer#column-data-types
  - id: date-time
    image: date-time
    advancedImage: advanced
    settings:
      - Choose the behavior, such as User local, Date only or Time zone independent.
      - Set the display Format separately from behavior.
      - Check time-zone conversion and the agreed meaning of the date.
    advanced:
      - Review the behavior and dependencies before changing an existing column.
      - Format alone does not control timezone adjustment or remove a stored time.
    limits:
      - Documentation allows dates from 1753-01-01; verify support in the intended client.
      - User local behavior changes are restricted and do not automatically convert existing values.
    references:
      - label: Time-zone behavior
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field#time-zone-adjustment
      - label: Display format
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field#format
      - label: Date platform guidance
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-solution-explorer#column-data-types
  - id: yes-no
    image: common
    advancedImage: advanced
    settings:
      - Choose Yes/No and meaningful labels for the two values.
      - Review the default value; No is not the same as unknown.
      - Check required level and the behavior of the app control.
    advanced:
      - Review labels, the default and reporting/filter meaning.
      - Check audit/security eligibility and how unanswered input is handled.
    limits:
      - This is a two-option type; use another design when a genuine third state is required.
      - A defaulted No does not prove that the user answered No.
    references:
      - label: Yes/No settings
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal#other-data-types
  - id: file
    image: common
    advancedImage: advanced
    settings:
      - Choose File and review the column name.
      - Check Maximum file size (MaxSizeInKB) and app upload limits.
      - Review blocked-file rules; changing the size later may require supported API work.
    advanced:
      - Review MaxSizeInKB, app upload controls and blocked file rules together.
      - Plan access, capacity and the file lifecycle; this is not a text filename field.
    limits:
      - MaxSizeInKB can be up to 10,485,760 KB (10 GB); the configured limit can be lower.
      - Single-request/client limits can be 128 MB; BYOK restrictions differ. Do not promise 10 GB uploads.
    references:
      - label: File-column settings
        url: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/file-attributes#create-file-columns
      - label: Blocked file types
        url: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/file-attributes#blocked-file-types
  - id: choice
    image: choice
    advancedImage: advanced
    settings:
      - Choose one option; keep multiple selection off.
      - Use local options or sync with a global choice.
      - Review option labels/values and an appropriate default choice.
    advanced:
      - Review local/global reuse, stable option values and translations.
      - Check dependencies before removing options; option visibility is not data security.
    limits:
      - At most one option is selected in a single Choice value.
      - Keep the option list usable; hidden labels do not prevent direct access to their values.
    references:
      - label: Single-choice settings
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/custom-picklists#configure-properties-for-a-local-choice
  - id: choices
    image: choice
    advancedImage: advanced
    settings:
      - Allow multiple selections from local or global options.
      - Review option labels/values and supported app controls.
      - Choices does not support a default value in the API definition.
    advanced:
      - Review control/filter support and local/global option reuse.
      - Validate multiple selections; these are not associations with related table rows.
    limits:
      - At most 150 options can be selected in one row's Choices column.
      - No default value is supported; control/query features have additional support restrictions.
    references:
      - label: Multiple-choice settings
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/custom-picklists#configure-properties-for-a-local-choice
      - label: Choices API limits
        url: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/multi-select-picklist
  - id: lookup
    image: lookup
    advancedImage: advanced
    settings:
      - Choose the correct Related table or target row type.
      - Review the lookup display/name, requirement and relationship name.
      - Inspect relationship behavior separately; do not assume cascading or access.
    advanced:
      - Inspect the target table, relationship schema and lookup requirement.
      - Review lookup filtering separately from actual data permissions and cascading.
    limits:
      - A populated ordinary single-target lookup refers to one related record.
      - The target must match its definition; a filter alone does not secure the target data.
    references:
      - label: Lookup relationship settings
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-1n-relationships-portal#create-a-relationship
      - label: Relationship behavior
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-1n-relationships-portal#relationship-behavior
  - id: customer
    image: common
    advancedImage: advanced
    settings:
      - Customer is a special lookup that accepts one Account or one Contact record.
      - Review its display/schema name and required level; the label alone does not define the type.
      - Use supported Customer-relationship tooling; creation options vary by designer.
    advanced:
      - Inspect both generated relationships, one for Account and one for Contact.
      - Verify access, filtering and cascading for both target types.
    limits:
      - One populated value refers to one Account or one Contact, not both.
      - Customer has these fixed target types; it cannot be extended to arbitrary tables.
    references:
      - label: Customer versus other lookups
        url: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields#different-types-of-lookups
      - label: Customer relationship definition
        url: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/metadata-attributemetadata#create-a-customer-lookup-column
```

## Questions and answers

#### Does another request need another table?

No. Another request is another record in the appropriate table.

#### Should every number be stored as text or currency?

No. Use the meaning: a whole-number count, a fractional quantity and a monetary amount are different.

#### Is Choices the same as a many-to-many relationship?

No. Choices selects fixed options. A many-to-many relationship associates rows from tables.

#### Is the displayed customer name enough for a lookup?

Not when it is ambiguous. Verify the actual target table and record identity.

#### Is every column labelled Customer the Customer data type?

No. Our worksheet uses an Account-only Lookup. The special Customer type can reference one Account or one Contact.

#### Are 1:N and N:1 two unrelated relationships?

No. They describe opposite perspectives of the same one-to-many relationship.

#### Does relating records automatically decide what is deleted with them?

No. Inspect the configured cascading behavior; do not assume related rows will be deleted or retained.

#### Can only the owner see a record?

Not necessarily. Roles, teams, sharing and other configured access can allow other users.

#### Does a Date only display format remove time-zone conversion?

No. Format and behavior are different. Check the configured behavior and expected display.

#### Can I guess a Web API entity set by pluralizing the label?

No. Inspect the actual metadata; labels and technical identifiers have different jobs.

### Quick check

#### Should I change the column or delete data to make an invalid sample fit?

No. Clarify or correct the proposed input. Schema changes, deletion and broader access need their own approval.

Explain four outputs using the worked example:

- The **information inventory**, including standard-table reuse and the hypothetical request table.
- **At least six columns**, with type, value/reference and a validation consideration.
- Two linked requests, **1:N/N:1**, and the separate **N:N** tag example.
- **Two quality problems** and why the primary name does not replace the record ID.

This is a design worksheet, not table creation or an import. Approved read-only metadata can help, but no column-type changes, cascading changes, data deletion or security changes are authorized.

## Official references for this part

**Microsoft Learn:** **Information model** - [Dataverse basics](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro); [project planning](https://learn.microsoft.com/en-us/power-apps/guidance/planning/introduction).

**Microsoft Learn:** **Column definitions** - [Data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields); [properties and screenshot source](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-manage-fields); [column configuration and required-value enforcement](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal). Read for context; editing needs separate approval.

**Microsoft Learn:** **Date/time** - [Behavior versus display format](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field).

**Microsoft Learn:** **Relationships** - [Table relationships](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships).

**Microsoft Learn:** **Names and identity** - [Table names, keys and metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/entity-metadata).

**Microsoft Learn:** **Business keys** - [Alternate keys](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records).

**Microsoft Learn:** **Data quality** - [Duplicate-detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean).

**Microsoft Learn:** **Allowed operations** - [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).
