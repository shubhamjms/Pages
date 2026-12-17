---
title: 04 - Register an assembly
summary: Load the correct DLL, read every assembly field, and register only the classes you intend to deploy.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## Before the dialog

Build the assembly first. For a standalone plug-in, use the signed DLL from the build output. Do not browse to `Microsoft.Xrm.Sdk.dll` or another NuGet dependency and expect Dataverse to treat it as your plug-in.

If the project references another custom assembly, stop this dialog. That deployment is a plug-in package, covered in [Actions, packages, and activities](09-actions-packages-and-activities.md). Microsoft also recommends `--skip-signing` for that package path. Signing still matters for the standalone DLL path on this page.

Select **Register > Register New Assembly**.

```screenshot-callouts
image: ../images/prt-assembly-dialog.png
title: Load and register the DLL
caption: Microsoft Learn screenshot of the BasicPlugin tutorial assembly. Browse to your signed project DLL. Keep Sandbox and Database for online Dataverse.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-write-plug-in#register-your-assembly
labelsExpanded: true
callouts:
  - y: 123
    title: DLL path
    detail: Browse to the compiled DLL for your project, not the SDK DLL.
  - y: 154
    title: Load Assembly
    detail: Analyze the file to discover the plug-in types it contains.
  - y: 249
    title: Select the type
    detail: Confirm the class you intend to register is in this list.
  - y: 405
    title: Isolation mode
    detail: Use Sandbox for online Dataverse.
  - y: 511
    title: Storage location
    detail: Use Database for a standalone online DLL.
  - y: 674
    title: Log
    detail: Check load and registration feedback before you leave this dialog.
  - y: 787
    title: Register Selected Plugins
    detail: Upload the selected code. Register a step separately.
```

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Register New Assembly
    accDescr: Browse to the project DLL, load it, select the intended plug-in types, keep Sandbox and Database for online Dataverse, then register. A step is still required.
    BROWSE["Browse to the project DLL"] --> LOAD["Load Assembly"]
    LOAD --> TYPES{"Intended classes are listed?"}
    TYPES -->|No| STOP["Stop. The file is the wrong DLL or the class is not an IPlugin."]
    TYPES -->|Yes| MODE["Sandbox isolation"]
    MODE --> STORE["Database storage"]
    STORE --> REGISTER["Register Selected Plugins"]
    REGISTER --> TREE["Assembly and types appear"]
    TREE --> NEXT["Register a step separately"]
```

## Assembly dialog fields

| Label | What it means | Online Dataverse choice |
| --- | --- | --- |
| Assembly location / **...** | Path of the file to upload. | The signed project DLL, usually under `bin\Release`. Not the SDK DLL. |
| **Load Assembly** | Reads the file and lists the classes it can register. | Select it if the type list is empty after browsing. |
| Plug-in type list | Classes that implement `IPlugin`, and classes that derive from `CodeActivity`. | Select only the classes you intend to deploy. Confirm the namespace and class name. |
| **Sandbox** | Runs the assembly in the isolated sandbox. | Required for online Dataverse. |
| **None** | No sandbox isolation. | On-premises option. Do not select it for online Dataverse. |
| **Database** | Stores the assembly in the Dataverse database. | Required for online Dataverse. |
| **Disk** | Stores the assembly on the server disk. | On-premises option. Not available for this online registration. |
| **GAC** | Stores the assembly in the global assembly cache. | On-premises option. Not available for this online registration. |
| **Register Selected Plugins** | Uploads the selected types. | Select it only after the class list and the two online choices are correct. |
| Log | Shows load and registration errors. | Read it before closing the dialog. A load error means the file was not registered. |

Microsoft's registration article is explicit about the online defaults: accept **Sandbox** and **Database**. The other isolation and location options apply to on-premises deployments.

## What Dataverse stores

The uploaded file becomes a `PluginAssembly` row. Most columns are filled by reflection: name, version, culture, public key token, and the assembly bytes. In the tool's assembly properties, the **Description** is the value you can edit. You cannot rename the assembly identity from that properties view. Change the project and update the assembly if the identity must change.

Every selected `IPlugin` class becomes a plug-in type. Every selected `CodeActivity` becomes a custom workflow activity. Neither one has a step yet.

## Update an existing assembly

Right-click the assembly and choose **Update**. Browse to the newly built DLL, load it, and confirm the same types. Update replaces the stored code. It keeps the existing steps attached to those types. If you removed a class, its step cannot remain attached to a type that no longer exists. If you added a class, update registers the type, but you still create any new step yourself.

Do not unregister and register again merely to deploy a new build. That drops the steps and images and forces you to recreate them.

```screenshot-callouts
image: ../images/prt-update-dialog.png
title: Update the stored assembly
caption: Microsoft Learn Update Assembly dialog. Load the new build, keep the same types selected, and update. This does not create a missing step.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in
labelsExpanded: true
callouts:
  - y: 118
    title: New DLL path
    detail: Browse to the new build of the same assembly.
  - y: 168
    title: Load Assembly
    detail: Load the file before you replace the stored code.
  - y: 250
    title: Same types
    detail: Keep the classes whose steps must remain attached.
  - y: 400
    title: Sandbox
    detail: Keep Sandbox for online Dataverse.
  - y: 500
    title: Database
    detail: Keep Database for a standalone online DLL.
  - y: 782
    title: Update Selected Plugins
    detail: Replace the stored code. Existing steps stay attached.
```

## Still to capture

The register and update dialogs above are labeled. Assembly properties, where Description is the editable field, still needs a live capture.

Source: [Register a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in) and [Tutorial: Write and register a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-write-plug-in).
