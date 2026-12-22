---
title: "Test, observe, and release the gateway safely"
summary: "Verify effective policies and business outcomes across caller, gateway, backend, and Dataverse boundaries."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Verify effective inherited policies and test caller denial, backend denial, invalid input, timeout, and direct-backend access."
  commonError: "Adding blanket retries to mutating POST requests or transforming backend failures into successful order confirmations."
  remember: "A gateway rollback cannot undo a completed external side effect; release and recovery plans must cover the business state."
---

## Test the effective policy, not one XML fragment

APIM evaluates policy sections and inherited scopes. A locally correct operation policy can still behave differently when a global/product/API policy changes the request, backend, or response.

| Section | Responsibility to inspect |
| --- | --- |
| **inbound** | Caller authentication/authorization, validation, routing, request transformations and backend credentials |
| **backend** | Actual forwarding, backend timeout and any repeat behavior |
| **outbound** | Response transformation, permitted headers, cache behavior where appropriate, and preservation of failures |
| **on-error** | Actionable error handling without leaking credentials or manufacturing success |

Use the effective-policy view and supported diagnostics in a sandbox. Keep inherited security controls unless the design explicitly and safely replaces them.

```integration-diagram
id: apim-response-evidence
title: A backend result returns through the gateway
caption: A validation response is not a warehouse order status. Gateway transformations must preserve the agreed error and outcome contract.
steps:
  - label: Validation Function
    detail: Returns status and outcome
    via: APIM evaluates response
  - label: Outbound policy
    detail: Preserves the real result
    via: Sends the API response
  - label: Partner client
    detail: Interprets the agreed status
    via: Correlates safe attempts
  - label: Operational evidence
    detail: Does not contain secret keys
```

## Run a boundary-by-boundary verification matrix

Use the [published training policy](#/learn/dynamics-365-integrations/api-management/publish-and-secure-crm-api) and only synthetic identifiers. No test below authorizes production changes.

| Case | Expected evidence |
| --- | --- |
| No partner token | Rejected before forwarding; the sample explicitly configures HTTP 401 on inbound token-validation failure |
| Wrong inbound audience/client or missing role | Rejected by the same caller policy; no backend processing |
| Correct caller, missing APIM backend identity access | Explicit backend authentication/authorization failure; not `ValidatedOnly` |
| Correct Entra backend token but wrong Function key | The unchanged Function-key requirement rejects the request |
| Correct access plus valid synthetic body | HTTP 200, `outcome = ValidatedOnly`, `warehouseCalled = false` |
| Correct access plus invalid/missing training fields | Backend 400/error category remains a failure through APIM |
| Backend unavailable or times out | Observable technical failure or explicit uncertain outcome; never an invented success |
| Direct call bypassing APIM | Backend's own authentication/authorization and key requirement still apply |
| Token for another environment | Rejected according to the configured issuer/audience/client boundaries |

Exact backend status codes depend on the enforcing component and authentication configuration. Diagnose **where** the request failed; do not assume every 401 came from Dataverse or every 403 came from Key Vault.

## Do not add a blanket retry to order writes

A gateway timeout can occur after the backend applied a side effect. A retry policy around a non-idempotent POST can create duplicate work.

| Requirement | Safer starting point |
| --- | --- |
| Pure validation/read | A bounded retry may be appropriate under the actual dependency contract |
| Order submission | Stable operation identity, durable acceptance/status, destination-supported idempotency and reconciliation |
| Asynchronous processing | An accepted response only after durable handoff; return a usable operation reference |
| Throttling | Honor applicable limits/retry guidance and control concurrency |

Gateway rate limits and quotas govern consumption at that layer. They do not remove Dataverse service-protection limits or make the destination safe for unlimited parallel work.

## Preserve the distinction between 200 and 202

The current Function sample validates synchronously and returns **200** with its limited outcome.

A different API could return **202 Accepted** after persisting durable work and provide an operation/status reference. Do not change only the status code and pretend an in-memory background task is durable.

Do not cache personalized or mutating CRM responses without an explicit design for authorization, identity variation, expiry and invalidation. An attractive gateway policy is not a substitute for understanding the data.

## Diagnostics without credential leakage

Record safe correlation, route/operation, timings, gateway/backend status and dependency categories. Inspect:

- The gateway's caller-validation result.
- Which backend was selected and whether forwarding occurred.
- Backend token acquisition and authorization outcomes.
- The returned contract and any intentional transformation.
- Application telemetry and business status for downstream work.

Exclude Authorization, Function keys, APIM subscription credentials, callback signatures, and unnecessary customer bodies from logs/traces. Restrict access to tracing and policy editing; a named value marked secret does not make arbitrary diagnostic capture safe.

## Release checklist

1. Version API contracts deliberately; use revisions for controlled changes that do not replace contract versioning.
2. Validate named values, identity selection, secret resolution, role assignments, DNS and backend reachability in the target environment.
3. Review inherited policy and compare the expected backend route and audience.
4. Test successful, invalid, unauthorized, timeout and repeat cases with synthetic data.
5. Configure alerts, an owner, credential-rotation steps and a rollback plan.
6. Promote through the existing pipeline and approval process; do not copy workstation tokens into deployment configuration.
7. Verify the deployed operation and both direct/gateway access boundaries.

Rolling back gateway XML cannot undo a warehouse order already created. Recovery must account for queued work, backend versions and business side effects.

## Check your understanding

**Question:** Is a response rewritten to HTTP 200 automatically a successful business operation?

**Answer:** No. Preserve the actual outcome and contract instead of shaping errors like success.

**Question:** Does rotating a named value require no testing because the policy text stayed the same?

**Answer:** No. Confirm the new credential, resolver refresh and backend acceptance.

## References

- [Policy configuration and scopes](https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-policies)
- [Handle errors in policies](https://learn.microsoft.com/en-us/azure/api-management/api-management-error-handling-policies)
- [Entra token validation](https://learn.microsoft.com/en-us/azure/api-management/validate-azure-ad-token-policy)
- [API revisions](https://learn.microsoft.com/en-us/azure/api-management/api-management-revisions)
