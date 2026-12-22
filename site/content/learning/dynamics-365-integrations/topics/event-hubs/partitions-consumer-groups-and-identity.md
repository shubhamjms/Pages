---
title: "Configure stream partitions, consumer groups, and identity"
summary: "Map stream capacity, ordering, independent consumers and both checkpoint/sink access before starting a processor."
updated: "2026-12-22"
learningNotes:
  bestPractice: "Treat event-hub access, Blob checkpoint access and durable sink access as separate permissions and failure paths."
  commonError: "Creating a consumer group per worker process or expecting global order and unlimited replay across all partitions."
  remember: "The optional processor writes synthetic observation receipts and checkpoints; it does not submit CRM order commands."
---

## Why this is not the order queue

Northstar's warehouse scanners publish a series of observations. Event Hubs provides retained partitioned streams for independent analytical consumers. The CRM order command still belongs on its separately designed API/brokered-work path.

An event hub, a namespace, a consumer group and a checkpoint store are distinct resources/configuration. They are not four names for a Service Bus queue.

## Design the stream

| Item | Teaching example | Decision to make |
| --- | --- | --- |
| Namespace | Approved `<name>.servicebus.windows.net` | Tier/capacity, region, network and auth support |
| Event hub | `training-observations` | Partitions, retention and any Capture requirement |
| Partition key | An agreed device/group key | Which related events need partition-local order |
| Consumer group | `training-analysis` | One logical independent application view |
| Processor instances | Workers within that group | Ownership is balanced; extra workers beyond useful partition parallelism may be idle |
| Blob checkpoint container | `training-checkpoints` | Durable offsets/ownership for this application |
| Receipt table | `TrainingPatternReceipts` | Idempotent synthetic sink, shared across instances |

A separate independent analytical application should normally have its own consumer group and deliberately isolated checkpointing. Do not create a new group every time a process restarts.

## Shape the observation contract

```json
{
  "eventId": "89898989-8989-4898-8898-898989898989",
  "deviceId": "TRAINING-SCANNER-1",
  "reading": 42,
  "observedAt": "2026-12-22T12:00:00+00:00"
}
```

This is the synthetic **body**, not the Event Hubs envelope. Partition ID, service sequence number and other transport metadata come from the stream processor, not a body field invented by the scanner.

The event ID identifies the observation; a service sequence number identifies its position within an actual stream partition. Deleting/recreating an event hub changes that stream's identity/history and can invalidate old checkpoint assumptions.

## Follow all access boundaries

```integration-diagram
id: stream-identity-resources
title: A consumer needs more than Event Hubs read access
caption: The reader uses separately configured access to the stream, Blob checkpoint store and receipt sink. No arrow grants another service's permissions automatically.
steps:
  - label: Event Hubs
    detail: Authorizes the stream reader
    via: Delivers partition events
  - label: Training processor
    detail: Validates synthetic data
    via: Persists the receipt
  - label: Azure Table sink
    detail: Enforces data-plane access
    via: Processor saves progress
  - label: Blob checkpoints
    detail: Stores offsets and ownership
```

| Principal/action | Starting permission |
| --- | --- |
| Scanner/custom producer | Appropriate Event Hubs Data Sender access |
| Event processor | Appropriate Event Hubs Data Receiver access |
| Processor's Blob operations | Appropriate Storage Blob data role required by checkpoint/ownership operations |
| Processor's Table sink | Appropriate Storage Table data access |
| Resource/operator administration | Required management rights; not a substitute for the data roles above |

Use the approved developer credential for a local cloud exercise or the selected workload identity when deployed. Do not commit keys or connection strings just because a portal quickstart offers them.

## Hosting and networking

The optional code on the next page uses **`EventProcessorClient`**, not a Functions Event Hubs trigger. Its Blob checkpoint container is explicitly configured.

A Function-trigger application has its own host binding configuration and normally uses host storage for checkpoints. Changing `AzureWebJobsStorage` can change progress/replay behavior. Do not mix the SDK reader's settings with a trigger prefix and assume both are configured.

For private resources, verify the reader host's actual route/DNS to Event Hubs, Blob, Table and identity endpoints. Passing a namespace hostname is not proof that it is reachable.

## Before enabling cloud consumption

- Create only dedicated training resources and approve charges.
- Verify the actual reader identity, consumer group, event hub and starting/retained position.
- Keep synthetic bodies on this exercise's stream.
- Decide what malformed data or sink failure does to progress.
- Monitor lag, throttling, ownership movement, persistence errors and checkpoint failures.

The course does not send scanner data or start the cloud processor automatically.

## References

- [Event Hubs concepts](https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-features)
- [Partition ownership and checkpoints](https://learn.microsoft.com/en-us/azure/event-hubs/event-processor-balance-partition-load)
- [.NET producer and processor quickstart](https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-dotnet-standard-getstarted-send)
- [Event Hubs authentication](https://learn.microsoft.com/en-us/azure/event-hubs/authorize-access-azure-active-directory)
