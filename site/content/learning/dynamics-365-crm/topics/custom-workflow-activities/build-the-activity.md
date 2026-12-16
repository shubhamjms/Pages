---
title: Build the C# activity
summary: Set up a .NET Framework project, declare the activity's arguments, and build a signed DLL.
updated: "2026-12-16"
---

## Set up the project

You can build the DLL without signing in to Dataverse. In Visual Studio on Windows:

1. Select **File → New → Project → Class Library (.NET Framework)**. Name it `Northstar.WorkflowActivities` and target **.NET Framework 4.8**, not modern .NET or .NET Standard. If the framework option is missing, install the 4.8 targeting pack through Visual Studio Installer.
2. In Solution Explorer, right-click the **project** and choose **Manage NuGet Packages**. Install **Microsoft.CrmSdk.Workflow** from your approved feed. It brings in the Dataverse SDK dependency.
3. If missing, use **References → Add Reference → Assemblies → Framework** to add **System.Activities**. It provides `CodeActivity`, `CodeActivityContext`, and the argument types.
4. Rename `Class1.cs` to `BuildFollowUpNote.cs`. Replace its contents with the example below.

```screenshot-callouts
image: ../../images/part19-learn-workflow-project.png
title: Select the C# class library template
caption: Microsoft Learn reference shows the Visual Studio project picker. On the next screen name your project Northstar.WorkflowActivities and choose .NET Framework 4.8.
labelsExpanded: true
callouts:
  - y: 65
    title: Search templates
    detail: Search for Class Library.
  - y: 213
    title: C# .NET Framework template
    detail: Select the C# Class Library for .NET Framework, not .NET Standard.
  - y: 651
    title: Next
    detail: Continue to the project name and framework settings.
```

```screenshot-callouts
image: ../../images/part19-learn-workflow-framework.png
title: Confirm the project settings
caption: Microsoft Learn shows an older workflow activity project. Check these settings in your project after creation. For this lab use Northstar.WorkflowActivities and .NET Framework 4.8, not the 4.6.2 shown here.
labelsExpanded: true
callouts:
  - y: 43
    title: Application tab
    detail: Open the project's Properties and select Application.
  - y: 116
    title: Assembly name
    detail: Use Northstar.WorkflowActivities. This names the output DLL.
  - y: 168
    title: Framework and output type
    detail: Verify .NET Framework 4.8 and Class Library for this lab.
```

```screenshot-callouts
image: ../../images/part19-learn-workflow-nuget.png
title: Find the Workflow SDK package
caption: Microsoft Learn reference shows the correct package in an older version of NuGet Package Manager. Use an approved stable version rather than copying the version shown.
labelsExpanded: true
railSide: right
callouts:
  - y: 84
    title: Browse for the package
    detail: Search for Microsoft.CrmSdk.Workflow, not a similarly named package.
  - y: 153
    title: Verify the package
    detail: Select Microsoft.CrmSdk.Workflow published by Microsoft.
  - y: 191
    title: Version and Install
    detail: Choose an approved stable version and select Install.
```

## Write the activity

```csharp
using System.Activities;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Workflow;

namespace Northstar.WorkflowActivities
{
    public sealed class BuildFollowUpNote : CodeActivity
    {
        [Input("Resolution Summary")]
        [RequiredArgument]
        public InArgument<string> ResolutionSummary { get; set; }

        [Output("Follow-up Note")]
        public OutArgument<string> FollowUpNote { get; set; }

        protected override void Execute(CodeActivityContext context)
        {
            string summary = ResolutionSummary.Get(context);
            if (string.IsNullOrWhiteSpace(summary))
            {
                throw new InvalidPluginExecutionException(
                    "Enter a resolution summary before building the follow-up note.");
            }

            FollowUpNote.Set(context, "Follow up: " + summary.Trim());
        }
    }
}
```

| Code | What it means in the designer |
|---|---|
| `[Input("Resolution Summary")]` and `InArgument<string>` | **Set Properties** can supply a text value, such as a column from the current row. |
| `[RequiredArgument]` | A mapping is required. The mapped column can still be blank on a particular row, so `Execute` validates the actual text. |
| `ResolutionSummary.Get(context)` | Read the value supplied for this run. This does not read Dataverse directly. |
| `[Output("Follow-up Note")]` and `FollowUpNote.Set(context, …)` | Give the result to the next workflow step. This does **not** write to the table. |

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: What Execute does with the mapped text
    accDescr: Read Resolution Summary. Blank or whitespace-only text raises an error. Otherwise trim it, add the prefix, and return the note without writing a record.
    GET["1. Read the input with Get"] --> CHECK{"2. Missing or spaces only?"}
    CHECK -->|Yes| ERROR["Raise a clear error<br/>Do not return a note"]
    CHECK -->|No| SET["3. Trim and add the prefix<br/>Return the output with Set"]
```

**Keep it stateless.** Dataverse can reuse an activity instance. Use local variables for values from a run; don't keep them in instance or static fields. This activity does not need `IWorkflowContext` or an organization service, because everything it needs is passed in. For activities that really need execution metadata or data access, use the documented `CodeActivityContext.GetExtension<T>()` approach and review the service identity explicitly.

For other types, defaults, and the difference between binding a field and validating its value, see [Input and output parameters](#/learn/dynamics-365-crm/custom-workflow-activities/input-and-output-parameters).

## Sign and build the DLL

1. In **Project Properties → Signing**, select **Sign the assembly** and use an approved strong-name key. Don't commit private keys.
2. Choose **Release → Build Solution**. Find `Northstar.WorkflowActivities.dll` in `bin\Release` (or its framework subfolder).
3. [Register the assembly](#/learn/dynamics-365-crm/custom-workflow-activities/register-the-assembly) only when you're ready to use an authorized practice environment. A build does not publish or register anything.

```screenshot-callouts
image: ../../images/part17-learn-vs-sign-assembly.png
title: Sign the workflow activity assembly
caption: Microsoft Learn shows the Signing tab for a sample plug-in project. Open the same tab on Northstar.WorkflowActivities. Sign the assembly, not the ClickOnce manifests.
labelsExpanded: true
callouts:
  - y: 242
    title: Signing tab
    detail: Open Signing in the workflow activity project's Properties.
  - y: 380
    title: Sign the assembly
    detail: Check this box before building the Release DLL.
  - y: 435
    title: Strong-name key file
    detail: Select the approved key for this project.
```

**Check the output:** Confirm the build succeeded. Inside the Release folder, use **Northstar.WorkflowActivities.dll**, not one of the SDK DLLs copied next to it.

**References:** [Workflow extensions and argument metadata](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/workflow-extensions) · [Supported .NET Framework targets](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/supported-customizations#support-for-net-framework-versions).
