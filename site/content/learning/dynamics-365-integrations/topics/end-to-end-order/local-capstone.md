---
title: "Run the local CRM integration and recovery lab"
summary: "Use a loopback API, durable SQLite state, seeded CRM mock and idempotent HTTP mock warehouse to prove the complete path."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Read the observed source version, preserve the operation identity, and verify both warehouse acceptance and CRM status."
  commonError: "Changing the operation ID after a lost response or calling local SQLite/mock verification an Azure deployment."
  remember: "The same processing engine is used by the optional cloud adapter, but local handoff is not called Service Bus."
---

## What you will build

**Lab type: local executable, no tenant needed.** The ASP.NET Core host binds only to loopback. It rejects cross-origin browser requests and has no production authentication claim.

| Component | Implementation | What it proves |
| --- | --- | --- |
| CRM source | Seeded local records | Versioned reads, durable intent and conditional result write |
| Operation store | SQLite with unique keys and conditional revisions | Restart persistence, processing lease and frozen request |
| Warehouse | HTTP mock with persisted fingerprint/result | Same operation + same payload returns the existing acceptance |
| Processor | Shared C# service | Mapping, safe repeat, attempt limit and result handling |
| API | Minimal endpoints and OpenAPI | Explicit status, accepted-location, validation and Problem Details |

It is not an Azure Service Bus emulator or a production CRM environment. The [Azure adapter](#/learn/dynamics-365-integrations/end-to-end-order/azure-capstone-setup) supplies a separate brokered path.

## Download and build

[Download the complete capstone ZIP](./content/labs/crm-capstone/crm-capstone.zip), extract it, and open the project in a current Visual Studio or VS Code installation with the required .NET SDK. The archive excludes `bin`, `obj`, databases and local secrets.

Use a current patched compatible SDK/runtime. The projects target .NET 10. Run:

```powershell
dotnet build .\LocalHost\CrmCapstone.LocalHost.csproj
dotnet .\LocalHost\bin\Debug\net10.0\CrmCapstone.LocalHost.dll --self-test
dotnet run --project .\LocalHost\CrmCapstone.LocalHost.csproj --launch-profile TrainingLocal
```

The self-test now runs **47 offline checks**: the original 26 plus 21 [operational failure/recovery checks](#/learn/dynamics-365-integrations/reliability-and-synchronization/failure-recovery-workshop). They use SQLite, mocked CRM/warehouse, fake HTTP and a manual clock, never Azure or Dataverse.

If a verification machine intentionally runs a newer compatible runtime, `dotnet exec --roll-forward Major <dll> --self-test` is an explicit local option. It does not establish Azure runtime support.

The launch profile sets local mode and enables the deliberate failure exercise. The host is `http://127.0.0.1:5088`; in Development, inspect `/openapi/v1.json`. If the port is occupied, use an approved alternative via `Lab__ListenUrl`; do not stop another user's process.

## Run the successful recovery sequence

```powershell
$base = 'http://127.0.0.1:5088'
$orderId = '11111111-1111-4111-8111-111111111111'
$order = Invoke-RestMethod "$base/api/lab/orders/$orderId"
$operationId = [guid]::NewGuid().ToString()
$body = @{ operationId = $operationId; expectedVersion = $order.version } | ConvertTo-Json
Invoke-RestMethod -Method Post "$base/api/lab/orders/$orderId/submit" -ContentType 'application/json' -Body $body
Invoke-RestMethod "$base/api/lab/operations/$operationId"
```

Expected: **Pending**. The source operation is durably recorded; no warehouse call has happened.

Now deliberately simulate a failure **after** the mock warehouse persists acceptance:

```powershell
Invoke-RestMethod -Method Post "$base/api/lab/operations/$operationId/process" -ContentType 'application/json' -Body '{"simulateAfterAcceptFailure":true}'
Invoke-RestMethod "$base/api/mock-warehouse/operations/$operationId"
```

Expected:

- Integration state **RetryPending**, attempts `1`, and a safe dependency error category.
- The warehouse operation already exists with its stable external ID.
- This is a deliberate simulated 503, not a fabricated proof of network failure.

Retry **the same business operation**:

```powershell
Invoke-RestMethod -Method Post "$base/api/lab/operations/$operationId/process" -ContentType 'application/json' -Body '{"simulateAfterAcceptFailure":false}'
Invoke-RestMethod "$base/api/lab/orders/$orderId"
Invoke-RestMethod "$base/api/mock-warehouse/operations/$operationId"
```

Expected: **Completed**, attempts `2`, the same warehouse external ID, and CRM status **Completed**. A further process request returns the terminal result without another warehouse effect.

## Read the durable processing path

```integration-diagram
id: local-capstone-recovery
title: Local handoff survives an uncertain result
caption: The warehouse is a real HTTP mock with persistent acceptance. This local path uses SQLite state, not a Service Bus claim.
steps:
  - label: Local CRM intent
    detail: Stores the stable operation
    via: Captures durable work
  - label: SQLite operation
    detail: Claims and freezes payload
    via: Calls the mock API
  - label: HTTP mock warehouse
    detail: Persists before failure
    via: Same operation retries
  - label: Conditional CRM result
    detail: Writes confirmed evidence
```

```capstone-code
Core/IntegrationService.cs
```

The source update and separate operation-store capture are not one magic cross-system transaction. Reconciliation scans durable Pending source intents when the notification/capture was missed.

The processor uses a conditional lease and freezes the mapped payload before its first send. If a process dies, an expired lease can be reclaimed. Five processing attempts is a **lab limit**, not a production retry recommendation.

The mock's `orderNumber` intentionally uses the source's `TRAINING-` name; the CRM GUID remains the actual record identity. The mock is not an ERP with real stock or financial processing.

## Inspect the API and warehouse

```capstone-code
LocalHost/IntegrationEndpoints.cs
```

```capstone-code
Core/WarehouseServices.cs
```

Use the [request file](./content/labs/crm-capstone/LocalHost/requests.http) for the other endpoints. New mock acceptance returns **201 with Location**; an identical repeat returns **200 with the existing result**; a different payload under the same operation ID returns **409**.

## Failure and recovery checks

| Exercise | What to verify |
| --- | --- |
| Duplicate submission | One captured operation identity |
| Stale source version | Explicit conflict rather than overwrite |
| Acceptance followed by failure | Retained RetryPending plus an existing warehouse operation |
| Retry same frozen payload | Existing external ID, no duplicate effect |
| Restart host | Source/operation/warehouse state persists in the named SQLite database |
| Missing notification | Pending source intent can be captured by reconciliation |
| Unsupported native context | Explicit decoding error, not an empty successful order |
| Newer source operation | Old result does not overwrite it |

For the missed-notification path, the offline checks directly persist source intent without capture, then reconcile it. The public `/api/lab/reconcile` endpoint captures only; it does not complete warehouse work automatically.

## Cleanup

Stop only the host you started. The default database is under `LocalHost\bin\Debug\net10.0\data`; delete only the named training `.db` and its `-wal`/`-shm` sidecars after shutdown if you want a fresh exercise.

Do not delete the repository, project directory, shared resource group, or unrelated queue. No Azure resources are created by the local lab.

## References

- [ASP.NET Core minimal APIs](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis/overview)
- [Conditional Dataverse operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api)
- [Retry design](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
