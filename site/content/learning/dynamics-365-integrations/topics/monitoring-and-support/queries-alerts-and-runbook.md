---
title: "Query evidence, alert on stale work, and recover safely"
summary: "Use workspace KQL with a synthetic expected-result exercise and an actionable operational runbook."
updated: "2026-12-22"
learningNotes:
  bestPractice: "Choose an alert's business condition, time window, owner and safe action, then test its recovery and false-positive behavior."
  commonError: "Treating a log query as a complete authoritative work inventory or replaying all failures without inspecting destination state."
  remember: "KQL examples are source/schema reviewed and the fixture's expected result is checked offline; they are not claimed executed in your workspace."
---

## Choose the correct query scope and table names

These queries use **Log Analytics workspace table names**: `AppTraces`, `AppRequests` and `AppDependencies`, with `TimeGenerated`, `Properties` and `OperationId`.

The Application Insights resource query experience can expose names such as `traces`, `requests`, `dependencies`, `timestamp` and `customDimensions`. Do not mix the two schemas in one unreviewed snippet. Use your actual resource scope and workspace access.

The custom `BusinessOperationId` field is different from the table's technical `OperationId` trace field. Verify exported properties before expecting matches.

## Trace all observed attempts for a business operation

```capstone-code
Monitoring/trace-operation.kql
```

The query starts from matching business-state traces, discovers their technical trace IDs, then includes related requests/dependencies. This helps when dependency records have a trace ID but no copied business-property field.

It still cannot invent missing instrumentation, search another inaccessible workspace, restore sampled events or prove business completion. The 24-hour time bound is intentional; adjust scope and window to the investigation rather than scanning unlimited history.

## Find stale work without resetting age on each retry

```capstone-code
Monitoring/stale-business-work.kql
```

The latest observed state is combined with the first observed state timestamp within the query window. Completed/Rejected work is excluded; retrying does not continually make an old operation look new.

**Limitations:** the first observed timestamp may be later than actual creation, and older creation events can fall outside the time window. Missing/sampled final transitions can produce false positives. A separate durable source/operation reconciliation remains the authoritative coverage check.

The 15-minute threshold is a **teaching value**. Choose actual business targets and dependency recovery windows with the service owner.

## Try the synthetic KQL exercise

```capstone-code
Monitoring/synthetic-state-exercise.kql
```

This self-contained `datatable` has fixed synthetic timestamps and does not read tenant logs. In an approved KQL editor, expected output is exactly:

| BusinessOperationId | BusinessState | Attempt | ObservedAge |
| --- | --- | --- | --- |
| `TRAINING-B` | `RetryPending` | 1 | `00:50:00` |

Why:

- A retried and completed: terminal, excluded.
- B remained RetryPending for 50 minutes since the first observed state: included.
- C was rejected: terminal, excluded.
- D was pending only five minutes at the fixed observation time: excluded.
- A's stored-warehouse-result trace is useful evidence but not a final state.

The matching JSON fixture is included in the ZIP. Automated tests verify that its rows match the query's synthetic input and that the expected projection is B only. **They do not run the Kusto engine.** Live table access, query execution, ingestion behavior and alert evaluation require the approved Azure workspace.

## Build alerts around the right signal

```integration-diagram
id: actionable-monitoring-alert
title: An alert must lead to a safe investigation
caption: A threshold alone is not an operating process. The runbook verifies durable evidence before any replay.
steps:
  - label: Defined signal
    detail: Has an explicit time window
    via: Evaluates a threshold
  - label: Alert and action group
    detail: Notifies the owning team
    via: Links the investigation
  - label: Support runbook
    detail: Verifies the operation
    via: Applies approved recovery
  - label: Reconciled outcome
    detail: Confirms the repaired work
```

| Signal | Starting alert design | Important caveat |
| --- | --- | --- |
| Stale Pending/RetryPending work | Age threshold plus durable reconciliation coverage | Log sampling/window can misrepresent actual state |
| Broker backlog/oldest work | Sustained age/count rather than one transient spike | Counts alone do not describe business priority |
| DLQ growth | New unhandled failures with an owner | A message in DLQ is not fixed or automatically replayed |
| Function/HTTP dependency failure | Rate/category/latency over a useful window | Successful retries and ingestion delay affect interpretation |
| Stream lag/checkpoint failures | Partition progress, retention headroom and sink health | More consumers do not fix a bad sink or a hot partition |
| Durable stalled/failed instance | Instance age/history plus current reservation | Runtime Completed can include compensation, not fulfillment |
| Missing telemetry | Exporter/cap/ingestion health signal | An empty query should not silently mean healthy business processing |

## Runbook for one failed operation

1. Identify the environment, resource, source record, business operation and relevant window.
2. Check whether a source intent was captured and whether its latest state is authoritative.
3. Inspect the destination's existing result before any resubmission.
4. Classify invalid data, denied access, transient dependency, conflict, exhausted attempts, or uncertain outcome.
5. Correct the actual cause through the approved owner/change process.
6. Retry or replay only the eligible operation, preserving its intended identity and frozen payload.
7. Verify the destination effect, source write-back and queue/checkpoint state separately.
8. Reconcile totals, retain sanitized evidence, and close the alert only when its condition is resolved.

Never put tokens, Function keys, callback URLs with signatures, or complete customer documents into alert messages. Restrict log/trace access and policy/workflow editing.

## References

- [AppTraces table](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/apptraces)
- [AppRequests table](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/apprequests)
- [AppDependencies table](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/appdependencies)
- [Log search alerts](https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-create-log-alert-rule)
- [Action groups](https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups)
