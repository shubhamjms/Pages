---
title: Tables and table types
summary: "Compare the four Dataverse table types, find a table in a solution, and learn what its metadata and checkboxes control."
updated: "2026-12-03"
---

## What it is

**A table stores or exposes one kind of information.** Its columns define the information you can capture; each row represents a single item. A form and a view can both show the same row.

**On this page:** [table types](#/learn/dynamics-365-crm/application-components/tables#table-types-and-when-to-use-them), [what a table contains](#/learn/dynamics-365-crm/application-components/tables#what-a-table-contains), [metadata](#/learn/dynamics-365-crm/application-components/tables#what-is-table-metadata), [find a table in a solution](#/learn/dynamics-365-crm/application-components/tables#find-a-table-in-your-solution), and [common properties and checkboxes](#/learn/dynamics-365-crm/application-components/tables#common-table-properties-and-checkboxes).

### Built-in versus custom

**Built-in** explains where a table came from. Account and Contact already exist in Dataverse. **Custom** means someone defined a table for a requirement, such as Service Request. Before creating a table, check whether you can reuse an existing one.

### Table types and when to use them

| Type | When to use it | Details |
|---|---|---|
| **Standard** | Store ordinary business records in Dataverse. Start here for most business data. | [See Standard](#/learn/dynamics-365-crm/application-components/tables#standard-table) |
| **Activity** | Represent a piece of work with its own status, time and participants where applicable. | [See Activity](#/learn/dynamics-365-crm/application-components/tables#activity-table) |
| **Virtual** | Present data from another system without copying its rows into Dataverse. | [See Virtual](#/learn/dynamics-365-crm/application-components/tables#virtual-table) |
| **Elastic** | Store very large or high-throughput datasets when the available features fit. | [See Elastic](#/learn/dynamics-365-crm/application-components/tables#elastic-table) |

These are different questions. **Phone Call is built in and is an Activity table. Service Request can be custom and Standard.**

Use the expand icon to zoom in on a settings screenshot, or select **Read the labels** below it for the same explanations in text.

#### Standard table

![Microsoft Learn Products page showing a list of table records with a view name and columns.](../../images/part07-learn-list.png)\
*Microsoft Learn list anatomy. **Active Products** is a view, **Laptop** is a row, and **Name** is a column. The grid doesn't identify the storage type. See the [Account table's Standard label in the solution](#/learn/dynamics-365-crm/application-components/tables#find-a-table-in-your-solution). Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/navigation#working-with-list-views) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Use Standard for everyday data such as customers and requests. The rows live in Dataverse, and makers can configure the supported columns, relationships, rules, forms and views. **In our app:** SR-001 belongs in Service Request; a separate call about it belongs in Phone Call.

```screenshot-callouts
image: ../../images/part07-maker-standard-properties.png
title: Standard table properties
caption: Power Apps training capture. The first two checkbox rows are labeled left and right. Duplicate detection is on in this example; Track changes is off.
callouts:
  - y: 146
    title: Table type
    detail: Stores business rows in Dataverse.
  - y: 216
    title: Record ownership
    detail: Each row has a user or team owner.
  - y: 514
    title: Duplicate detection / Audit
    detail: "Left: flag possible duplicates. Right: log eligible changes."
  - y: 546
    title: Track changes / Quick Create
    detail: "Left: sync changes. Right: use a published Quick Create form."
  - y: 578
    title: Provide custom help
    detail: "Left: links to a help URL."
  - y: 598
    title: Enable long term retention
    detail: "Right: lets retention policies apply to eligible rows."
```

```screenshot-callouts
image: ../../images/part07-maker-standard-primary.png
title: Primary column metadata
caption: Power Apps training capture. The Primary column tab is selected.
callouts:
  - y: 199
    title: Readable name
    detail: Request Title labels a row. It is not the unique row ID.
  - y: 428
    title: Schema name
    detail: The publisher prefix and technical column name.
  - y: 505
    title: Column requirement
    detail: Business required is not a rule for every API or import.
  - y: 583
    title: Maximum character count
    detail: 850 is this column's limit, not a universal maximum.
```

These panes were captured while setting up **P07 Lab Service Request**, an empty Standard training table. The SR-001 record and the additional columns in the worked example below are illustrative.

**Teaching diagram: Standard settings for Service Request**

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Standard Service Request table settings
    accDescr: The example uses a Standard table with user or team ownership. Request Title is its readable primary name. SR-001 is a row, not a setting.
    TYPE["Type: Standard"] --> NAME["Primary name: Request Title"]
    TYPE --> OWNER["Ownership: user or team"]
    TYPE --> DATA["Dataverse row: SR-001"]
```

| What to inspect | Example value or decision |
|---|---|
| **Table metadata** | Display name: **Service Request**. Example schema name: `learn_ServiceRequest`. Type and ownership are table settings. |
| **Column definitions** | **Request Title** is text and used as the primary name; **Priority** is a Choice; **Customer** is an Account lookup. Dataverse gives the row its own ID. |
| **Feature options** | Allow related activities for support history. Enable notes and attachments only if the app needs them. These options don't add a timeline control or grant record access. |

In the maker portal, inspect [the common table properties](#/learn/dynamics-365-crm/application-components/tables#common-table-properties-and-checkboxes). The **Account** example in the solution screenshot shows the real **Type: Standard** label.

#### Activity table

![Microsoft Learn Account form with a timeline showing Phone Call, Task and Appointment activity records.](../../images/part07-learn-timeline.png)\
*Microsoft Learn activity examples. The **timeline** shows several kinds of activity on one form. Those items are separate records, not columns on the Account table. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/user/add-activities) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Use Activity for time-based work such as phone calls, tasks, appointments or emails. Activity tables share common fields such as **Subject** and can have their own status and participants. Activity rows are user- or team-owned, not organization-owned. An activity can point **Regarding** to a different supported row, such as SR-001. [Read Activities and timeline](#/learn/dynamics-365-crm/application-components/timeline).

```screenshot-callouts
image: ../../images/part07-maker-activity-properties.png
title: Activity table properties
caption: Power Apps training capture. This example was not saved.
callouts:
  - y: 192
    title: Primary column
    detail: Selecting Activity sets the primary column to Subject.
  - y: 243
    title: Display in Activity menus
    detail: Lets this activity type appear in supported activity menus.
  - y: 308
    title: Fixed ownership
    detail: Activity records are owned by a user or team.
```

**Teaching diagram: Activity settings for a hypothetical Site Visit**

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Custom Site Visit activity settings
    accDescr: A custom Activity uses Subject as its primary name and is user or team owned. Display in Activity menus depends on the creation setting. Regarding is a link set on the activity row.
    TYPE["Type: Activity"] --> SUBJECT["Primary name: Subject"]
    TYPE --> OWNER["Ownership: user or team"]
    TYPE --> MENU["Display in Activity menus"]
```

| What to inspect | Example value or decision |
|---|---|
| **Table metadata** | **Type: Activity** (`IsActivity`). The primary name is **Subject**. Common activity columns and permissions are inherited; ownership is user/team, not organization. |
| **Creation setting** | Under **New table → Set advanced properties → Advanced options**, selecting **Activity** exposes **Display in Activity menus** for a custom activity. Decide whether staff should create Site Visit from a supported activity menu. Microsoft documents this choice as fixed after creation. |
| **Row values** | **Subject: Office Wi-Fi follow-up**, **Regarding: SR-001**, and a due time are values on an activity row. They do not change the Service Request table type or close the request. |

The timeline screenshot shows **activity records in the app**; the maker capture shows the **table definition**. See [Activity table settings](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-entities#activity-tables) and [the metadata behind a custom activity](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-activities). Keep the built-in Phone Call for Casey's call; Site Visit only illustrates a different requirement.

#### Virtual table

![Microsoft Learn virtual table diagram linking the external data source to Dataverse through connection components.](../../images/part07-learn-virtual-table.png)\
*Microsoft Learn virtual table diagram. **Left:** the external data source. **Middle:** provider and connection components. **Right:** Dataverse exposes the table to the app. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-virtual-tables-using-connectors#overview) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Use Virtual when another system remains the source of truth. A Northstar app could show equipment descriptions kept in an external catalog without importing a second copy of its rows. Check the data provider, supported operations and access model. A row looking like a normal Dataverse row does not mean every feature or write is supported.

```screenshot-callouts
image: ../../images/part07-maker-virtual-properties.png
title: Virtual table properties
caption: Power Apps training capture. No external source was connected and this example was not saved.
callouts:
  - y: 146
    title: Table type
    detail: Virtual presents rows that stay in an external source.
  - y: 216
    title: Data source
    detail: None is selected, so there is no connection in this draft.
  - y: 285
    title: Fixed ownership
    detail: Organization is selected and locked in this pane.
  - y: 585
    title: Unavailable options
    detail: Audit and duplicate detection are greyed out here.
```

**Teaching diagram: Virtual settings for Equipment Catalog**

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Virtual Equipment Catalog mapping
    accDescr: The external Equipment Catalog is reached through the provider and connection. The Dataverse definition exposes an Equipment Name label and maps a stable external row identifier. The source keeps the rows.
    SOURCE["External Equipment Catalog"] --> PROVIDER["Data provider and connection"]
    PROVIDER --> TABLE["Virtual table: key and column mapping"]
```

| What to inspect | Example value or decision |
|---|---|
| **Table metadata** | **Type: Virtual**. Dataverse has a table definition with display/schema names and column mappings; the catalog rows still live in the source system. |
| **Provider and source** | Open the **New table from external data** path to recognize the connection/source choices. Choose a supported provider and the approved external table when actually building it. The exact fields depend on the provider. |
| **Column mapping and identity** | A supported **Equipment Name** text field can display the readable name. Confirm which stable source key the provider maps to the row ID; identical names must not be used as keys. |
| **Allowed operations** | Start by checking read access in this catalog example. Verify write support, source permissions and Dataverse behavior separately; native table options do not all carry over. |

The local capture shows the **type and source selection**, not a completed mapping. See the [Microsoft Learn mapping screenshot](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-virtual-tables-using-connectors#configure-table-and-column-names-optional) for how **External column**, **Display name**, **Schema name**, **Primary field** and **Primary key** appear in the external-data wizard.

#### Elastic table

![Microsoft Learn expanded table Type menu showing Standard, Activity, Virtual and Elastic.](../../images/part07-learn-table-type.png)\
*Microsoft Learn Advanced options. **Schema name** shows a publisher prefix; **Type** shows the four choices. This image highlights Elastic, not the suggested type for our request app. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-elastic-tables#create-an-elastic-table) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Use Elastic for a workload such as high-volume device readings. The data is stored in Dataverse using elastic storage, unlike Virtual, which presents external rows. Check the feature support table before choosing it; relationships and transaction behavior can differ from Standard. **A modest request list is not a reason to choose Elastic.**

```screenshot-callouts
image: ../../images/part07-maker-elastic-properties.png
title: Elastic table properties
caption: Power Apps training capture. This is the New table pane.
callouts:
  - y: 146
    title: Table type
    detail: Elastic stores high-volume rows in Dataverse.
  - y: 215
    title: Record ownership
    detail: User or team is selected in this example.
  - y: 514
    title: Unavailable options
    detail: Duplicate detection and Quick Create are greyed out here.
  - y: 732
    title: Activity association
    detail: Creating a new activity is not available in this pane.
```

```screenshot-callouts
image: ../../images/part07-maker-elastic-columns.png
title: Elastic column metadata
caption: Power Apps training capture. P07 Lab Device Reading → Columns shows definitions, not device readings.
callouts:
  - y: 37
    title: Definitions, not records
    detail: Name and Data type describe each column.
  - y: 646
    title: Partition Id
    detail: PartitionId is text. It groups rows into partitions.
  - y: 734
    title: Time to live
    detail: TTLInSeconds is a whole number. It controls row expiry.
```

**Teaching diagram: Elastic settings for Device Readings**

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: Elastic Device Readings settings
    accDescr: The table Type is Elastic. Its system-defined Partition Id and Time to live are columns; values on a reading row determine its partition and whether it expires.
    TYPE["Table setting: Type = Elastic"] --> PART["Row column: Partition Id"]
    TYPE --> TTL["Row column: Time to live"]
```

| What to inspect | Example value or decision |
|---|---|
| **Table metadata** | **Type: Elastic** in the real Advanced options screenshot. The schema includes system-defined **Partition Id** (`partitionid`) and **Time to live** (`ttlinseconds`) columns. |
| **Partition Id value** | For readings queried by device, a stable device ID such as `DEV-042` is one candidate. Validate distribution and query patterns. With custom partitions, use the row ID **and** partition value to identify the row. |
| **Time to live value** | An optional number of seconds before a row expires and is deleted, not the table's auditing checkbox. Leave it unset if no expiry has been approved. Do not copy an illustrative value into live data. |
| **Feature check** | Verify relationship support and retention needs for this workload. Elastic doesn't support multi-record transactions; don't assume Standard behavior. |

See [Elastic partitioning](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/elastic-tables#partitioning-and-horizontal-scaling) and [Time to live](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/elastic-tables#expire-data-by-using-time-to-live-ttl). The two values above are set **on rows**, not in the Type picker.

### What a table contains

A table page brings these parts together. Not every table or solution shows every item.

| Area | What it contains |
|---|---|
| **Data** | The actual rows and their values, such as Request SR-001 with Priority High. |
| **Schema** | Columns and their types, relationships and keys. These define the shape, links and identity of the data. |
| **Data experiences** | Forms, views, charts and dashboards associated with the table. These present data; they aren't additional copies of it. |
| **Customizations** | Supported options such as business rules and commands. These change behavior or presentation, not table identity. |
| **Table properties** | Names, type, ownership and feature settings, such as whether the table supports activities. |

### What is table metadata

**Metadata is the definition and settings of the table, not the rows.** For example, *Priority is a Choice column on Service Request* is metadata. *SR-001 has Priority High* is data.

In Power Apps, open **Tables → New table → Set advanced properties** to see the **Properties** tab. For an existing table, open its **Properties** or **Settings** pane.

```screenshot-callouts
image: ../../images/part07-learn-new-table.png
title: Table metadata in Properties
caption: Microsoft Learn screenshot of the Power Apps New table pane. The settings define the table; there are no record values on this screen.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal#set-advanced-properties
callouts:
  - y: 215
    title: Properties / Primary column
    detail: Properties defines the table. Primary column sets the row label.
  - y: 329
    title: Display name
    detail: The singular table label people see, such as Service Request.
  - y: 459
    title: Plural name
    detail: The name used for lists, such as Service Requests.
  - y: 615
    title: Description
    detail: Tells other makers what the table is for.
  - y: 714
    title: Enable attachments
    detail: Allows notes and files on records. It adds no files by itself.
  - y: 778
    title: Advanced options
    detail: Shows the schema name, table type, and record ownership.
```

Dataverse and its tools use metadata to identify the table, interpret values, expose supported features and understand links to other tables. The maker sees it through Properties, Columns, Keys and Relationships. An integration can read definitions to discover technical names instead of guessing them from labels. [Microsoft Learn: Table definitions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/entity-metadata).

**The checkboxes under More settings are also table metadata.** For example, **Track changes** configures the whole table for sync. Editing the Priority value on SR-001 only changes one row. [See the labeled checkbox guide](#/learn/dynamics-365-crm/application-components/tables#checkbox-reference).

## What users see

App users usually encounter a table through a named page such as Products, Accounts or Requests. The grid doesn't show the table's storage type or ownership model. Inspect the maker definition rather than guessing from the app.

## What makers configure

### Find a table in your solution

1. In [make.powerapps.com](https://make.powerapps.com), select the approved environment. Open **Solutions** and choose the project solution.
2. In the solution's **Objects** pane, select or expand **Tables**. Select the table, such as **Account**, or search for it within the solution.
3. Check the breadcrumb for the **solution name → Tables → table name**. The table hub shows **Table properties**, **Schema**, **Data experiences** and **Customizations**. Use **Settings** or the properties gear to inspect the existing table.

![Microsoft Learn solution Objects pane with Tables expanded and Account selected; the Account hub shows Type Standard, Schema, Data experiences and Customizations.](../../images/part07-learn-solution-table.png)\
*Microsoft Learn solution screen. **Left:** Tables in the current solution. **Top:** solution breadcrumb. **Table properties:** Account is identified as Standard. **Schema:** Columns, Relationships and Keys. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution#add-an-existing-object-to-a-solution) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

**Can't find it?** The solution list shows included objects, not every table in the environment. Compare with the portal's top-level **Tables** list. If the table exists there but not in the project solution, it may not be included. If just a form or column is missing, the solution may include only selected table components. Do not create a second table or use **Add existing** during this read-only exercise.

### Common table properties and checkboxes

For a new table, find **Tables → New table → Set advanced properties → Advanced options**. For an existing table, open it and inspect **Settings → More settings** or **Advanced options**, depending on the designer. The location, wording and availability can differ by table type, solution and permissions. This is a reference, not a list of options to enable.

For the fields shown when creating a table, see the [labeled Properties screenshot](#/learn/dynamics-365-crm/application-components/tables#what-is-table-metadata).

![Microsoft Learn Edit table pane on an existing solution table with display names, a locked technical name, Enable attachments and More settings.](../../images/part07-learn-edit-table.png)\
*Microsoft Learn Edit table example. **Locked Name:** existing technical name. **Enable attachments:** notes and files. **More settings:** additional table options. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/edit-entities#edit-table-properties-using-power-apps) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

#### Basic and advanced properties

| Setting | What to look for |
|---|---|
| **Display and plural names** | The names people see, such as Service Request and Service Requests. |
| **Description** | The purpose and intended use of the table, for other makers. |
| **Schema name and logical name** | Separate technical names from the display label. The schema name includes the publisher prefix for a custom table and cannot be changed after creation. Verify the actual logical name before using it. |
| **Primary column** | The readable row label, such as Request Title. It is not the unique row ID. |
| **Type and record ownership** | Inspect them separately. Common ownership choices include user/team and organization where supported. Ownership affects how privileges apply; it does not grant access by itself. Verify type and ownership before saving. |
| **Table image, color and primary image** | Icon and color affect presentation where supported. A primary image is an image column on a row, not the table icon. |

#### Checkbox reference

Expand **More settings** (or **Advanced options** in the New table pane) to inspect these settings. The [real Standard table capture](#/learn/dynamics-365-crm/application-components/tables#standard-table) shows the **For this table** group. The teaching diagrams below group the options by purpose, not by their exact position in the maker pane. Empty boxes are illustrations, not default or recommended settings. **Enable attachments** is shown separately on the main [Properties tab](#/learn/dynamics-365-crm/application-components/tables#what-is-table-metadata).

![Teaching diagram: six checkboxes for duplicate detection, auditing, change tracking, Quick Create, custom help, and long-term retention, with arrows to their effects.](../../images/part07-checkbox-table-settings.svg)\
*Table behavior: compare duplicate detection, auditing, and change tracking. The text reference below explains when to use each setting.*

![Teaching diagram: six checkboxes for connections, search, offline use, queues, access teams, and feedback, with arrows to their effects.](../../images/part07-checkbox-row-settings.svg)\
*Record capabilities: these settings make features available to rows; they do not grant access or set up an app for you.*

![Teaching diagram: six feature settings for activities, SharePoint, OneNote, mail merge, contact email, and business process flows, with arrows to their effects.](../../images/part07-checkbox-related-settings.svg)\
*Related experiences: some options need additional setup or only appear for certain tables or designers. See the text reference for the prerequisites.*

| Checkbox or feature label | What enabling it does | What to check first |
|---|---|---|
| **Enable attachments (including notes and files)** | Allows supported notes and files on records. | Different from a File column; check file handling and retention. |
| **Creating a new activity** | Allows activities to be associated with these records. | Does not turn this table into an Activity table or add a timeline control. |
| **Leverage quick-create form if available** | Lets supported New actions use a published Quick Create form. | The form and app must support it; enabling the checkbox doesn't design a form. |
| **Appear in search results** | Allows rows to participate in supported app search. | Indexing, app configuration and permissions still matter. |
| **Can be taken offline** | Makes the table eligible for supported offline experiences. | Verify offline profile, app support and which rows should be available offline. |
| **Can have connections** | Enables Dataverse record connections for informal associations. | Not a connector, sign-in or flow connection reference. |
| **Can be added to a queue** | Lets work be placed in queues where supported. | Does not automatically route a row or grant access to it. |
| **Have an access team** | Allows team templates to be used for record-level access. | Decide how individual rows will be shared; it is not the same as an owner team. |
| **Can be linked to feedback** | Allows supported feedback or ratings on rows. | The app still needs an appropriate way to collect and display feedback. |
| **Audit changes to its data** | Captures eligible changes when auditing is enabled. | Check environment, table and relevant column audit settings. This is not the timeline or change tracking. |
| **Track changes** | Lets integrations request what changed since a prior sync. | This is for synchronization, not audit history. Microsoft documents that it can't be turned off after enabling it. |
| **Apply duplicate detection rules** | Lets the table participate in configured duplicate detection. | Verify environment settings and published rules. Detection is not a unique key. |
| **Enable long term retention** | Makes eligible table data available to long-term retention policies. | Enabling support does not create or run a retention policy. |
| **Provide custom help** | Uses a configured help URL where supported. | Verify the destination is intended for app users. |
| **Setting up SharePoint document management** | Lets supported table rows participate in SharePoint document management. | The environment integration and document permissions still need setup. |
| **Setting up OneNote integration** | Enables supported OneNote use with records. | Requires SharePoint document management to be configured. |
| **Doing a mail merge** | Enables mail merge in supported experiences. | Verify whether the client and document workflow actually use it. |
| **Can have a contact email** | Enables email-address support for records on the table. | It may add an email-format column if none exists; it does not send an email. |
| **Business process flows** *(where shown)* | Lets the table participate in supported business process flows. | The checkbox does not define, activate or grant access to a process flow. |

> **Before enabling:** some options are enable-only. Microsoft lists examples such as Activities, Notes, Connections and Queues; its change-tracking documentation also specifies a one-way change. A disabled control can reflect table type, permissions or managed properties. Review the current setting and docs rather than trying checkboxes to see what happens.

## Example

### Worked settings example

Northstar reuses **Account** for Contoso and **Contact** for Alex. **SR-001** is a row in a custom **Standard** Service Request table. Casey's **Phone Call** is a separate **Activity** row that can refer to SR-001. Continue with [Columns](#/learn/dynamics-365-crm/application-components/columns) to see what the request actually stores.

| Need | Setting to check | What it does not do |
|---|---|---|
| Show Casey's call on the request timeline | Standard Service Request supports linked activities; Phone Call has **Regarding: SR-001**; the Main form has a configured Timeline. | Completing the call does not close SR-001. |
| Show equipment held elsewhere | Compare a Virtual catalog table and its mapped source. | It does not import a second copy of every catalog row. |
| Record a high volume of device readings | Evaluate Elastic separately from the service request. | Selecting Elastic does not set expiry for individual readings. |

## Questions and answers

#### Do I need a new table for each customer request?

No. In this example you need a new row in the same Service Request table.

#### Does adding a timeline turn a Standard table into an Activity table?

No. The timeline displays related items. The table type and the form control are separate choices.

#### If I change a request's priority, did I change the table metadata?

No. You changed a value on one row. Changing the Priority column type or its available options changes the definition.

## References

- [Types of tables and ownership](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-entities)
- [New table properties and advanced options](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entities-portal#set-advanced-properties)
- [Find table objects in a solution](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-solution#add-an-existing-object-to-a-solution)
- [Options that can only be enabled](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/edit-entities#table-options-that-can-only-be-enabled) and [change tracking](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-change-tracking-synchronize-data-external-systems)
- [Virtual table considerations](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-virtual-entities#considerations-when-you-use-virtual-tables) and [elastic table feature support](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-elastic-tables#elastic-tables-feature-support)
- [Part 09 - Build a reviewed data model](#/learn/dynamics-365-crm/dataverse-data-modeling)
