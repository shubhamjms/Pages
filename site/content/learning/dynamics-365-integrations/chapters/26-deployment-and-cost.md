---
title: "26 - Deployment, testing, and cost"
summary: "Move configuration safely between environments and understand what drives the bill."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Promote tested code and compatible contracts with target-specific configuration, identities, connections, monitoring, and recovery."
  commonError: "Assuming publishing code creates every dependency or that a code rollback can undo completed external business effects."
  remember: "Test both expected and failure paths in a sandbox, and include telemetry, storage, requests, connectors, and capacity in cost planning."
---

## What it is

Application lifecycle management covers source control, testing, deployment, configuration, and supported change. An integration spans more than a Function app: Dataverse solutions, endpoint settings, identities, connections, and infrastructure must remain compatible.

## How we use it

| Surface | Deployment responsibility |
| --- | --- |
| Dataverse solution | Appropriate tables, Custom APIs, plug-ins, and solution-aware components |
| Environment variables | Non-secret environment-specific values |
| Connection references | Target-environment connection bindings |
| Azure infrastructure | Repeatable resource configuration using suitable infrastructure as code |
| Worker/API code | Versioned build artifact and controlled release |
| Identities and secrets | Approved access, target-specific configuration, and rotation |
| CI/CD | GitHub Actions, Azure DevOps, or an existing approved delivery system |

Validate how endpoint registrations, steps, and credentials move in the selected solution/deployment process. Do not assume a solution import configures every Azure resource or preserves a working target credential.

Test mappings and failure decisions locally, API contracts against controlled test services, and the complete journey in a sandbox. Include redelivery, throttling, expired credentials, destination outages, and partial success.

Estimate hosting, messaging operations, workflow actions, connector licensing, storage, network transfer, telemetry, and analytical capacity. Check current pricing rather than embedding prices that quickly become stale.

## Northstar example

```integration-diagram
id: controlled-release
title: Promote tested configuration and code
caption: Resource creation, identities, connections, and application deployment are separate release responsibilities. Nothing on this page deploys them automatically.
steps:
  - label: Versioned source
    detail: Includes code and contracts
    via: Runs controlled checks
  - label: Build and validation
    detail: Produces a release artifact
    via: Deploys to a sandbox
  - label: Approved test
    detail: Verifies failure scenarios
    via: Requires release approval
  - label: Production release
    detail: Uses target-specific access
```

Development and production have separate queues and identities. A release verifies one synthetic order in test, checks backward-compatible contracts, and documents how to stop new delivery without losing pending work.

## Check your understanding

**Question:** Is rolling back code always enough after a contract or data change?

**Answer:** No. Old consumers, queued messages, schema changes, and irreversible business effects need a compatible recovery plan.

## References

- [Power Platform ALM overview](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm)
- [Azure Well-Architected cost optimization](https://learn.microsoft.com/en-us/azure/well-architected/cost-optimization/)
