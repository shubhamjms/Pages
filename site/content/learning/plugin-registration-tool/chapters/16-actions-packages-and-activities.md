---
title: 16 - Actions, packages, and activities
summary: Choose the right registration for a classic action, custom API, workflow activity, plug-in package, or data source provider.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## These are not four names for one dialog

The Register menu does not have one **Action** button that covers every extension. The word is used for four different things. Pick the row that matches the requirement before you open a dialog.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Choose among actions, activities, packages, and providers
    accDescr: A classic action or custom API is a named operation. A workflow activity is a CodeActivity used by a classic workflow. A plug-in package carries dependent assemblies. A data provider serves a virtual table.
    NEED{"What are you registering?"}
    NEED -->|"A step inside a classic workflow"| ACT["CodeActivity in an assembly. No Create step."]
    NEED -->|"A named operation callers invoke"| API["Classic action or custom API in a solution"]
    NEED -->|"A plug-in that references another assembly"| PKG["Plug-in package .nupkg"]
    NEED -->|"A virtual table provider"| DATA["Data provider registration"]
    API --> STEP["Optional plug-in step on that message"]
    PKG --> STEP2["Plug-in type, then a normal step"]
```

## Custom workflow activity

A custom workflow activity is a class that derives from `CodeActivity`. Register the assembly that contains it. The activity then appears in the tool and can be selected as a step in a classic workflow.

Do not right-click it and register a `Create` or `Update` message step. That would try to run a workflow activity as a plug-in. The classic workflow is the caller. Input and output arguments belong to the activity class, not to the plug-in step configuration boxes.

## Classic action

A classic action is a process you create in the maker or classic process designer. Its message name is the name of that process. The Plug-in Registration Tool does not create the action. After the action exists, you can register a plug-in step on its message when server code must run as part of that operation.

The step fields are the same fields as any other step: message, stage, mode, user context, and order. The action's input and output arguments are defined on the process, not in the assembly dialog.

## Custom API

A custom API is the current named-operation component. Create it in the solution, or with the registration surface your installed tool exposes, and connect it to a plug-in type. The fields are the custom API contract, not the assembly storage fields:

| Field | What it decides |
| --- | --- |
| **Unique Name** | The operation name callers use. It must be unique and stable. |
| **Name** and **Display Name** | The schema and display names of the component. |
| **Description** | What the operation does. |
| **Binding Type** | `Global`, `Entity`, or `EntityCollection`. Entity binding also needs the bound table. |
| **Bound Entity Logical Name** | Required for entity or entity-collection binding. Leave it empty for a global API. |
| **Is Function** | A function returns data and does not change it. An action can change data. |
| **Is Private** | A private API is not intended as a public operation. |
| **Allowed Custom Processing Step Type** | `None`, asynchronous only, or both synchronous and asynchronous. This controls whether other steps can run around the API. |
| **Execute Privilege Name** | Optional privilege required to call it. |
| **Plugin Type** | The class that implements the operation. The assembly must already be registered. |

Request parameters and response properties are separate child records. They are not columns on the plug-in step. If the installed tool does not show a custom-API command, create the component in the solution rather than forcing it into **Register New Step**.

```screenshot-callouts
image: ../images/prt-custom-api.png
title: Custom API in the tool
caption: Microsoft Learn example of a global custom API. Choose the binding, table, and plug-in type for the operation you are defining. Do not copy the sample names.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api
labelsExpanded: true
callouts:
  - y: 145
    title: Solution and name
    detail: Pick the solution and confirm the publisher prefix.
  - y: 246
    title: Assembly
    detail: Select the assembly you already registered.
  - y: 277
    title: Plug-in type
    detail: Pick the class that implements this operation.
  - y: 355
    title: Binding type
    detail: Global, Entity, or EntityCollection. Entity needs a table.
  - y: 464
    title: Function option
    detail: Leave unchecked for an action. Check it only for a function.
  - y: 499
    title: Request and response
    detail: Add parameters and response properties before you register.
  - y: 557
    title: Register
    detail: Check the names and binding before you save.
```

## Plug-in package

Use a package when the plug-in depends on another assembly. `pac plugin init` creates that project. Microsoft recommends `--skip-signing` for the package path. Building the project produces a `.nupkg` under the build output. That package is the file you import.

The Plug-in Registration Tool has a command to select the NuGet package and register it as a plug-in package. Do not use **Register New Assembly** and point it at one DLL from the package. The dependent assembly would be missing at runtime. The exact menu caption is confirmed in the screenshot pass. The file type is the part that must not change: import the `.nupkg`.

After the package is registered, its plug-in types can receive normal steps and images.

## Register a data provider and its data source

A data source is not a service endpoint and not a webhook. It is the configuration record used by a custom virtual-table data provider. Register the provider assembly first, then use **Register > Register New Data Provider**. That command is not on the older Register-menu screenshot in [Main window and actions](03-main-window-and-actions.md). Do not add it to that image.

Prefer an existing provider, such as the OData v4 Data Provider, before writing a custom one. A custom provider is a set of plug-ins that translate Dataverse operations to an external data source.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Register a data provider and data source
    accDescr: Register the provider assembly, create the data provider and its data source table in the Plug-in Registration Tool, then create a data source record in the app before creating the virtual table.
    DLL["Register the provider assembly"] --> PRT["Register New Data Provider"]
    PRT --> SOURCE["Create New Data Source in the same solution"]
    SOURCE --> MAP["Map each plug-in to its operation"]
    MAP --> APP["Create the data source record in the app"]
    APP --> TABLE["Create the virtual table"]
```

1. Build the provider assembly. Include a plug-in for each operation the virtual table must support.
2. Select **Register > Register New Assembly** and register those plug-in types. Retrieve and RetrieveMultiple are required for a table that can be read. Create, Update, and Delete are required only when those operations must be supported.
3. Select **Register > Register New Data Provider**.
4. Enter **Data Provider Name**.
5. Under **Solutions**, select an existing solution or **NewSolution**. If you create a solution, enter its details and save it before continuing.
6. Under **Data Source Table (Entity)**, select **Create New Data Source**. Enter its details. The data source must belong to the same solution. This table holds configuration that Dataverse passes to the provider plug-ins. It is not the external database and not one external row.
7. Map each registered plug-in to its operation: Create, Update, Delete, Retrieve, and RetrieveMultiple, for the operations you implemented.
8. Register the data provider. The tree then shows the data provider and its data source record. Selecting the data source shows the mapped plug-ins.

The tool registration creates the provider and the data source type. It does not point that provider at one external system. Create that connection in the app:

1. Open **Settings > Administration > Virtual Table (Entity) Data Sources**.
2. Select **New**.
3. Select the data provider you just registered.
4. Enter the data source name and save.

Only then create the virtual table and set each column's external name to the name used by the external source.

| Field in the tool | What it decides |
| --- | --- |
| **Data Provider Name** | The provider name shown in the tree and in the app's data-provider list. |
| **Solutions** | The unmanaged solution that owns the provider and its data source. Unlike an ordinary assembly, this dialog asks for the solution. |
| **Data Source Table** | The configuration table for this provider. Choose **Create New Data Source** when this is a new provider. |
| **Create, Update, Delete** | Optional operation mappings. Leave an operation unmapped when the virtual table must not support it. |
| **Retrieve** | The plug-in that returns one external record. A readable virtual table needs this mapping. |
| **RetrieveMultiple** | The plug-in that returns a list. Views and lookups need this mapping. |

| Can be registered here | Cannot be registered here |
| --- | --- |
| A custom virtual-table provider and its data source table | An ordinary plug-in Create or Update step |
| Plug-in types from an assembly you already registered | A Service Bus queue, topic, relay, or event hub |
| Configuration that the provider plug-ins will receive | A webhook URL |
| | The external SQL, OData, or file system itself. The app's data source record is what points the provider at that system. |

## Still to capture

The custom API form above is labeled. These screens are not:

| Screenshot | Labels to place |
| --- | --- |
| Assembly tree showing a workflow activity | Activity node; absence of a Create step under it |
| Package import command | Command caption; selected `.nupkg` |
| Register New Data Provider | Data Provider Name; Solutions; Data Source Table; operation mappings |
| Data provider tree node | Data provider; data source record; mapped plug-in |

Sources: [Create and register a plug-in package](https://learn.microsoft.com/en-us/power-platform/developer/howto/cli-create-package), [Register a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in), [Custom virtual table data providers](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/virtual-entities/custom-ve-data-providers), and [Sample: Custom virtual table provider with CRUD operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/virtual-entities/sample-ve-provider-crud-operations).
