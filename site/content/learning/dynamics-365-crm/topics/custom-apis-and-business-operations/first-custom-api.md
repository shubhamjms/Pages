---
title: Create your first Custom API
summary: Register and call a small Global Action with no handler or business data, then follow the standard build order for a real operation.
updated: "2026-12-17"
---

## Start with one call and no business logic

Make a practice Action called **Check API Connection**. It takes no inputs, returns no outputs, and changes no business rows. This lets you learn the portal fields and the call before dealing with C#, table bindings, or security rules for a real operation. Use a dedicated unmanaged solution in an approved practice environment; these steps save API metadata even though the call itself does not write business data.

### 1. Create the message

Open [Power Apps](https://make.powerapps.com), verify the environment, and open **Solutions → your practice solution → New → More → Other → Custom API**. Set these fields, then save:

| Field | Practice setting |
|---|---|
| **Display Name / Name** | `Check API Connection` |
| **Unique Name** | Your solution publisher's prefix plus `_CheckApiConnection`, for example `learn_CheckApiConnection`. Copy the exact name you save. |
| **Description** | `Confirms the caller can reach a Dataverse Action. Does not change rows.` |
| **Owner** | Leave the form's default owner unless your practice solution requires a different owner. |
| **Binding Type / Bound Entity Logical Name** | Select **Global** and leave the table field blank. No row ID is needed. |
| **Is Function / Is Private** | **No** for both: this is a discoverable Action. |
| **Enabled for Workflow** | **No**. This check is not called by a classic workflow. |
| **Allowed Custom Processing Step Type** | **None**. |
| **Execute Privilege Name** | Leave blank for this check only; it has no business logic or data access. |
| **Plug-in Type** | Leave blank for this check only. |
| **Request parameters / Response properties** | Add none. |

See the [labeled Power Apps form](#/learn/dynamics-365-crm/custom-apis-and-business-operations/api-settings#read-the-power-apps-definition-form) for field locations. Its callouts describe the **next** exercise, so use the values in the table above for this Global Action. If you're working in the Plug-in Registration Tool instead, see the [labeled PRT form](#/learn/dynamics-365-crm/custom-apis-and-business-operations/create-the-api#open-the-custom-api-designer).

### 2. Call it and verify the result

From an approved, authenticated Web API client, send the following request to the **Dataverse organization URL**, not `make.powerapps.com`. Substitute the exact unique name you saved. For caller identity and permissions, see [Check who is calling Dataverse](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/caller-identity).

```http
POST [Org URI]/api/data/v9.2/[ApiUniqueName]
Content-Type: application/json

{}
```

Expect **204 No Content**. There's no JSON to read because the Action has no response properties. If Dataverse can't find it, check the organization, exact name, and Action/Global settings in the service's `$metadata`. For an access error, check the caller's permissions rather than switching to an administrator to make the test pass.

**What this proves:** Dataverse recognized the message and accepted the call from that caller. It does **not** prove that a plug-in ran, a row changed, or a business rule passed.

## Standard build order for a real Custom API

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Standard order for a plug-in-backed Custom API
    accDescr: Design the contract, write and test the handler, register the assembly, create the definition and parameters, attach the handler, then call and verify the operation.
    DESIGN["1. Design the contract<br/>Action or Function, binding, inputs, outputs, access"] --> BUILD["2. Build and test locally<br/>Visual Studio and the offline lab"]
    BUILD --> REGISTER["3. Register the assembly<br/>Plug-in Registration Tool"]
    REGISTER --> CREATE["4. Create the API and its parameters<br/>Power Apps solution or PRT"]
    CREATE --> LINK["5. Attach the class<br/>Set Plug-in Type; no separate main step"]
    LINK --> VERIFY["6. Call and verify<br/>Client or flow, actual outcome and saved data"]
```

Next, look at the [solution components](#/learn/dynamics-365-crm/custom-apis-and-business-operations/api-components) before designing the Resolve Request contract. Unlike the first exercise, it is **Entity-bound**, has typed inputs and outputs, and needs a C# handler. You can save the API definition before the assembly is ready, but attach the registered **Plug-in Type** before testing any business behavior. If you select the class while creating the API, the attachment step is just a verification.

**References:** [Create a Custom API in Power Apps](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-maker-portal) · [Invoke a Custom API without a plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api) · [Call Actions through the Dataverse Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-actions).
