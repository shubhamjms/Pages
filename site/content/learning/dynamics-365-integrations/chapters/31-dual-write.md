---
title: "31 - Dual-write between CRM / CE and F&O"
summary: "Understand mapped cross-product synchronization, its prerequisites, and the coupling it introduces."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Establish keys, dependencies, initial data quality, field ownership, and operational error handling before live mapping."
  commonError: "Interpreting bidirectional synchronization as permission for either application to overwrite every field."
  remember: "Dual-write introduces specific cross-product coupling; it is not a generic message bus for every external system."
---

## What it is

Dual-write is Microsoft's tightly coupled integration between Finance and Operations apps and Dataverse. It provides near-real-time, bidirectional interaction through configured mappings. Its live data flow is synchronous; initial synchronization and pause/catch-up operations are separate lifecycle concerns.

This is **not a prerequisite for general CRM / CE integration**, not a generic message bus, and not automatic synchronization of every table.

## How we use it

| Design area | What to establish |
| --- | --- |
| Environment prerequisites | Supported, linked F&O and Dataverse environments with the required solutions and access |
| Maps and dependencies | Supported standard or custom table maps, dependent reference data, filters, transformations |
| Keys and identity | Matching business identifiers and rules for existing records |
| Ownership | Which application owns each field and how conflicting edits are handled |
| Initial synchronization | Source of truth, load sequence, duplicates, and validation before live operation |
| Live coupling | How a mapping or destination failure affects the connected business operation |
| Operations | Error logs, alerts, pause/resume/catch-up procedures, reconciliation, and change management |

Select it when the business genuinely needs selected records maintained in both products. Do not select it just to display one ERP lookup in a CE form: compare the [F&O virtual-table provider](./32-finance-virtual-tables.md) for that requirement.

Dataverse business-event catalogs, F&O business events, and dual-write are distinct capabilities. Emitting an event does not create a dual-write map; configuring dual-write does not replace a general integration contract with another external system.

## Northstar example

```integration-diagram
id: dual-write-map
title: One direction of a mapped dual-write change
caption: Configured live synchronization is bidirectional and tightly coupled. This picture follows one mapped change, not every table or every possible failure.
steps:
  - label: Finance customer
    detail: Changes an agreed field
    via: Applies a configured map
  - label: Dual-write mapping
    detail: Uses keys and dependencies
    via: Writes the mapped change
  - label: Dataverse customer
    detail: Holds the synchronized data
```

If Northstar adopts Finance and needs a supported shared customer master, it assesses dual-write maps and their dependencies. Sales still owns selected customer-engagement fields; Finance owns agreed financial fields. Existing records must be matched before live synchronization.

A separate external warehouse may continue using an API and queue. Dual-write is not a universal route for that warehouse.

## Check your understanding

**Question:** Does "bidirectional" mean either system can overwrite every field without a conflict policy?

**Answer:** No. Map configuration and ownership must reflect the business requirement.

**Question:** Can we treat dual-write as an offline queue for any external system?

**Answer:** No. It is a specific cross-product integration with supported lifecycle modes and synchronous live coupling, not a general-purpose broker.

## References

- [Dual-write overview and infrastructure](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-overview)
- [F&O integration overview](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/integration-overview)
- [F&O virtual entities overview](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/power-platform/virtual-entities-overview)
