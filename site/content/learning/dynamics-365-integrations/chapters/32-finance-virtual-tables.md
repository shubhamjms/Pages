---
title: "32 - F&O virtual tables through Dataverse"
summary: "Access Finance and Operations data from CE without maintaining ordinary replicated Dataverse rows."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Verify entity exposure, invoking-user mapping, ERP privileges, and runtime availability for the F&O provider."
  commonError: "Assuming provider CRUD bypasses ERP business rules or creates ordinary Dataverse copies of every row."
  remember: "Choose virtual access for data that remains in ERP and dual-write only when selected synchronized data is actually required."
---

## What it is

Finance and Operations can act as a virtual data source for Dataverse. After setup and entity exposure, the F&O provider supports documented create, read, update, delete, and action scenarios against ERP data. The source data remains in F&O.

This is a specific provider architecture, not proof that every generic virtual-table provider has the same capabilities.

## How we use it

| Concern | F&O virtual tables | Dual-write |
| --- | --- | --- |
| Data location | Operational data remains in F&O | Configured data is maintained across F&O and Dataverse |
| Main purpose | Access ERP data through Dataverse experiences | Synchronize selected records between the products |
| Execution | Provider routes supported operations into F&O | Configured maps coordinate changes |
| Availability | Runtime reads/writes depend on ERP reachability and performance | Live mapped operations introduce cross-product coupling |
| Security | Provider/application setup plus documented invoking-user mapping and ERP privileges | Application security plus map, environment, and operational controls |

Microsoft documents an S2S connection for the provider and a mapping of the invoking Dataverse user to the F&O user context. Do not assume the provider grants every CE user unrestricted ERP access.

Verify environment prerequisites, make the required entities available, confirm supported operations and company context, and test the actual user experience. Source entity/business rules still apply. Provider support for CRUD does not remove validation, permission, performance, or feature limitations.

Use [generic virtual-table guidance](./21-virtual-tables.md) for the broader concept and [dual-write](./31-dual-write.md) when selected local copies are actually required.

## Northstar example

```integration-diagram
id: finance-virtual-read
title: A CE experience reads ERP data in place
caption: The provider uses the documented application connection and invoking-user mapping. The source remains in F&O and its business rules still apply.
steps:
  - label: CE application
    detail: Requests a virtual record
    via: Calls the provider
  - label: F&O virtual provider
    detail: Translates the operation
    via: Uses mapped user context
  - label: F&O entity
    detail: Enforces ERP business rules
    via: Returns the source result
  - label: CE experience
    detail: Displays supported data
```

Sales needs to inspect current F&O inventory without copying the complete inventory dataset into Dataverse. Northstar assesses the virtual provider's entity availability, permission mapping, and response time.

A report requiring historical snapshots needs a separate analytical design. A virtual read is not a historical archive or offline copy.

## Check your understanding

**Question:** Does a virtual-table definition move ERP records into ordinary Dataverse storage?

**Answer:** No. The provider accesses the source system; the data remains in F&O.

**Question:** Does full provider CRUD mean ERP business rules are bypassed?

**Answer:** No. Operations invoke the corresponding ERP entities and their applicable business logic.

## References

- [F&O virtual entities architecture and user context](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/power-platform/virtual-entities-overview)
- [Dataverse virtual-table concepts and limitations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/virtual-entities/get-started-ve)
- [Dual-write overview](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-overview)
