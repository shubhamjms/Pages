---
title: "Build and inspect the C# reservation workflow"
summary: "Follow a real compiled starter, orchestrator, and activity implementation without calling a synthetic reservation a completed order."
updated: "2026-12-22"
learningNotes:
  bestPractice: "Keep business-operation identity separate from orchestration instance identity and make each activity safe to repeat."
  commonError: "Assuming a second orchestration instance cannot touch the same business operation or that host Completed means order fulfillment."
  remember: "The service persists a synthetic reservation and returns its existing result on repetition; no real stock is changed."
---

## Four functions with four roles

| Function name | Trigger/role | Responsibility |
| --- | --- | --- |
| `StartTrainingReservation` | HTTP starter | Parse/validate input and schedule an instance |
| `TrainingReservationWorkflow` | Orchestration | Coordinate the reservation, optional review, timer and release |
| `ReserveTrainingStock` | Activity | Persist/reuse a synthetic reservation |
| `ReleaseTrainingStock` | Activity | Conditionally persist/reuse a synthetic release |

All use the isolated worker. This sample's HTTP types are `HttpRequestData`/`HttpResponseData`; do not combine them blindly with an in-process or ASP.NET Core integration tutorial.

```integration-diagram
id: durable-reservation-code
title: The starter schedules, the activity changes lab state
caption: The orchestration does not own real inventory. Its output describes the synthetic exercise only.
steps:
  - label: Validated HTTP input
    detail: Identifies training intent
    via: Starter schedules instance
  - label: Orchestrator
    detail: Calls deterministic tasks
    via: Schedules reserve activity
  - label: Reservation service
    detail: Persists an idempotent result
    via: Returns the stored state
  - label: Orchestration output
    detail: Says ReservedOnly
```

## Read the exact entry points

```capstone-code
Patterns/ReservationFunctions.cs
```

The starter obtains a host-generated **instance ID**. The caller supplies a stable **business operation GUID**. Multiple instances can refer to one operation; the reservation service prevents a different training order from reusing that identity, but this is not a complete concurrency policy for every possible multi-orchestration design.

The three-attempt activity retry policy is a deliberate lab setting. It does not distinguish every transient business exception; a production policy must classify retry eligibility. Permanent validation failure should not produce an indefinite retry loop.

## Inspect the persistent business service

```capstone-code
Patterns/TrainingPatternService.cs
```

`ReserveAsync` atomically tries to add an operation. The stored order name must match any repeat. `ReleaseAsync` uses a conditional replacement; an already released operation returns the existing result.

A released operation is **not silently reserved again** when the same intent is repeated. A genuinely new reservation needs a separately designed new business operation.

The same file also contains the event-receipt and stream-observation exercises used by later pages. Those methods do not send email or submit warehouse orders.

## Manual local-host request

After completing the [setup page](#/learn/dynamics-365-integrations/durable-functions/setup-replay-and-storage), send:

```powershell
$body = @{
  operationId = [guid]::NewGuid().ToString()
  orderName = 'TRAINING-reservation-1001'
  requireReview = $false
} | ConvertTo-Json
$run = Invoke-RestMethod -Method Post -Uri 'http://localhost:7071/api/patterns/reservations' -ContentType 'application/json' -Body $body
$run
```

Inspect the starter's actual returned `statusQueryGetUri` and query it. Expected for a successful no-review exercise: runtime status **Completed**, output outcome **ReservedOnly**.

The returned status/event/termination management URLs may contain a **credential**. Do not commit them, include them in a public screenshot, or log them as harmless correlation IDs.

## Verification levels

| Check | What is verified |
| --- | --- |
| `dotnet build` | C# types, bindings and project compilation |
| `--self-test` | Reservation/release repetition and persisted contract rules using local SQLite |
| Approved `func start` run | Actual local host/history/replay behavior under your emulator/tooling |
| Approved cloud deployment | Your target plan/backend, identity, storage, network and authentication |

The course's automated offline checks do not claim the last two levels were run against your environment.

## Check your understanding

**Question:** Can `Completed` runtime status mean the business output says only `ReleasedAfterTimeout`?

**Answer:** Yes. A workflow can successfully carry out a compensating business path. Always inspect its explicit output.

**Question:** Does activity repetition create a second training reservation?

**Answer:** Not for the same operation/order in this service. That safe-repeat behavior comes from the business store, not merely from Durable hosting.

## References

- [Durable isolated APIs](https://learn.microsoft.com/en-us/azure/durable-task/durable-functions/durable-functions-dotnet-isolated-overview)
- [Durable error handling](https://learn.microsoft.com/en-us/azure/durable-task/common/durable-task-error-handling)
- [Durable instance management](https://learn.microsoft.com/en-us/azure/durable-task/common/durable-task-instance-management)
