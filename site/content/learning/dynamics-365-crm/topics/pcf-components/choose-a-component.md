---
title: What is a PCF component?
summary: Choose between a standard control, a field component, and a dataset component using simple Northstar examples.
updated: "2026-12-17"
---

## Start with the problem, not the code

A **Power Apps component framework (PCF) component** changes how a value or a set of records looks and behaves in Power Apps. Think of it as a new control on a form or grid, not a new Dataverse table. The app supplies the data; the component draws its own interface.

| What the user needs | Choose | Example |
|---|---|---|
| View or edit a stage with an ordinary dropdown | **Standard Choice control** | Use the built-in control for Open, In Progress, or Resolved. No custom code to maintain. |
| Show one value in a reusable way the standard control cannot | **Field component** | Display a request's stage in a compact read-only card with plain-language guidance. |
| Present many records in a custom view | **Dataset component** | Show a group of Service Requests as tiles. Plan for loading, selection, and paging. |
| Enforce who can move a request to Resolved | **Server-side rule, not PCF** | Use the approved validation or [Resolve Request operation](#/learn/dynamics-365-crm/custom-apis-and-business-operations). A control on one form is not a security boundary. |

## See a field control and a dataset control

```screenshot-callouts
image: ../../images/part22-learn-pcf-slider.png
title: A field component in a form
caption: Microsoft Learn shows a slider rendering a single number. It is an interactive example, not the read-only Northstar card.
labelsExpanded: true
callouts:
  - y: 30
    title: Custom slider
    detail: The component replaces the usual presentation of one field.
  - y: 61
    title: Current value
    detail: The form still owns the stored number. The control presents it.
```

The slider presents **one number**. Microsoft's **DataSet Grid** sample presents **multiple records** as tiles instead of rows in a standard grid. A tile is one record, with several columns shown inside it.

```screenshot-callouts
image: ../../images/part22-learn-pcf-dataset-grid.png
title: A dataset control showing records as tiles
caption: Microsoft's DataSet Grid sample renders several records from a model-driven view. It is a different component from Northstar's one-field stage card.
labelsExpanded: true
callouts:
  - y: 49
    title: One tile per record
    detail: The tile title is a value from that record, not a new table.
  - y: 145
    title: Columns in a tile
    detail: The control reads columns supplied by the view, such as Address.
  - y: 273
    title: More records
    detail: Each tile below is another record from the same dataset.
```

## What Northstar will build

The **Request Stage Card** reads one custom **Request Stage** Choice value and displays it as text. It can say **In Progress**, or explain why it can't display a stage. It never writes a value, calls an API, or moves the process to a new stage. If the standard control already meets the need, keep it and use the PCF project only for practice.

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: What the Northstar card displays
    accDescr: The form passes a Request Stage Choice value. The card maps it to a localized label and renders three lines of text without changing the saved value.
    FORM["Model-driven form<br/>One Request Stage Choice"] --> MAP["Request Stage Card<br/>Match the numeric value"]
    MAP --> CARD["Rendered card<br/>Request stage summary<br/>In Progress<br/>Read-only summary"]
```

This lab targets an **online model-driven Main form**. Field and dataset templates are different from rendering options: both can use the appropriate framework, but Northstar chooses the **field** template and **no React dependency**.

**References:** [PCF overview and supported hosts](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview) · [Microsoft's field slider example](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/implementing-controls-using-typescript) · [Microsoft's DataSet Grid sample](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/sample-controls/data-set-grid-control) · [Dataset API](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/reference/dataset).
