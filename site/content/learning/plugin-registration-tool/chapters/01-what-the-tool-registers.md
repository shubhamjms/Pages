---
title: 01 - What the tool registers
summary: See the objects in the registration tree and which action creates each one before opening a dialog.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## Start with the object, not the button

The Plug-in Registration Tool does not write C#. It creates and edits Dataverse registration records. Uploading a DLL does not make that code run. A **step** is the record that says when Dataverse should call it.

```mermaid
---
config:
  htmlLabels: false
  flowchart:
    nodeSpacing: 16
    rankSpacing: 26
---
flowchart TD
    accTitle: Objects the Plug-in Registration Tool can register
    accDescr: An assembly contains plug-in types or workflow activities. A step hangs from a plug-in type, service endpoint, or webhook. An image hangs from a step. A package is a separate upload for dependent assemblies.
    ASM["Assembly"] --> TYPE["Plug-in type"]
    ASM --> ACTIVITY["Custom workflow activity"]
    TYPE --> STEP["Step"]
    ENDPOINT["Service endpoint"] --> ESTEP["Endpoint step"]
    HOOK["Webhook"] --> HSTEP["Webhook step"]
    STEP --> IMAGE["Image"]
    PKG["Plug-in package"] --> ASM
    ACTION["Classic action or custom API"] -. "message the step can target" .-> STEP
```

## What each object means

| Object | What it is | What creates it |
| --- | --- | --- |
| **Assembly** | The compiled code stored in Dataverse. Classes that implement `IPlugin` or derive from `CodeActivity` become registered types. | **Register New Assembly**, for a standalone DLL. |
| **Plug-in type** | One class Dataverse can call. You do not register the type in a separate dialog. Loading the assembly registers it. | Created with the assembly. |
| **Step** | The message, table, stage, mode, user context, and order for one handler. | **Register New Step**, usually from the plug-in type, endpoint, or webhook. |
| **Image** | A named snapshot of selected columns before the operation, after it, or both. | **Register New Image** on a step whose message supports images. |
| **Service endpoint** | An Azure Service Bus or Event Hubs destination. Dataverse posts the execution context there. | **Register New Service Endpoint**. |
| **Webhook** | An HTTPS endpoint. It is stored as a service endpoint with webhook contract `8`. | **Register New Web Hook**. |
| **Custom workflow activity** | A `CodeActivity` inside an assembly. A classic workflow uses it. It is not a plug-in step. | Appears when that assembly is registered. Do not add a Create or Update step for it. |
| **Plug-in package** | A NuGet package used when the plug-in depends on other assemblies. | The tool's package import command. The file is the `.nupkg`, not only the DLL. |
| **Data provider and data source** | A custom virtual-table provider plus the data source table that holds its configuration. | **Register New Data Provider**, after the provider assembly is registered. The app then creates the data source record that points at the external system. |

A **classic action** and a **custom API** are named operations. The tool can register a step on the resulting message, but the action or API itself is normally created as a solution component. [Actions, packages, and activities](09-actions-packages-and-activities.md) separates those paths.

## What registration does not do

- It does not choose your unmanaged solution. A new assembly lands in the system Default Solution. Add it, and each step, to your solution afterward.
- It does not prove the code is correct. A successful registration only means Dataverse accepted the records.
- It does not bypass privileges. The signed-in user needs permission to register, normally System Customizer or System Administrator. The step can still run as **Calling User**.
- It does not make an on-premises isolation or storage choice valid for online Dataverse. Online registrations use **Sandbox** and **Database**.

## Choose the registration

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Choose the Plug-in Registration Tool action
    accDescr: Use an assembly and step for server code. Use a service endpoint or webhook when Dataverse should post the context outside the assembly. Use Register New Data Provider for a virtual-table data source. Use a package when the plug-in has dependent assemblies.
    NEED{"What should happen when the message runs?"}
    NEED -->|"Run my C# class"| CODE{"Does the project reference another assembly?"}
    CODE -->|No| DLL["Register New Assembly, then Register New Step"]
    CODE -->|Yes| PKG["Import the plug-in package, then register the step"]
    NEED -->|"Remember columns that were not in the request"| IMG["Register New Image on that step"]
    NEED -->|"Post the context to Azure Service Bus or Event Hubs"| BUS["Register New Service Endpoint, then its step"]
    NEED -->|"Post the context to my HTTPS endpoint"| WEB["Register New Web Hook, then its step"]
    NEED -->|"Read an external system through a virtual table"| DATA["Register the provider assembly, then Register New Data Provider"]
    NEED -->|"Add a step to a classic workflow"| ACT["Register the assembly that contains the CodeActivity"]
```

Official references: [Register a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in), [Dataverse development tools](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/download-tools-nuget), and [Register a WebHook](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook).
