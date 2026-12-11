---
title: Set up a plug-in project
summary: Create the Visual Studio solution and class library, choose a supported target and SDK package, sign the assembly, and locate the Release output.
updated: "2026-12-11"
---

## Know which solution you are setting up

```flow-explorer
id: plugin-project-containers
title: Two solutions serve different purposes
expanded: true
cases:
  - label: Visual Studio solution
    steps:
      - { label: Northstar.Plugins.sln, detail: Organizes the local source and test projects. }
      - { label: C# plug-in project, detail: Compiles the plug-in into a Release DLL. }
    outcome: The solution file is a development container. You do not upload it to Dataverse.
  - label: Dataverse solution
    steps:
      - { label: Unmanaged development solution, detail: Use the approved publisher and practice environment. }
      - { label: Solution components, detail: Include the registered assembly or package plus the required steps and dependencies. }
    outcome: The Dataverse solution transports the customization. It does not compile C#.
```

## Step 1: Create the local class library

1. Install the approved Visual Studio version with the **.NET desktop development** workload and **.NET Framework 4.8 targeting pack**. Create a **Class Library (.NET Framework)**, for example `Northstar.Plugins`, in a local solution. Do not select the similarly named modern .NET Class Library or Console App template.
2. Select **.NET Framework 4.8** and verify the project target (`net48` in an SDK-style project or `v4.8` in a classic project). Microsoft currently documents **.NET Framework 4.6.2 through 4.8** for Dataverse plug-ins and recommends 4.8 for new projects. A modern .NET SDK can drive some builds, but `net9.0` or `net10.0` is not a supported plug-in assembly target under that guidance.
3. Keep test code separate from the deployable project. Prefer a local project with fake inputs for practice. If you start with `pac plugin init` or the Power Platform Tools template, inspect the generated target, signing, and output type before following the relevant registration workflow.

## Step 2: Add the SDK reference

In **Manage NuGet Packages** for the plug-in project, install **Microsoft.CrmSdk.CoreAssemblies** from an approved source. This supplies types such as `IPlugin`, `Entity`, and `IPluginExecutionContext` through `Microsoft.Xrm.Sdk`. For reproducibility, pin an approved version; `9.0.2.60` is the example used to check the first sample, **not** a claim that it is the latest.

| Check | What to record |
|---|---|
| Package version | The exact reviewed version restored by the project. |
| Target framework | `.NET Framework 4.8` for this walkthrough, checked against current platform guidance. |
| Runtime references | SDK assemblies are supplied by the Dataverse sandbox. Do not attempt to register `Microsoft.Xrm.Sdk.dll` itself. |
| Additional dependencies | The first sample has no extra dependencies. For other required DLLs, use the supported dependent-assembly plug-in package workflow; do not merge SDK assemblies into your code. |

## Step 3: Sign and build the right output

1. For the **standalone DLL** walkthrough, open the project's **Signing** settings, enable **Sign the assembly**, and use the team's approved strong-name key or create a permitted learning key. Keep private keys out of a public source repository. Strong-name signing identifies the assembly; it is not Dataverse authorization.
2. Select **Release**, build, and confirm the output is **your** `Northstar.Plugins.dll`. Look under `bin\Release` in a classic project or `bin\Release\net48` in a typical SDK-style project. Check the actual build output instead of assuming the path.
3. If your project is designed for **plug-in packages**, use its `.nupkg` and platform package workflow instead of registering a loose DLL. Microsoft's dependent-assembly workflow does not require strong-name signing; do not mix the two procedures.

## Step 4: Keep versions separate

| Version | Example | What it controls |
|---|---|---|
| Dataverse solution version | `1.0.0.0` | The release of the solution delivered between environments. |
| Assembly version | `1.0.0.0` in the project or assembly metadata | Part of the compiled assembly identity; review changes before updating a registered assembly. |
| SDK NuGet version | `9.0.2.60` | The SDK reference resolved by your build. It does not determine the target framework. |

For managed solution updates, Microsoft documents that a **build or revision** change can update the existing assembly in place. A **major or minor** assembly-version change can introduce a different assembly identity; steps can remain on the old assembly until explicitly remapped. Review the release plan and exact step associations rather than changing version numbers just to force an upload.

**Next:** [Write your first plug-in](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/write-your-first-plugin). Build and test locally first; nothing on this setup page registers an assembly.

**References:** [Project and signing walkthrough](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-write-plug-in), [supported frameworks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/supported-customizations#support-for-net-framework-versions), [build and packaging](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package), [assembly versioning](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in#assembly-versioning), and [Dataverse solutions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview).
