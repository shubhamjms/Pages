---
title: "30 - Finance and Operations business and data events"
summary: "Choose ERP business notifications or entity-change events without confusing either with dual-write."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Inspect the actual F&O event catalog and payload, activate only needed events, and scope company-specific delivery intentionally."
  commonError: "Using lightweight business events for bulk export or assuming an entity data event configures dual-write."
  remember: "ERP business milestones, entity data changes, and Dataverse business-event catalogs are related ideas but separate capabilities."
---

## What it is

This optional F&O lesson separates business-process notifications from entity data changes. These are ERP event capabilities, not the Dataverse event catalog covered in the main CRM path.

Dual-write now has a [dedicated lesson](./31-dual-write.md). This page retains its existing route so earlier links still work.

| Capability | Responsibility |
| --- | --- |
| Business events | Notify consumers that a meaningful business operation occurred |
| Data events | Notify consumers of supported entity data changes |
| Event endpoint and consumer | Deliver and handle a configured event; define retries, duplicates, and monitoring |

## How we use it

### Business events

Use the F&O business event catalog to find an implemented business event, read its description, and download its payload schema. Microsoft explicitly describes business events as lightweight notifications, not a bulk data-export mechanism.

Configure a supported endpoint and activate the intended event. If the consumer needs more data, design an authorized follow-up read rather than assuming a notification contains a complete business document.

### Data events

F&O data events notify create, update, and delete changes for supported OData-enabled entities. The documented payload contains the corresponding entity record. **Microsoft Power Platform integration must be enabled**, and data events are inactive until configured and activated.

Check the environment's data event catalog and eligibility/limitations, choose the endpoint, and scope company-specific events to the intended legal entities. High-volume imports can generate a large event volume; plan throughput and monitoring before activation.

Neither event mechanism maintains a synchronized Dataverse copy automatically. Compare [dual-write](./31-dual-write.md) for mapped synchronization and [F&O virtual tables](./32-finance-virtual-tables.md) for access without ordinary replication.

## Northstar example

```integration-diagram
id: finance-business-event
title: An ERP milestone notifies an independent consumer
caption: A business event is a lightweight fact, not a complete export. F&O data events have a separate entity-change contract.
steps:
  - label: F&O business process
    detail: Posts an invoice milestone
    via: Emits an activated event
  - label: Configured endpoint
    detail: Receives the defined schema
    via: Delivers to a subscriber
  - label: Downstream consumer
    detail: Handles retries and outcomes
```

If Northstar adopts Finance, a posted-invoice business event can notify a downstream system. A separate data event can report a supported customer-entity change. The consumer must know whether it received a business milestone or a record-change payload.

## Check your understanding

**Question:** Should a business event carry an entire nightly product export?

**Answer:** No. Use the supported batch/export interfaces for that requirement. A lightweight event can signal that a batch is ready.

**Question:** Does activating an ERP data event configure dual-write?

**Answer:** No. Event delivery and mapped cross-product synchronization are separate capabilities.

## References

- [Business events overview](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/home-page)
- [Data events](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/data-events)
