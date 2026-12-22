---
title: "Run the optional Azure Functions capstone adapter"
summary: "Wire native CRM context, durable Table state, a separate dispatch queue and a protected mock warehouse without treating a compile as a cloud deployment."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Approve dedicated resources, configure every source/receiver/resolver identity, and verify live delivery separately from local checks."
  commonError: "Pointing the capstone at shared business queues or claiming that publishing code creates Dataverse roles, Azure tables, or a working private route."
  remember: "The dispatch MessageId is a delivery identifier; the stable business operation remains in the body and the conditional stores."
---

## This is a separate cloud path

**Lab type: opt-in Azure and Dataverse sandbox.** The Function adapter is executable C# isolated-worker code using the shared engine. It is compiled as part of verification but is **not deployed, authenticated to your tenant, or started against live queues** by the site build.

Start with the local capstone and Dataverse sandbox guides. Use dedicated resources, cost approval, current tooling/runtime, least privilege and an operational owner.

## Architecture and contracts

```integration-diagram
id: azure-capstone-dispatch
title: Native context becomes a distinct dispatch message
caption: The context receiver persists intent before handoff. The operation worker uses Table state and a separately protected mock warehouse.
steps:
  - label: CRM native context
    detail: Contains Target and images
    via: Receiver captures intent
  - label: Azure Table operation
    detail: Stores conditional state
    via: Sends a dispatch message
  - label: Dispatch queue
    detail: Carries the business ID
    via: Worker claims operation
  - label: Function processor
    detail: Calls the mock and CRM
```

| Payload | Where it goes | Meaning |
| --- | --- | --- |
| Native `RemoteExecutionContext` JSON | HTTP `CaptureCrmContext` **or** `crm-capstone-context` queue receiver | A platform event with Target and configured images |
| `DispatchEnvelope` | `crm-capstone-dispatch` queue | Small versioned wake-up for an already captured operation |
| Frozen warehouse request | Protected mock warehouse endpoint | Stable business operation and mapped order data |
| CRM result update | Approved source order custom columns | Conditional confirmed outcome, not broker acceptance |

Do not send native context directly to the synthetic `TrainingOrder` validator or confuse its queue with the capstone queues.

## Resources to create and approve

| Resource/configuration | Responsibility |
| --- | --- |
| Function app | Supported .NET 10 isolated worker/Functions runtime and required hosting/network features |
| Host storage | Runtime/trigger needs, separately from operation-state storage |
| Azure Table named `TrainingCrmOperations` | Conditional persisted operation and mock-warehouse documents; pre-create it |
| Dispatch queue `crm-capstone-dispatch` | Wake-up delivery to the processor |
| Optional native context queue `crm-capstone-context` | Native service-endpoint input if using that route |
| Approved Dataverse application identity/role | Source reads and guarded status writes |
| Mock warehouse URL/key | Protected lab endpoint; never a real ERP endpoint |
| Key Vault where a key is necessary | Approved secret-read identity, reference resolution and network path |

The sample does not call `CreateIfNotExists` to provision resources. It fails if required configuration/access is missing.

## Identity matrix

- Worker code needs Dataverse authorization, Azure Table data access, and dispatch **sender** access.
- The Service Bus trigger host needs **receiver** access for each queue prefix.
- The native Dataverse producer uses its separately supported endpoint authentication.
- The warehouse caller needs the mock Function key; its resolver identity needs secret-read access if using a Key Vault-backed setting.
- Resource-management Contributor is not automatically a data-plane role.

The default production credential is the system-assigned managed identity; local development uses a developer credential. User-assigned identity requires deliberate configuration of the corresponding code and host-binding path.

## Configure the example settings

```capstone-code
Functions/local.settings.example.json
```

The placeholders and `AllowWrites=false` are intentional. Replace values only after approval and set the explicit sandbox confirmation. Do not commit the working `local.settings.json`.

In Azure, `Lab__WarehouseKey` can use the approved app-setting reference:

```text
@Microsoft.KeyVault(SecretUri=https://<training-vault>.vault.azure.net/secrets/<warehouse-function-key>)
```

That reference is resolved by the platform. A local Core Tools process does not automatically resolve App Service's Key Vault reference syntax; use an approved local secret mechanism or leave the cloud adapter stopped.

`Lab__DispatchQueue` and the trigger's `DispatchQueue` must refer to the same dedicated entity. `DispatchBus__fullyQualifiedNamespace` and `NativeBus__fullyQualifiedNamespace` configure **host bindings**; `Lab__DispatchNamespace` configures the **code sender**.

## Choose one native delivery route

### HTTP webhook

Register the protected `POST /api/capstone/context` receiver and the documented asynchronous salesorder Update step with the operation filtering column, `PreImage`, and `PostImage`.

Use a supported native webhook authentication mechanism, such as a protected configured Function-key header. Do not assume the native webhook obtains any arbitrary Entra backend token.

### Native Azure endpoint

Create the context queue and register the supported Azure endpoint/filtered asynchronous step using the approved producer authentication. Point the `NativeBus` receiver at that queue.

Select **JSON** message format for this decoder. XML or .NET Binary needs a different parser and must not be sent to this JSON handler.

Do not enable both routes for the same event just to make more arrows appear. Repetition is tolerated by operation identity, but unnecessary duplicate traffic is still undesirable.

## Inspect receiver, sender, worker, and reconciliation

```capstone-code
Functions/QueueFunctions.cs
```

```capstone-code
Functions/DispatchSender.cs
```

The receiver captures durable intent before dispatching. On a failure after capture, redelivery and reconciliation can restore the handoff. Invalid native context is explicitly dead-lettered, not transformed into an empty order.

Dispatch messages have **fresh broker delivery IDs** while the stable operation GUID remains in the body. This deliberately allows timer reconciliation to wake pending work without a broker duplicate-detection window suppressing the wake-up. Do not confuse a delivery ID with the business idempotency key.

The worker validates envelope/version/order identity, claims conditional Table state, freezes the request, and uses the shared processor. It completes only terminal Completed/Rejected work. NeedsReview is explicit; unfinished work is not silently completed.

The timer scans Pending source orders every five minutes in this teaching configuration. It is not a general high-throughput scheduler. Monitor the lab's 100-record scan limit, attempt limit, lock/lease duration and DLQ behavior.

## Build and verify live only after approval

```powershell
dotnet build .\Functions\CrmCapstone.Functions.csproj
```

Publish through current supported tooling or an approved pipeline, not by copying a workstation token. Verify:

1. Function discovery and host storage access.
2. Actual source identity and a specifically permitted training order read/write.
3. Native event shape/image aliases and successful capture.
4. Dispatch send/receive, correlation and persisted Table state.
5. Mock warehouse key resolution and acceptance result.
6. Final conditional CRM status and external ID.
7. Duplicate, invalid payload, denied access and uncertain-result recovery.

Use the provided [HTTP request file](./content/labs/crm-capstone/Functions/requests.http) only after replacing its placeholders with approved training values. It is not run automatically.

## Cleanup and limits

Disable/stop only the lab registrations/listeners you created. Retain or remove only the dedicated training queues, Table rows, mock results, secrets and source records according to their owner.

This is a small working sandbox architecture, not a production-ready dispatcher: production needs paged reconciliation, lease renewal/fencing appropriate to long work, explicit delayed retry scheduling, mature identity/API authorization, monitoring, lifecycle and scale testing.

## References

- [Native Dataverse Azure integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration)
- [Functions Service Bus binding](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus)
- [Key Vault references](https://learn.microsoft.com/en-us/azure/app-service/app-service-key-vault-references)
- [Azure Table ETag updates](https://learn.microsoft.com/en-us/dotnet/api/azure.data.tables.tableclient.updateentityasync)
