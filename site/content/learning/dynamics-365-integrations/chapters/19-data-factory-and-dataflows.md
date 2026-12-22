---
title: "19 - Data Factory, dataflows, and ETL"
summary: "Build controlled batch movement with mapping, incremental extraction, and reconciliation."
type: chapter
level: beginner
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Record every accepted and rejected row and advance checkpoints only when the recovery design safely accounts for the batch."
  commonError: "Ignoring skipped rows or confusing Dataverse bulk APIs with F&O's Data Management package interface."
  remember: "Connector authentication, integration-runtime connectivity, field mapping, and target business validation all affect the result."
---

## What it is

ETL means extract, transform, and load. Azure Data Factory orchestrates data pipelines and supported movement activities. Power Platform dataflows use Power Query to prepare and load data, including supported Dataverse scenarios.

Fabric Data Factory and its dataflows are related products with their own capabilities and deployment considerations. Do not treat every feature called a dataflow as interchangeable.

## How we use it

```screenshot-callouts
image: ../images/learn-adf-dataverse-link.png
title: Dataverse linked-service fields
caption: Microsoft Learn ADF linked-service configuration. This screenshot shows service-principal authentication, not every supported connector mode. The service URI is a Dataverse environment; this connector is not the F&O package API.
learnSource: https://learn.microsoft.com/en-us/azure/data-factory/connector-dynamics-crm-office-365
labelsExpanded: true
railSide: right
callouts:
  - y: 230
    title: Integration runtime
    detail: Verify where the connector executes and what it can reach.
  - y: 350
    title: Service URI
    detail: Use the intended Dataverse environment root.
  - y: 411
    title: Authentication
    detail: Match the supported mode to the actual caller identity.
  - y: 569
    title: Credential source
    detail: Use an approved vault reference when a secret is needed.
```

| Building block | Question it answers |
| --- | --- |
| Linked service / connection | How do we reach and authenticate to the source? |
| Dataset or source definition | Which data are we reading? |
| Mapping | How do fields and identifiers correspond? |
| Integration runtime | Where does supported data movement execute? |
| Watermark / change token | What has changed since the last successful extraction? |
| Reconciliation | Did every expected record succeed or enter an explicit exception state? |

Load parent records before dependent lookups. Advance checkpoints only according to a recovery-safe strategy. Do not silently skip rejected rows and call the complete batch successful.

Dataverse APIs and destination business logic still constrain throughput. Manual CSV imports or Excel operations can help with occasional work, but unattended production exchanges need validation, status, and ownership.

For CRM / CE, investigate supported Dataverse bulk messages and connector capabilities, with keys/upsert and change tracking where appropriate. **F&O's Data Management package REST API is not the Dataverse bulk-load interface.** It belongs to the separate ERP appendix.

Third-party middleware and SSIS-based connectors are alternative implementations; assess their licensing, support, and error semantics.

## Northstar example

### Configure an incremental CRM data pipeline

| Step | Required decision |
| --- | --- |
| Connect | Supported source/target connector, effective identity, Dataverse application user/role, and any Key Vault-backed configuration |
| Extract | Full versus incremental read; eligible change tracking or another explicit watermark |
| Transform | Column types, currencies, time zones, choices, external IDs and lookup dependencies |
| Load | Supported connector/API behavior, keys/upsert, concurrency, and platform throttling |
| Record | Per-batch identifiers and explicit successful/failed row outcomes |
| Checkpoint | Advance only when the recovery design safely accounts for every row |
| Reconcile | Compare expected and actual totals and retain actionable rejects |

A successful copy activity should not silently discard conversion or business-rule failures. If tolerance/skip settings are intentional, make the exception counts and recovery path visible.

Key Vault can protect a connection credential, but it does not grant permission to the source database or Dataverse. Network reachability, vault access, and source/target authorization are separate.

```integration-diagram
id: batch-load-route
title: A product batch needs reconciliation
caption: A pipeline run must account for accepted and rejected rows. A successful scheduling call alone is not a successful load.
steps:
  - label: Supplier file
    detail: Contains an identified batch
    via: Pipeline reads the file
  - label: Data pipeline
    detail: Maps keys and validates data
    via: Uses supported bulk calls
  - label: Dataverse
    detail: Applies allowed changes
    via: Returns row outcomes
  - label: Reconciliation report
    detail: Compares expected and actual
```

A nightly supplier file updates products using a stable external product key. Invalid currency and missing category references appear in an exception report; the report also shows accepted and expected totals.

## Check your understanding

**Question:** Should an incremental pipeline advance its checkpoint after only half the rows succeeded?

**Answer:** Not without an explicit recovery design that retains the failed work. Otherwise those rows may never be read again.

## References

- [Azure Data Factory introduction](https://learn.microsoft.com/en-us/azure/data-factory/introduction)
- [Power Apps dataflows](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-and-use-dataflows)
- [Dataverse bulk operation messages](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/bulk-operations)
- [Dataverse change tracking](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-change-tracking-synchronize-data-external-systems)
