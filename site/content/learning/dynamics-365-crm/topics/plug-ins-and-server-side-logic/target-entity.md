---
title: The Target entity
summary: Identify the incoming Target, understand its SDK properties and values, and handle missing or explicitly cleared columns.
updated: "2026-12-11"
---

## What Target contains

`Target` is the **message input being processed**, not a copy of the complete row. Read it from `context.InputParameters["Target"]` after checking the message and the object's type. The [first plug-in](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/write-your-first-plugin#step-2-write-the-sample) changes the original Create `Target` in PreOperation so Dataverse saves the trimmed title in the same operation.

```flow-explorer
id: plugin-target-message
title: The Target type depends on the message
expanded: true
cases:
  - label: Create
    steps:
      - { label: InputParameters, detail: Target is an Entity. }
      - { label: Entity values, detail: LogicalName and the supplied Attributes describe the new row. }
    outcome: The ID can be empty before Create if the caller did not supply it. Do not require an existing row ID.
  - label: Update
    steps:
      - { label: InputParameters, detail: Target is an Entity with row identity and a sparse set of attributes. }
      - { label: Check presence, detail: A submitted key is not proof its value actually changed. }
    outcome: Compare against a registered Pre Image if the earlier value matters.
  - label: Delete
    steps:
      - { label: InputParameters, detail: Target is an EntityReference. }
      - { label: Row identity, detail: Use LogicalName and Id; an EntityReference has no Attributes collection. }
    outcome: If you need previous column values, use a supported registered Pre Image.
```

## Read the Entity properties

| Property | Meaning in plug-in code |
|---|---|
| `LogicalName` | The table's logical name, not the display name. |
| `Id` | Record GUID, when known. For the generated Create ID, inspect the supported response in PostOperation. |
| `Attributes` | The logical column keys carried by this instance. `Target`, an image, and a retrieved row can all be `Entity` instances with different attributes. |
| `KeyAttributes` | Alternate-key information when applicable. It is separate from the normal attribute collection. |
| `FormattedValues` | Display strings when returned by the service; not raw comparison values and not guaranteed in a request Target. |
| `RowVersion` | Concurrency token when supplied by the relevant SDK operation. Do not assume it is present on every Target or manufacture a value. |
| `RelatedEntities` | Related Entity collections when explicitly supplied or returned by a supported operation; not an automatic relationship load. |

Use the SDK value type that matches the schema: text is `string`, a Choice is `OptionSetValue`, Choices is `OptionSetValueCollection`, lookup is `EntityReference`, currency is `Money`, and Yes/No is `bool`. An absent attribute is not a reliable default: for example, `GetAttributeValue<bool>()` returns `false` when absent, and `GetAttributeValue<DateTime>()` returns `DateTime.MinValue`. These defaults do not prove the requester supplied a value.

## Omitted, null, and supplied are different

| Update payload | What it tells you |
|---|---|
| No summary key | The request did not supply this column. For a rule that needs the effective value, consult the registered Pre Image. |
| Summary key is present with `null` | The caller supplied a clear. Do not replace it with the older summary. |
| Summary key has text | Use that new value. Compare against the Pre Image if you need to detect a change. |

```csharp
if (!context.InputParameters.TryGetValue("Target", out var input) ||
    !(input is Entity target))
    throw new InvalidPluginExecutionException("This step expects an Entity Target.");

// For an Update scoped to the verified table and text column:
bool supplied = target.Attributes.TryGetValue(summaryLogicalName, out var raw);
```

Do not reuse this Entity-only example for Delete. Also inspect the message contract for operations with differently named inputs: `CreateMultiple` and `UpdateMultiple` use `Targets` (`EntityCollection`) when you register on those messages. `InputParameters` contains request data; `OutputParameters`, `PreEntityImages`, and `PostEntityImages` are separate parts of the execution context.

An Update step's filtering attributes control **whether the step runs**. They do not remove other submitted values from `Target`. See the [three-field example](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/entity-images#worked-example-three-fields-and-one-filtering-attribute) to compare the payload with its independently configured images.

**Next:** [Get plug-in services](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-services).

**References:** [Execution context](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/understand-the-data-context), [Entity SDK type](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.entity), [GetAttributeValue](https://learn.microsoft.com/en-us/dotnet/api/microsoft.xrm.sdk.entity.getattributevalue), and [multiple-row message inputs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plugin-multiple-operation#targets-instead-of-target).
