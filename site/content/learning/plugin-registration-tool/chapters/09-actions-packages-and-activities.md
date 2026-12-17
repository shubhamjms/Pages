---
title: 09 - Actions, packages, and activities
summary: Choose the right registration for a classic action, custom API, workflow activity, plug-in package, or data provider.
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

## Data provider

The connected tree can also show data providers. That registration belongs to a virtual table provider. It has its own retrieve and retrieve-multiple plug-in types. It is not an alternative way to register an ordinary Create step. Leave the node alone unless the work is a virtual table.

## Still to capture

The custom API form above is labeled. These screens are not:

| Screenshot | Labels to place |
| --- | --- |
| Assembly tree showing a workflow activity | Activity node; absence of a Create step under it |
| Package import command | Command caption; selected `.nupkg` |
| Data provider node | Node label only, marked as out of scope for ordinary plug-in registration |

Sources: [Create and register a plug-in package](https://learn.microsoft.com/en-us/power-platform/developer/howto/cli-create-package) and [Register a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in).
