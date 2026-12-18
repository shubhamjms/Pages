---
title: "25 - Monitoring and support"
summary: "Trace technical delivery and business completion across Dynamics, Azure, and the destination."
type: chapter
level: beginner
updated: "2026-12-18"
draft: false
---

## What it is

Observability lets us explain where an integration operation is, why it failed, and what to do next. Technical success and business completion are separate measurements.

Azure Monitor provides monitoring capabilities; Application Insights supplies application telemetry; Log Analytics supports querying logs in workspaces. Dataverse System Jobs, plug-in traces, and workflow run histories provide additional evidence.

## How we use it

| Signal | Example |
| --- | --- |
| Correlation and operation IDs | Find all processing attempts for one submission |
| Business status | Pending, accepted, rejected, or needing intervention |
| Latency | Time from Sales confirmation to warehouse acceptance |
| Backlog and message age | Work is accumulating even if individual executions are healthy |
| Failure and dead-letter counts | Repeatedly invalid or exhausted work |
| Reconciliation totals | Expected submissions versus confirmed outcomes |

Log structured identifiers, stage, attempt, duration, and useful error categories. Avoid unnecessary payloads and personal information. Configure retention, sampling, and access intentionally.

An alert needs a responsible team, a useful threshold, and an action. A runbook should explain safe diagnosis, permissions, correction, replay, and verification.

## Northstar example

```integration-diagram
id: observability-route
title: Correlate technical attempts with a business outcome
caption: Configure collection, access, retention, sampling, and alerts. Avoid secrets and unnecessary customer payloads in telemetry.
steps:
  - label: Integration worker
    detail: Emits structured identifiers
    via: Sends configured telemetry
  - label: Application Insights
    detail: Correlates app dependencies
    via: Uses its log workspace
  - label: Log Analytics
    detail: Supports operational queries
    via: Alert rule detects risk
  - label: Support runbook
    detail: Guides safe investigation
```

The dashboard shows `NS-1001` awaiting warehouse confirmation for longer than the agreed target. Support follows the correlation ID from the Dataverse submission through the queue and worker to the warehouse response.

If logs contain a successful queue send but no warehouse acceptance, the order is still pending.

## Check your understanding

**Question:** Does an HTTP 200 in one component prove end-to-end success?

**Answer:** No. Observe the business completion condition and correlate every relevant stage.

## References

- [Azure Monitor overview](https://learn.microsoft.com/en-us/azure/azure-monitor/overview)
- [Application Insights overview](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview)
