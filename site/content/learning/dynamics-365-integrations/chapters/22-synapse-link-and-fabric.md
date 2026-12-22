---
title: "22 - Synapse Link, Fabric, and analytics"
summary: "Separate analytical access from operational transactions and write-back."
type: chapter
level: beginner
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Choose analytical linking from eligibility, freshness, capacity, and access needs rather than using transactional APIs for every report."
  commonError: "Using a delayed analytical query as the only proof that a just-submitted business operation completed."
  remember: "Synapse Link and Link to Fabric have different resource and storage models; neither is a generic operational write-back API."
---

## What it is

Analytical integration makes operational data available for reporting, data engineering, and analysis without designing every report as repeated transactional API calls.

Azure Synapse Link for Dataverse and Link to Microsoft Fabric are supported capabilities with different setup and consumption models. Microsoft Fabric is an analytics platform, not a transactional message broker.

## How we use it

```screenshot-callouts
image: ../images/learn-synapse-table-selection.png
title: Analytical table selection
caption: Microsoft Learn Synapse Link data-lake table-selection screenshot. It is not the Fabric link wizard. Modern navigation may use Link data; this image teaches table eligibility and explicit selection, not the current location of every command.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-data-lake
labelsExpanded: true
railSide: right
callouts:
  - y: 196
    title: Export eligibility
    detail: Verify change-tracking and current table requirements.
  - y: 349
    title: Table filter
    detail: Choose the intended scope instead of assuming all tables.
  - y: 578
    title: Table names
    detail: Logical table names identify the selected data.
```

| Capability | Main purpose |
| --- | --- |
| Synapse Link for Dataverse | Make supported Dataverse data available to supported lake/analytical arrangements |
| Link to Fabric | Expose supported data through Fabric/OneLake integration |
| Lakehouse and analytical SQL access | Combine and query analytical datasets |
| Power BI | Build semantic models, reports, and visual analysis |
| Separate operational API | Perform supported business writes when an analytical insight requires action |

Check table eligibility, region compatibility, access, capacity, refresh behavior, and licensing. A reporting dataset can lag operational changes; define acceptable freshness.

Link to Fabric avoids a customer-built export pipeline, but do not describe that as a guarantee that no optimized replicas or storage exist underneath. Follow the documented architecture.

Analytical access is not a general-purpose Dataverse write-back channel. Design any action from insights through an authorized operational surface.

## Northstar example

```integration-diagram
id: fabric-analytics-route
title: Analytical access is separate from transaction processing
caption: Link to Fabric uses its documented managed analytical representation and OneLake integration. This is not a general write-back path.
steps:
  - label: Dataverse
    detail: Owns operational CRM data
    via: Supported Fabric link
  - label: Analytical replica
    detail: Is maintained by the platform
    via: Exposed through shortcuts
  - label: Fabric and OneLake
    detail: Support analytical workloads
    via: Model and query the data
  - label: Power BI report
    detail: Shows insights with latency
```

Northstar combines sales orders and warehouse fulfillment data to analyze delays. The report can recommend follow-up, but warehouse acceptance remains an operational state managed by the integration, not inferred from a report refresh.

## Check your understanding

**Question:** Should a lakehouse query be the only check before confirming that a newly submitted order exists?

**Answer:** No. Analytical freshness and operational truth have different guarantees. Query the appropriate operational result for that decision.

## References

- [Azure Synapse Link for Dataverse](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/export-to-data-lake)
- [Link Dataverse to Microsoft Fabric](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-view-in-fabric)
