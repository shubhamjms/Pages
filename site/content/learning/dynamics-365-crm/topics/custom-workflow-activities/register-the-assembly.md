---
title: Register the assembly
summary: Load the signed DLL, verify the Workflow Activity type, and set its display names in the Plug-in Registration Tool.
updated: "2026-12-16"
---

## Load and register the Workflow Activity

1. Open the **Plug-in Registration Tool** (`pac tool prt`), sign in, and verify you selected the authorized practice environment.
2. Select **Register → Register New Assembly**. Browse to the signed **Release** DLL and choose **Load Assembly**.
3. Confirm that the DLL contains **(Workflow Activity) Northstar.WorkflowActivities.BuildFollowUpNote**. If it is not listed, stop and check the DLL path, framework, and `public` class derived from `CodeActivity`.
4. For this Dataverse online example, use **Sandbox / Database** and select **Register Selected Plugins**. The button also registers selected workflow activities.

```screenshot-callouts
image: ../../images/part19-learn-workflow-assembly.png
title: Register the activity DLL
caption: Microsoft Learn reference shows a Debug DLL named SampleWorkflowActivity. For Northstar, choose Northstar.WorkflowActivities.dll from your Release build.
labelsExpanded: true
callouts:
  - y: 123
    title: Browse for the DLL
    detail: Pick your signed Release assembly, then select Load Assembly.
  - y: 250
    title: Workflow Activity type
    detail: Check that the selected type is a Workflow Activity.
  - y: 405
    title: Sandbox
    detail: Use sandbox isolation for Dataverse online.
  - y: 512
    title: Database
    detail: Use database storage for this assembly.
  - y: 788
    title: Register Selected Plugins
    detail: This button registers selected workflow activities too.
```

**Do not register an SDK message step.** Registration makes the activity available to the designer; it does not run or activate the parent workflow. The [calling guide](#/learn/dynamics-365-crm/custom-workflow-activities/use-it-in-a-workflow) shows where to add the new step.

## Set the labels shown in Add Step

Expand the assembly in PRT and select the **Workflow Activity** child, not the assembly itself. In **Properties**, set **Name** to `Build Follow-up Note` and **WorkflowActivityGroupName** to `Northstar`. Save the property changes. If you also set a **FriendlyName** or **Description**, don't confuse those with the two labels that control the menu.

```screenshot-callouts
image: ../../images/part19-learn-workflow-activity-properties.png
title: Find the name and group
caption: Microsoft Learn reference shows Increment By 10 in the Sample group. Set the Northstar values from the instructions above instead.
labelsExpanded: true
callouts:
  - y: 34
    title: Select the activity type
    detail: Expand the assembly and select its Workflow Activity child.
  - y: 129
    title: Save properties
    detail: Use the save icon after editing the activity properties.
  - y: 210
    title: Name
    detail: This is the step text. Use Build Follow-up Note.
  - y: 230
    title: WorkflowActivityGroupName
    detail: This is the Add Step group. Use Northstar.
```

## Include it in the solution

Open the **unmanaged practice solution** in Power Apps. Choose **Add existing → Other → Plug-in assembly** and select `Northstar.WorkflowActivities`. Keep the assembly and the workflow that calls it in the solution. The Visual Studio solution on your computer and the Dataverse solution in the maker portal are different things.

```screenshot-callouts
image: ../../images/part19-learn-workflow-solution-menu.png
title: Add the registered DLL to the Dataverse solution
caption: Microsoft Learn shows the maker solution menu. This adds an assembly already registered in the same environment; it does not upload the DLL again.
labelsExpanded: true
railSide: right
callouts:
  - y: 20
    title: Add existing
    detail: Open this menu from inside your unmanaged solution.
  - y: 250
    title: Other
    detail: Open the submenu to find assembly components.
  - y: 506
    title: Plug-in assembly
    detail: Choose the registered Northstar.WorkflowActivities assembly.
```

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: From a local DLL to a workflow designer step
    accDescr: Register the signed assembly, verify and name the Workflow Activity type, add the assembly to the solution, and then choose the activity in the classic workflow designer.
    DLL["1. Signed Release DLL"] --> PRT["2. Register in PRT<br/>Name the activity type"]
    PRT --> SOLUTION["3. Add existing<br/>Plug-in assembly"]
    SOLUTION --> WORKFLOW["4. Workflow designer<br/>Add Step → Northstar"]
```

**References:** [Register and name an activity](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/tutorial-create-workflow-extension#register-your-assembly) · [Add the assembly to a solution](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/workflow/tutorial-create-workflow-extension#add-your-assembly-to-a-solution).
