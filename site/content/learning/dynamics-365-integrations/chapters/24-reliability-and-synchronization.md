---
title: "24 - Reliability and synchronization"
summary: "Design for repeated messages, uncertain outcomes, ordering, conflicts, and missed work."
type: chapter
level: intermediate
updated: "2026-12-22"
draft: false
sequenceTopics: true
topics:
  - failure-recovery-workshop
learningNotes:
  bestPractice: "Preserve operation identity and a recoverable record of intent, payload, attempt, and confirmed outcome."
  commonError: "Creating a new operation ID after an uncertain response or assuming an upsert makes every downstream side effect idempotent."
  remember: "Reconciliation repairs missing outcomes; retry policies alone cannot explain whether another system already succeeded."
---

## What it is

Reliable integration assumes components can fail between any two steps. The most difficult case is an uncertain outcome: the warehouse accepted an order, but the worker lost the response before recording success.

Retries alone cannot tell whether repeating the business operation is safe.

## How we use it

The [failure and recovery workshop](#/learn/dynamics-365-integrations/reliability-and-synchronization/failure-recovery-workshop) adds executable cases for failed CRM write-back, frozen payloads, active/expired leases, permanent rejection, attempt exhaustion, and a newer source operation.

| Concern | Design response |
| --- | --- |
| Duplicate delivery | Stable operation ID and destination-supported idempotency or reconciliation |
| Temporary outage / throttling | Bounded retries with backoff and applicable retry guidance |
| Invalid business data | Explicit rejection or exception handling, not endless retries |
| Out-of-order changes | Version checks or ordering where the business requires it |
| Conflicting edits | System-of-record and field-ownership rules |
| Update loops | Origin/state rules that distinguish business changes from integration bookkeeping |
| Lost notification | Durable intent capture, monitored delivery, and reconciliation |
| Incremental synchronization | Change tokens/checkpoints with a documented reset and recovery path |

Upsert and alternate keys can prevent duplicate row creation, but do not automatically make every business operation idempotent. Completing an integration-state record and calling an unrelated API are separate operations unless the architecture explicitly guarantees otherwise.

An outbox records business change and delivery intent within a suitable transaction boundary, then dispatches the intent separately. It still needs consumer-side repetition handling.

### Dataverse change tracking

For incremental CRM exports, verify table eligibility and enable change tracking before requesting changes. Microsoft's current guidance says enabling it cannot be reversed for that table. Persist continuation/change tokens with a recovery-safe checkpoint strategy, and plan for a full resynchronization when a token can no longer be used.

Change tracking detects changes; it does not define field ownership, conflict resolution, or exactly-once processing. Apply those rules separately. Respect documented service-protection responses and `Retry-After` guidance instead of retrying at an unlimited rate.

## Northstar example

```integration-diagram
id: uncertain-result-recovery
title: Resolve an uncertain outcome before repeating work
caption: The destination needs an agreed outcome-query or idempotency contract. A new operation ID after a timeout can create duplicate business work.
steps:
  - label: Worker
    detail: Reuses the operation identity
    via: Queries or safely retries
  - label: Destination
    detail: Finds the existing operation
    via: Returns its known result
  - label: Integration state
    detail: Persists the confirmed result
```

The worker times out after submitting `NS-1001`. It queries or retries using the same operation ID according to the warehouse contract. It does not create a fresh submission ID merely because the response was lost.

## Check your understanding

**Question:** Is a dead-letter queue a completed recovery process?

**Answer:** No. Someone or something must classify the cause, correct it, safely replay eligible work, and verify the business result.

## References

- [Retry pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
- [Dataverse change tracking](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-change-tracking-synchronize-data-external-systems)
- [Upsert records](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record)
