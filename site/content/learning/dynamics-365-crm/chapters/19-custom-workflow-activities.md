---
title: 19 - Custom workflow activities
summary: Build a reusable C# workflow step, register it with labeled screenshots, and use it in a classic Dataverse workflow.
type: chapter
level: intermediate
updated: "2026-12-16"
draft: false
topics:
  - how-it-works
  - plug-in-vs-workflow-activity
  - input-and-output-parameters
  - build-the-activity
  - register-the-assembly
  - use-it-in-a-workflow
  - test-and-troubleshoot
sequenceTopics: true
---

## Start here

A **custom workflow activity** is C# code that appears as a reusable step in the classic process designer. It runs **because a classic workflow or supported classic process calls it**, not because you registered an event. A [plug-in](./18-plug-ins-and-server-side-logic.md) implements `IPlugin` and is typically registered against a Dataverse message and stage. A custom workflow activity derives from `CodeActivity`.

Northstar already has a [classic workflow](./15-classic-workflows.md#step-3-create-an-on-demand-practice-workflow) that fills a blank **Follow-up Note** with fixed text. In Part 19, an isolated copy calls C# to build the note from **Resolution Summary** instead. The activity returns text; **Update Record** is the separate step that saves it.

| Read in order | What you'll learn or do |
|---|---|
| [How it works](#/learn/dynamics-365-crm/custom-workflow-activities/how-it-works) | Follow the user's command through the background job, the C# step, and the record update. |
| [Plug-in vs. custom workflow activity](#/learn/dynamics-365-crm/custom-workflow-activities/plug-in-vs-workflow-activity) | Compare what triggers each, when one is a better fit, and when neither is needed. |
| [Input and output parameters](#/learn/dynamics-365-crm/custom-workflow-activities/input-and-output-parameters) | See which value goes in, which comes back, and where each is mapped. |
| [Build the C# activity](#/learn/dynamics-365-crm/custom-workflow-activities/build-the-activity) | Set up Visual Studio, read the input and output, and build the signed DLL. |
| [Register the assembly](#/learn/dynamics-365-crm/custom-workflow-activities/register-the-assembly) | Use the Plug-in Registration Tool, set the menu labels, and add the assembly to the solution. |
| [Call it from a classic workflow](#/learn/dynamics-365-crm/custom-workflow-activities/use-it-in-a-workflow) | Add the activity, map the input and output, and run it on a saved test row. |
| [Test and troubleshoot](#/learn/dynamics-365-crm/custom-workflow-activities/test-and-troubleshoot) | Compare a successful job, a deliberate skip, and a failure before the update. |

**Screenshot shortcuts:** [Visual Studio setup](#/learn/dynamics-365-crm/custom-workflow-activities/build-the-activity#set-up-the-project) · [Signing](#/learn/dynamics-365-crm/custom-workflow-activities/build-the-activity#sign-and-build-the-dll) · [Dataverse solution menu](#/learn/dynamics-365-crm/custom-workflow-activities/register-the-assembly#include-it-in-the-solution) · [Run Workflow in CRM](#/learn/dynamics-365-crm/custom-workflow-activities/use-it-in-a-workflow#run-the-parent-workflow). The labels stay visible below each image. Select the image's full-size button to inspect the controls.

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

| Need | Choose |
|---|---|
| Set a fixed note if a field is empty | Built-in **Check Condition** and **Update Record**. No C# needed. |
| Reuse the same C# calculation in a classic process | **Custom workflow activity**. The parent process decides when to call it. |
| Apply code whenever a supported Dataverse message runs | **Plug-in** registered for that message and stage. |
| Expose an explicit operation for an app or integration to call | **Custom API**. Define its request and response. |

Use the [side-by-side comparison and decision diagram](#/learn/dynamics-365-crm/custom-workflow-activities/plug-in-vs-workflow-activity) to choose between the two. To trace the parent workflow itself, see [what runs when the user selects Run Workflow](#/learn/dynamics-365-crm/custom-workflow-activities/how-it-works#what-starts-the-activity).

## Step 2 - Define inputs and outputs

Northstar wants an optional coded variant of the follow-up workflow:

| Argument | Type | Example |
|---|---|---|
| **Resolution Summary** | Required text input | `  Replaced the charger.  ` |
| **Follow-up Note** | Text output | `Follow up: Replaced the charger.` |

The activity validates and formats the input only. It doesn't save the request or send anything. The caller decides what to do with its output. See the [labeled parameter mapping](#/learn/dynamics-365-crm/custom-workflow-activities/input-and-output-parameters#follow-one-value-in-and-one-value-out).

## Step 3 - Set up the project

Use **Class Library (.NET Framework)** with **.NET Framework 4.8**, **System.Activities**, and **Microsoft.CrmSdk.Workflow**. The [build guide](#/learn/dynamics-365-crm/custom-workflow-activities/build-the-activity#set-up-the-project) shows where to add each dependency.

## Step 4 - Implement the activity

Use `InArgument<string>` for the summary, validate and trim it inside `Execute`, and return an `OutArgument<string>`. See the [complete C# example and walkthrough](#/learn/dynamics-365-crm/custom-workflow-activities/build-the-activity#write-the-activity).

## Step 5 - Sign, build, and register the assembly

Use the [labeled registration guide](#/learn/dynamics-365-crm/custom-workflow-activities/register-the-assembly) to load the signed Release DLL, verify the **Workflow Activity** type, and include the assembly in the solution. Do **not** create a Create or Update message step.

## Step 6 - Call it from a classic workflow

In an isolated copy of the Part 15 workflow, [map the activity inside the blank-note branch](#/learn/dynamics-365-crm/custom-workflow-activities/use-it-in-a-workflow). The request supplies the input; the later **Update Record** step consumes the output. If the note already exists, skip both steps.

## Step 7 - Test the caller, not only the DLL

Use the [test matrix](#/learn/dynamics-365-crm/custom-workflow-activities/test-and-troubleshoot#test-the-workflow-and-the-row) to cover a valid summary, a blank summary, and an existing note. Check the **System Job** and the saved request independently. A successful build or registration is not proof that the workflow mapped the right arguments.

## Step 8 - Document callers and release dependencies

Record which workflows or classic actions use the activity, its argument names and types, the assembly version, and the expected and observed results. Don't remove or rename an activity or change its argument contract without checking those callers. If migrating to Power Automate, explicitly replace or expose the required logic through a supported operation; moving the trigger doesn't move the coded step.

## Official references for this part

- [Create workflow extensions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/workflow-extensions)
- [Tutorial: Create, register, and use a workflow activity](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/tutorial-create-workflow-extension)
- [Compare cloud flows with classic workflow capabilities](https://learn.microsoft.com/en-us/power-automate/replace-workflows-with-flows)
