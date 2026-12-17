---
title: Create the API and its parameters
summary: Register the tested assembly, then use the Plug-in Registration Tool designer to create the message, two inputs, and two outputs.
updated: "2026-12-17"
---

## Register the tested assembly first

**Register the DLL first. Register the Custom API second.** The first operation makes the C# class available to Dataverse; the second defines the message callers use.

1. After the [offline lab](#/learn/dynamics-365-crm/custom-apis-and-business-operations/end-to-end-code), build a signed **Release DLL** from the plug-in class library. Do not upload the offline console project or the Dataverse SDK DLL.
2. Launch **Plug-in Registration Tool** (`pac tool prt`), sign in, and verify that the connection is to the approved practice environment. Select **Register → Register New Assembly**.
3. Use **…** to locate the DLL, then select **Load Assembly**. Check that `Learning.Plugins.ResolveRequest` appears in the list and is selected.
4. For this online standalone DLL, keep **Sandbox** and **Database**. Select **Register Selected Plugins**, check the log, then expand the registered assembly in the tool and verify the class is listed.
5. If the assembly is not already in your practice solution, open the solution in Power Apps and use **Add existing → More → Developer → Plug-in assembly**. Select the same registered assembly.

```screenshot-callouts
image: ../../images/part17-learn-prt-register-assembly.png
title: Register the plug-in DLL in PRT
caption: Microsoft Learn reference shows a different DLL and type. For Resolve Request, browse to your signed Release DLL and select Learning.Plugins.ResolveRequest.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-write-plug-in#register-your-assembly
labelsExpanded: true
callouts:
  - y: 123
    title: Browse for the DLL
    detail: Choose the signed Release build of your plug-in project.
  - y: 154
    title: Load Assembly
    detail: Read the DLL so PRT can list the available classes.
  - y: 249
    title: Select the handler class
    detail: Check Learning.Plugins.ResolveRequest in the loaded assembly.
  - y: 405
    title: Sandbox
    detail: Keep this isolation setting for online Dataverse.
  - y: 511
    title: Database
    detail: Keep this storage setting for the standalone DLL.
  - y: 670
    title: Check the log
    detail: Stop and fix load or registration errors before continuing.
  - y: 787
    title: Register Selected Plugins
    detail: Upload the DLL and selected type. This does not create the API.
```

**At this point:** The DLL and class are registered, but the client cannot call Resolve Request until you create the API definition. Do not use **Register New Step** to connect this handler. You can also save the API definition first; [attach the registered class later](#/learn/dynamics-365-crm/custom-apis-and-business-operations/connect-the-handler) before testing business behavior.

## Open the Custom API designer

In the same PRT connection, select **Register → Register New Custom API**. Pick the solution and fill in the definition. Under **Assembly**, select the DLL you registered. Under **Plugin**, select `Learning.Plugins.ResolveRequest`. PRT saves that class as the API's **Plug-in Type** when you register the definition.

```screenshot-callouts
image: ../../images/part20-learn-api-prt.png
title: Create a named Custom API in PRT
caption: Microsoft Learn reference shows a Global example. For Resolve Request choose Entity binding and the actual Service Request table instead. Use the field table below; do not copy the screenshot values.
labelsExpanded: true
callouts:
  - y: 145
    title: Solution and unique name
    detail: Pick your solution and confirm its publisher prefix.
  - y: 246
    title: Assembly
    detail: Select the assembly you registered in the previous screen.
  - y: 277
    title: Plug-in type
    detail: Pick ResolveRequest from the selected assembly. This links the API.
  - y: 355
    title: Binding type
    detail: Choose Entity and enter the request table's logical name below it.
  - y: 464
    title: Function option
    detail: Leave Function unchecked. Resolve Request is an Action.
  - y: 499
    title: Add Response Parameter
    detail: Add response properties before registering the API.
  - y: 557
    title: Register
    detail: Check all names and fixed settings before saving.
```

| Field | What to choose for Northstar |
|---|---|
| **Display Name / Name** | Use **Resolve Request** for a readable label and name. **Unique Name** is what callers use, for example `learn_ResolveRequest` with the verified prefix. |
| **Solution** | Your approved practice solution. Add the definition and its dependencies to this solution. |
| **Binding Type / Bound Entity Logical Name** | **Entity** and the actual logical name of the custom Service Request table. A display name or Web API entity-set name is not the logical name. |
| **Allowed Custom Processing Step Type** | **None** for this lab. The main plug-in still runs. This setting does not stop plug-ins on the Update operation the handler calls. |
| **Assembly / Plugin** | Select the registered assembly and `Learning.Plugins.ResolveRequest`. If you define the API first, [connect the handler](#/learn/dynamics-365-crm/custom-apis-and-business-operations/connect-the-handler) before testing business behavior. |
| **Execute Privilege Name** | Use the approved existing privilege. This is separate from row and column access. |
| **Function / Private** | Leave both unchecked in this lab: an Action with discoverable metadata. **Private is not a security setting.** |

**Using Power Apps instead?** In your solution, choose **New → More → Other → Custom API**. See the [labeled definition form](#/learn/dynamics-365-crm/custom-apis-and-business-operations/api-settings) and the [two labeled input/output forms](#/learn/dynamics-365-crm/custom-apis-and-business-operations/request-and-response-fields) for the corresponding fields. Use a creation method that exposes **Enabled for Workflow** if a classic workflow must call the API; the PRT designer does not expose that setting. The default Northstar lab doesn't require it.

## Add the request parameters

Select **+ Add Request Parameter** twice, once for `ResolutionSummary` and once for `ExpectedRowVersion`. For both, choose **String** and leave **Is Optional** unchecked. The display name is a label, while **Unique Name** is the exact key the caller sends. You can use `<API Unique Name>.<Parameter Unique Name>` for the internal **Name** to keep records easy to recognize.

```screenshot-callouts
image: ../../images/part20-learn-api-input.png
title: Add a required input
caption: Microsoft Learn reference uses an input called Input. Repeat the form for ResolutionSummary and ExpectedRowVersion. Both are required strings in Northstar.
labelsExpanded: true
callouts:
  - y: 147
    title: Unique Name
    detail: Enter the exact input key here, including its casing.
  - y: 180
    title: Type
    detail: Select String. No Logical Entity Name is needed for it.
  - y: 352
    title: Is Optional
    detail: Leave unchecked so this input must be supplied.
  - y: 429
    title: Add
    detail: Add the input and repeat for the other required parameter.
```

**Do not add `Target`.** Entity binding already defines it. Required metadata checks the presence of the input; the handler still has to reject blank text or an invalid version.

## Add the response properties

Select **+ Add Response Parameter** for each result: `RequestId` as **Guid** and `Outcome` as **String**. The API definition names the outputs. The plug-in has to set their values.

```screenshot-callouts
image: ../../images/part20-learn-api-output.png
title: Add a response property
caption: Microsoft Learn reference shows a String output named Output. For Northstar add RequestId as Guid and Outcome as String.
labelsExpanded: true
callouts:
  - y: 146
    title: Unique Name
    detail: Enter RequestId or Outcome exactly as the handler returns it.
  - y: 180
    title: Response type
    detail: Choose Guid for RequestId, or String for Outcome.
  - y: 429
    title: Add
    detail: Add the output and check both entries before saving the API.
```

**Finish:** Recheck the unique name, binding, Action/Function choice, allowed steps, argument types, and required flags. Select **Register** only in the approved environment. Many settings lock after creation. Review callers and dependencies before changing a published contract; don't delete and recreate a used API as a shortcut. Next, [verify the Plug-in Type link](#/learn/dynamics-365-crm/custom-apis-and-business-operations/connect-the-handler).

**References:** [Register an assembly and add it to a solution](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in) · [PRT Custom API designer](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-prt) · [Create an API in Power Apps](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-maker-portal).
