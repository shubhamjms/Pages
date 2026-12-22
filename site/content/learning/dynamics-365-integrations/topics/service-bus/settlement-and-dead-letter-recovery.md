---
title: "Locks, settlement, dead-lettering, and safe replay"
summary: "Decide when to complete, retry, defer, or investigate work without losing uncertain business outcomes."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Classify the failure and resolve any uncertain destination effect before an audited replay or final settlement."
  commonError: "Blindly replaying the whole DLQ, losing evidence with destructive receive, or forgetting broker deduplication can suppress a resend."
  remember: "Complete, abandon, defer, and dead-letter change message handling; they do not roll back an unrelated warehouse transaction."
---

## A received message is not a completed order

In **PeekLock** mode, the receiver temporarily owns a lock. Other receivers normally cannot process that locked message. The receiver then settles it according to what really happened.

**ReceiveAndDelete** removes the broker message as part of receiving it; a process failure after receipt can lose work. Do not choose it for important orders merely to avoid handling locks.

```integration-diagram
id: locked-work-success
title: The successful locked-message path
caption: Business work and result recording precede completion. An unrelated external API is not inside a Service Bus settlement transaction.
steps:
  - label: Service Bus
    detail: Delivers a locked message
    via: Worker validates the input
  - label: Integration worker
    detail: Uses the operation identity
    via: Applies safe business work
  - label: Persisted result
    detail: Records confirmed evidence
    via: Worker completes message
  - label: Queue settlement
    detail: Removes this broker message
```

## Choose the settlement action deliberately

| Action | Use when | What it does not prove |
| --- | --- | --- |
| **Complete** | Required handling is safely finished or accounted for | Every unrelated downstream business process finished |
| **Abandon** | A recoverable attempt should release the lock for redelivery | Retrying is safe or a delay/backoff is automatically appropriate |
| **Defer** | A deliberate dependency/order design will retrieve the message later | A scheduled retry automatically exists; retain its sequence number and recovery plan |
| **Dead-letter** | Contract/business work cannot be handled normally or needs investigation | The issue is fixed or the message will automatically replay |
| Lock expires | Processing did not retain/settle the lock in time | The destination rolled back its previous side effect |

Service Bus can also dead-letter for conditions such as exhausted delivery count or configured expiry handling. The reason and description are evidence to inspect, not instructions to retry everything.

## Classify the failure before retrying

```flow-explorer
id: service-bus-failure-decisions
title: Different failures need different recovery
expanded: true
cases:
  - label: Invalid contract
    steps:
      - { label: "1. Parse and validate", detail: The body is malformed or an unsupported contract version. }
      - { label: "2. Record a safe category", detail: Do not log sensitive body content or fabricate missing fields. }
      - { label: "3. Dead-letter", detail: An owner investigates compatibility and the correction path. }
    outcome: Repeating the same invalid message indefinitely does not repair it.
  - label: Temporary dependency failure
    steps:
      - { label: "1. Confirm eligibility", detail: The dependency is temporarily unavailable and repetition is safe. }
      - { label: "2. Apply bounded recovery", detail: Coordinate SDK retries and source redelivery to avoid a retry storm. }
      - { label: "3. Monitor the limit", detail: Escalate exhausted attempts with the operation identity. }
    outcome: Transient recovery is bounded and observable; do not complete work merely because it was attempted.
  - label: External success followed by a crash
    steps:
      - { label: "1. Treat as uncertain", detail: The warehouse might have accepted the original operation. }
      - { label: "2. Resolve existing intent", detail: Query or safely repeat with the original operation identity. }
      - { label: "3. Record and settle", detail: Persist confirmed evidence before removing the message. }
    outcome: A new operation ID can duplicate the business effect. Broker delivery and warehouse success are distinct.
```

## Understand the dead-letter queue

Each queue and each topic subscription has its own DLQ. A topic itself is not a storage queue with one shared topic-level DLQ. Do not accidentally inspect another subscription's failures.

The DLQ does not require separate creation and does **not** have automatic cleanup. Message TTL is not enforced there in the normal way; plan explicit review, retention, access, and completion of investigated messages.

With the current .NET SDK, select `ServiceBusReceiverOptions.SubQueue = SubQueue.DeadLetter` rather than inventing a normal queue name. Use non-destructive **peek** for initial inspection where appropriate; receiving and completing a DLQ message removes evidence.

## Controlled replay runbook

1. Stop or limit the failing path if continued traffic would amplify the problem.
2. Identify the exact queue/subscription, operation, reason, delivery history, and any destination result.
3. Determine whether the payload is invalid, an identity/network issue exists, a business correction is required, or the outcome is uncertain.
4. Correct the root cause through an approved change. Do not patch a production payload without an audit trail.
5. Decide how the original business operation and broker `MessageId` relate to the replay. Broker duplicate-detection windows can suppress an apparently successful resend.
6. Submit only the eligible replay and verify broker acceptance plus the intended business outcome.
7. Remove/complete the DLQ item only when recovery is safely accounted for. A send and a complete across arbitrary systems are not automatically atomic.
8. Reconcile totals and preserve a safe record of what was repaired.

The course provides **no automatic DLQ replay command**. Bulk replay is a privileged operational action, not the next step after every alert.

## Observe the C# training consumer safely

The [existing queue Function](#/learn/dynamics-365-integrations/azure-functions/build-queue-function) uses manual settlement. Invalid synthetic bodies are explicitly dead-lettered; valid ones are completed after **validation only**.

For a dedicated training queue, test a valid body, malformed JSON, non-training identifiers, missing receiver permission, and a stopped/restarted listener. Do not manufacture failures by changing a shared production queue's policies.

Watch active count, oldest pending work, dead-letter count, delivery attempts, and destination throttling. `maxConcurrentCalls`, prefetch, lock renewal, and downstream timeouts must be designed together. Increasing concurrency is not the first fix for a failing destination.

## Check your understanding

**Question:** Does completing a message roll back an already-created warehouse order?

**Answer:** No. Settlement changes the broker state, not an unrelated business system.

**Question:** Does a green resend response prove a repaired order was processed?

**Answer:** No. Check deduplication, consumer processing, and the business result.

## References

- [Message transfers, locks, and settlement](https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-transfers-locks-settlement)
- [Dead-letter queues](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues)
- [Function Service Bus trigger](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus-trigger)
- [Duplicate detection](https://learn.microsoft.com/en-us/azure/service-bus-messaging/duplicate-detection)
