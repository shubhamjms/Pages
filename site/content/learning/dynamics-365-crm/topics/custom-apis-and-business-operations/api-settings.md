---
title: Custom API fields, explained
summary: Read every field on the Power Apps Custom API form and learn what affects routing, access, discovery, and extensions.
updated: "2026-12-17"
---

## Read the Power Apps definition form

Open **Solutions → your solution → Objects → New → More → Other → Custom API**. Decide which operation you're building before copying values: **Check API Connection** is Global and does nothing to a row; **Resolve Request** is bound to one Service Request and can write to it.

Start with two decisions: **Is Function** says what the operation does; **Binding Type** says what the call points to. See [simple examples of which options to pick](#/learn/dynamics-365-crm/custom-apis-and-business-operations/design-the-contract#put-the-two-choices-together).

```screenshot-callouts
image: ../../images/part20-training-api-definition.png
title: New Custom API in Power Apps
caption: Actual blank form captured in the practice environment. The form shows defaults; the labels tell you what to enter for Resolve Request. The Owner row is not shown.
labelsExpanded: true
callouts:
  - y: 33
    title: Unique Name
    detail: Enter learn_ResolveRequest if learn is your publisher prefix.
  - y: 145
    title: Name and Display Name
    detail: Enter Resolve Request in both. Callers use Unique Name instead.
  - y: 252
    title: Description
    detail: Describe the rule and what a successful call changes.
  - y: 325
    title: Binding Type
    detail: Change Global to Entity to target one Service Request row.
  - y: 394
    title: Bound Entity Logical Name
    detail: Enter the verified table logical name, not Service Request.
  - y: 467
    title: Is Function
    detail: Keep No. Resolve Request is an Action and can write data.
  - y: 538
    title: Is Private
    detail: Keep No to make the lab discoverable. This is not a security switch.
  - y: 610
    title: Enabled for Workflow
    detail: Keep No unless an eligible classic workflow needs this Action.
  - y: 683
    title: Extra processing steps
    detail: Keep None for this lab. Choose Async Only for event listeners.
```

In the full form, scroll down for **Execute Privilege Name** and **Plugin Type**. The saved reference below shows where those fields sit. Its sample values are not the Northstar configuration.

```screenshot-callouts
image: ../../images/part20-learn-maker-definition.png
title: Power Apps Custom API definition
caption: Microsoft Learn reference shows a saved Global Action. The lock icons indicate fields you must get right at creation. Use the table below to configure the Northstar Action instead.
labelsExpanded: true
callouts:
  - y: 242
    title: Unique Name
    detail: The SDK and Web API use the exact prefixed name you saved.
  - y: 444
    title: Binding and table
    detail: Global leaves the table blank. Entity requires a logical name.
  - y: 540
    title: Is Function
    detail: No means Action (POST). Yes means Function (GET).
  - y: 590
    title: Is Private
    detail: Hides metadata. It does not authorize or deny a call.
  - y: 637
    title: Enabled for Workflow
    detail: Applies to compatible classic workflows, not cloud flows.
  - y: 693
    title: Extension steps
    detail: Controls extra steps, not whether the main handler runs.
  - y: 743
    title: Execute Privilege Name
    detail: Enter an approved privilege name, not a role name.
  - y: 796
    title: Plug-in Type
    detail: Select the registered ResolveRequest class for the Northstar lab.
```

## What each field does

| Field | What it controls | Northstar choice |
|---|---|---|
| **Owner** | User or team that owns the definition record. This is not the runtime caller or the plug-in's execution identity. | Leave the reviewed solution record owner in place. |
| **Unique Name** (locked) | Exact Dataverse message name. Use the solution publisher's prefix; the SDK and Web API use this name, not the label. | `learn_ResolveRequest` is an example; verify your prefix. |
| **Name** | Primary name shown in the solution list. | `Resolve Request`. |
| **Display Name** | Human-readable label shown to makers or users where supported. | `Resolve Request`. |
| **Description** | Help text explaining what the operation does and when to call it. | `Resolves one Service Request with a checked summary and row version.` |
| **Binding Type** (locked) | Choose **Global** if no table context is needed; **Entity** to target one row and get an implicit `Target`; **EntityCollection** to scope the call to a table's entity set, not to an automatic list of selected rows. | **Entity**. |
| **Bound Entity Logical Name** (locked) | Table logical name for Entity or EntityCollection; blank for Global. Not the display name or Web API entity-set name. | Actual custom Service Request table logical name. |
| **Is Function** (locked) | Choose **No** for an Action (`POST`), including operations that write data. Choose **Yes** for a read-only Function (`GET`) with at least one declared response property. | **No**, because this operation writes. |
| **Is Private** | **Yes** hides the message from Web API `$metadata` and code generation. A caller that knows the contract can still invoke it if authorized. | **No** for a discoverable practice contract. |
| **Enabled for Workflow** (locked) | Exposes a compatible Action to the **classic** workflow designer. It is not the Power Automate **Perform a bound action** switch and isn't shown by the PRT designer. | **No** for this lab. |
| **Allowed Custom Processing Step Type** (locked) | **None** blocks additional custom steps. **Async Only** allows extra asynchronous listeners. **Sync and Async** also allows synchronous extensions that may change or reject the operation. None of these options replaces the main handler. | **None**; this operation doesn't publish an integration event. |
| **Execute Privilege Name** | Optional **existing** Dataverse privilege required to run the message. Blank adds no API-specific privilege check; table, row, and column access still apply to work performed as the caller. | Use the privilege approved for the lab. Don't type an invented name or grant an administrator role as a shortcut. |
| **Plug-in Type** | Lookup for the registered main implementation. Leave it empty for a no-code smoke test or when intentionally defining the message first. Without it, no main code runs and declared outputs can have default values. | Select `Learning.Plugins.ResolveRequest` after registering the assembly and before testing business behavior. |

**Locked means choose before the first save.** For a published contract, review callers before replacing or versioning a locked field. Start with [what Action and binding mean](#/learn/dynamics-365-crm/custom-apis-and-business-operations/design-the-contract).

**Not part of the call:** **Is Customizable** is a **managed property**, not a runtime switch. Review it on the API and on each input/output component before shipping a managed solution. It limits downstream changes to those components; even with it off, downstream solutions can add optional inputs or response properties, so callers should handle additive fields. Dataverse assigns an internal definition row ID, which is not the message name or target row ID.

**References:** [Custom API column definitions and locked fields](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables#custom-api-table-columns) · [Managed customization, privileges, and extension modes](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api).
