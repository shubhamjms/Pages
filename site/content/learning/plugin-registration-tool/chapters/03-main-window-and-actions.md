---
title: 03 - Main window and actions
summary: Read the registration tree and choose the Register action that matches the selected node.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## The window after login

A successful connection shows the registrations already in that environment: plug-in assemblies, custom workflow activities, service endpoints, webhooks, and data providers. An empty group is normal in a new environment. It does not mean the menu item is missing.

```mermaid
---
config:
  htmlLabels: false
  flowchart:
    nodeSpacing: 14
    rankSpacing: 22
---
flowchart TD
    accTitle: Plug-in Registration Tool tree
    accDescr: The connected organization contains assemblies, packages, service endpoints, webhooks, and data providers. An assembly contains types. A type contains steps. A step can contain images.
    ORG["Connected organization"] --> ASM["Assemblies"]
    ORG --> PKG["Plug-in packages"]
    ORG --> ENDPOINT["Service endpoints"]
    ORG --> HOOK["Webhooks"]
    ORG --> PROVIDER["Data providers"]
    ASM --> TYPE["Plug-in type or workflow activity"]
    TYPE --> STEP["Step"]
    STEP --> IMAGE["Image"]
    ENDPOINT --> ESTEP["Endpoint step"]
    HOOK --> HSTEP["Webhook step"]
```

Select a node before you use a command. **Register New Step** and **Register New Image** need a parent. Registering from the wrong node attaches the new record to that parent.

```screenshot-callouts
image: ../images/prt-tree.png
title: Read the connected tree
caption: Microsoft Learn tree for one organization. Expand an assembly to reach its types, then a type to reach its steps. Select the node before you register, update, or unregister.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-write-plug-in
labelsExpanded: true
callouts:
  - y: 52
    title: Register
    detail: Open this menu only after the correct organization tab is selected.
  - y: 108
    title: Plug-in assemblies
    detail: This group holds assemblies, types, steps, and images.
  - y: 155
    title: Assembly node
    detail: Expand it to see plug-in types. A type is not a step.
  - y: 469
    title: Data source
    detail: A virtual-table provider. It is not a plug-in step.
  - y: 530
    title: Properties
    detail: Read the selected node here before you change it.
```

## Register menu

| Action | Use it when | Do not use it when |
| --- | --- | --- |
| **Register New Assembly** | You have one signed DLL and it does not depend on another custom assembly. | The project builds a plug-in package. Import the `.nupkg` instead. |
| **Register New Step** | The handler already exists and you need to say when it runs. | You have not loaded the assembly, endpoint, or webhook yet. |
| **Register New Image** | A step needs selected before or after columns. | The message does not support images, or you are about to select every column. |
| **Register New Service Endpoint** | Dataverse should post the execution context to Azure Service Bus or Event Hubs. | You only need to call an HTTPS URL you host. That is a webhook. |
| **Register New Web Hook** | Dataverse should post the execution context to an HTTP or HTTPS endpoint. The documented shortcut is Ctrl+W. | You are trying to register the C# class. A webhook has no plug-in type. |
| **Register New Data Provider** | You already registered a virtual-table provider assembly and need its data provider and data source table. | You want an ordinary step, a Service Bus endpoint, or a webhook. This command is not on the older menu image below. |

The same commands are also on the context menu of the node they apply to. Use the context menu when you want the parent to be obvious: right-click the plug-in type, then **Register New Step**. The labeled menu below is the older documented menu. It stops at **Register New Web Hook**, so it does not show **Register New Data Provider** or **Register New Custom API**.

```screenshot-callouts
image: ../images/prt-webhook-menu.png
title: Choose the Register command
caption: Microsoft Learn Register menu. The highlighted command is Register New Web Hook. Use the command that matches the thing you are creating, not the nearest shortcut.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook
labelsExpanded: true
callouts:
  - y: 214
    title: New Assembly
    detail: One signed DLL. Do not use this for a plug-in package.
  - y: 252
    title: New Step
    detail: Says when an existing handler runs. It does not upload code.
  - y: 292
    title: New Image
    detail: Adds a before or after snapshot to a step.
  - y: 332
    title: Service Endpoint
    detail: Azure Service Bus or Event Hubs. Not an HTTPS URL you host.
  - y: 371
    title: Web Hook
    detail: Posts the execution context to an HTTPS endpoint.
```

## Other actions

| Action | Where it applies | What it changes |
| --- | --- | --- |
| **Update** | Assembly or package. | Replaces the stored code with a newly built file. It does not by itself create a missing step. |
| **Unregister** | The selected assembly, step, image, endpoint, webhook, or package. | Removes that registration. Unregistering an assembly also removes the types and steps that belong to it. |
| **Properties** or the node view | Any selected registration. | Shows the stored values. For an assembly, the description is the value you can edit. The assembly identity comes from the file. |
| **Search** | The current tree. | Finds a registration by name. It does not search another environment tab. |
| **Create new connection** | The tool, not one node. | Opens another environment. Check the tab before the next command. |

A step can also be disabled from its registration instead of being deleted. Disable a step when you need to keep the registration but stop it from running. Unregister it when the registration itself should be gone.

## View the same records another way

The tree is one view of the same records. You can also open the environment in Power Apps, open a solution, and inspect **Plug-in assemblies** and **Plug-in steps**. Power Apps is where you add those records to your unmanaged solution. The desktop tool is where you create and edit the registration details.

## Capture later

| Screenshot | Labels to place |
| --- | --- |
| Connected main window | Organization tab; assembly node; plug-in type; step; image; service endpoint group; webhook group |
| **Register** menu | Register New Assembly; Register New Step; Register New Image; Register New Service Endpoint; Register New Web Hook |
| Context menu on a plug-in type | Register New Step; Update; Unregister |
| Context menu on a step | Register New Image; disable or enable; Unregister |

Source: [Register a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in).
