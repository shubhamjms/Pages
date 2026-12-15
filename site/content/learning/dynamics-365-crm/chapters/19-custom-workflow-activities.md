---
title: 19 - Custom workflow activities
summary: Build a small CodeActivity, register it as a reusable classic process step, and map its inputs and outputs.
type: chapter
level: intermediate
updated: "2026-12-15"
draft: false
---

## Start here

A **custom workflow activity** is C# code that appears as a reusable step in the classic process designer. It runs **because a classic workflow or supported classic process calls it**, not because you registered an event. A [plug-in](./18-plug-ins-and-server-side-logic.md) implements `IPlugin` and is typically registered against a Dataverse message and stage. A custom workflow activity derives from `CodeActivity`.

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Northstar passes data into and out of a custom workflow activity
    accDescr: A classic workflow passes Resolution Summary to the code activity. The activity returns Follow-up Note. A separate workflow step decides whether to write the value.
    PROCESS["Classic workflow<br/>invokes a step"] --> INPUT["Input<br/>Resolution Summary"]
    INPUT --> ACTIVITY["CodeActivity<br/>Build Follow-up Note"]
    ACTIVITY --> OUTPUT["Output<br/>Follow-up Note"]
    OUTPUT --> WRITE["Optional next step<br/>Update Record"]
```

## Step 1 - Decide whether code belongs in the workflow

Start with the built-in steps in [Part 15](./15-classic-workflows.md). Use a workflow activity when an existing classic process needs reusable logic that built-in steps can't express. For a new operation called by other apps or cloud flows, also consider a [Custom API](./20-custom-apis-and-business-operations.md). A cloud flow cannot add this `CodeActivity` as a native action.

## Step 2 - Define inputs and outputs

Northstar wants an optional coded variant of the follow-up workflow:

| Argument | Type | Example |
|---|---|---|
| **Resolution Summary** | Required text input | `  Replaced the charger.  ` |
| **Follow-up Note** | Text output | `Follow up: Replaced the charger.` |

The activity validates and formats the input only. It doesn't save the request or send anything. The caller decides what to do with its output.

## Step 3 - Set up the project

In Visual Studio, create a **Class Library (.NET Framework)** targeting a supported Dataverse version; use **.NET Framework 4.8** for this example. Add the framework reference to **System.Activities** if it is not already present, and install the approved **Microsoft.CrmSdk.Workflow** NuGet package. Check [supported framework versions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/supported-customizations#support-for-net-framework-versions) before deployment.

## Step 4 - Implement the activity

```csharp
using System.Activities;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Workflow;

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
            throw new InvalidPluginExecutionException("Enter a resolution summary before building the follow-up note.");

        FollowUpNote.Set(context, "Follow up: " + summary.Trim());
    }
}
```

`[Input]` and `[Output]` label the arguments in the designer. Read input and set output using the current `CodeActivityContext`. Keep the activity stateless; don't store per-run data in class fields.

## Step 5 - Sign, build, and register the assembly

Sign the assembly with your approved key and build the Release DLL. In the **Plug-in Registration Tool**, connect to the approved practice environment and use **Register → Register New Assembly**. For this online example, use the standard **Sandbox / Database** registration. Verify the type is listed as a **Workflow Activity**. Do **not** create a Create or Update message step. Set the activity **Name** and **WorkflowActivityGroupName** so users can find it in **Add Step**, and include the registered assembly in the project solution.

## Step 6 - Call it from a classic workflow

Open an isolated copy of the Part 15 workflow. Within the blank-note branch, add the registered activity before **Update Record**. Under **Set Properties**, bind **Resolution Summary** to the request column. In **Update Record**, use the activity's **Follow-up Note** output as the value for the request's note. Confirm the target text column can hold the result. If the note already exists, skip both steps.

## Step 7 - Test the caller, not only the DLL

Check that the type appears, that a summary with surrounding spaces returns the expected text, and that blank or whitespace-only input produces a clear error without saving a note. Verify that an existing note is left alone. Check the background job and the saved request independently. Build and registration are not proof that the workflow mapped the right arguments.

## Step 8 - Document callers and release dependencies

Record which workflows or classic actions use the activity, its argument names and types, the assembly version, and the expected and observed results. Don't remove or rename an activity or change its argument contract without checking those callers. If migrating to Power Automate, explicitly replace or expose the required logic through a supported operation; moving the trigger doesn't move the coded step.

## Official references for this part

- [Create workflow extensions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/workflow-extensions)
- [Tutorial: Create, register, and use a workflow activity](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/tutorial-create-workflow-extension)
- [Compare cloud flows with classic workflow capabilities](https://learn.microsoft.com/en-us/power-automate/replace-workflows-with-flows)
