---
title: "External review, durable deadlines, and compensation"
summary: "Handle approval, timeout and failed reversal without pretending a long-running workflow is a distributed transaction."
updated: "2026-12-22"
learningNotes:
  bestPractice: "Cancel the losing durable timer, validate the review's business operation, and persist compensating actions with safe repetition."
  commonError: "Using an ordinary sleep, accepting an unrelated approval, or claiming compensation cannot fail."
  remember: "A failed compensation can leave a reservation active even when the orchestration status is Failed; support needs both states."
---

## Review is a business event, not an open HTTP connection

Start the compiled workflow with `requireReview = true`. The starter returns status-management information rather than keeping the request open for two minutes.

The orchestrator waits for a **`TrainingReview`** event and races it against a durable deadline based on `context.CurrentUtcDateTime`. This is not `Task.Delay` inside replaying code.

For an authorized local exercise, submit to the actual protected `sendEventPostUri` for event name `TrainingReview` using:

```json
{
  "operationId": "REPLACE_WITH_THE_SAME_BUSINESS_OPERATION_GUID",
  "approve": true
}
```

That JSON is a shape example; the operation field must be a real matching GUID before sending. Use the actual host's management route rather than guessing a URL or exposing its credential. A public CRM end-user approval API would need additional authentication, authorization, auditing and binding to the business intent; the built-in management link is not that API.

## Follow each branch

```flow-explorer
id: durable-review-outcomes
title: Which evidence determines the business result?
expanded: true
cases:
  - label: Correct review approves before the deadline
    steps:
      - { label: "1. Reserve", detail: The activity persists the identified synthetic reservation. }
      - { label: "2. Match review", detail: The event identifies the same operation and approves it. }
      - { label: "3. Cancel timer", detail: The no-longer-needed timer is cancelled and output is returned. }
    outcome: ReviewedReservationOnly is not an ERP shipment or a stock allocation in a real warehouse.
  - label: Correct review rejects
    steps:
      - { label: "1. Match the intent", detail: The review identifies the same business operation. }
      - { label: "2. Compensate", detail: The release activity conditionally changes the synthetic state. }
      - { label: "3. Record output", detail: ReleasedAfterReview describes the compensating path. }
    outcome: Compensation is explicit business work with its own permissions and failure behavior.
  - label: No valid decision arrives before the timer wins
    steps:
      - { label: "1. Deadline fires", detail: Durable time expires without a completed review task. }
      - { label: "2. Release", detail: The activity performs the defined reversal with bounded retries. }
      - { label: "3. Inspect result", detail: ReleasedAfterTimeout is the expected successful compensating output. }
    outcome: The local service tests verify release repetition; a host run is needed to verify actual timer/event scheduling.
```

If a received review identifies another operation, the sample fails explicitly. It does **not** release or approve an unrelated order. That failure may leave the synthetic reservation in Reserved; investigate and reconcile it.

## What if release fails?

| Observation | Correct interpretation |
| --- | --- |
| Activity fails once and a retry succeeds | Record the eventual release result and attempts |
| All configured attempts fail | Workflow can fail while business state remains reserved |
| Response is lost after release | A repeated release must return the already released state safely |
| A late review arrives after timeout | It must not resurrect a released intent |
| Same operation starts another instance | Apply a deliberate instance/business concurrency policy; instance IDs alone do not enforce it |

Never catch a failed compensation and return a success-shaped completed-order result. A support runbook needs the orchestration instance, business operation ID, activity history, current reservation and safe next action.

## Deployment and retained history

Replaying history depends on compatible decisions. Renaming activities, changing the order of awaited operations, or changing the meaning of an event can break existing instances.

Plan versioning, drain/compatibility, task-hub separation and rollback deliberately. A new task hub hides old history from the new deployment; it does not finish or reverse the old instances.

Inputs, custom status and activity results can be persisted. Do not store tokens, Function keys, callback credentials, or unnecessary customer details in durable history.

## Local checks and cleanup

The offline pattern checks prove reservation identity, repeated release and "do not re-reserve a released operation." They do not execute the host's two-minute race.

For a manual host run, exercise approve, reject, no review, wrong operation and an inspected failed compensation path. Stop only your host/emulator processes and clean only the dedicated training store/task hub through the supported tools after considering retained history.

## References

- [External events](https://learn.microsoft.com/en-us/azure/durable-task/common/durable-task-external-events)
- [Durable timers](https://learn.microsoft.com/en-us/azure/durable-task/common/durable-task-timers)
- [Error handling and compensation](https://learn.microsoft.com/en-us/azure/durable-task/common/durable-task-error-handling)
- [Durable versioning](https://learn.microsoft.com/en-us/azure/durable-task/durable-functions/durable-functions-versioning)
