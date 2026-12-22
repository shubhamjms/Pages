---
title: "Prove recovery with deliberate local failures"
summary: "Exercise failed CRM write-back, frozen payloads, leases, permanent rejection and attempt exhaustion against the actual capstone engine."
updated: "2026-12-22"
learningNotes:
  bestPractice: "State the expected persisted evidence before injecting a failure, then verify both the destination effect and source outcome."
  commonError: "Calling a retry test successful merely because the second HTTP request returned 200, without checking whether work duplicated."
  remember: "These tests use fake dependencies, SQLite and a manual clock. They do not prove cloud locks, throughput, failover or network behavior."
---

## What this workshop adds

The [local capstone](#/learn/dynamics-365-integrations/end-to-end-order/local-capstone) already demonstrates warehouse acceptance followed by a simulated 503. This page exercises more failure boundaries using the **same `IntegrationService`**, not a separate simplified retry algorithm.

Run all local checks from the extracted [capstone source](./content/labs/crm-capstone/crm-capstone.zip):

```powershell
dotnet build .\LocalHost\CrmCapstone.LocalHost.csproj
dotnet .\LocalHost\bin\Debug\net10.0\CrmCapstone.LocalHost.dll --self-test
```

Expected: **47 capstone checks**: the original 26 plus 21 operational checks. The test creates a dedicated temporary SQLite database, uses fake dependencies and a manual clock, then removes only its own temporary directory.

No Azure resource, real order, application user or Dataverse row is contacted or created.

## Failure matrix and required evidence

| Exercise | Persisted evidence to inspect | What must not happen |
| --- | --- | --- |
| Warehouse accepts, CRM write-back fails once | External ID retained in operation state; source still pending until recovery | Resubmitting warehouse work when its confirmed result was already stored |
| Source lines change after an uncertain send | Original frozen request reused | Rebuilding the same operation with different quantity/price |
| Temporary destination failure repeats | RetryPending attempts, then explicit NeedsReview at the lab limit | Endless attempts or a completed result with no acceptance |
| Permanent warehouse 422 | Explicit Rejected result written to source | Infinite retries of unchanged invalid business data |
| Another worker has an active lease | Processing state, no new destination call | Starting the same work concurrently merely because another invocation arrived |
| A stopped worker's lease expires | Reclaimable conditional state | Treating an abandoned lease as permanent completion |
| A newer CRM operation replaces the old one | NeedsReview for old write-back; newer source reference remains | Overwriting the newer source with an old result |

Five processing attempts and a two-minute lease are **teaching limits**. Production work needs measured durations, renewal/fencing, explicit scheduling and an operations policy.

## Follow a failed write-back

```integration-diagram
id: recorded-acceptance-recovery
title: Retry CRM write-back without repeating confirmed warehouse work
caption: The operation store retains the external identity before source write-back. A later attempt can finish the missing step.
steps:
  - label: Warehouse acceptance
    detail: Confirms the operation
    via: Worker stores the result
  - label: Durable operation state
    detail: Retains the external ID
    via: CRM write-back fails
  - label: RetryPending
    detail: Preserves confirmed evidence
    via: Same operation resumes
  - label: Conditional CRM result
    detail: Writes only the missing step
```

This is different from the earlier "warehouse succeeded but its response was lost" case. When the result was **not** recorded, the worker may need the destination's idempotent repeat/outcome lookup. When it **was** recorded, it should not submit that destination operation again.

## Inspect the executable scenarios

```capstone-code
LocalHost/OperationalChecks.cs
```

The fake CRM can fail write-back once. The fake warehouse can reject, remain unavailable, or accept before returning a synthetic error. The manual clock advances lease time without sleeping.

An active-lease test is not a distributed-load test. Conditional storage updates are exercised locally; Azure Table ETags, host scale-out, process termination and deployment restart behavior still need separate approved environment tests.

## Recovery is a state decision

```flow-explorer
id: recovery-action-evidence
title: Inspect the operation before choosing the next action
expanded: true
cases:
  - label: No confirmed destination outcome
    steps:
      - { label: "1. Preserve identity", detail: The operation and frozen request still represent the original intent. }
      - { label: "2. Resolve uncertainty", detail: Use the destination's supported query or safe repetition contract. }
      - { label: "3. Record evidence", detail: Persist the actual outcome before settling or updating source status. }
    outcome: An uncertain result is not proof of rollback or permission to create a fresh operation.
  - label: Destination outcome already stored
    steps:
      - { label: "1. Read saved evidence", detail: A durable external identity/result is present. }
      - { label: "2. Check current source", detail: Confirm that the source still refers to this operation. }
      - { label: "3. Finish missing step", detail: Write back conditionally without repeating confirmed destination work. }
    outcome: Recovery completes the missing responsibility instead of re-running every side effect.
```

## What to add in an approved live test

- Stop/restart only your worker while a documented operation is in flight.
- Deny a required **training** permission and verify an actionable error category, not privilege escalation.
- Exercise broker redelivery and lock expiry with a destination whose repeat contract is known.
- Check the source's actual concurrent-write behavior and the operation store's ETag conflicts.
- Verify alerts, DLQ handling, rate limits and the business reconciliation report.

Do not deliberately break a shared production identity, delete a real queue, or replay arbitrary customer messages to learn these behaviors.

## References

- [Retry pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
- [Compensating transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction)
- [Dataverse conditional operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api)
- [Service Bus settlement](https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-transfers-locks-settlement)
