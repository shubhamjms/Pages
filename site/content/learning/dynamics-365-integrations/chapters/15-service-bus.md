---
title: "15 - Azure Service Bus"
summary: "Use queues and topics for durable business work, with locks, retries, and dead-letter handling."
type: chapter
level: intermediate
updated: "2026-12-23"
draft: false
learningNotes:
  bestPractice: "Design producer identity, consumer identity, settlement, duplicate handling, and dead-letter ownership independently."
  commonError: "Completing a message after merely attempting a call, or assuming broker duplicate detection guarantees exactly-once business work."
  remember: "The broker stores messages; the destination owns the business effect; your integration must correlate the two."
sequenceTopics: true
topics:
  - namespace-queues-and-topics
  - identity-and-dataverse-delivery
  - message-contract-and-sender
  - settlement-and-dead-letter-recovery
---

## What it is

Azure Service Bus is an enterprise message broker. It holds accepted messages independently of whether a consumer is currently available, within configured retention and resource limits.

| Component | Meaning |
| --- | --- |
| Namespace | Resource boundary containing messaging entities |
| Queue | Competing consumers share work from one queue |
| Topic | Publisher sends once for independent subscriptions |
| Subscription | Receives its own matching messages from a topic |
| Dead-letter queue | Holds messages requiring investigation or explicit recovery |

## How we use it

### Open the broker setup and coding guides

| Page | What you will configure or inspect |
| --- | --- |
| [Namespace, queues, and topics](#/learn/dynamics-365-integrations/service-bus/namespace-queues-and-topics) | Portal fields, queue versus subscription behavior, sessions, TTL, and deliberately chosen settings |
| [Identity and Dataverse delivery](#/learn/dynamics-365-integrations/service-bus/identity-and-dataverse-delivery) | Native Dataverse producer versus Function consumer, SAS/Entra boundaries, Key Vault, and network reachability |
| [Message contract and C# sender](#/learn/dynamics-365-integrations/service-bus/message-contract-and-sender) | The exact synthetic envelope, a compiled sender, stable operation identity, and explicit send confirmation |
| [Settlement and dead-letter recovery](#/learn/dynamics-365-integrations/service-bus/settlement-and-dead-letter-recovery) | Complete, abandon, defer, dead-letter, uncertain results, controlled replay, and operator evidence |

With PeekLock, a consumer temporarily locks a message and settles it after processing. Locks can expire, consumers can crash, and messages can be redelivered. Make business handling idempotent.

Sessions support ordered processing for a related message group when configured correctly. Duplicate detection can suppress repeated sends within its configured window; it does not guarantee exactly-once warehouse effects.

Plan message size, TTL, lock duration, delivery count, backlog alerts, and dead-letter recovery. A native Dataverse endpoint can impose payload constraints beyond the selected broker tier.

### See which queue contains which CRM data

![Original Azure-style training illustration of the native CRM context queue, its namespace host, and the separate captured-operation dispatch queue.](../images/training-servicebus-queue.svg)

*Original training illustration, not a live portal screenshot. The displayed counts are drawn examples, not measured Azure telemetry.*

| Label | What to identify | Do not confuse it with |
| --- | --- | --- |
| **1 - Namespace host** | The host used in the Function's identity-based connection | A queue name or an HTTPS Function URL |
| **2 - Context queue** | `crm-capstone-context`, carrying native Dataverse execution context | The synthetic `TrainingOrder` contract |
| **3 - Dispatch queue** | `crm-capstone-dispatch`, carrying a captured operation's `DispatchEnvelope` | A second native Dataverse endpoint |

The smaller sender/validator project uses a third, deliberately separate queue: `training-orders`. Follow [the native sender policy and read-only message inspection](#/learn/dynamics-365-integrations/service-bus/identity-and-dataverse-delivery) to see what CRM actually posts before choosing a consumer.

## Northstar example

### Configure producer, entity and consumer independently

| Area | Important settings |
| --- | --- |
| Producer | Supported authentication, send permission, stable `MessageId`, business operation/correlation identifiers |
| Queue/subscription | TTL, lock duration, delivery-count policy, dead-letter handling and any required sessions |
| Topic | Subscription filters and independent consumer responsibility; avoid accidentally sending work to nobody |
| Consumer | Receiver permission, concurrency, prefetch, lock renewal, settlement and dependency deadlines |
| Recovery | DLQ owner, correction/replay rules, safe duplicate handling and backlog/age alerts |

For identity-based workloads, **Azure Service Bus Data Sender** and **Azure Service Bus Data Receiver** are distinct data roles. A management-plane Contributor assignment is not the same as permission to send/receive messages.

The native Dataverse endpoint and a Function consumer can use different supported authentication mechanisms. Do not assume the Function's managed identity configures the Dataverse producer.

The [C# queue guide](#/learn/dynamics-365-integrations/azure-functions/build-queue-function) shows an identity-based connection prefix and explicit completion/dead-lettering. Its validation-only queue must remain separate from real business traffic.

Settlement controls the message, not an external database transaction. If an external operation succeeded before a crash, redelivery must resolve that existing operation instead of creating another order.

```integration-diagram
id: service-bus-work
title: Broker acceptance and business completion differ
caption: Complete a locked message only after the required work is safely handled. Consumers must tolerate repeated delivery.
steps:
  - label: Producer
    detail: Sends an identified operation
    via: Broker accepts the message
  - label: Service Bus queue
    detail: Holds work within its limits
    via: Worker acquires a lock
  - label: Worker
    detail: Calls the destination safely
    via: Records business result
  - label: Tracked outcome
    detail: Supports settlement and audit
```

While the warehouse is offline, submitted orders remain pending in the queue. After recovery, consumers process the backlog at a safe rate. Invalid product codes go to a controlled exception process instead of infinite retries.

## Check your understanding

**Question:** Can two topic subscriptions both receive the same published event?

**Answer:** Yes, when their filters match. Two competing consumers on one queue instead share its work.

## References

- [Service Bus overview](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-messaging-overview)
- [Message transfers, locks, and settlement](https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-transfers-locks-settlement)
