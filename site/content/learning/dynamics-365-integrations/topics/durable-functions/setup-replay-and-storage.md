---
title: "Set up isolated Durable Functions and understand replay"
summary: "Choose the orchestration backend, task hub, storage and identity before enabling the reservation-only sample."
updated: "2026-12-22"
learningNotes:
  bestPractice: "Treat durable history, business state, runtime storage, and target authorization as separate responsibilities."
  commonError: "Running HTTP calls or reading mutable configuration inside replaying orchestrator code."
  remember: "Offline service checks and successful compilation do not demonstrate host replay or an Azure deployment."
---

## What this example actually does

The `Patterns` project in the [capstone ZIP](./content/labs/crm-capstone/crm-capstone.zip) is a **separate** isolated-worker app. It reserves/releases a synthetic record, records a training CloudEvent, and provides an explicitly invoked stream reader. It is not added to your running CRM order worker.

Its reservation is a persisted lab record—not real inventory, payment authorization, an ERP order, or a call to Dataverse.

## Map the resources

| Responsibility | This sample | Check before a real run |
| --- | --- | --- |
| Durable host/history | Azure Storage provider by default, task hub `CrmTrainingPatterns` | Host storage, supported backend/extension, network and permissions |
| Business reservation/receipt store | SQLite for local development or pre-created Azure Table for distributed training | Conditional updates, retention, access, environment isolation |
| Starter | Function-key-protected HTTP entry point | Actual deployment authentication and authorization |
| Activities | Reusable synthetic reservation service | Safe repetition and state transitions |
| Orchestrator | Deterministic coordination | Compatible code and history during deployment |

The existing chapter screenshot shows the **Durable Task Scheduler** dashboard. That is a different supported backend/observability arrangement; the default configuration below does not silently provision or select it.

## Build and run offline checks

After extracting the complete archive:

```powershell
dotnet build .\Patterns\CrmCapstone.Patterns.csproj
dotnet .\Patterns\bin\Debug\net10.0\CrmCapstone.Patterns.dll --self-test
```

Expected: **16 event-pattern checks**, no Functions host and no Azure/Dataverse connection. The checks exercise synthetic service repetition, event identity, and checkpoint ordering. They **do not run Durable replay**, await external events on a live host, or validate cloud subscriptions.

```capstone-code
Patterns/CrmCapstone.Patterns.csproj
```

Versions are a compiled, compatible set, not a claim that every reference is the latest package. Use the supported isolated packages rather than `Microsoft.Azure.WebJobs.Extensions.DurableTask`.

## Enable only the intended local workflow

Install current compatible Functions Core Tools and start a local Azurite instance through your approved development setup. Do not start a container or bind a port already used by someone else.

Copy the example settings to **the Patterns project's** `local.settings.json`:

```capstone-code
Patterns/local.settings.example.json
```

The default confirmation is deliberately invalid and every example Function is disabled. To run the local reservation workflow:

1. Keep `PatternLab__Store = Sqlite` only for local development.
2. Set `PatternLab__Confirmation = I-CONFIRM-TRAINING-ONLY`.
3. Keep `AzureWebJobsStorage = UseDevelopmentStorage=true` with a running local emulator.
4. Set the disabled flags for `StartTrainingReservation`, `TrainingReservationWorkflow`, `ReserveTrainingStock` and `ReleaseTrainingStock` to `false`.
5. Leave `RecordTrainingGridEvent` disabled unless you intend to test it separately.
6. From `Patterns`, run `func start`.

This local-host path is a **manual exercise**. Reading the page does not enable it. Core Tools local key behavior is not proof of deployed security.

## Why replay restricts code

```integration-diagram
id: durable-history-replay
title: Replay rebuilds decisions from persisted history
caption: Activities may still execute again after failures. Reusing an activity result during replay is not a universal exactly-once side-effect guarantee.
steps:
  - label: Durable history
    detail: Stores scheduled work results
    via: Orchestrator replays
  - label: Deterministic code
    detail: Rebuilds the same decisions
    via: Schedules unfinished work
  - label: Activity
    detail: Handles external effects
```

| Avoid in orchestrators | Use instead |
| --- | --- |
| `DateTime.UtcNow`, ordinary wall-clock reads | `context.CurrentUtcDateTime` |
| `Guid.NewGuid()` for replayed decisions | Supported deterministic orchestration APIs, or validated starter input |
| `HttpClient`, SDK/database I/O | An activity with its own identity and idempotency |
| `Task.Delay`, thread blocking | Durable timer |
| Reading mutable settings to branch old history differently | An explicitly versioned input/configuration strategy |
| Ordinary logging repeated on every replay | Replay-safe logger and appropriate telemetry |

Activities and starter code do not have the same determinism restrictions, but they still need safe repetition, timeouts, permissions and error handling.

## Distributed deployment

Do not use a workstation SQLite database as a shared distributed store. Choose `PatternLab__Store = AzureTable`, pre-create the dedicated `Training...` table, and configure its HTTPS service URL and the workload's required data-plane role.

Host storage authorization and reservation-table authorization are separate. Task hubs must be isolated appropriately between environments and incompatible deployments. No table, storage account, key or role is created by the sample.

## References

- [Isolated Durable overview](https://learn.microsoft.com/en-us/azure/durable-task/durable-functions/durable-functions-dotnet-isolated-overview)
- [Orchestrator constraints](https://learn.microsoft.com/en-us/azure/durable-task/common/durable-task-code-constraints)
- [Durable storage providers](https://learn.microsoft.com/en-us/azure/durable-task/common/durable-task-storage-providers)
- [Local durable quickstart](https://learn.microsoft.com/en-us/azure/durable-task/durable-functions/durable-functions-isolated-create-first-csharp)
