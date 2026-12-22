---
title: "03 - Choose an integration approach"
summary: "Turn timing, volume, ownership, and support requirements into a defensible technology choice."
type: chapter
level: beginner
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Evaluate one requirement at a time, including peak load, outages, security, cost, and operational ownership."
  commonError: "Adding queues, gateways, or orchestration simply because another architecture diagram contains them."
  remember: "Justify the pattern first and then select the smallest supported implementation that meets it."
---

## What it is

An integration decision balances business behavior with platform capabilities. The simplest reliable design is usually better than including every available Azure service.

## How we use it

Start with these questions:

1. Which CRM / CE app, Dataverse environment, and interface are involved? Use the optional ERP track for F&O-specific requirements.
2. Is an immediate final answer required?
3. What are the normal volume, peak volume, and payload size?
4. Can the destination be unavailable, and for how long?
5. Who owns each field and supports failures?
6. Are there residency, networking, licensing, or audit requirements?

### Walk the decision tree

Choose **one requirement at a time**. Reporting, operational submission, and on-screen stock display may need different paths within the same solution.

![Five-question integration decision tree: analytical access, virtual data, batch exchange, immediate API response, or background work and events.](../images/integration-decision-tree.svg)

*Original teaching illustration. A YES selects a starting point; follow NO downward. This is a pattern-selection aid, not a guarantee that a product supports a particular interface.*

The same decisions in reading order:

1. **Reporting or analysis only?** Investigate a supported analytical link or export.
2. **Need external data in the app without an ordinary local copy?** Consider a virtual table if its provider, security, and performance fit.
3. **Scheduled or bulk exchange?** Investigate a pipeline or the product's batch interfaces.
4. **Need the final result before continuing?** Investigate a supported request-response API or connector, with an acceptable deadline.
5. **Otherwise, what is the background requirement?** A command requests work from an accountable consumer; an event announces a fact to interested subscribers. Choose the broker or delivery mechanism to match.

After selecting the pattern, choose who implements it: an existing application, Power Automate, Logic Apps, Functions, or another suitable host. **Pattern first, product second.**

### Compare implementation starting points

| Requirement | First option to investigate |
| --- | --- |
| One operational read or update | Supported API or connector |
| Approval or business notification | Power Automate |
| Azure-managed multi-system workflow | Logic Apps |
| Custom processing code | Functions or another appropriate application host |
| Durable business work during outages | Service Bus with a consumer |
| Scheduled import/export | Data pipeline or product-specific batch API |
| External data without ordinary replication | Virtual tables |
| Reporting and data engineering | Supported analytical linking/export |

The table gives starting points, not universal answers. Provider capabilities, service tiers, and product limits still need checking.

**Use the tree** to narrow the options and explain your reasoning. **Avoid using it as a sizing or security approval.** Validate the actual Dynamics product, peak load, destination contract, failure behavior, licensing, and operational ownership before committing.

## Northstar example

The warehouse can be unavailable for an hour. A direct synchronous call from the Sales save operation would make warehouse availability part of the sales experience. A queue lets Northstar retain pending work and process it after recovery.

Do not add API Management, Event Grid, or a second queue unless a concrete requirement justifies each one.

### Apply the tree to three requirements

```flow-explorer
id: integrations-decision-examples
title: The requirement changes the answer
expanded: true
cases:
  - label: Submit NS-1001 while the warehouse may be offline
    steps:
      - { label: "1. State the need", detail: Sales can continue with a pending status; accepted work must survive an outage. }
      - { label: "2. Follow the tree", detail: Not reporting or batch; no immediate final answer; this is work to do. }
      - { label: "3. Choose a starting point", detail: A durable queue plus a consumer and tracked business results. }
    outcome: Validate delivery, retries and reconciliation. The queue is justified by outage buffering, not fashion.
  - label: Obtain an immediate stock answer
    steps:
      - { label: "1. State the need", detail: A decision requires the operational stock answer before continuing. }
      - { label: "2. Follow the tree", detail: "An immediate result is needed, with a defined timeout and failure experience." }
      - { label: "3. Choose a starting point", detail: A supported request-response API; assess a virtual provider for an in-app external view instead. }
    outcome: Do not silently substitute an old report when the requirement is current operational truth.
  - label: Load tomorrow's product prices tonight
    steps:
      - { label: "1. State the need", detail: An agreed nightly window is acceptable for a group of product updates. }
      - { label: "2. Follow the tree", detail: "This is scheduled data exchange, not a queue command for every user interaction." }
      - { label: "3. Choose a starting point", detail: A supported pipeline or product batch API with mapping and row-level results. }
    outcome: Checkpoint safely and reconcile rejected rows before declaring the batch complete.
```

## Check your understanding

**Question:** Should we use a UI automation robot when a supported API exists?

**Answer:** Usually not. RPA can help when no suitable interface exists, but screen changes and user-session dependencies introduce additional failure modes.

**Question:** We selected a queue. Have we also selected the programming language and hosting plan?

**Answer:** No. The queue answers a delivery question. Consumer implementation, hosting, identity, and operational requirements are separate choices.

**Question:** Must reporting and order submission follow the same branch?

**Answer:** No. Apply the decision tree to each distinct requirement, then join the necessary components into one understandable architecture.

## References

- [Get started with integration architecture](https://learn.microsoft.com/en-us/azure/architecture/integration/integration-get-started)
- [Choose Azure messaging services](https://learn.microsoft.com/en-us/azure/service-bus-messaging/compare-messaging-services)
