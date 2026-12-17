---
title: Use the Plug-in Registration Tool
summary: Connect to the approved Dataverse environment, register the assembly and its Create step, and add an image for a separate Update example.
updated: "2026-12-11"
---

## What gets registered?

An **assembly** supplies the compiled code. A **plug-in type** is a class in it. A **step** tells Dataverse when to call that class. An **image** supplies selected snapshot columns to a step that needs them.

```flow-explorer
id: plugin-registration-path
title: Choose the registration you need
expanded: true
cases:
  - label: Install the first Create sample
    steps:
      - { label: Register assembly, detail: Upload the signed DLL containing NormalizeRequestTitle. }
      - { label: Register step, detail: Select the practice table and synchronous PreOperation Create. }
      - { label: Verify, detail: Create a synthetic request and reopen it to check the stored title. }
    outcome: The code runs at its configured event. The Create sample does not need an image.
  - label: Supply the previous values to an Update step
    steps:
      - { label: Select the Update step, detail: Open the step that runs the resolution validation class. }
      - { label: Register a Pre Image, detail: Use alias Before and include only the two policy columns. }
      - { label: Verify, detail: Test a payload that omits one of those columns. }
    outcome: The step receives the registered before snapshot separately from Target.
```

## Connect to the approved environment

1. On Windows, install the approved [Power Platform CLI](https://learn.microsoft.com/en-us/power-platform/developer/cli/introduction) and launch the tool with `pac tool prt`. Microsoft also documents [installing the Dataverse development tools through NuGet](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/download-tools-nuget).
2. Select **Create New Connection**, sign in to the correct tenant, and select the approved learning environment. Verify the organization name and URL before acting.
3. Confirm deployment approval, registration permissions, intended practice table, solution, and rollback plan. The person allowed to register the plug-in is not necessarily the user under whose identity the step runs. If you only have read-only access or an unapproved environment, stop at the walkthrough.

## Register the assembly

1. Build the signed **Release DLL** from [Write your first plug-in](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/write-your-first-plugin#step-3-build-and-verify). This walkthrough is for a standalone assembly. If your project uses a dependent-assembly plug-in package, use the tool's package workflow instead.
2. In PRT, choose **Register → Register New Assembly**. Use **…** to browse to your project DLL, not `Microsoft.Xrm.Sdk.dll`. Select **Load Assembly** if the dialog has not already analyzed the file. In the type list, verify and select `Northstar.Plugins.NormalizeRequestTitle`.
3. Keep **Sandbox** isolation and **Database** storage for online Dataverse. Select **Register Selected Plugins**. Review the confirmation or log, then refresh the registration tree and confirm the assembly and its plug-in type appear. Stop and investigate any load or registration error; uploading the DLL has not yet registered a runtime step.

```screenshot-callouts
image: ../../images/part17-learn-prt-register-assembly.png
title: Load and register the DLL
caption: Microsoft Learn screenshot showing the BasicPlugin tutorial assembly. For this course choose the signed Release DLL from your own plug-in project.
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
    detail: Use Sandbox for this online Dataverse example.
  - y: 511
    title: Storage location
    detail: Use Database for the online standalone DLL.
  - y: 674
    title: Log
    detail: Check load and registration feedback before creating a step.
  - y: 787
    title: Register Selected Plugins
    detail: Upload the selected code. Register a step separately.
```

## Register the Create step

Right-click `Northstar.Plugins.NormalizeRequestTitle` → **Register New Step**. Use these settings for the first sample, not the values in the reference screenshot:

| PRT field | First sample setting and why |
|---|---|
| **Message** | `Create`, because the sample only trims a new row's title. |
| **Primary Entity** | The verified logical name of the custom Service Request practice table. Do not leave it blank or select the standard Case table. |
| **Secondary Entity** | Leave blank for this sample. |
| **Filtering Attributes** | Not applicable to this Create step. On an Update step, a listed column being **present in the request** triggers the step; it does not prove that the value changed. Do not include the primary key. |
| **Event Handler** | `Northstar.Plugins.NormalizeRequestTitle`, not another class from the assembly. |
| **Step Name / Description** | Use a readable name such as `Normalize Request Title - Create` and record its purpose. |
| **Run in User's Context** | **Calling User** for this exercise. Do not select a more privileged identity to make a test pass. |
| **Execution Order** | Review existing steps and choose an approved rank, for example `10` if appropriate. Lower numbers run first within the stage; do not rely on the relative order of equal ranks. |
| **Stage / Execution Mode** | **PreOperation / Synchronous**. The sample changes `Target` before the core Create. |
| **Deployment** | **Server** for this online lab; do not infer offline support. |
| **Unsecure / Secure Configuration** | Leave both empty. The sample has no configuration constructor. See [constructor signatures](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-constructors#choose-a-constructor-signature) for which argument receives each value. Secure configuration is not included with the exported step. |
| **Delete AsyncOperation if successful** | Not used in this synchronous sample. For an asynchronous step, this controls cleanup of successful System Job records, not deletion of a business row. |

**MainOperation (30)** is not selectable for a standard Create or Update step. Use **PreOperation** for this sample so the plug-in can change `Target` before Dataverse performs the Create.

```screenshot-callouts
image: ../../images/part17-learn-prt-register-step.png
title: Read the Register New Step form
caption: Microsoft Learn screenshot showing an Account Create step in asynchronous PostOperation. It identifies the controls, not the settings for the Service Request sample above.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework
labelsExpanded: true
callouts:
  - y: 132
    title: Message
    detail: Choose the operation that invokes the handler, here Create.
  - y: 164
    title: Primary Entity
    detail: Use the verified logical name of the practice table to scope it.
  - y: 230
    title: Filtering Attributes
    detail: Not used on Create. On Update, check the columns in the payload.
  - y: 263
    title: Event handler
    detail: Pick the C# class that this step should call.
  - y: 341
    title: Identity and order
    detail: Check the calling user and rank relative to other steps.
  - y: 460
    title: Stage and mode
    detail: For this lab choose PreOperation and Synchronous.
  - y: 489
    title: Deployment
    detail: Choose Server. Use the configuration boxes only when required.
  - y: 531
    title: Async job cleanup
    detail: Applies to successful async jobs, not to the underlying row.
  - y: 604
    title: Register New Step
    detail: Review the scope before registering the step.
```

Select **Register New Step** only after review. An enabled registered step can start running without a form or app publish. Refresh the tree, expand the class, and verify that the intended step is present once and enabled.

## Add a pre-image for the advanced Update step

The basic Create example never needs a pre-image. For the [advanced resolution lab's Update step](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/resolution-lab#step-6-register-exact-steps-minimal-images-and-solution-components):

1. Right-click that **Update step**, not the assembly or class, and choose **Register New Image**.
2. Choose **Pre Image**. Set **Name** to `Before` and **Entity Alias** to `Before`. The alias is the key used by `context.PreEntityImages["Before"]`.
3. In **Parameters**, select only the verified logical columns for **Request Stage** and **Resolution Summary**. Do not keep the default selection of all columns. Where the dialog offers a message property, verify it is **Target** for this Update.
4. Register the image and inspect it below the correct step. Confirm the type, alias, and columns before testing. If a separate supported PostOperation example needs an **After** image, register a **Post Image** there; it cannot be supplied to the PreOperation step.

Filtering attributes select **when** a step runs, not which submitted fields remain on `Target`. Image columns select **which stored values** are snapshotted. See the [three-field example](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/entity-images#worked-example-three-fields-and-one-filtering-attribute) to compare the two settings.

See [image availability by event](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/entity-images#compare-images-by-event) before registering a second image or changing the message. The [worked Pre Image example](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/entity-images#define-and-read-a-pre-image-in-c) shows how the registered alias and selected column are read in C#.

## Include it in the solution and verify

1. In Power Apps, open the approved unmanaged solution. Use **Add existing → More → Developer** to add the **Plug-in assembly** and each **Plug-in step** as appropriate. Adding the assembly alone does not include its steps. Verify image definitions with the intended steps and include the required schema dependencies.
2. With the approved test user, create a synthetic request with surrounding spaces, then reopen it and inspect the saved title. Where permitted, inspect the trace or the step configuration to troubleshoot. Do not enable tracing for unrelated workloads or include real input data in traces.
3. To stop execution during approved troubleshooting, disable **only the intended custom step** and retest. To change the binary, update the reviewed assembly/package and verify the existing steps instead of creating duplicates. Removing a component from an unmanaged solution is not the same as unregistering or disabling it.

This topic is the one-sample lab. The field reference for login, every Register command, and the dialog fields is the [Plug-in Registration Tool course](#/learn/plugin-registration-tool).

**Next:** [Advanced resolution lab](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/resolution-lab). Apply this registration process to a real validation decision across both Create and Update.

**References:** [Register a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in), [PRT tutorial](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-write-plug-in#register-plug-in), and [Add an image](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-update-plug-in#add-an-image).
