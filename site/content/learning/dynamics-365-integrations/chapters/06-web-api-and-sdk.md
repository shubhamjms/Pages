---
title: "06 - Dataverse APIs and SDKs"
summary: "Choose the Web API or a supported SDK, then plan bulk operations, paging, concurrency, and service-protection handling."
type: chapter
level: beginner
updated: "2026-12-18"
draft: false
sequenceTopics: true
topics:
  - read-query-and-page
  - create-update-and-associate
  - keys-concurrency-and-bulk
learningNotes:
  bestPractice: "Select required columns, follow trusted continuation links, preserve ETags, and handle throttling with bounded safe recovery."
  commonError: "Matching rows by display name, ignoring another page, or blindly overwriting a record that changed after it was read."
  remember: "A standard operation, a request batch, and a same-table bulk message have different contracts and transaction behavior."
---

## What it is

The Dataverse Web API is an HTTPS interface based on OData. The .NET SDK exposes Dataverse operations through .NET types and messages, commonly using `ServiceClient`. Both access the supported platform, including its security and business logic.

| Approach | Useful when | Learn first |
| --- | --- | --- |
| Web API | Calling from JavaScript backends, Java, Python, or another HTTP-capable platform | URLs, headers, entity sets, JSON, status codes, OData |
| .NET SDK | Building a C# integration | Client lifecycle, entity attributes, requests, responses, faults |
| Python SDK | Using Microsoft's documented Python interface for Dataverse workloads | Supported SDK operations, Azure identity credentials, package/runtime requirements, and paging/retry behavior |

Microsoft now documents a Dataverse SDK for Python as well as the Web API and .NET SDK. Check the current SDK capabilities rather than assuming every client exposes exactly the same helpers.

## How we use it

### Follow the CRM API exercises

| Page | Practical focus |
| --- | --- |
| [Read, query, and page](#/learn/dynamics-365-integrations/web-api-and-sdk/read-query-and-page) | Entity sets, selected fields, filters, lookups, related data, and trusted continuation links |
| [Create, update, and associate](#/learn/dynamics-365-integrations/web-api-and-sdk/create-update-and-associate) | Exact HTTP requests plus a guarded C# contact create/read/update/delete workshop |
| [Keys, concurrency, and bulk](#/learn/dynamics-365-integrations/web-api-and-sdk/keys-concurrency-and-bulk) | Alternate keys, upsert, ETags, batching/bulk distinctions, throttling and recovery |

A small integration typically authenticates, selects only required columns, processes the response, and records the outcome.

For larger workloads, follow server-provided paging links, handle service-protection responses, and bound concurrency. Use alternate keys or a deliberate identifier mapping instead of matching records by display name.

Batch requests group operations, but not every grouping has the same transaction semantics. Optimistic concurrency protects against overwriting a row changed by someone else; retries do not remove the need for that decision.

The Dataverse TDS endpoint supports read-only querying. It is not direct SQL write access. Client-side form scripts and PCF controls are user-experience components, not durable background workers.

### Bulk operations are not all the same

Microsoft documents `CreateMultiple`, `UpdateMultiple`, and `UpsertMultiple` for same-table bulk work. Verify message availability and behavior for the actual target table. `DeleteMultiple` is documented for elastic tables only; do not assume it applies to ordinary CRM tables.

These are different from Web API `$batch` and SDK `ExecuteMultiple`, which group requests. Transaction and partial-failure semantics depend on the chosen operation and table type. Keep required validation and business logic intact.

For service protection, the Web API can return `429 Too Many Requests`. Honor applicable `Retry-After` guidance, bound concurrency, and design safe retries. API entitlement/licensing limits are a separate planning concern.

## Northstar example

```integration-diagram
id: api-request
title: One authorized CRM API request
caption: The Web API and SDK use supported platform operations. A client never gains direct SQL write access.
steps:
  - label: API client
    detail: Sends the agreed request
    via: HTTPS plus access token
  - label: Dataverse platform
    detail: Checks rights and executes
    via: Applies business rules
  - label: Request result
    detail: Returns data or an error
```

A website backend creates a lead through the Web API. A C# worker reads an order through the SDK. Neither needs direct database access, and both must have suitable privileges.

## Check your understanding

**Question:** If the first response contains only one page, is the export complete?

**Answer:** Not necessarily. Follow the documented continuation mechanism until no next page remains, and record failures rather than silently accepting a partial export.

## References

- [Use the Dataverse Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview)
- [Use the Dataverse SDK for .NET](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/overview)
- [Dataverse SDK for Python](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/sdk-python/overview)
- [Bulk operation messages](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/bulk-operations)
- [Bulk performance guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/optimize-performance-create-update)
- [Service protection limits](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
