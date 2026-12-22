---
title: "17 - Azure Event Hubs"
summary: "Understand partitions, consumer groups, checkpoints, and replay for event streams."
type: chapter
level: intermediate
updated: "2026-12-22"
draft: false
sequenceTopics: true
topics:
  - partitions-consumer-groups-and-identity
  - checkpointing-and-replay
learningNotes:
  bestPractice: "Choose partitioning, consumer groups, checkpoint timing, retention, and downstream idempotency together."
  commonError: "Assuming global ordering or advancing a checkpoint before the required handling is safely finished."
  remember: "A retained event stream is not a Service Bus queue with per-message completion and dead-letter semantics."
---

## What it is

Azure Event Hubs ingests high-volume event streams. Consumers read an ordered sequence within each partition and track their own progress. Reading an event does not remove it from the stream like completing a queue message.

| Term | Meaning |
| --- | --- |
| Partition | An independently ordered portion of the stream |
| Partition key | Helps route related events to a partition |
| Consumer group | Gives an application an independent view of the stream |
| Offset / checkpoint | Position used to track or resume consumption |
| Retention | Time or capacity constraints on available history |
| Capture | Optional archival of streaming data to supported storage |

## How we use it

Read [partitions, consumer groups, and identity](#/learn/dynamics-365-integrations/event-hubs/partitions-consumer-groups-and-identity) before the [checkpoint/replay code workshop](#/learn/dynamics-365-integrations/event-hubs/checkpointing-and-replay). The explicit SDK processor and the managed Function trigger have different checkpoint responsibilities.

```screenshot-callouts
image: ../images/learn-event-hubs-namespace.png
title: Event Hubs capacity fields
caption: Microsoft Learn Event Hubs namespace screenshot. The Standard tier and capacity values shown are examples. Namespace creation is separate from creating an event hub, partitions, consumer groups, and a checkpoint store.
learnSource: https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-create
labelsExpanded: true
railSide: right
callouts:
  - y: 382
    title: Namespace host
    detail: The namespace is not the event hub entity name.
  - y: 517
    title: Pricing tier
    detail: Choose required features and verify their support.
  - y: 573
    title: Throughput units
    detail: Capacity is not a global event-ordering guarantee.
  - y: 614
    title: Auto-inflate
    detail: Understand scale-up behavior and its cost implications.
```

Choose Event Hubs for telemetry, activity streams, and high-throughput analytical ingestion. Plan partitioning, processing capacity, checkpoint storage, and recovery before publishing production traffic.

Ordering is not global across all partitions. Checkpointing before processing succeeds can skip business work after a crash. Checkpointing later can result in repeated processing, so consumers still need a repetition strategy.

Event Hubs is not a transactional order-work queue and does not provide the same per-message settlement and dead-letter model as Service Bus.

## Northstar example

### Configure a stream-processing application

| Area | What to decide |
| --- | --- |
| Namespace and event hub | Tier/capacity, partition count, retention and any Capture requirement |
| Partition key | Which related observations need per-partition ordering |
| Publisher | Supported identity/credentials and sender permission |
| Consumer group | An independent logical application's view; not a new group for every process instance |
| Checkpoint/lease store | Supported store, access rights, retention and restart behavior |
| Processing | Batch size, concurrency, checkpoints after safe handling, malformed-event strategy |

**Azure Event Hubs Data Sender** and **Azure Event Hubs Data Receiver** are separate data roles. A consumer using Blob checkpoints also needs appropriate access to that store; stream access alone is insufficient.

Plan for processor restarts and partition ownership changes. Reprocessing can happen after the application handled events but before it checkpointed. Persist downstream effects accordingly.

Use consumer lag, processing errors, throttling and checkpoint progress as operational signals. Retained history or Capture is not an unlimited archive unless separately configured and governed.

```integration-diagram
id: event-stream-checkpoint
title: Stream observations, then checkpoint processing
caption: A consumer group has its own progress. Checkpointing follows successful handling; stream retention determines available replay.
steps:
  - label: Warehouse scanners
    detail: Produce device observations
    via: Publish to a partition
  - label: Event Hubs
    detail: Retains the ordered stream
    via: Consumer reads events
  - label: Analytics consumer
    detail: Processes a partition batch
    via: Saves successful progress
  - label: Checkpoint store
    detail: Supports resume and replay
```

Warehouse scanners generate a large stream of device observations. Event Hubs feeds analytics consumers. Northstar keeps order-submission commands on Service Bus because they have different processing and support requirements.

## Check your understanding

**Question:** Can a new consumer always replay the entire lifetime of the business?

**Answer:** No. Replay depends on retained stream history or a separately designed archive. Retention and Capture must be configured for the requirement.

## References

- [Event Hubs overview](https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-about)
- [Event Hubs features and terminology](https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-features)
