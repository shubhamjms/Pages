---
title: "33 - Business Central integrations"
summary: "Start with supported REST APIs, then understand AL extensions, webhooks, and Dataverse integration."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Start with supported REST APIs, explicit company context, stable record identities, and OAuth-based authorization."
  commonError: "Using a Dataverse URL or assuming Business Central's Dataverse synchronization is Finance and Operations dual-write."
  remember: "Webhook validation, renewal, subsequent data retrieval, and the product's own API contract all need deliberate implementation."
---

## What it is

Business Central has its own integration model. Microsoft recommends REST API web services for new web-service integrations. Standard API endpoints cover supported entities; AL development can expose custom API pages or queries where needed.

This is a separate optional appendix. It is not part of the CRM / CE core path and does not use Finance and Operations dual-write as its default integration mechanism.

| Method | Use |
| --- | --- |
| Standard REST APIs | Supported customer, order, and other business operations |
| Custom AL APIs | A deliberate custom contract where standard endpoints are insufficient |
| OData services and actions | Supported published objects and operations |
| Webhooks | Notifications for supported resource changes |
| Power Platform connectors | Low-code access to supported API operations |
| Built-in Dataverse integration | Configured product-specific mappings and synchronization |
| SOAP | Legacy integration requiring current lifecycle and migration review |

## How we use it

Identify the environment, company, API version, resource, and authentication model. Use supported OAuth-based authentication; Basic authentication is not supported for Business Central online web services.

For webhooks, implement the documented validation handshake, persist subscriptions, renew them before expiration, and retrieve the relevant current data. Do not assume a notification contains the complete business document.

Business Central's Dataverse integration is not Finance/SCM dual-write. Learn its own coupling, mapping, synchronization, and troubleshooting behavior.

## Northstar example

```integration-diagram
id: business-central-api
title: Business Central uses its own API and company context
caption: REST APIs are the recommended starting point for new web-service integrations. This is not the Dataverse API or Finance/SCM dual-write.
steps:
  - label: Authorized client
    detail: Identifies the target company
    via: Sends an OAuth API call
  - label: Business Central API
    detail: Validates its own contract
    via: Runs business processing
  - label: Client result
    detail: Tracks the returned identity
```

If Northstar chooses Business Central as its ERP, its order worker calls the appropriate Business Central API. It tracks the returned identifier and a later webhook can prompt a status refresh.

Using a customer display name as the only cross-system key would make duplicate and renamed customers difficult to handle.

## Check your understanding

**Question:** Can we use the Dataverse environment URL as a Business Central API endpoint?

**Answer:** No. Business Central has product-specific URLs, authorization, company context, and contracts.

## References

- [Compare Business Central web services](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/webservices/web-services)
- [Develop a custom API](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-develop-custom-api)
- [Business Central webhooks](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/api-reference/v2.0/dynamics-subscriptions)
