---
title: "Persist observations before advancing a checkpoint"
summary: "Inspect the compiled SDK processor, failure gate and replay checks, and distinguish them from Function-trigger checkpoint behavior."
updated: "2026-12-22"
learningNotes:
  bestPractice: "Persist the agreed effect before checkpointing, and prevent later checkpoints from crossing an unresolved earlier failure."
  commonError: "Catching a failed event, continuing to a later event, and checkpointing beyond work that was never safely handled."
  remember: "Retention bounds available replay. A stopped processor and a durable quarantine path are different recovery choices."
---

## The failure that is easy to miss

If event 100 fails but event 101 succeeds and saves a checkpoint, resuming after that checkpoint may skip unresolved work for 100. "We did not checkpoint in the failing callback" is not sufficient if a later callback can advance past it.

The teaching SDK reader records synthetic observations and stops after an unresolved event/store/checkpoint failure. Its partition gate prevents a later callback from checkpointing across that failure while the outer reader stops.

## Read the actual adapter

```capstone-code
Patterns/StreamCheckpointGate.cs
```

This uses `EventProcessorClient`, whose processing callbacks for a partition are ordered by the processor. The gate is not a general concurrent scheduler or a replacement for partition ownership.

The failure signal is observed outside the callback; the reader stops through the supported processor lifecycle instead of awaiting `StopProcessingAsync` from inside its own event handler.

```integration-diagram
id: stream-checkpoint-evidence
title: A safe checkpoint follows persisted handling
caption: If persistence or checkpointing fails, this reader stops and preserves replay from the previous checkpoint. Repeated receipt handling must still be safe.
steps:
  - label: Partition event
    detail: Has a transport sequence
    via: Validate its observation
  - label: Receipt sink
    detail: Persists the synthetic effect
    via: Reports safe handling
  - label: Checkpoint update
    detail: Saves this consumed position
    via: Reader can continue
  - label: Next event
    detail: Does not erase a failure
```

## What the local checks establish

```powershell
dotnet build .\Patterns\CrmCapstone.Patterns.csproj
dotnet .\Patterns\bin\Debug\net10.0\CrmCapstone.Patterns.dll --self-test
```

The 16 pattern checks include:

- Persist-before-checkpoint ordering.
- No checkpoint on a synthetic store failure.
- A later event in that partition cannot silently advance.
- Another partition has its own progress.
- Replayed observation identity does not create a second receipt.
- A changed body under the same observation identity is rejected.

These checks use delegates and local SQLite. They **do not** exercise Azure leases, actual partition rebalancing, Blob persistence, network faults, throughput or live stream replay.

## Optional cloud command

The reader is a separate command, not a Function trigger. It does not read `local.settings.json` as if Core Tools had loaded it. Configure approved environment variables:

```powershell
$env:DOTNET_ENVIRONMENT = 'Development'
$env:PatternLab__Confirmation = 'I-CONFIRM-TRAINING-ONLY'
$env:PatternLab__Store = 'AzureTable'
$env:PatternLab__TableServiceUrl = 'https://REPLACE_WITH_TRAINING_STORAGE.table.core.windows.net/'
$env:PatternLab__TableName = 'TrainingPatternReceipts'
$env:PatternLab__StreamNamespace = 'REPLACE_WITH_TRAINING_NAMESPACE.servicebus.windows.net'
$env:PatternLab__EventHub = 'training-observations'
$env:PatternLab__ConsumerGroup = 'training-analysis'
$env:PatternLab__CheckpointContainerUrl = 'https://REPLACE_WITH_TRAINING_STORAGE.blob.core.windows.net/training-checkpoints'
```

Replace placeholders and verify all identities/rights/network access **before** explicitly running:

```powershell
dotnet .\Patterns\bin\Debug\net10.0\CrmCapstone.Patterns.dll --read-training-stream --confirm-training
```

This command **reads Azure events and writes Azure Table receipts plus Blob checkpoints**. It is never executed by the course, content generator or offline tests. No resources are created; the dedicated table, hub, group and checkpoint container must already exist.

The app stops on a processing error or Ctrl+C. It uses shared Azure Table receipts for this cloud path, not workstation-only state. Reuse an existing checkpoint store only with an intentional recovery plan.

## Quarantine versus stopping

This example stops on invalid or unpersistable observations. That favors visible recovery over silently skipping a record, but backlog can grow and retention can expire.

A different design can durably quarantine an invalid record, preserve source/partition/sequence/reason, then checkpoint when the quarantine contract is satisfied. It must prove that quarantine persistence succeeded; a log line is not a durable recovery queue.

Do not deploy the example unchanged for a production stream. Add business-specific policies, operations, scale testing, retention planning and recovery ownership.

## The Function trigger behaves differently

Microsoft's reliable-event-processing guidance explains that a Function Event Hubs trigger can advance its pointer after execution, including after exceptions when configured retries finish. A retry policy delays advancement while attempts run; it does not automatically create a DLQ or guarantee indefinite replay.

Therefore:

| Implementation | Who controls checkpoints? | What to inspect |
| --- | --- | --- |
| This SDK processor | Your callback calls `UpdateCheckpointAsync` | Gate, sink commit, failure stop, restart position |
| Functions Event Hubs trigger | Host/extension and retry configuration | Exhausted retry behavior, batch handling, durable failure/quarantine design |
| A queue consumer | Broker settlement model | Lock, completion, abandonment and DLQ—not stream checkpoints |

Do not copy this explicit SDK callback into a Function trigger and claim it now owns the host checkpoint lifecycle.

## References

- [Reliable Event Hubs processing in Functions](https://learn.microsoft.com/en-us/azure/azure-functions/functions-reliable-event-processing)
- [Event processor checkpoints and load balancing](https://learn.microsoft.com/en-us/azure/event-hubs/event-processor-balance-partition-load)
- [Event Hubs processor SDK](https://learn.microsoft.com/en-us/dotnet/api/azure.messaging.eventhubs.eventprocessorclient)
- [Functions retry and error guidance](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-error-pages)
