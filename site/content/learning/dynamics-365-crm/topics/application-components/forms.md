---
title: Forms
summary: "Compare the four form types, see how to lay out fields and subgrids, and understand which Main form opens."
updated: "2026-12-03"
---

## What it is

**A view helps you find records. A form lets you work with one.** Casey finds **SR-001** in the [Open Requests view](#/learn/dynamics-365-crm/application-components/views#find-the-request), then opens that row on its [Main form](#/learn/dynamics-365-crm/application-components/forms#open-the-same-record). Both screens use the same Dataverse record.

Start with the type comparison below, or jump to [form components](#/learn/dynamics-365-crm/application-components/forms#form-components), [layout and formatting](#/learn/dynamics-365-crm/application-components/forms#layout-and-formatting), or the [subgrid walkthrough](#/learn/dynamics-365-crm/application-components/forms#subgrid-on-a-form). Use the expand icon to zoom in on a screenshot, or select **Read the labels** beneath it.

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

```screenshot-callouts
image: ../../images/part07-learn-forms-list.png
title: Find and classify forms
caption: Microsoft Learn maker screenshot. Existing forms are listed for the Account table.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-card-forms#create-a-card-form
callouts:
  - y: 23
    title: Add form / Form settings
    detail: Add form opens the type menu. Form settings controls form selection.
  - y: 154
    title: Four form types
    detail: Choose a type based on how the app will use the layout.
  - y: 216
    title: Form type and status
    detail: Form type classifies the layout. Status shows whether it is active.
  - y: 340
    title: Name is not the type
    detail: Account Card form is a Card. The nearby account card is a Quick View.
```

**New form** offers **four types**. The screenshot's list shows **nine existing forms**: three Main, four Quick View, one Quick Create and one Card. Those counts are examples, not a limit. Compare **account card** with **Account Card form** in the image: the **Form type** column, not the name, tells you which is the Card.

### Common form properties

Open an existing Main form in the designer. Use **Tree view** to select the whole form, a tab, a section, or a control. The **Properties** pane follows what you select: form settings are different from field settings.

```screenshot-callouts
image: ../../images/part07-learn-form-designer.png
title: Main form Properties
caption: Microsoft Learn maker screenshot. The whole Account Main form is selected, not an individual field.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-and-edit-a-model-driven-form#create-and-configure-a-form
callouts:
  - y: 158
    title: Properties and Events
    detail: Properties defines the layout. Events lists configured behavior.
  - y: 292
    title: Table
    detail: Account is the table whose record this form presents.
  - y: 425
    title: Display name
    detail: Names this layout in the form selector, not the record.
  - y: 570
    title: Description
    detail: Explains this layout to other makers.
  - y: 770
    title: Max width
    detail: Caps the layout width. The value shown is an example.
  - y: 857
    title: Show image
    detail: Uses the table's primary image in the header when available.
```

| Setting | What it controls |
|---|---|
| **Display name / Title** | The form's readable name, including in the form selector. |
| **Description** | What the form is for; useful when makers compare similar layouts. |
| **Max width** | How wide the form can grow; check the UI version and preview on different screen sizes. |
| **Show image** | Whether the table's primary image appears in the form header, when supported and available. |
| **Tabs and sections** | Tabs organize the form into pages. Sections group related information within a tab. |
| **Fields and controls** | A field control displays or edits a table column. Other components, such as a timeline or subgrid, show related information. |
| **Visibility and read-only** | Hide removes a control from sight on this layout; read-only prevents editing through it. Neither is a Dataverse permission. |
| **Events** | Configured behavior tied to supported events. Inspect existing handlers without adding or running new ones. |

**Example layout:** **Summary** tab → **Request details** section → **Request Title** field control. Hiding that control does not delete the column or protect its data. A designer preview helps you check the layout; users open the **published** form.

### Form components

On a **Main** form, open **Components** in the left pane to add layout or other controls. Use **Table columns** or **Form field** to place a Dataverse column on the form. To change how an existing field works, select it and inspect **Properties → Components** for controls compatible with its column type.

```screenshot-callouts
image: ../../images/part07-learn-form-components.png
title: Components in the form designer
caption: Microsoft Learn screenshot from the Power Apps form editor. The component picker is on the left and the form preview is on the right. Available names and groups can vary.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-move-configure-or-delete-components-on-form#add-components-to-a-form
callouts:
  - y: 177
    title: Search Components
    detail: Find a control by name. Some require a compatible column.
  - y: 356
    title: Tab layouts
    detail: Tabs divide the Main form into pages with one to three columns.
  - y: 521
    title: Section layouts
    detail: Sections group fields and controls within a tab.
  - y: 675
    title: Spacer
    detail: Adds layout space without creating a Dataverse column.
  - y: 847
    title: Subgrid
    detail: Puts a list of records inside a form for one record.
  - y: 1084
    title: Display controls
    detail: Add supported content such as an embedded app or web resource.
  - y: 1307
    title: Quick View and Timeline
    detail: Preview one related row or show the record's activity history.
```

| Component | What the user sees | When to use it |
|---|---|---|
| **Header, tabs, sections, spacer** | Key details above the form, pages, groups of fields and deliberate spacing. | Keep status near the top. Group request details on Summary and history on a separate tab if needed. |
| **Fields and input controls** | A text box, number input, date picker, choice list, lookup, toggle or rich-text editor, depending on the column. | Put Request Title, Priority and Customer on the form. Changing the control doesn't change the underlying column type. |
| **Subgrid and grid controls** | An embedded list with columns and commands. Inline editing depends on the selected grid, configuration and privileges. | Show several requests on the Account form. See the [subgrid walkthrough](#/learn/dynamics-365-crm/application-components/forms#subgrid-on-a-form). |
| **Quick View** | A read-only preview of one row selected in a lookup. | Show Contoso's account details on a request without copying them. See the [Quick View example](#/learn/dynamics-365-crm/application-components/forms#quick-view-example). |
| **Form component control** | A related Main form that can be editable where supported. | Use it only when users need to edit the related row without leaving this form and have permission to do so. |
| **Timeline** | Activities, notes and posts supported and configured for that table. | Read Casey's call and follow-up history. See [Activities and timeline](#/learn/dynamics-365-crm/application-components/timeline). |
| **Display, embeds and media** | Examples include calendars, image or HTML web resources, an external website, or an embedded canvas app. | Add visual or interactive content only when the scenario, hosting and permissions support it. |
| **Specialized and custom controls** | Examples include knowledge search, AI Builder components or approved Power Apps component framework (PCF) controls. | Use only where supported and needed. Check app, table, column type, licensing and device requirements. |

This is a guide to component families, not a fixed inventory. **Header** is part of the form layout; **Related** and the command bar are built-in app surfaces, not new fields you drag into a section. A component available on a Main form may not be available on Quick Create, Quick View or Card.

### Layout and formatting

Select an element in the **Tree view** or on the form preview, then open its **Properties → Formatting**. A *layout column* is a slot on the screen. A *Dataverse column* stores a value. Moving a field from one slot to another doesn't change the table.

```screenshot-callouts
image: ../../images/part07-learn-form-tab-layout.png
title: Formatting a Main form tab
caption: Microsoft Learn screenshot from the Power Apps form editor. Summary is the selected tab. The open Layout picker shows one-, two-, and three-column options.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-and-edit-a-model-driven-form#change-the-tab-layout
railSide: right
callouts:
  - y: 328
    title: Label
    detail: The name the user sees on the tab, here Summary.
  - y: 475
    title: Name
    detail: Internal identifier used by scripts, here SUMMARY_TAB.
  - y: 559
    title: Default expansion
    detail: Starts this tab expanded when applicable.
  - y: 707
    title: Visibility
    detail: Hide changes presentation, not who can read the data.
  - y: 1042
    title: Layout columns
    detail: Choose how sections share the width of the tab.
```

| Selected element | What you can format | Example |
|---|---|---|
| **Tab** | Label, internal name, visibility and **Layout**: one to three columns. Check the width split where the designer exposes it. | Split **Summary** into request details and history. Use one column when you need the full width for a grid. |
| **Section** | Label and visibility, **Columns**: up to four slots. **Lock** protects against removal in the designer. | Use two slots for Priority and Status, or one for a full-width subgrid. |
| **Field control** | Label placement/visibility where supported, **Form field width** (how many section slots the field spans), and read-only and visibility settings. | Let a long Description span the section. Read-only restricts editing on this control, not elsewhere in the system. |
| **Subgrid or timeline** | Component-specific display settings, such as a label or record count; available options depend on the control. | Give the grid a clear label and preview its height and scrolling. |

Preview a wide and narrow screen. Check whether labels and inputs remain readable and whether the subgrid has enough room. A desktop column count doesn't guarantee the same arrangement on a phone.

### Subgrid on a form

**A subgrid is a list inside one record's form.** In this exercise, the **Account** is the record open on the form, and its **Service Requests** are the rows listed in the subgrid. This is different from a lookup, which selects a row, and from a Quick View, which previews details from one lookup-selected row.

1. In [make.powerapps.com](https://make.powerapps.com), open **Solutions → your solution → Tables → Account → Forms → Main form**.
2. Select a section on the preview or in Tree view, then choose the subgrid component under **Components → Grid**. The picker may list **Subgrid** or **Read Only Grid** depending on the designer. A one-column section gives the list more width.
3. In **Select subgrid views**, start with **Show related records** on, select **Service Request (Customer)** if that relationship exists, and pick **Open Requests** as the **Default view**. This is an example, not a change to the live environment.

![Teaching diagram for the Requests subgrid: Show related records uses the current Account; Service Request (Customer) selects the relationship; Open Requests sets the starting view.](../../images/part07-subgrid-settings-example.svg)\
*Maker-side teaching diagram using course data. It shows the three choices that determine what the app lists, not a live designer screenshot.*

| Maker setting | Effect in the running app |
|---|---|
| **Show related records + Table** | Uses the chosen relationship to limit rows to the current Account. The lookup name in parentheses helps distinguish multiple relationships to the same table. Off means the view can show rows unrelated to this Account. |
| **Default view** | Sets the starting columns, sort and filters. **Open Requests** still excludes closed requests even when their Customer is Contoso. |
| **Label / Name** | The label is the visible heading; the internal name identifies the control for scripts. Neither changes the view or relationship. |
| **Allow users to change view** | Allows switching to the available views. Where offered, choose **Show all views** or restrict switching to **Selected views**. The related-record scope still applies. |
| **Hide search box / Maximum number of rows** | Changes the grid display where supported. Neither setting grants access or limits what someone can read elsewhere. |
| **Grid control and commands** | A read-only grid may still let users open or create records if allowed. A [Power Apps grid](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/the-power-apps-grid-control) can support inline editing when configured. |

```screenshot-callouts
image: ../../images/part07-learn-subgrid.png
title: Subgrid in a running app
caption: Microsoft Learn screenshot from the Contoso School model-driven app. A Teacher record is open; the red box marks a Students subgrid. This is a separate example from the Service Request exercise above.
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

**Read-only check:** On Contoso Ltd, SR-001 should appear if it is open and the user can read it. An open request for another account should not appear. If the list is empty, check the **Customer** link, the **view filter**, and the user's access. Do not remove the relationship filter just to make rows appear. See [Related records](#/learn/dynamics-365-crm/application-components/related-records#follow-the-related-records) for the comparison with lookups and the Related menu.

### Forms included in the app

```screenshot-callouts
image: ../../images/part07-learn-manage-forms.png
title: Forms included in the app
caption: Microsoft Learn maker screenshot. Account form is selected in Pages on the left. The outlined list on the right is the app's selection, not the table's full inventory.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-and-edit-a-model-driven-form#control-which-form-is-visible-in-your-model-driven-app
railSide: right
callouts:
  - y: 295
    title: Included Main form
    detail: The list can contain a Main and other form types together.
  - y: 458
    title: Account Quick Create
    detail: This is a new-record panel, not another Main form.
  - y: 531
    title: Manage forms
    detail: Select which forms this app can use. Does not grant record access.
```

At **Apps → model-driven app → Edit → table form page**, inspect **Manage forms** or the form inclusion pane in your designer. This example includes **three forms**: a Main, a Card and a Quick Create. It does not give the running app three Main forms. Inclusion chooses the app's components; it does not grant data access.

### Form settings: security, order and fallback

In **Tables → table → Forms**, select a Main form and open **Form settings**. Read these settings together:

```screenshot-callouts
image: ../../images/part07-learn-form-roles.png
title: Main form selection settings
caption: Microsoft Learn maker screenshot. The example uses Specific security roles for a Main form. These options select layouts; they do not grant data access.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/control-access-forms#assign-a-security-role-to-a-form
callouts:
  - y: 96
    title: Security roles
    detail: Choose Everyone or specify roles for this Main form.
  - y: 139
    title: Form order
    detail: Set which eligible form takes priority.
  - y: 181
    title: Fallback forms
    detail: Choose a Main form for users with no role-matched layout.
  - y: 286
    title: Roles list
    detail: Select the roles that can use this layout. Having a role is not the same as owning the row.
```

| Setting | The question it answers |
|---|---|
| **Security roles** | Who is eligible to use this Main form? Quick Create, Quick View and Card do not take per-form role assignments. |
| **Form order** | Among eligible forms of the applicable type, which takes priority as the default? Order does not grant access. A user's form selection can be remembered. |
| **Fallback forms** | Which Main form can be used if no form is assigned to the user's roles? At least one Main form must remain available as fallback. |

```screenshot-callouts
image: ../../images/part07-learn-form-fallback.png
title: Fallback forms in the maker
caption: Microsoft Learn maker screenshot. Several Main forms can be eligible for fallback. The checkboxes shown are not recommended defaults.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/control-access-forms#set-the-fallback-form-for-a-table
callouts:
  - y: 200
    title: Keep one fallback
    detail: At least one Main form must remain available as fallback.
  - y: 307
    title: Enable as fallback
    detail: Makes this layout usable when no role-matched form applies.
  - y: 425
    title: Form access checker
    detail: Inspect a user's access to Main forms, not to the underlying data.
  - y: 642
    title: Enabled layouts
    detail: A checked row can be used as fallback. The row is a form definition.
```

> **Example:** Put **1. Support Request** ahead of **2. General Request**. Eligible support users can default to Support Request; other permitted users can use General Request. A remembered selection can change what opens next. Test the layout and data access separately.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart TD
    accTitle: Which layout opens for SR-001?
    accDescr: Check the app's included Main forms and the user's role eligibility. In this example, the order is Support Request first and General Request second. A remembered selection can override the default. If no form matches the user's roles, check the General Request fallback. Dataverse access is checked separately.
    APP["Included Main forms"] --> ROLES{"Eligible by role?"}
    ROLES -->|Yes| ORDER["Example default order:<br/>1. Support Request<br/>2. General Request"]
    ROLES -->|No| FALLBACK["Fallback: General Request"]
```

## What users see

### Open the same record

```screenshot-callouts
image: ../../images/part07-learn-form.png
title: Main form in the running app
caption: Microsoft Learn end-user screenshot of a Product record. Follow the red numbers in the original screenshot; SR-001 is our separate course example.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/navigation#working-with-row-views
callouts:
  - y: 69
    title: 3. Commands
    detail: Actions available here, such as Save and Refresh.
  - y: 103
    title: 4. Header
    detail: Shows the record name and key information above the tabs.
  - y: 139
    title: 1. Tabs and 2. Related
    detail: Tabs group the layout. Related opens lists tied to this row.
  - y: 407
    title: 5. Form body
    detail: Sections contain fields and components such as related lists.
```

In the course example, Casey matches **SR-001** after opening it from the view. If the form selector offers a second Main form, selecting it changes only the layout; the request ID stays the same. Avoid editing during inspection because AutoSave can persist changes.

**Settings to recognize:** In **Support Request**, the Summary tab shows Request Title, Customer and State in the Request details section. The Timeline is a separate component. Compare it with the [maker's Properties pane](#/learn/dynamics-365-crm/application-components/forms#common-form-properties).

### Quick Create example

```screenshot-callouts
image: ../../images/part07-learn-quick-create.png
title: Quick Create panel
caption: Microsoft Learn screenshot showing the Quick Create layout for Account, not a Main form for an existing row.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-quick-create-forms
callouts:
  - y: 33
    title: New record
    detail: This panel creates one row without leaving the current screen.
  - y: 209
    title: Required field
    detail: Account Name has an asterisk. Include inputs needed to save.
  - y: 737
    title: Grouped inputs
    detail: Sections group fields. Keep this layout shorter than the Main form.
  - y: 1164
    title: Save and Close or Cancel
    detail: Save and Close creates the row. Cancel leaves without saving.
```

When enabled for the table and available to the app, a supported **New** action can show this panel. It is for creating a row without leaving the current work, not switching to another editor for an existing row.

**Settings to recognize:** On **New Request**, include only Title, Customer and the other fields needed to save. Check the table's **Enable quick create forms** setting (wording varies) and [the app's included forms](#/learn/dynamics-365-crm/application-components/forms#forms-included-in-the-app). Quick Create has no per-form role assignment or end-user form switcher.

### Quick View example

```screenshot-callouts
image: ../../images/part07-learn-quick-view.png
title: Configure a Quick View
caption: Microsoft Learn maker screenshot. This dialog is opened when adding a Quick View control to a Main form.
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

A populated Primary Contact lookup lets the Account Main form display selected Contact details. Those details are read-only here. To edit them, open the related record, if allowed.

![Teaching illustration of a read-only Account Summary on request SR-001. The Customer lookup points to Contoso Ltd, and the panel shows Account values rather than copied Request fields.](../../images/part07-quick-view-request.svg)\
*End-user illustration using our course data. This is a teaching diagram, not a live app screenshot.*

**Settings to recognize:** On the request, use **Customer** as the lookup and choose the **Account Summary** Quick View from the Account table. An empty lookup means the Quick View has no account to show. The related data is not duplicated on the request.

### Card example

```screenshot-callouts
image: ../../images/part07-learn-card.png
title: Card layout for a user
caption: Microsoft Learn end-user example. The Account card is a compact summary, not a full record editor.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/types-forms#card
callouts:
  - y: 100
    title: Record name
    detail: Shows which Account the card represents.
  - y: 172
    title: Summary fields
    detail: Shows just a few values, such as email and phone.
```

Use cards where the control supports them. Microsoft's documented custom-card setup uses a deprecated Read-only Grid control; do not assume every current grid will render a Card form.

```screenshot-callouts
image: ../../images/part07-learn-card-maker.png
title: Recognize legacy Card setup
caption: Microsoft Learn maker screenshot of a classic view configuration. Use this to recognize an existing setup, not as the default design for a new app.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-card-forms#add-a-card-form-to-a-view
callouts:
  - y: 205
    title: Legacy Read Only Grid
    detail: The selected control is not the default modern grid.
  - y: 387
    title: Card Form property
    detail: Chooses the compact layout used for records in this view.
  - y: 415
    title: Reflow behavior
    detail: Controls whether the layout changes as the view is resized.
```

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
- [Find the Tree view, preview and Properties pane](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-overview)
- [Add components and configure tab, section, and field properties](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-move-configure-or-delete-components-on-form) · [Formatting properties](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-properties)
- [Configure a subgrid and its views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-designer-add-configure-subgrid) · [Edit a related row with the Form component](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/form-component-control)
- [Select forms to include in a model-driven app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-and-edit-a-model-driven-form#control-which-form-is-visible-in-your-model-driven-app)
- [Security roles, form order and fallback forms](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/control-access-forms)
