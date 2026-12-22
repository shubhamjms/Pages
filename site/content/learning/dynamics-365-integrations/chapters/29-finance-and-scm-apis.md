---
title: "29 - Finance and Supply Chain APIs"
summary: "Choose data entities, custom services, or asynchronous data-management jobs for ERP work."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Use complete entity keys and legal-entity context, and track package executions through staging and target results."
  commonError: "Calling an accepted scheduling request a completed import or using recurring-integration assumptions on an unsupported deployment."
  remember: "OData, X++ services, data packages, and recurring jobs have different processing and scheduling contracts."
---

## What it is

Dynamics 365 Finance and Supply Chain Management expose product-specific integration surfaces. A data entity presents a business-oriented data model; it is not permission to write directly to underlying database tables.

| Method | Behavior | Typical use |
| --- | --- | --- |
| OData data entities | Synchronous business processing against public entities | Targeted operational reads and writes |
| Custom services | Expose X++ business operations through supported service contracts | Operations not adequately covered by entity CRUD |
| Data Management package REST API | Schedules and monitors import/export work | Bulk data exchange |
| Recurring integrations | Processes exchanges through configured recurring data jobs | Repeated file/package-based integration |
| Consuming external services | Finance/SCM code calls an external service | Approved outbound business operations |

## How we use it

Choose the business operation before the transport. Verify that the required entity is public and supports the needed operation. Include company/legal-entity context where required.

Use the data-management model when bulk import/export fits better than many individual calls. An accepted import request is not a successful import of every row: poll the execution result and inspect errors.

Online and on-premises support differ. Do not copy a cloud integration recipe into an on-premises deployment without checking the documented support matrix.

### Choose the correct ERP interface

Microsoft's current OData guidance exposes entities marked `IsPublic`; addressing a record requires all fields in its entity key. Include company context where applicable. These are F&O entity contracts, not Dataverse table contracts.

Custom services expose X++ operations through JSON and SOAP endpoints. Choose a deliberately designed service operation when entity CRUD does not express the business requirement; a Dataverse Custom API is a different product feature.

For file/package processing, distinguish scheduling and format:

| Choice | Package REST API | Recurring integrations |
| --- | --- | --- |
| Schedule ownership | External integration schedules work | Schedule is configured in F&O |
| Input/output model | Data packages | Supported files or data packages |
| Transformations | External to the package API | Supports documented mapping and XML/XSLT scenarios |
| Deployment support | Cloud and supported on-premises deployments | Not supported for F&O on-premises |

Use the execution ID to monitor package processing and inspect staging/target errors. A successful scheduling call is not a successful load. F&O application/user security mapping and legal-entity permissions must also be configured; a CRM application user's role does not grant ERP access.

## Northstar example

```integration-diagram
id: finance-operational-api
title: A targeted ERP operation uses an ERP contract
caption: Supply the full entity key and company context where applicable. Dataverse application-user permissions do not authorize this ERP call.
steps:
  - label: Authorized ERP client
    detail: Selects a public data entity
    via: Sends an OData operation
  - label: F&O endpoint
    detail: Checks company and rights
    via: Runs entity business logic
  - label: Operational result
    detail: Returns the result or error
```

If Northstar adopts Finance, a large product migration uses an appropriate data-management job. A small operational lookup may use OData or a suitable business service. The choice depends on entity behavior, not an arbitrary record threshold.

## Check your understanding

**Question:** Does using an asynchronous HTTP client turn an OData operation into a Data Management batch job?

**Answer:** No. Client programming style does not change the server's business-processing model.

## References

- [Finance and operations integration overview](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/integration-overview)
- [Data management package REST API](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api)
- [OData entities and keys](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/odata)
- [Custom service development](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/custom-services)
- [Recurring integrations](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/recurring-integrations)
