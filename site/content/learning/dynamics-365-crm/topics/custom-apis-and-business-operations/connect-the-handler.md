---
title: Connect the main plug-in
summary: Attach the IPlugin class through Plug-in Type and see how it reads inputs, enforces the rule, and sets the response.
updated: "2026-12-17"
---

## Attach the class to the message

The Custom API definition says **what callers send and get back**. The `IPlugin` class does the work. The **Plug-in Type** field is what links the two. Before following these steps, [register the assembly and create the definition](#/learn/dynamics-365-crm/custom-apis-and-business-operations/create-the-api) in the same approved environment.

1. In Power Apps, open **Solutions → your practice solution → Objects**. Open the **Resolve Request** Custom API, not one of its request parameters or response properties.
2. On the definition form, scroll to **Plugin Type**. Search for `Learning.Plugins.ResolveRequest` and select the registered class. If you already picked it under **Assembly → Plugin** in PRT, confirm that it is selected here.
3. Save if you changed the lookup. Reopen the API and verify the saved **Plugin Type** points to your handler. If the class isn't available, check the registered assembly and environment first; don't select an unrelated class or use **New Plug-in Type** as a substitute for registering the DLL.

Do **not** register an extra SDK message step for the main implementation. Dataverse runs the associated class at **MainOperation (30)** when a caller invokes this Custom API. Saving a row with an ordinary `Update` does not invoke it automatically.

```screenshot-callouts
image: ../../images/part20-learn-api-plugin-type.png
title: Attach the main handler in Power Apps
caption: Microsoft Learn reference shows the Plug-in Type lookup. Select your reviewed ResolveRequest class from the registered assembly, not the sample result.
labelsExpanded: true
callouts:
  - y: 32
    title: Plug-in Type lookup
    detail: On Resolve Request, search for your registered handler here.
  - y: 105
    title: Registered class
    detail: Select Learning.Plugins.ResolveRequest, then save the API.
```

## Follow the values through Execute

| In the contract | In the plug-in |
|---|---|
| Implicit `Target` | Read `InputParameters["Target"]` as the row's `EntityReference`. |
| Two required strings | Read `ResolutionSummary` and `ExpectedRowVersion` from `InputParameters` and validate them. |
| Business check | Use the reviewed caller-scoped service. Check permissions and the current request stage before trying the conditional update. |
| `RequestId` and `Outcome` | Set these exact keys in `OutputParameters` only for a valid result. Return an error on an invalid transition or conflict. |

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: How the Resolve Request main plug-in works
    accDescr: Dataverse calls the associated MainOperation plug-in. It validates the caller, input and state, uses a version-checked update when needed, and returns a declared result only on success.
    MESSAGE["Resolve Request<br/>Dataverse message"] --> MAIN["MainOperation<br/>Associated IPlugin"]
    MAIN --> CHECK{"Caller, input and state valid?"}
    CHECK -->|No| ERROR["Return an error<br/>Do not move the request"]
    CHECK -->|Yes| STATE{"What is already saved?"}
    STATE -->|Resolved with matching summary| REPEAT["AlreadyResolved<br/>No second write"]
    STATE -->|In Progress| UPDATE["Conditional Update<br/>Use the supplied version"]
    STATE -->|Any other state or different summary| ERROR
    UPDATE -->|Verified| DONE["Resolved<br/>Return the request ID"]
    UPDATE -->|Conflict or failure| ERROR
```

**A registered API isn't proof that its logic ran.** If the API has no main plug-in, it can still be callable and return default output values. Check the association, then verify the actual saved row. Also test the API execution privilege separately from the caller's row and column access. **Is Private** only affects discovery; it does not authorize or deny a call.

**Next:** [Call the same API from JavaScript, a flow, the Web API, or the SDK](#/learn/dynamics-365-crm/custom-apis-and-business-operations/call-the-api).

**References:** [Implement a Custom API with a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api#write-a-plug-in-for-your-custom-api) · [Register a plug-in assembly](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in).
