---
title: Columns
summary: "See how table column types and properties shape the values users can enter and see."
updated: "2026-12-03"
---

## What it is

**A column defines one piece of information on a table.** Priority is a column; High is a value on SR-001; a dropdown is the control the app uses to present it. A control can change how a value is shown without changing its storage type.

| Need | Choose | Example |
|---|---|---|
| Readable words | **Text** | Request title |
| A count | **Whole Number** | Number of devices affected |
| One option from a list | **Choice** | Priority: Low, Normal or High |
| A reference to a row | **Lookup** | An Account row for the customer |
| A date or appointment time | **Date and Time** | Follow-up date; verify display and time zone behavior |

## What users see

![Microsoft Learn record form showing named fields grouped into tabs and sections.](../../images/part07-learn-form.png)\
*Microsoft Learn user form. **5** marks the main body, where controls present column values. The same row's columns may also appear in a view. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/navigation#working-with-row-views) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

A field can be read-only or absent on one form and still exist on the table. A required marker is a cue for the current app, not proof that all integrations enforce the same rule.

## What makers configure

At [make.powerapps.com](https://make.powerapps.com), open the approved **table → Columns → an existing column**. Microsoft's New Column screenshot shows the properties to recognize. Compare them without making changes.

![Microsoft Learn column-properties pane showing display name, technical name, type, requirement and additional settings.](../../images/part06-learn-column-properties.png)\
*Microsoft Learn maker pane. **Display name** is for people; **Name** identifies the column for the platform; **Data type** determines the stored value. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-manage-fields) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

- **Name and type:** pick the business meaning first. A number stored as text is not automatically suitable for calculations.
- **Required and default:** a requirement asks for a value in the supported path; a default supplies a starting value. Neither proves product-wide validation.
- **Limits and behavior:** inspect length, ranges, choices, lookup target or date behavior only where applicable. Review [Part 06's field-settings gallery](#/learn/dynamics-365-crm/data-components#recognize-column-properties) for the full type-by-type reference.

## Example

### Worked settings example

SR-001 uses a **Text** title, **Choice** priority and an **Account Lookup** for Contoso. High is the request's current priority, not a new Choice option. It is also not the request's Status or Status Reason.

| Property | Example for Priority |
|---|---|
| **Display name / technical name** | Priority / `learn_Priority` (example schema name). |
| **Type and choices** | Single Choice; Low, Normal, High. Check the actual option values if code needs them. |
| **Default and requirement** | The fictional design might default to Normal on creation. Check what happens when the user or an integration supplies a value instead. |

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Column definition, control and row value
    accDescr: The Priority column defines the allowed choices. A form dropdown presents the choices. High is the value saved on SR-001.
    COLUMN["Column: Priority, single Choice"] --> CONTROL["Form control: dropdown"]
    COLUMN --> VALUE["SR-001 value: High"]
```

## Questions and answers

#### Is a field label its technical name?

No. A label helps people read the screen. Check the table's column definition for the name that code or integration uses.

#### Should the customer name be copied into a text field instead of a lookup?

Not when the requirement is to link and reuse the customer record. Choose a lookup to the intended row.

## References

- [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields)
- [Column settings in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal)
- [Part 06 - Field properties, images and limits](#/learn/dynamics-365-crm/data-components#recognize-column-properties)
- [Part 09 - Define and verify request columns](#/learn/dynamics-365-crm/dataverse-data-modeling#step-3-define-and-verify-the-request-columns)
