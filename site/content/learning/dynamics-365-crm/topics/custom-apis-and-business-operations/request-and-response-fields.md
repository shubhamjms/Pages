---
title: Request parameters and response properties
summary: Read both Power Apps forms, choose the right field types, and map exactly what the caller sends and receives.
updated: "2026-12-17"
---

## Request parameter: what the caller sends

After saving the parent API in your approved practice solution, choose **New → More → Other → Custom API Request Parameter**. Create a record for each explicit input. Parameters are identified by name, not position. For this Entity-bound API, `Target` is implicit; add only `ResolutionSummary` and `ExpectedRowVersion`.

```screenshot-callouts
image: ../../images/part20-training-api-request.png
title: New request parameter in Power Apps
caption: Actual blank form captured in the practice environment. Type starts at Boolean here; change it to String for both Northstar inputs. The Owner row is not shown.
labelsExpanded: true
callouts:
  - y: 34
    title: Custom API lookup
    detail: Select the saved Resolve Request API for each input.
  - y: 107
    title: Unique Name
    detail: Enter ResolutionSummary for one input and ExpectedRowVersion for the other.
  - y: 178
    title: Name
    detail: Use the API unique name, a dot, then the input key.
  - y: 250
    title: Display Name
    detail: Use readable words, such as Expected Row Version.
  - y: 321
    title: Description
    detail: Say where the caller gets the value and what format to use.
  - y: 397
    title: Type
    detail: Change Boolean to String for both Northstar inputs.
  - y: 468
    title: Logical Entity Name
    detail: Leave blank. These inputs are text, not row references.
  - y: 539
    title: Is Optional
    detail: Keep No. Resolve Request requires both inputs.
```

| What to fill | First input | Second input |
|---|---|---|
| **Custom API** | Select the saved **Resolve Request** API. | Select the same API. |
| **Unique Name** | `ResolutionSummary` | `ExpectedRowVersion` |
| **Name** (example with `learn` prefix) | `learn_ResolveRequest.ResolutionSummary` | `learn_ResolveRequest.ExpectedRowVersion` |
| **Display Name** | `Resolution Summary` | `Expected Row Version` |
| **Description** | `Required summary of the work completed.` | `Required version digits from the target row's ETag.` |
| **Type / Logical Entity Name / Is Optional** | **String / blank / No** | **String / blank / No** |

These are field definitions, not example values to save in the form. When you **call** the Action, `ResolutionSummary` might be `Replaced the charger.` and `ExpectedRowVersion` must come from the row you just read. For example, an ETag of `W/"118042"` means send `"118042"` as text for this contract.

```screenshot-callouts
image: ../../images/part20-learn-maker-input.png
title: Saved request parameter reference
caption: Microsoft Learn shows a saved StringParameter input. Use it to see which fields lock after creation, not as the values for Northstar.
labelsExpanded: true
callouts:
  - y: 243
    title: Custom API lookup
    detail: Link the input to the API it belongs to.
  - y: 292
    title: Unique Name
    detail: This is the exact key that the caller sends.
  - y: 488
    title: Type
    detail: Choose String for the summary and observed row version.
  - y: 585
    title: Is Optional
    detail: No means the caller must supply this input.
```

## Response property: what the handler returns

Choose **New → More → Other → Custom API Response Property**. Add one property per result. An Action can have no outputs; a Function must declare at least one. Use the saved Microsoft Learn form below to locate the fields, then fill in the values in the table for Northstar.

```screenshot-callouts
image: ../../images/part20-learn-maker-output.png
title: Power Apps response property form
caption: Microsoft Learn shows a saved StringProperty result. For Northstar add RequestId as Guid and Outcome as String. There is no Is Optional field on this form.
labelsExpanded: true
callouts:
  - y: 241
    title: Custom API lookup
    detail: Link each result property to your Resolve Request API.
  - y: 291
    title: Unique Name
    detail: Enter RequestId for one output and Outcome for the other.
  - y: 485
    title: Type
    detail: Use Guid for RequestId and String for Outcome.
  - y: 534
    title: Logical Entity Name
    detail: Leave blank for scalar types such as Guid and String.
```

| What to fill | First output | Second output |
|---|---|---|
| **Custom API** | Select the saved **Resolve Request** API. | Select the same API. |
| **Unique Name** | `RequestId` | `Outcome` |
| **Name** (example with `learn` prefix) | `learn_ResolveRequest.RequestId` | `learn_ResolveRequest.Outcome` |
| **Display Name** | `Request ID` | `Outcome` |
| **Description** | `ID of the Service Request targeted by the call.` | `Resolved for a new transition, or AlreadyResolved for a matching repeat.` |
| **Type / Logical Entity Name** | **Guid / blank** | **String / blank** |

The form declares the keys and types. The handler puts the **actual** row ID in `RequestId` and the result in `Outcome` at runtime. There is no **Is Optional** field for a response property.

## Fields on the two forms

| Field | What it means |
|---|---|
| **Custom API** | Parent lookup. Select the correct API first; a member belongs to only one API. |
| **Unique Name** | Exact member key, including case. For example, `ResolutionSummary` in `InputParameters` or `Outcome` in `OutputParameters`. Member keys don't need the publisher prefix. |
| **Name** | Solution inventory name. `<ApiUniqueName>.<MemberUniqueName>` makes similarly named records easy to distinguish. |
| **Display Name / Description** | User-facing label and help text. Describe what a value means, not just its type. |
| **Type** | Type accepted or returned by Dataverse. Check the actual Web API metadata and the client or connector's supported types. |
| **Logical Entity Name** | For a table-specific **Entity** or **EntityReference**, use the table logical name where applicable. Leave it blank for scalars. A response of type **EntityCollection** cannot specify a Logical Entity Name. This is not the API's bound table setting. |
| **Is Optional** | Input only. **No** requires a value; the handler still rejects blank or invalid values. **Yes** lets callers omit it, so define what happens when it's missing. |
| **Owner / Is Customizable** | Owner is the user or team that owns this definition record. Is Customizable is a separate managed property for releases. Neither field defines who can see business data. |

**Locked after save:** Parent API, Unique Name, Type, Logical Entity Name, and (inputs only) Is Optional. Use **Is Optional = Yes** only when omission is valid and the handler has an explicit default or behavior for it. The internal definition row ID is assigned by Dataverse; callers don't use it.

## Choose a data type

| Available types | Use for |
|---|---|
| **Boolean**, **String**, **StringArray** | A yes/no flag, text, or a list of strings. |
| **Integer**, **Decimal**, **Float**, **Money** | A whole number, exact decimal, approximate floating-point number, or monetary value. Document rounding and currency separately. |
| **DateTime**, **Picklist** | A date/time (define time-zone expectations) or a Choice value (document numeric values, not just display labels). |
| **Guid**, **EntityReference** | An ID alone, or a reference carrying the table and row identity. A reference does not include the row's data. |
| **Entity**, **EntityCollection** | One Dataverse row object or a collection of row objects. Return only the fields callers need and may read. |

**Northstar's response** has two properties, `RequestId` and `Outcome`. The Web API returns a JSON object with both keys. A single `Entity` or `EntityCollection` output is returned directly as that type rather than a wrapper with the property name. Always check the published contract before writing a parser.

**References:** [Request and response field definitions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api-tables#customapirequestparameter-table-columns) · [Power Apps forms and response shapes](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-maker-portal).
