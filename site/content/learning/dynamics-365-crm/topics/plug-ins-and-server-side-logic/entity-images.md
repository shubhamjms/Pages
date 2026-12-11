---
title: Pre Image and Post Image
summary: See when each image exists, how the message and registered stage affect availability, and how to read multiple snapshots by alias.
updated: "2026-12-11"
---

## Timeline: where the images come from

An **entity image** is a snapshot of selected columns supplied to a specific plug-in **step**. It is not a screenshot, the incoming request, or a fresh database read. It is available only when the message and stage support it **and** you register it on that step.

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Dataverse pipeline stages in one row
    accDescr: Read from left to right. PreValidation and PreOperation come before MainOperation. Synchronous PostOperation comes before commit. Asynchronous PostOperation runs later.
    P10["10 PreValidation"] --> P20["20 PreOperation"]
    P20 --> P30["30 MainOperation<br/>Platform-managed"]
    P30 --> P40["40 PostOperation (sync)"]
    P40 --> COMMIT["Commit"]
    COMMIT -. "later" .-> ASYNC["40 PostOperation (async)"]
    classDef platformManaged fill:#f1f3f5,stroke:#64748b,stroke-width:2px,stroke-dasharray:6 4,color:#334155;
    class P30 platformManaged
```

**Pre Image** = values from **before** stage 30. A supported step can receive it before or after stage 30. **Post Image** = values from **after** stage 30, available only to supported PostOperation steps.

In synchronous PostOperation, the **Post Image is not proof of commit**. The operation could still roll back. An asynchronous step reads the registered snapshot from the original operation, not the latest row.

## Target vs Pre Image vs Post Image

| What to check | Target | Pre Image | Post Image |
|---|---|---|---|
| What it contains on Update | The row identity and fields supplied in the request, including explicit clears. Earlier handlers can modify the working `Target`. | Selected column values **before** the core operation. | Selected column values **after** the core operation. |
| Where to read it | `context.InputParameters["Target"]` | `context.PreEntityImages["Before"]` | `context.PostEntityImages["After"]` |
| When to use it | You only need the submitted values, or want to change a submitted field in PreOperation before Dataverse writes it. | You need an old value, want to check whether a submitted value actually changed, or need an existing value that the request omitted. | You need the resulting value after Dataverse processes the operation, such as a selected value set by a default or an earlier PreOperation handler. |
| When to register an image | No image is needed to read a field already in `Target` if its submitted value is all you need. | Register it on the supported step if your rule depends on an earlier value. Select only the columns needed. | Register it on a supported PostOperation step if your logic depends on the after-values. Register **both** if you need a before-and-after comparison there. |

## Image availability by stage

**Yes** means the message and table support that image at the stage and you registered it on that step. Images contain only selected columns; they are not supplied automatically.

| Stage | Number | Transaction timing | Pre Image | Post Image | Notes |
|---|---:|---|---|---|---|
| PreValidation | 10 | Usually outside the initial transaction. A nested request can already be in one. | **Yes, for supported existing-row operations** | *No* | Microsoft's [Update tutorial](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-update-plug-in#add-an-image) registers a Pre Image on a PreValidation step. Check `IsInTransaction` for the actual invocation. |
| PreOperation | 20 | Inside the transaction, before the core operation | **Yes, where supported** | *No* | Read previous values from the Pre Image. To change submitted fields for the original write, edit `Target` here. |
| MainOperation | 30 | Inside the transaction; Dataverse performs the core operation | Not a standard step | Not a standard step | Developers cannot select this stage when registering a standard Create, Update, or Delete step. |
| PostOperation (sync) | 40 | **Inside** the transaction, after the core operation and **before commit** | **Yes, where supported** | **Yes, where supported** | Use registered snapshots to compare before and after. The original write can still roll back. |
| PostOperation (async) | 40 | Outside the original transaction, after the original commit | **Yes, where supported** | **Yes, where supported** | The later job receives registered snapshots; it does not fetch the latest row. |

## Compare images by event

Read the stage row left to right. The **Pre Image** box above the row connects to the arrow **before** stage 30; the **Post Image** box below the row connects to the arrow **after** stage 30. Images are supplied only on supported steps where they are registered. A gray image box means the image is unavailable for that event. The gray **MainOperation** box is platform-managed.

### Create

![Create image timing: Pre Image above the before-stage arrow is unavailable. Post Image below the after-stage arrow can be supplied to a registered PostOperation step.](../../images/part17-image-timing-create.svg)

There is no Pre Image. Use `Target` for the submitted values. Register a **Post Image** on a supported PostOperation step if you need selected values of the created row.

### Update

![Update example: no image registered at PreValidation, Pre Image at PreOperation, and both Pre Image above and Post Image below MainOperation supplied to the two PostOperation steps when registered.](../../images/part17-image-timing-update.svg)

This example registers **no image at PreValidation**, a **Pre Image at PreOperation**, and **both a Pre Image and a Post Image on each PostOperation step** (sync and async). Compare `Before` and `After` by alias; `Target` is the submitted patch, not either snapshot.

These are **example registrations**, not automatic behavior. Microsoft's [Update tutorial](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/tutorial-update-plug-in#add-an-image) shows a supported PreValidation step with a registered Pre Image. A PreOperation step receives a Pre Image only if the message supports it and you've registered it.

### Delete

![Delete image timing: Pre Image above the before-stage arrow can supply selected previous values. Post Image below the after-stage arrow is unavailable because the row was deleted.](../../images/part17-image-timing-delete.svg)

There is no Post Image. Use the `EntityReference` in `Target` for the row ID and a registered **Pre Image** for selected values of the deleted row.

### Create, Update, and Delete at a glance

| Operation | Stage | Stage no. | Transaction scope | Pre Image | Post Image | Notes |
|---|---|---:|---|---|---|---|
| Create | PreValidation | 10 | Usually outside the initial transaction | *No* | *No* | No previous row exists. |
| Create | PreOperation | 20 | Inside, before the core write | *No* | *No* | `Target` carries the submitted values. |
| Create | PostOperation (sync) | 40 | Inside, before commit | *No* | **Yes** | Selected values from the new row; the write is not yet committed. |
| Create | PostOperation (async) | 40 | Outside, after the original commit | *No* | **Yes** | The registered snapshot describes the original Create. |
| Update | PreValidation | 10 | Usually outside the initial transaction | **Yes** | *No* | A supported step can receive selected previous values. |
| Update | PreOperation | 20 | Inside, before the core write | **Yes** | *No* | Pre Image holds old values; `Target` includes fields submitted in the request, not necessarily changed fields. |
| Update | PostOperation (sync) | 40 | Inside, before commit | **Yes** | **Yes** | Compare previous and updated values without assuming commit. |
| Update | PostOperation (async) | 40 | Outside, after the original commit | **Yes** | **Yes** | Both snapshots can describe the original Update, not later edits. |
| Delete | PreValidation | 10 | Usually outside the initial transaction | **Yes** | *No* | A supported step can receive selected previous values. |
| Delete | PreOperation | 20 | Inside, before the core write | **Yes** | *No* | The Pre Image can preserve values before deletion. |
| Delete | PostOperation (sync) | 40 | Inside, before commit | **Yes** | *No* | The row has been deleted by the core operation; there is no Post Image. |
| Delete | PostOperation (async) | 40 | Outside, after the original commit | **Yes** | *No* | The registered Pre Image is still the earlier snapshot. |

### Other messages

Other supported messages can name a different request parameter. Use the actual registered message rather than assuming every one uses `Target`.

| Documented message | Request property the image can represent |
|---|---|
| `Create`, `Update`, `Delete`, `Assign`, `Route` | `Target` |
| `Merge` | `Target` for the parent row, or `SubordinateId` for the merged row |
| `DeliverIncoming`, `DeliverPromote` | `EmailId` |
| `Send` | `FaxId`, `EmailId`, or `TemplateId`, as applicable |
| `SetState` | `EntityMoniker` |

These are documented single-operation image messages. The table/message combination and stage still have to support the requested image type; check the registration options. For a step explicitly registered on supported `CreateMultiple` or `UpdateMultiple` messages, use `IPluginExecutionContext4`. Its `PreEntityImagesCollection` and `PostEntityImagesCollection` arrays align with the entities in `Targets`. That is different from registering two aliases on one single-row step.

## Worked example: three fields and one filtering attribute

Casey sends an Update with **Request Title**, **Priority**, and **Resolution Summary**. The step filters on **Priority only**.

**The step runs because Priority is in the request. `Target` still carries all three submitted fields.** Filtering attributes decide **whether the step runs**; they do not trim the payload or select image columns.

### What each source contains

| Field | Target (submitted) | Pre Image `Before` | Post Image `After` |
|---|---|---|---|
| Request Title | `Wi-Fi drops after sign-in` | Not selected | `Wi-Fi drops after sign-in` |
| Priority | `High` | `Normal` | `High` |
| Resolution Summary | `null` (explicit clear) | `Adapter replaced.` | Selected, but cleared; the key may be absent. |
| Follow-up Time | Not submitted | `Day 5, 11:00` | Not selected |

This example assumes the Update is allowed, no other step alters these values, and the supported **Update → PostOperation (sync)** step registers the columns shown for `Before` and `After` independently.

- **Want the submitted title or priority?** Read `Target`. You do not need a Pre Image for those new values.
- **Want to know whether Priority actually changed?** Compare submitted `High` with previous `Normal` in `Before`. Submitting `High` again can still trigger the step, even when the previous value is already `High`.
- **Want Follow-up Time, which wasn't submitted?** Read `Before` for the old value. If your rule needs the resulting value, select that column in `After` on a supported PostOperation step.
- **Want the effective Resolution Summary before the write?** `Target` contains the key with `null`, so the clear wins. Use the old value from `Before` only when `Target` omits the key.
- **What if only Request Title and Resolution Summary are submitted?** This Priority-filtered step does not run. Its images are not delivered to this handler for that request.

[Microsoft Learn: Filtering attributes match submitted columns, not necessarily changed values](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/include-filtering-attributes-plugin-registration).

## Multiple images and aliases

Configure each image **under the step that needs it**. Give each snapshot within its collection a distinct alias. For example, on a PostOperation Update you could register **Before** with Request Stage and Resolution Summary and **After** for those same columns. If a distinct set of previous values is genuinely needed, it can have a separate alias such as `BeforeRouting`; do not register overlapping snapshots unnecessarily.

| PRT field | Worked setting | Why it matters |
|---|---|---|
| Image type | Pre Image or Post Image | Selects which point in the operation to snapshot. |
| Name | `Previous resolution fields` | A readable description in the tool. |
| Entity Alias | `Before` | The key passed to `PreEntityImages`, not the display name. |
| Message property and Parameters | `Target` for Update; select only the needed columns | Identifies the row source and the snapshot's column projection. |

```csharp
if (!context.PreEntityImages.TryGetValue("Before", out Entity before))
    throw new InvalidPluginExecutionException("Register the Before pre-image for this Update step.");

if (!context.PostEntityImages.TryGetValue("After", out Entity after))
    throw new InvalidPluginExecutionException("Register the After post-image for this PostOperation step.");
```

This excerpt requires an **Update PostOperation** step configured with both aliases. A PreOperation validator should only require its Pre Image. An absent key in an image can mean the column was excluded or its value was null; verify the selected parameters in PRT. For effective values on Update, a key present on `Target` wins, **including explicit null**. An omitted key can fall back to the verified pre-image.

## Define and read a Pre Image in C#

**Example:** The saved Resolution Summary is `Adapter replaced.` and the incoming Update changes it to `Adapter and cable replaced.`. Read the old value from the Pre Image, not from `Target`.

### Define the image in PRT

1. On the approved Service Request table, select the plug-in's **Update → PreOperation → Synchronous** step. Right-click that step and choose **Register New Image**.
2. Enter the settings below. Use the actual table and column from your environment; `learn_resolutionsummary` is an example logical name.
3. Register the image and confirm it appears under that **Update** step.

| PRT field | Setting for this example |
|---|---|
| Image Type | **Pre Image** |
| Name | `Previous resolution summary` (the label in PRT) |
| Entity Alias | `Before` (the key used in C#) |
| Message Property, if shown | `Target` |
| Parameters | Select **Resolution Summary** only; verify its logical name. Do not select all columns. |

A Post Image is not needed to read the old value. For the full deployment workflow, see [Add a pre-image in the PRT guide](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-registration#add-a-pre-image-for-the-advanced-update-step).

### Read the previous column in Execute

Put this excerpt in the registered Update plug-in's `Execute` method after obtaining the `IPluginExecutionContext` as `context`. Use `Microsoft.Xrm.Sdk` for the SDK types.

```csharp
const string summaryColumn = "learn_resolutionsummary"; // Use the verified logical name.

if (!context.PreEntityImages.TryGetValue("Before", out Entity before))
{
    throw new InvalidPluginExecutionException(
        "Register the Pre Image with alias Before on this Update step.");
}

string previousSummary = before.GetAttributeValue<string>(summaryColumn);
```

`TryGetValue` finds the snapshot named by the **alias** `Before`, not the PRT display name. `GetAttributeValue<string>` then reads the previous text from that snapshot. In this example `previousSummary` is `Adapter replaced.`. If the image exists but the attribute is absent, the string read returns `null`. Verify that the column is selected in **Parameters** before interpreting `null` as an empty previous value. A missing **image** is a setup error, not an empty column.

**Next:** [Set up a plug-in project](#/learn/dynamics-365-crm/plug-ins-and-server-side-logic/plugin-project-setup).

**References:** [Image support and registration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in#define-entity-images), [pipeline stages and transactions](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework#event-execution-pipeline), [execution context](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/understand-the-data-context), and [images for multiple-row messages](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-plugin-multiple-operation#entity-images).
