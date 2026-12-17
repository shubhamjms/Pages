---
title: Connect the main plug-in
summary: Attach the IPlugin class through Plug-in Type and see how it reads inputs, enforces the rule, and sets the response.
updated: "2026-12-16"
---

## Attach the class to the message

The Custom API definition is the **contract**. The `IPlugin` class is the **implementation**. For this lab, use the [reviewed ResolveRequest code](#/learn/dynamics-365-crm/custom-apis-and-business-operations#step-4-validate-local-input-and-implement-the-caller-scoped-operation) with the actual metadata mappings. Build against the supported .NET Framework and SDK, then register the assembly in the approved environment.

See the [C# implementation walkthrough](#/learn/dynamics-365-crm/custom-apis-and-business-operations/implement-the-custom-api) to read the handler in small steps. Use the [end-to-end C# lab](#/learn/dynamics-365-crm/custom-apis-and-business-operations/end-to-end-code) to run the caller and handler together without Dataverse.

In the API definition, select `Learning.Plugins.ResolveRequest` as the **Plug-in Type** and save. In PRT, use the **Assembly** and **Plugin** fields in the API designer to make the same association. Do **not** register an extra SDK message step for the main implementation. Dataverse calls this associated class at **MainOperation (30)** for the Custom API. That is different from selecting a normal plug-in stage for a standard `Update`.

```screenshot-callouts
image: ../../images/part20-learn-api-plugin-type.png
title: Attach the main handler in Power Apps
caption: Microsoft Learn reference shows the Plug-in Type lookup. Select your reviewed ResolveRequest class from the registered assembly, not the sample result.
labelsExpanded: true
callouts:
  - y: 32
    title: Plug-in Type lookup
    detail: Open the API definition and find the registered class.
  - y: 105
    title: Registered class
    detail: Verify the exact type and assembly before selecting it.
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

**References:** [Implement a Custom API with a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api#write-a-plug-in-for-your-custom-api) · [Register a plug-in assembly](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in).
