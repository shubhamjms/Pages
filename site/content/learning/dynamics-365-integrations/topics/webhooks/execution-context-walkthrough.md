---
title: "Read the native Dataverse event payload"
summary: "Decode Target and entity images, distinguish field inclusion from actual change, and map a real submission intent without assuming the whole order is present."
updated: "2026-12-23"
learningNotes:
  bestPractice: "Match the actual message, stage, table, image aliases, and configured columns before interpreting execution context."
  commonError: "Treating the native key/value arrays as a custom order object or confusing platform OperationId with your business idempotency key."
  remember: "Target is not a complete row. Images describe selected values at execution time; related lines require an explicit data read."
---

## Native format, synthetic example

Microsoft documents webhook bodies as serialized `RemoteExecutionContext`. The same broad execution-context model is used by native Azure service endpoints. This lesson follows that **real JSON shape**, but all IDs and values in the fixture are synthetic.

It is not a screenshot or capture of your tenant, and it does not claim that every Dataverse operation produces exactly these properties.

## Match the event registration

Match these values to the decoder; other CRM scenarios need a matching implementation.

| Registration | Lab value | Simple reason |
| --- | --- | --- |
| Message | `Update` | Observe a new submission on a saved order |
| Table | `salesorder` | Matches the source mapping |
| Stage | PostOperation, `40` | Use the after-operation context |
| Mode | Asynchronous, `1` | Do not make CRM wait for warehouse processing |
| Filtering attribute | `learn_integrationoperationid` | Restrict events to the submission column |
| Pre-image alias | `PreImage` | Read the previous operation value |
| Post-image alias | `PostImage` | Read the resulting operation and name |
| Image columns | `name`, `learn_integrationoperationid` | Include only what the decoder reads |
| Training scope | Name starts with `TRAINING-` | Block real business orders |

The custom column is **not built in**. Create it only in an approved solution/environment as described in the [sandbox setup](#/learn/dynamics-365-integrations/end-to-end-order/dataverse-sandbox-setup).

### Use the existing PRT step learning

```screenshot-callouts
image: ../../../plugin-registration-tool/images/prt-step-dialog.png
title: Actual PRT step controls
caption: Unchanged Microsoft Learn Account Create example reused from the registration course. It identifies real controls, not this lab's values. Our decoder requires salesorder Update, the operation-column filter, asynchronous PostOperation, and the selected endpoint as handler.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework
labelsExpanded: true
callouts:
  - y: 132
    title: Message
    detail: Use Update here, not the Create value in Microsoft's example.
  - y: 164
    title: Primary Entity
    detail: Use the logical table name salesorder.
  - y: 230
    title: Filtering Attributes
    detail: Include learn_integrationoperationid, not the primary key.
  - y: 263
    title: Event handler
    detail: Select the saved native endpoint or HTTP webhook for your route.
  - y: 460
    title: Stage and mode
    detail: This decoder requires asynchronous PostOperation, 40 and 1.
```

Follow [Register a step](#/learn/plugin-registration-tool/register-a-step) for the full field reference. Open the dialog from the **saved destination**. Do not accidentally attach this event to an unrelated plug-in class.

Use the saved endpoint as handler and keep Calling User unless another identity is approved. For execution order, impersonation and job-cleanup options, use the field reference rather than copying the screenshot.

**More detail:** [Microsoft Learn: plug-in step and image registration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in), [webhook registration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook).

Filtering attributes determine whether the Update includes a column; they do **not** prove its value changed. The decoder compares the configured before/after operation values.

### Register two explicitly named images

```screenshot-callouts
image: ../../../plugin-registration-tool/images/prt-image-dialog.png
title: Actual PRT image controls
caption: Unchanged Microsoft Learn image dialog reused from the registration course. Its example uses account, name and alias a. Our lab needs two selected-column definitions with the distinct aliases PreImage and PostImage; do not copy the example alias.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-plug-in#define-entity-images
labelsExpanded: true
callouts:
  - y: 168
    title: Parent step
    detail: Confirm the image belongs to the destination step you just saved.
  - y: 530
    title: Image type
    detail: Register a pre-image, then a separate post-image for this lab.
  - y: 610
    title: Entity Alias
    detail: Match PreImage and PostImage exactly, including case.
  - y: 648
    title: Selected columns
    detail: Select name and learn_integrationoperationid, not all attributes.
  - y: 694
    title: Register Image
    detail: Save each definition under the correct step.
```

| Definition | Type | Entity Alias | Selected columns |
| --- | --- | --- | --- |
| Before submission | Pre Image | `PreImage` | `name`, `learn_integrationoperationid` |
| After submission | Post Image | `PostImage` | `name`, `learn_integrationoperationid` |

For this decoder, do **not** use **Both** with one shared alias: the code requires `PreImage` in the before collection and `PostImage` in the after collection. The [Register an image](#/learn/plugin-registration-tool/register-an-image) lesson explains those controls and their message/stage restrictions.

## Inspect the representative payload

```capstone-code
Fixtures/salesorder-update.json
```

| Property | Meaning in this scenario |
| --- | --- |
| `MessageName`, `PrimaryEntityName` | Which operation/table triggered the event |
| `PrimaryEntityId` | The order row GUID |
| `Stage`, `Mode` | Pipeline position and execution mode |
| `CorrelationId` | Platform trace correlation, not authorization |
| Top-level `OperationId` | Platform operation identity; **not** the custom warehouse submission key |
| `InputParameters` | A key/value array; locate its `Target` entry |
| `Target.Attributes` | Another key/value array containing supplied/available data |
| `PreEntityImages`, `PostEntityImages` | Key/value image collections; select by the configured alias |
| Custom operation value | The business submission identity used across retries |
| `Depth` | Execution nesting information; not a universal instruction to discard all depth > 1 events |

`EntityReference`, choice/option, money, date and other SDK values can have their own serialized representations. Do not interpret formatted display text as the raw value. This decoder intentionally reads only the text operation column and required identities; it is not a universal deserializer for every SDK type.

## Follow the mapping

```integration-diagram
id: native-context-to-intent
title: Convert an observed business change to a small intent
caption: Missing images or truncated payloads are explicit failures. Order lines are not assumed to be in Target.
steps:
  - label: Native event context
    detail: Contains Target and images
    via: Validate the registration
  - label: Context decoder
    detail: Compares operation values
    via: Captures a changed intent
  - label: Durable operation
    detail: Keeps business identity
    via: Worker reads source data
  - label: Order snapshot
    detail: Includes explicit line reads
```

The decoder:

1. Verifies the message, table, stage, mode and nonempty identities.
2. Locates `Target` in the native array rather than assuming an ordinary object property.
3. Returns explicit `NoBusinessChange` when the operation column is not part of the Update.
4. Requires the intended image aliases when the column is present.
5. Verifies row identity, training scope and matching Target/PostImage values.
6. Compares the before/after operation IDs.
7. Emits a small `IntegrationIntent` only for a genuinely new submission.

## Inspect the compiled implementation

```capstone-code
Core/ExecutionContextDecoder.cs
```

The decoder rejects unsupported shape, duplicate keys in its native collections, missing required images, mismatched record IDs, invalid operation IDs and truncation. It does not silently return a fabricated order.

Unknown **unneeded** context properties are not assumed to be business fields. Required data should be defined by the registration and contract, not by opportunistically reading the first string in a payload.

## Preview locally without mutation

After starting the [local capstone host](#/learn/dynamics-365-integrations/end-to-end-order/local-capstone):

```powershell
Invoke-RestMethod -Method Post -Uri 'http://127.0.0.1:5088/api/lab/context/preview' -ContentType 'application/json' -InFile '.\Fixtures\salesorder-update.json'
```

Expected: `kind = Intent`, with the synthetic custom operation ID—not the top-level platform OperationId. The preview endpoint does not write CRM, queue work, or call the warehouse.

The offline checks also set the pre-image operation value equal to the post-image and verify `NoBusinessChange`. This is how a field included in an Update can still be unchanged.

## Missing data and truncation

| Condition | Correct response |
| --- | --- |
| Order lines absent | Use an authorized source query with a defined snapshot policy |
| Operation column absent in Target | No new submission event in this specific contract |
| Required PostImage or alias absent | Registration/contract error; do not guess |
| Pre-image column absent because the value was unset | Interpret only under the known configured image-column contract |
| Native webhook size indicator | Do not treat a reduced context as complete; verify the current webhook behavior |
| Azure endpoint `MessageMaxSizeExceeded` indicator | Inspect native context truncation and retrieve required data explicitly |
| Wrong table/stage/mode | Reject this scenario, not process it as a training order |

Microsoft's webhook documentation describes `x-ms-dynamics-msg-size-exceeded` for its **256 KB** behavior; the native Azure endpoint documentation separately describes its **192 KB** reduction threshold. These are not interchangeable general Service Bus limits.

## Snapshot timing and idempotency

An asynchronous worker can retrieve a row later than the event. Images describe selected event-time values; a later API read describes later source state. Define whether you require an immutable business snapshot, an order revision, or current values.

The capstone freezes a warehouse request before its first send and reuses it on retry. It also verifies the source still refers to the intended operation before initial mapping and conditional write-back. This is a bounded training design, not a complete production policy for all amendments.

## References

- [Webhook request body and headers](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks)
- [Understand execution context](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/understand-the-data-context)
- [Event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Native Azure integration and payload constraints](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration)
