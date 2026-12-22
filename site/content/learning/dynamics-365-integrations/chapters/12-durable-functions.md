---
title: "12 - Durable Functions"
summary: "Coordinate long-running work without confusing orchestration state with business transactions."
type: chapter
level: intermediate
updated: "2026-12-22"
draft: false
sequenceTopics: true
topics:
  - setup-replay-and-storage
  - build-reservation-workflow
  - review-timeouts-and-compensation
learningNotes:
  bestPractice: "Keep deterministic coordination in orchestrators and external side effects in idempotent activities."
  commonError: "Making direct network calls from replaying orchestration code or treating compensation as distributed rollback."
  remember: "Choose a supported durable backend and inspect instance history without persisting secrets in workflow data."
---

## What it is

Durable Functions adds stateful orchestration to Azure Functions. It records orchestration progress so a workflow can wait, resume, and coordinate multiple activities.

| Term | Responsibility |
| --- | --- |
| Orchestrator | Defines the workflow sequence using deterministic orchestration code |
| Activity | Performs work such as calling the warehouse or Dataverse |
| Durable timer | Waits without keeping an ordinary request open |
| External event | Resumes a waiting orchestration when a business signal arrives |
| Instance ID | Identifies one orchestration instance |

## How we use it

### Follow the orchestration workshop

| Page | Practical focus |
| --- | --- |
| [Setup, replay, and storage](#/learn/dynamics-365-integrations/durable-functions/setup-replay-and-storage) | Select the isolated extension, task hub/backend, identity, and local/cloud verification boundary |
| [Build a reservation workflow](#/learn/dynamics-365-integrations/durable-functions/build-reservation-workflow) | Compiled starter/orchestrator/activity code and persistent synthetic reservation operations |
| [Review, timers, and compensation](#/learn/dynamics-365-integrations/durable-functions/review-timeouts-and-compensation) | External events, deterministic deadlines, safe compensation, failed recovery and deployment compatibility |

```screenshot-callouts
image: ../images/learn-durable-dashboard.png
title: Orchestration evidence
caption: Microsoft Learn Durable Task Scheduler dashboard. This is the scheduler's orchestration view, not a Function app queue or a screenshot of the Northstar lab. Other durable backends have their own supported monitoring experience.
learnSource: https://learn.microsoft.com/en-us/azure/durable-task/scheduler/durable-task-scheduler-dashboard
labelsExpanded: true
railSide: right
callouts:
  - y: 129
    title: Runtime-state filters
    detail: Separate Running, Completed, Failed, and Pending.
  - y: 223
    title: Instance search
    detail: Trace the intended orchestration instance.
  - y: 327
    title: Instance result
    detail: Inspect history; status alone is not every business proof.
```

Consider Durable Functions for multi-step processes, fan-out/fan-in, waiting for approval, or polling a long-running job.

Orchestrators can replay. Keep direct network calls and other nondeterministic side effects in activities, using the supported orchestration APIs for time and waiting. Activities can also execute again after failures, so their external operations must be designed for safe repetition.

Compensation is a business action, such as requesting a reservation release. It is not a database rollback across all participating systems, and compensation can fail too.

## Northstar example

### Configure the orchestration boundary

| Area | Configuration or code responsibility |
| --- | --- |
| Starter | Validate/authenticate the request, choose an instance identity, return a truthful accepted/status contract |
| Orchestrator | Deterministic coordination only; use durable timers/events rather than ordinary sleeps or direct network calls |
| Activities | External I/O, mapping and business work; make repeated attempts safe |
| Task hub / backend | Select the supported durable storage/backend configuration and isolate environments/slots appropriately |
| Retry policy | Retry eligible failures with bounds; do not retry permanent business rejection indefinitely |
| Compensation | Define explicit reversal actions and their own failure/reconciliation path |

Use the isolated-worker Durable extension, not an in-process package copied from an older tutorial. A task-hub name and storage/backend permissions are operational configuration, not business authorization.

Monitor orchestration status, activity attempts, age of waiting instances, and failed compensation. Never place tokens or secret values in orchestration input/output or persisted history. Durable state can outlive an individual Function execution.

**Choose ordinary Functions** for a short independent handler; **choose Durable** when persisted coordination/waiting is actually needed. Durable is not a reason to keep a user's HTTP request open for hours.

```integration-diagram
id: durable-order-route
title: Long-running coordination belongs to an orchestrator
caption: Network calls run in activities. The orchestrator can replay; persisted workflow state is not a distributed database rollback.
steps:
  - label: Starter
    detail: Creates an orchestration
    via: Schedules the workflow
  - label: Orchestrator
    detail: Coordinates durable steps
    via: Schedules an activity
  - label: Activity
    detail: Calls the warehouse API
    via: Returns its result
  - label: Orchestrator
    detail: Waits or records progress
```

An orchestration requests a stock reservation, waits for warehouse confirmation, and then requests shipping. If confirmation misses the agreed deadline, it escalates or initiates a documented cancellation path.

Northstar does not hold a Dataverse save transaction open while waiting hours for a warehouse.

## Check your understanding

**Question:** Does durable orchestration guarantee an external order is created exactly once?

**Answer:** No. Persisted workflow state does not create exactly-once side effects in an unrelated API. Use operation identifiers and destination-supported idempotency or reconciliation.

## References

- [Durable Functions overview](https://learn.microsoft.com/en-us/azure/azure-functions/durable/durable-functions-overview)
- [Orchestrator code constraints](https://learn.microsoft.com/en-us/azure/azure-functions/durable/durable-functions-code-constraints)
