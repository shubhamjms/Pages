---
title: "21 - Virtual tables"
summary: "Access external data through Dataverse definitions without assuming full local-table behavior."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Verify provider-specific operations, user/source access, query performance, and feature limitations before designing the app."
  commonError: "Assuming a virtual table inherits every normal-table feature or provides an offline replicated copy."
  remember: "The external source remains responsible for its data, availability, and applicable business rules."
---

## What it is

A virtual table defines a Dataverse table whose records come from an external data source through a provider. The ordinary Dataverse table definition exists, but the external system remains the data source rather than every row being normally replicated into Dataverse.

## How we use it

```screenshot-callouts
image: ../images/learn-virtual-table-settings.png
title: Virtual connection settings
caption: Microsoft Learn virtual-table provider selection screen. Available providers and preview status vary. The two advanced options govern connection references and environment variables; they do not themselves copy or authorize the source data.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-virtual-tables-using-connectors
labelsExpanded: true
railSide: right
callouts:
  - y: 157
    title: Provider connection
    detail: Select a provider whose operations meet the requirement.
  - y: 391
    title: Connection reference
    detail: Use an intentional solution-aware connection binding.
  - y: 430
    title: Environment variables
    detail: Keep environment-specific source settings explicit.
```

Identify an available provider or assess a custom provider. Map external columns and stable row identifiers, configure the source identity, and test the actual application experience.

| Check | Why it matters |
| --- | --- |
| Supported operations | Read and write capabilities vary by provider |
| Security model | External access must match the intended user/data boundary |
| Query and relationship support | Normal-table features may not all apply |
| Availability and latency | An external outage can affect the screen |
| Feature limitations | Auditing, offline behavior, automation, and other features need explicit verification |

Virtualization is not a universal performance shortcut. It trades replication work for runtime dependency on the external source.

## Northstar example

```integration-diagram
id: virtual-data-read
title: Access external data without an ordinary copy
caption: Results return along the request path. Provider capabilities, source security, availability, and query performance remain relevant.
steps:
  - label: Model-driven app
    detail: Requests external stock data
    via: Reads the virtual table
  - label: Dataverse definition
    detail: Describes the external rows
    via: Calls its provider
  - label: Data provider
    detail: Applies supported mappings
    via: Queries the source
  - label: External stock system
    detail: Remains the source of data
```

Salespeople view current warehouse stock through a virtual table. Northstar first verifies the provider's query performance and access model. Historical stock reporting uses a separate analytical design.

## Check your understanding

**Question:** Does a virtual table automatically support every normal Dataverse feature?

**Answer:** No. Check the current provider and platform limitations for the exact operations and application features required.

## References

- [Get started with virtual tables](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/virtual-entities/get-started-ve)
- [Create and edit virtual tables](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-virtual-entities)
