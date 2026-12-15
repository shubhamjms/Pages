---
title: Set up a plug-in project
summary: Follow the Visual Studio menus to create a .NET Framework 4.8 class library, install the Dataverse SDK, sign it, and build a Release DLL.
updated: "2026-12-15"
---

Set up the project in **Visual Studio on Windows**. The goal is to build a standalone plug-in DLL on your computer. You don't need to sign in to Dataverse yet.

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: From a new Visual Studio project to a Release DLL
    accDescr: Create a .NET Framework 4.8 class library, install Microsoft.CrmSdk.CoreAssemblies, sign the assembly in Project Properties, then build in Release.
    PROJECT["New Project<br/>Class Library (.NET Framework)<br/>Choose 4.8"] --> SDK["Manage NuGet Packages<br/>Add the Dataverse SDK"]
    SDK --> SIGN["Project Properties → Signing<br/>Sign the assembly"]
    SIGN --> BUILD["Build in Release<br/>Northstar.Plugins.dll"]
    classDef output fill:#e4f4ed,stroke:#42917e,color:#185746;
    class BUILD output
```

## Know which solution you are setting up

**Starting from scratch? Create the project first.** If no solution is open, Visual Studio creates a solution for the new project automatically. You don't need to create a blank solution first.

- **Visual Studio solution** (for example, `Northstar.Plugins.sln`): organizes one or more projects. The C# project file (`Northstar.Plugins.csproj`) holds the build settings and produces the DLL.
- **Dataverse solution**: holds the registered plug-in and its steps. Use this later when you follow the [registration guide](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-registration).

## Step 1: Create the local class library

### A. Start a new solution

1. In Visual Studio, go to **File → New → Project**.
2. Choose the C# **Class Library (.NET Framework)** template, not **Class Library** or **Console App**. Select **Next** if your version shows that button.
3. Enter `Northstar.Plugins` for the project name and choose a local practice folder. If **Solution name** appears, you can leave it as `Northstar.Plugins`; it names the container, not the DLL.
4. Choose **.NET Framework 4.8**, then select **Create** (or **OK** in the older dialog below).

```screenshot-callouts
image: ../../images/part17-learn-vs-new-project.png
title: Create the class library
caption: Microsoft Learn shows an older Visual Studio dialog with BasicPlugin and .NET Framework 4.6.2. For this lesson use Northstar.Plugins and choose .NET Framework 4.8.
labelsExpanded: true
callouts:
  - y: 272
    title: Select the C# template
    detail: Pick Class Library (.NET Framework), not .NET Standard.
  - y: 540
    title: Project name and folder
    detail: Name the project Northstar.Plugins and choose a local folder.
  - y: 578
    title: Solution name
    detail: When starting fresh, Visual Studio creates this container for the project.
  - y: 603
    title: Target framework
    detail: Choose .NET Framework 4.8, not the older version shown here.
  - y: 633
    title: Create the project
    detail: Select OK in this dialog, or Create in newer Visual Studio.
```

### B. Add to an existing solution

1. Open the intended solution. In **Solution Explorer**, right-click the top **Solution** node, not a project beneath it.
2. Choose **Add → New Project**, then select the same **Class Library (.NET Framework)** template and version **4.8**. The project is added to that solution.

If you want an empty container first, choose **File → New → Project → Blank Solution**, then follow the same **Add → New Project** steps. That's optional for this lab.

```screenshot-callouts
image: ../../images/part17-learn-vs-solution-explorer.png
title: Find the solution node
caption: Microsoft Learn shows a Visual Studio solution with two projects. The menu is not open; the label identifies the row to right-click.
labelsExpanded: true
callouts:
  - y: 143
    title: Solution node
    detail: Right-click this top row and choose Add, then New Project.
  - y: 174
    title: Project node
    detail: Right-click your individual plug-in project for NuGet and project properties.
```

**Check:** In **Solution Explorer → right-click the project → Properties → Application**, confirm **Target framework** is **.NET Framework 4.8**. If the template or 4.8 option is missing, use **Visual Studio Installer → Modify** to add **.NET desktop development** and the **.NET Framework 4.8 targeting pack**.

## Step 2: Add the SDK reference

1. In **Solution Explorer**, right-click the **project** `Northstar.Plugins` (not the solution) and choose **Manage NuGet Packages**.
2. On **Browse**, find **Microsoft.CrmSdk.CoreAssemblies** in the approved feed. Select the approved stable version and choose **Install**. Leave **Include prerelease** off for this lab. The course sample was checked with `9.0.2.60`.

```screenshot-callouts
image: ../../images/part17-learn-vs-manage-nuget.png
title: Open NuGet for the project
caption: Microsoft Learn shows the project context menu. Right-click your Northstar.Plugins project in place of BasicPlugin.
labelsExpanded: true
callouts:
  - y: 107
    title: Right-click the project
    detail: Select the project row under Solution, not the solution itself.
  - y: 280
    title: Manage NuGet Packages
    detail: Open the package manager for this project.
```

```screenshot-callouts
image: ../../images/part17-learn-vs-install-sdk.png
title: Find and install the SDK
caption: Microsoft Learn shows an older package version and prerelease browsing enabled. Use your approved stable version and leave Include prerelease off.
labelsExpanded: true
callouts:
  - y: 46
    title: Browse
    detail: Use Browse to find the package. Installed is for checking it later.
  - y: 85
    title: Search by package name
    detail: Look for Microsoft.CrmSdk.CoreAssemblies.
  - y: 190
    title: Version and Install
    detail: Select your approved stable version, then click Install.
```

**Check:** The package appears on **Installed** for the plug-in project. It gives your code access to SDK types such as `IPlugin` and `Entity`.

## Step 3: Sign and build the right output

1. Open **Project Properties → Signing**. Check **Sign the assembly**, then select an approved strong-name key or use **New** to create a permitted practice key. Keep private keys out of source control.
2. Set the build configuration in the Visual Studio toolbar to **Release**, then choose **Build → Build Solution**.

```screenshot-callouts
image: ../../images/part17-learn-vs-sign-assembly.png
title: Sign the standalone DLL
caption: Microsoft Learn shows the Signing page for a classic .NET Framework project.
labelsExpanded: true
callouts:
  - y: 241
    title: Signing tab
    detail: Open Signing in the plug-in project's Properties.
  - y: 380
    title: Sign the assembly
    detail: Check this box for the standalone DLL.
  - y: 436
    title: Strong-name key file
    detail: Choose your approved key or create a permitted practice key.
```

**Check:** The **Output** window reports a successful build. Find `Northstar.Plugins.dll` in the project's `bin\Release` folder or at the path shown in **Output**. That's your assembly, not `Microsoft.Xrm.Sdk.dll`.

This is the standalone DLL path. If your project builds a plug-in package (`.nupkg`), follow the [package workflow](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-and-package) instead.

## Step 4: Keep versions separate

| Version | Example | What it controls |
|---|---|---|
| Dataverse solution version | `1.0.0.0` | The solution release you move between environments. |
| Assembly version | `1.0.0.0` | Part of the compiled DLL's identity. |
| SDK NuGet version | `9.0.2.60` | The version of the SDK package you installed. |

You don't need to change these versions to finish the setup exercise.

**Next:** [Write your first plug-in](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/write-your-first-plugin). Add the C# class and rebuild before registration. Building locally does not register anything in Dataverse.

**References and screenshot sources:** [Visual Studio projects and solutions](https://learn.microsoft.com/en-us/visualstudio/get-started/tutorial-projects-solutions?view=vs-2022), [create and sign a plug-in project](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-write-plug-in), [supported frameworks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/supported-customizations#support-for-net-framework-versions), and [assembly versioning](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in#assembly-versioning).
