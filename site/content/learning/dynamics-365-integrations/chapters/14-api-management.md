---
title: "14 - Azure API Management"
summary: "Put a governed front door in front of APIs without treating the gateway as the integration engine."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Validate the caller before replacing credentials for the backend, and review the effective inherited policy."
  commonError: "Assuming a gateway token, a Function key, and Dataverse permissions are interchangeable."
  remember: "APIM governs an API; it does not replace the worker, durable store, or backend business authorization."
sequenceTopics: true
topics:
  - publish-and-secure-crm-api
  - named-values-and-key-vault
  - policies-testing-and-release
---

## What it is

Azure API Management, or APIM, publishes and governs APIs. Its gateway receives requests, applies configured policies, and routes requests to backends.

It does not replace the Function, Logic App, or application that performs the business work. It also does not replace Dataverse security roles.

## How we use it

### Open the gateway implementation guides

| Page | What you will configure or inspect |
| --- | --- |
| [Publish and secure the CRM-facing API](#/learn/dynamics-365-integrations/api-management/publish-and-secure-crm-api) | Caller token validation, the Function backend, managed identity, and an explained XML policy |
| [Named values and Key Vault](#/learn/dynamics-365-integrations/api-management/named-values-and-key-vault) | Plain settings versus secrets, APIM identity, secret-read access, rotation, and networking |
| [Policies, testing, and release](#/learn/dynamics-365-integrations/api-management/policies-testing-and-release) | Policy order/inheritance, failure preservation, a verification matrix, diagnostics, and controlled rollout |

| Capability | Integration use |
| --- | --- |
| Token validation | Verify expected issuer, audience, and required claims |
| Quotas and rate policies | Control consumption at the gateway |
| Routing | Send requests to an approved backend |
| Transformation | Adapt supported headers or payload shapes |
| Versions and revisions | Manage contract evolution and controlled changes |
| Diagnostics | Trace gateway behavior without exposing sensitive data |

Separate caller authentication from backend authentication. A caller permitted through the gateway does not automatically have authority in Dataverse.

Do not use a subscription key as a substitute for workload identity where strong identity is required. Gateway rate limits also do not eliminate downstream Dataverse throttling.

Check tier-specific networking and availability features. APIM is optional when a simple integration does not need API publication or governance.

## Northstar example

### Configure each trust boundary

| Boundary | What to configure |
| --- | --- |
| Caller -> gateway | Published API/version, JWT issuer/audience/claims, allowed operations, quotas and rate policies |
| Gateway -> Function | Supported backend authentication, target URL, timeout and network reachability |
| Function -> Dataverse | Separate resource token and environment-specific authorization |
| Contract | Request schema, validation, version compatibility and explicit asynchronous status semantics |
| Diagnostics | Correlation, latency, backend status and sanitized errors; do not log keys/tokens |

APIM can use supported managed-identity backend patterns, but the backend must validate the intended audience and identity. Enabling gateway identity alone does not grant Dataverse privileges.

A Function key can be stored using an approved secret mechanism where that backend pattern is required; do not embed it in a browser script or public policy example. Prefer the appropriate identity-based design when supported.

Return a stable operation reference when the backend durably accepts work for later processing. Do not have a gateway transformation turn a failed backend response into a success-shaped order confirmation.

```integration-diagram
id: api-gateway-route
title: Caller and backend identity are separate
caption: APIM validates and governs the external API. Its backend still needs an appropriate identity and Dataverse role.
steps:
  - label: Partner caller
    detail: Presents an approved token
    via: Sends an API request
  - label: API Management
    detail: Validates and routes calls
    via: Uses backend credentials
  - label: Function backend
    detail: Applies the business contract
    via: Uses its Dataverse access
  - label: Dataverse
    detail: Authorizes the operation
```

Several partners submit orders to one Northstar API. APIM provides the stable external contract and access policy; a backend validates the business request and durably accepts work.

The public API returns an operation reference rather than pretending warehouse fulfillment finished during submission.

## Check your understanding

**Question:** If APIM accepts the caller's token, can the backend ignore authorization?

**Answer:** No. Each trust boundary needs appropriate authorization, and the backend identity must have only the permissions it needs.

## References

- [API Management overview](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)
- [API Management policies](https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-policies)
