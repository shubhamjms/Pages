---
title: 07 - Application components
summary: "Start with Dataverse tables, then see how app screens, activities, and connections use that data."
type: chapter
level: beginner
updated: "2026-12-03"
draft: false
topics: [tables, columns, records-and-relationships, navigation, views, forms, related-records, timeline, commands, charts, dashboards, connections]
movedAnchors:
  navigation: navigation
  views-and-grids: views
  types-of-views: views#types-of-views
  system-views-and-their-jobs: views#system-views-and-their-jobs
  forms: forms
  types-of-forms: forms#types-of-forms
  related-information: related-records
  timeline: timeline
  commands-ownership-and-status: commands
  charts-and-dashboards: charts
  find-the-request: views#find-the-request
  open-the-same-record: forms#open-the-same-record
  follow-the-related-records: related-records#follow-the-related-records
  read-the-history: timeline#read-the-history
  inspect-forms-in-the-maker-portal: forms#inspect-forms-in-the-maker-portal
  table-forms-and-the-new-form-menu: forms#table-forms-and-the-new-form-menu
  forms-included-in-the-app: forms#forms-included-in-the-app
  quick-create-example: forms#quick-create-example
  quick-view-example: forms#quick-view-example
  card-example: forms#card-example
  inspect-views-in-the-maker-portal: views#inspect-views-in-the-maker-portal
  table-views-and-the-view-type-column: views#table-views-and-the-view-type-column
  what-opens-in-the-view-designer: views#what-opens-in-the-view-designer
  the-view-selector-in-the-running-app: views#the-view-selector-in-the-running-app
legacyAnchors:
  start-here-7: start-here
  step-1-recognize-the-application-components: navigation
  step-2-open-the-correct-app-and-find-the-relevant-page: navigation
  step-3-inspect-a-view-and-its-grid: find-the-request
  step-4-open-the-same-record-on-its-form: open-the-same-record
  step-5-inspect-lookups-and-related-record-experiences: follow-the-related-records
  step-6-read-activities-notes-and-the-timeline: read-the-history
  step-7-understand-commands-ownership-and-status-before-acting: commands-ownership-and-status
  step-8-complete-the-application-component-observation-log: observation-log
  official-references-for-this-part-7: official-references-for-this-part
---

## Start here

### What you'll cover

Start with **Tables**. Select the corresponding **Open lesson** link to read about any component.

| Component | What the lesson answers | Open lesson |
|---|---|---|
| **Tables and table types** | Where does data live? What do the table types, metadata and properties control? | [Open Tables](#/learn/dynamics-365-crm/application-components/tables) |
| **Columns** | What does each column store? How do its type, format and behavior change what users see? | [Open Columns](#/learn/dynamics-365-crm/application-components/columns) |
| **Records and relationships** | How can I identify a row, link it to another row and understand what happens to related records? | [Open Records and relationships](#/learn/dynamics-365-crm/application-components/records-and-relationships) |
| **Navigation** | Where do I go? How do areas, groups and pages fit together? | [Open Navigation](#/learn/dynamics-365-crm/application-components/navigation) |
| **Views and grids** | Which rows appear? How do Personal, Public and System views, filters, and defaults work? | [Open Views and grids](#/learn/dynamics-365-crm/application-components/views) |
| **Forms** | How do I work with one row? What do layout, fields and subgrids control? Which form opens for each user? | [Open Forms](#/learn/dynamics-365-crm/application-components/forms) |
| **Related records** | How do a lookup, a Quick View, a subgrid and the Related menu use the same relationship? | [Open Related records](#/learn/dynamics-365-crm/application-components/related-records) |
| **Activities and timeline** | How do Regarding, filters and maker settings affect what appears? What's the difference between a completed call and a resolved request? | [Open Activities and timeline](#/learn/dynamics-365-crm/application-components/timeline) |
| **Commands and record state** | Which records will a command act on? What do Owner, Status and Status Reason tell me? | [Open Commands and record state](#/learn/dynamics-365-crm/application-components/commands) |
| **Charts** | Which view supplies the rows, what does the chart measure, and how can I drill down? | [Open Charts](#/learn/dynamics-365-crm/application-components/charts) |
| **Dashboards** | How do chart and list tiles get their data, and why might their counts differ? | [Open Dashboards](#/learn/dynamics-365-crm/application-components/dashboards) |
| **Connections** | How does a Dataverse record connection differ from a connector, a service connection, or a connection reference? | [Open Connections](#/learn/dynamics-365-crm/application-components/connections) |

**Also introduced:** [solutions, security, rules, processes, workflows, plug-ins, custom operations and other developer extensions](./07-application-components.md#covered-in-later-parts). Part 07 explains how to recognize them and when they matter; the later parts teach the builds.

> **Learning mode:** Compare the images without editing an environment. Only inspect an approved environment and synthetic records if you have permission. Save, Publish, record changes and communications are outside this tour.

## Example - follow one request

Casey opens Northstar's support app, finds **SR-001** for **Contoso Ltd**, and checks the **Alex Taylor** call on the timeline. At **Day 5, 09:15**, the call is complete, but **SR-001 is still In progress**. Casey needs the non-sensitive error details by **Day 5, 11:00**.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: From the request table to the app and its history
    accDescr: Service Request holds SR-001. A view lists the row and a form opens that same row. Its timeline can show linked activities.
    TABLE["Service Request table"] --> GRID["Open Requests view"]
    GRID --> FORM["SR-001 form"]
    FORM --> HISTORY["Linked call on the timeline"]
```

### Observation log

| Check | Fictional observation |
|---|---|
| App and target | Northstar learning environment; Northstar support app; Requests page |
| View and grid | Open Requests; Request, Customer, State; search locates SR-001 |
| Same record | SR-001 appears in the list and on its form |
| Related record | Customer lookup points to Contoso Ltd |
| History | Casey spoke to Alex at 09:15; call complete, follow-up due at 11:00 |
| Owner, state and actions | Casey owns SR-001; In progress; Assign would change ownership and is outside this inspection |

Missing core app or record access stays **Blocked**. A missing optional timeline or subgrid is an observation, not a reason to customize the app. Do not edit values even to try them: AutoSave can persist changes. With separate approval for a synthetic record exercise, reopen it to verify what saved.

## Covered in later parts

Use these definitions when you spot an unfamiliar component. No coding, registration or deployment is needed for Part 07.

| Component | What it is and when it helps | Continue in |
|---|---|---|
| **Solution and publisher** | A solution packages components; its publisher supplies the prefix for many new technical names. Use a solution to keep the request app's customizations together. | [08 - Solutions](./08-solutions-and-customization-foundations.md) |
| **Data model** | The tables, columns and relationships a process needs. Use it to decide how a request refers to a customer without copying the customer data. | [09 - Data modeling](./09-dataverse-data-modeling.md) |
| **App configuration** | Chooses and publishes components for a specific app. Use it to make Open Requests available to the support team. | [10 - App configuration](./10-model-driven-application-configuration.md) |
| **Security role and data access** | Roles grant privileges; ownership, teams, sharing and column security affect what a person can actually access. Use them to control data, not just hide fields. | [11 - Security](./11-security-and-administration.md) |
| **Business rule** | Configured logic that applies a condition and action in its supported scope. Use it for supported validation or form behavior. | [12 - Business rules](./12-business-rules-and-validation.md) |
| **Business process flow** | A stage bar that guides people through work. Use it to show what to collect during Triage; the stage bar does not replace automation. | [13 - Business process flows](./13-business-process-flows.md) |
| **Power Automate cloud flow** | A trigger followed by actions. Use it to send an approved notification after a qualifying update. | [14 - Cloud flows](./14-power-automate-cloud-flows.md) |
| **Programming foundations** | The language, tooling and debugging basics behind extensions. Learn these before writing form or server code. | [15 - Programming](./16-programming-foundations.md) |
| **JavaScript and web resources** | A web resource can store a script used by an app. Use client-side script for a form interaction that standard configuration cannot express. | [16 - Client-side customization](./17-client-side-customization.md) |
| **Plug-in** | Server-side code registered for a Dataverse operation. Use it when approved logic must run at a particular point in a save or other operation. | [17 - Plug-ins](./18-plug-ins-and-server-side-logic.md) |
| **Custom API** | A named operation with defined inputs and outputs, which a plug-in can implement. Use it to expose a supported business operation to multiple callers. | [18 - Custom APIs](./20-custom-apis-and-business-operations.md) |
| **Integration** | An app or service exchanges data through a supported API or connector. Use it when an approved external system needs request data. | [19 - Dataverse APIs and integration](./21-dataverse-apis-and-external-integration.md) |
| **PCF control** | A reusable coded UI component. Use it when standard controls cannot present or interact with a value as needed. | [20 - PCF components](./22-pcf-components.md) |
| **Custom page** | A page built with canvas capabilities inside a model-driven app. Use it for a focused task, such as a guided request review. | [21 - Canvas apps and custom pages](./23-canvas-apps-and-custom-pages.md) |

### Recognize classic workflow components

- **[Classic Dataverse workflow](./15-classic-workflows.md):** a background or real-time process defined in the classic designer. You might find one that creates a follow-up when a row changes. It is not a business process flow.
- **[Custom Workflow Activity](./19-custom-workflow-activities.md):** a reusable coded step called from a classic process. For example, a workflow can call a step that formats a follow-up note. It does not run on its own.
- **Custom Process Action:** a named Dataverse operation defined in the classic workflow designer. Existing callers might invoke an operation such as *Escalate request*. This differs from a Custom API even when callers use both as named operations.

Compare these with [cloud flows](./14-power-automate-cloud-flows.md), [server-side plug-ins](./18-plug-ins-and-server-side-logic.md) and [Custom APIs](./20-custom-apis-and-business-operations.md). [Microsoft Learn: Compare Custom Process Actions and Custom APIs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-actions).

## Questions and answers

### Finding information

#### Is a view the same as a grid?

No. The view defines the list; the grid shows it.

#### Does opening the form create another copy?

No. It opens the same stored record.

#### Does an empty grid prove the records were deleted?

No. Check the environment, selected view, temporary filters, available data and access.

#### How do a quick view and subgrid differ?

A quick view shows details from one related row. A subgrid shows a list.

#### Why does Account show more than four forms?

Four describes types, not the number of named forms on a table.

#### Why is the Lookup view missing from the view selector?

It is a layout for the record picker, not an ordinary list choice.

#### Can a chart replace checking the original record?

No. It summarizes a set of records. Open the source row before acting.

### Understanding actions and access

#### Does a completed call resolve the request?

No. The call is complete; the Wi-Fi request remains open.

#### Is deactivating a record the same as deleting it?

No. Deactivation changes its state. Deletion removes it.

#### Is the owner the only person who can read the record?

Not necessarily. Roles, team access and sharing also matter.

#### Does hiding a field on the form protect its data?

No. Form visibility is presentation, not security.

#### Is it safe to edit a field if I never press Save?

No. AutoSave may persist a change.

## Official references for this part

**Microsoft Learn:** **Components** - [Model-driven app glossary](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-glossary).

**Microsoft Learn:** **Find your way around** - [Basic navigation](https://learn.microsoft.com/en-us/power-apps/user/navigation).

**Microsoft Learn:** **Read the grid and views** - [View categories and system views](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-views#types-of-views).

**Microsoft Learn:** **Inspect forms** - [Four form types](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/types-forms).

**Microsoft Learn:** **Follow related records** - [Dataverse relationships and lookups](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships).

**Microsoft Learn:** **Read history** - [Timeline overview for users](https://learn.microsoft.com/en-us/power-apps/user/add-activities).

**Microsoft Learn:** **Check before editing** - [How AutoSave works](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/manage-auto-save#how-autosave-works).

**Microsoft Learn:** **Understand access** - [Dataverse roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).
