---
title: Custom API solution components
summary: See what belongs in the solution and how the API definition, parameters, plug-in assembly, and callers fit together.
updated: "2026-12-17"
---

## What goes in the solution?

A Custom API is a named Dataverse message. In Power Apps, **Solutions → your unmanaged solution → Objects → New → More → Other** lists three separate component types. Start with **Custom API**. Each input and output is its own record linked to that API, not a column you add to the Service Request table.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Components of a plug-in-backed Custom API
    accDescr: The API definition owns request parameters and response properties and points to a plug-in type from a registered assembly. The handler reads the inputs, uses the bound table, and sets the outputs the client receives.
    API["Custom API definition<br/>Resolve Request"]
    REQUEST["Request parameter records<br/>ResolutionSummary and ExpectedRowVersion"] -->|Inputs| API
    API -->|Plug-in Type lookup| TYPE["Registered IPlugin class<br/>Learning.Plugins.ResolveRequest"]
    ASSEMBLY["Registered assembly or package"] -->|Contains| TYPE
    TYPE -->|Checks and updates| TABLE["Custom Service Request table<br/>Stage, summary, row version"]
    API -->|Declares| RESPONSE["Response property records<br/>RequestId and Outcome"]
    TYPE -->|Populates OutputParameters| RESULT["Returned values<br/>RequestId and Outcome"]
    RESPONSE -->|Define result shape| RESULT
```

| Component | What it does | Northstar example |
|---|---|---|
| **Custom API** | Defines the callable name, Action/Function, binding, access, and extension policy. | **Resolve Request**, an Action bound to one Service Request. |
| **Custom API Request Parameter** | Declares one input key, type, and whether it can be omitted. | Two required strings. Dataverse supplies the bound `Target`; don't create it manually. |
| **Custom API Response Property** | Declares one output key and type. It doesn't calculate the result. | A `Guid` for `RequestId` and a `String` for `Outcome`. |
| **Plug-in assembly or package and type** | Holds the deployable code. The API's **Plug-in Type** lookup selects the class, not the DLL name. | The `ResolveRequest` class reads inputs, checks access and state, and sets the outputs. No extra SDK step for the main handler. |
| **Table and columns** | Are schema dependencies if the API binding or code uses them. | The custom Service Request table, stage Choice, and summary column. Include dependencies in the release or verify that the target already has them. |

**What's separate?** A caller (model-driven app command, cloud flow, or external service) can be deployed separately. A solution-aware flow needs its connection reference configured for the target environment. Caller access, the optional execution privilege, and access to rows/columns must also be verified there; the solution import alone does not grant access. A catalog, webhook, or worker is an optional **integration** component, not a requirement for calling an API.

**Before handoff:** Check that the release includes the API, each input and output record, its implementing assembly/type, and required schema dependencies. In the target, verify the association and the contract with the intended caller. [Read the definition fields](#/learn/dynamics-365-crm/custom-apis-and-business-operations/api-settings) next.

**References:** [Create the three Custom API components in Power Apps](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-maker-portal) · [Custom API tables and relationships](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables).
