---
title: "28 - Finance and Operations integration patterns"
summary: "Start the optional ERP track by choosing between operational APIs, batch exchange, events, and cross-product data access."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Choose the ERP interface from timing, entity behavior, company context, volume, and recovery rather than reusing a CRM recipe."
  commonError: "Assuming Finance and Operations shares Dataverse endpoints, event catalogs, or deployment support."
  remember: "This is an optional ERP track; general CRM integration does not require adopting F&O or dual-write."
---

## What it is

This begins the **separate Finance and Operations track** for Dynamics 365 Finance and Supply Chain Management. Complete the CRM / CE path first, or enter here when you specifically need ERP integration. These interfaces are not alternate names for Dataverse APIs.

Microsoft's integration guidance separates synchronous business processing from asynchronous batch processing. Calling an API with an asynchronous client method does not change the server-side processing pattern.

## How we use it

| ERP requirement | Pattern to investigate | Main considerations |
| --- | --- | --- |
| Read or update public data entities | OData | Entity keys, legal entity, permissions, paging, business validation |
| Execute an X++ business operation | Custom service | Explicit service contract, JSON/SOAP endpoint, authorization, error handling |
| Import/export data packages | Data management package REST API | External scheduling, execution IDs, job status, staging and target errors |
| Exchange recurring files/packages | Recurring integrations | F&O scheduling, project mappings, supported formats, deployment support |
| Announce a business milestone | Business event | Catalog, lightweight schema, activation, supported endpoint, consumer recovery |
| Notify entity create/update/delete | Data event | Power Platform integration, entity eligibility, activation, company scope |
| Keep mapped CE and F&O records aligned | Dual-write | Separate cross-product design with keys, dependencies, ownership, coupling |
| Access F&O data through Dataverse without ordinary replication | F&O virtual tables | Provider setup, entity availability, user mapping, runtime ERP availability |
| Analyze ERP information | Supported analytical architecture | Eligibility, freshness, capacity, and access; not an operational write interface |

Follow [29 - APIs and batch interfaces](./29-finance-and-scm-apis.md) and [30 - Business and data events](./30-finance-events-and-dual-write.md) for ERP-specific integration. Only then compare [31 - Dual-write](./31-dual-write.md) and [32 - F&O virtual tables](./32-finance-virtual-tables.md) when the requirement crosses into CE.

### Do not choose only by record count

Evaluate business timing, peak volume, entity business logic, payload size, frequency, company context, and recovery requirements. Microsoft's volume examples are guidance, not universal hard thresholds.

Also verify the deployment. The package REST API supports documented cloud/on-premises scenarios, while recurring integrations are not supported for F&O on-premises. Never infer support merely because both products have an endpoint called OData.

## Northstar example

```integration-diagram
id: finance-batch-choice
title: An ERP batch has its own completion model
caption: This is an F&O package-processing example, not a Dataverse bulk API. Poll the execution and inspect row errors.
steps:
  - label: External integrator
    detail: Prepares an ERP data package
    via: Schedules a package job
  - label: F&O data management
    detail: Processes entities in batch
    via: Reports execution status
  - label: Integration monitor
    detail: Inspects staging and results
```

Northstar might load a supplier catalog through an ERP data-management job, request an immediate operational lookup through a supported API, and publish an invoice-posted business event. These are three requirements with different completion evidence.

The CRM order integration still works with a non-Dynamics warehouse; adopting F&O does not retroactively make dual-write mandatory.

## Check your understanding

**Question:** Is a successful package scheduling response proof that every row imported?

**Answer:** No. Track the execution and inspect processing errors before declaring success.

**Question:** Is this the main CRM integration method-selection page?

**Answer:** No. It is the optional ERP counterpart. Dataverse methods remain in Lessons 05-10.

## References

- [F&O integration overview](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/integration-overview)
- [Package API and recurring-integration comparison](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api)
- [Recurring integrations and deployment support](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/recurring-integrations)
