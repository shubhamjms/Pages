---
title: Forms
summary: "Recognize all four form types, inspect common properties, and see how roles, order and fallback affect the main form."
updated: "2026-12-03"
---

## What it is

**A form presents one record.** Tabs divide the screen into pages, sections group information, and controls display or let users interact with values. Forms are layouts, not separate copies of the data.

### Types of forms

| Type | When to use it | Where a user sees it | Image |
|---|---|---|---|
| **Main** | Day-to-day work on a record | Open a row from a grid or a related link. | [See Main](#/learn/dynamics-365-crm/application-components/forms#open-the-same-record) |
| **Quick Create** | Enter just the essentials for a new record | A small creation panel in supported locations, when enabled and included. | [See Quick Create](#/learn/dynamics-365-crm/application-components/forms#quick-create-example) |
| **Quick View** | Read details from a row referenced by a lookup | A read-only region embedded in a Main form. | [See Quick View](#/learn/dynamics-365-crm/application-components/forms#quick-view-example) |
| **Card** | Show a few summary fields in a compact layout | A supported card display in a view or grid, not a full editor. | [See Card](#/learn/dynamics-365-crm/application-components/forms#card-example) |

## What makers configure

### Inspect forms in the maker portal

Open [make.powerapps.com](https://make.powerapps.com) and verify your environment. Go to **Tables → Account → Forms**, or **Solutions → your solution → Tables → Account → Forms**. Use these screenshots as a reference. Do not select Create, Save or Publish during this inspection.

### Table forms and the New form menu

![Microsoft Learn Account Forms list showing nine named forms and a menu with Main, Quick View, Quick Create and Card.](../../images/part07-learn-forms-list.png)\
*Microsoft Learn maker list. **Add form** is the type menu; **Form type** is the classification of an existing row; **Status** shows whether that form is active. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-card-forms#create-a-card-form) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

**New form** offers **four types**. The screenshot's list shows **nine existing forms**: three Main, four Quick View, one Quick Create and one Card. Those counts are examples, not a limit. Compare **account card** with **Account Card form** in the image: the **Form type** column, not the name, tells you which is the Card.

### Common form properties

![Microsoft Learn form Properties pane showing the table, display name, description, max width, show image and Events tabs.](../../images/part07-learn-form-designer.png)\
*Microsoft Learn form designer. **Properties** describes the form and layout; **Events** is a separate area for configured behavior. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-and-edit-a-model-driven-form#create-and-configure-a-form) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Open an existing Main form and select the form in the designer before inspecting Properties. Not every property applies to all types or controls.

| Setting | What it controls |
|---|---|
| **Display name / Title** | The form's readable name, including in the form selector. |
| **Description** | What the form is for; useful when makers compare similar layouts. |
| **Max width** | How wide the form can grow; check the UI version and preview on different screen sizes. |
| **Show image** | Whether the table's primary image appears in the form header, when supported and available. |
| **Tabs, sections, fields and controls** | Order, grouping, layout and presentation. A control's visibility or read-only setting is not a Dataverse privilege. |
| **Events** | Configured behavior tied to supported events. Inspect existing handlers without adding or running new ones. |

The published form, not the unsaved designer preview, is what users open.

### Forms included in the app

![Microsoft Learn app designer showing a Main form, Account Card form and Account Quick Create listed above Manage forms.](../../images/part07-learn-manage-forms.png)\
*Microsoft Learn app designer. **Left:** selected Account form page. **Right:** included forms and **Manage forms**. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-and-edit-a-model-driven-form#control-which-form-is-visible-in-your-model-driven-app) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

At **Apps → model-driven app → Edit → table form page**, inspect **Manage forms** or the form inclusion pane in your designer. This example includes **three forms**: a Main, a Card and a Quick Create. It does not give the running app three Main forms. Inclusion chooses the app's components; it does not grant data access.

### Form settings: security, order and fallback

In **Tables → table → Forms**, select a Main form and open **Form settings**. Read these settings together:

![Microsoft Learn Form settings showing Security roles, Form order and Fallback forms with Specific security roles selected.](../../images/part07-learn-form-roles.png)\
*Microsoft Learn Form settings. **Left:** the three settings areas. **Right:** Everyone or Specific security roles for a Main form. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/control-access-forms#assign-a-security-role-to-a-form) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

| Setting | The question it answers |
|---|---|
| **Security roles** | Who is eligible to use this Main form? Quick Create, Quick View and Card do not take per-form role assignments. |
| **Form order** | Among eligible forms of the applicable type, which takes priority as the default? Order does not grant access. A user's form selection can be remembered. |
| **Fallback forms** | Which Main form can be used if no form is assigned to the user's roles? At least one Main form must remain available as fallback. |

![Microsoft Learn Fallback forms pane showing which Account Main forms can be used as fallback.](../../images/part07-learn-form-fallback.png)\
*Microsoft Learn fallback pane. **Enable/disable** marks fallback eligibility; it does not change record or column permissions. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/control-access-forms#set-the-fallback-form-for-a-table) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

> **Example:** Support has a specific Main form; other allowed users can use the general fallback. Test which layout opens as each intended user, then test data access separately. Hiding a field does not protect it.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart TD
    accTitle: How to reason about which Main form opens
    accDescr: Check the app's included Main forms and the user's role eligibility, then check form order or a remembered choice. If no form is assigned to the user's roles, check fallback configuration. Dataverse access is separate.
    APP["Included Main forms"] --> ROLES{"Form assigned to user's roles?"}
    ROLES -->|Yes| ORDER["Order or remembered selection"]
    ROLES -->|No| FALLBACK["Configured fallback"]
```

## What users see

### Open the same record

![Numbered Microsoft Learn Laptop Main form showing tabs, Related menu, command bar, header and body.](../../images/part07-learn-form.png)\
*Microsoft Learn Main form. **1** tabs; **2** Related menu; **3** commands; **4** header; **5** form body. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/navigation#working-with-row-views) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Casey opens **SR-001** from Open Requests and matches its reference. If more than one Main form is available, the form selector can change the layout; the request ID stays the same. A required or locked indicator describes the current UI, not every server validation or permission. Avoid editing even as a test because AutoSave can persist changes.

**Settings to recognize:** The Main form has a name, tabs and sections. In **Support Request**, the Summary section shows Request Title, Customer and State. The Timeline is a separate component on the form.

### Quick Create example

![Microsoft Learn compact Quick Create Account preview with name and contact fields.](../../images/part07-learn-quick-create.png)\
*Microsoft Learn Quick Create. **Top:** essential fields for a new row. **Bottom:** Save and Close or Cancel. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-create-forms) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

When enabled for the table and available to the app, a supported **New** action can show this panel. It is for creating a row without leaving the current work, not switching to another editor for an existing row.

**Settings to recognize:** On **New Request**, include Title and Customer and any other values needed to save a new row. Check the table's **Allow quick create** option and whether the app includes the Quick Create form. This lesson does not create a request.

### Quick View example

![Microsoft Learn settings prompt for a Quick View control showing Primary Contact and Contact Quick Form.](../../images/part07-learn-quick-view.png)\
*Microsoft Learn configuration. **Lookup** selects the related row source; **Contact** selects the form used to show that row. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-view-forms#add-a-quick-view-control-to-a-main-form) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

A populated Primary Contact lookup lets the Account Main form display selected Contact details. Those details are read-only here. To edit them, open the related record, if allowed.

**Settings to recognize:** On the request, use **Customer** as the lookup and choose the **Account Summary** Quick View from the Account table. If the lookup is empty, the Quick View has no account to show.

### Card example

![Compact Microsoft Learn Account card presenting a name, email and phone.](../../images/part07-learn-card.png)\
*Microsoft Learn Card example. **Name and contact details** make a short summary, not a full editor. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/types-forms#card) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Use cards where the control supports them. Microsoft's documented custom-card setup uses a deprecated Read-only Grid control; do not assume every current grid will render a Card form.

**Settings to recognize:** A **Request Summary** Card only needs the reference, state and next follow-up. Choosing a Card form does not change the view's row filter, and it does not change the Main form.

### Worked settings example

**Form metadata** is the saved form definition: its type, fields, layout and components. Which forms are included, which roles are eligible, and which form has priority or fallback are separate from the values on SR-001.

| Where to inspect | Example setting | Why it matters |
|---|---|---|
| **Form designer → Properties** | Display Name: **Support Request**; Description: "Main form for handling requests"; select a suitable maximum width and preview at different sizes. | Labels the layout, not the table or record. |
| **App designer → Manage forms** | Include **Support Request**, **General Request** and **New Request** where supported. | Decides which forms the app can use; New Request isn't a second Main form. |
| **Form settings → Security roles and Form order** | Make Support Request eligible for the support role and put it ahead of General Request. | Shows the intended layout to an eligible user; order does not grant data access and a remembered selection may matter. |
| **Form settings → Fallback forms** | Keep General Request as a fallback Main form. | Gives other permitted users a Main form when no role-specific form applies. Verify as each intended user. |

## Questions and answers

#### Why does Account show more than four forms?

Four describes types. A table can have several named forms of any supported type.

#### Should form order be used to prevent access?

No. Order sets priority, not security. Check Main form eligibility and actual Dataverse permissions separately.

## References

- [Four form types and examples](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/types-forms)
- [Create or edit forms and see common form properties](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-and-edit-forms#form-properties)
- [Select forms to include in a model-driven app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-and-edit-a-model-driven-form#control-which-form-is-visible-in-your-model-driven-app)
- [Security roles, form order and fallback forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/control-access-forms)
