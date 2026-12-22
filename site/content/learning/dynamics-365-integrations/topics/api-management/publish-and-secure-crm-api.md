---
title: "Publish a CRM-facing API with separate trust boundaries"
summary: "Configure caller validation, APIM managed identity, the protected Function backend, and a readable policy without weakening the sample's key requirement."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Validate the partner token and required claims before APIM replaces Authorization with its separate backend token."
  commonError: "Allowing any tenant token through or assuming the policy itself creates roles, identities, named values, and backend access."
  remember: "This combined example still needs the Function key because the C# handler retains Function authorization."
---

## What this training route exposes

A partner invokes a governed API. APIM validates the **partner token**, then calls the validation-only Function with an **APIM backend token** and the Function key still required by the existing sample.

The route ends with `ValidatedOnly`, not warehouse acceptance and not a CRM write. A real order-submission API needs its own durable-acceptance, operation-status and repeat contract.

```integration-diagram
id: apim-separated-tokens
title: Two tokens protect two different audiences
caption: The partner token is validated before APIM replaces Authorization with its backend token. Dataverse authorization would be another boundary.
steps:
  - label: Partner application
    detail: Gets a token for the gateway
    via: Calls the published API
  - label: APIM gateway
    detail: Validates caller and claims
    via: Gets its backend token
  - label: Function platform auth
    detail: Allows the intended workload
    via: Checks the Function key
  - label: Validation handler
    detail: Returns its limited outcome
```

## Configure the backend before publishing it

1. Deploy the approved training Function to a supported app/plan. Do not bind its queue listener to business traffic.
2. Configure Function/App Service **Authentication** to require the intended Entra identity provider, issuer/tenant, audience and allowed workload.
3. Configure authorization so the backend accepts the intended APIM identity, not merely any token from the tenant.
4. Keep the existing handler's `AuthorizationLevel.Function` requirement. Store the required Function key through the approved named-value/Key Vault path.
5. Restrict direct backend access appropriately and verify its network route.

Do not silently change the sample to an anonymously callable Function. An intentionally Entra-only backend is a separate reviewed design: handler key behavior and platform enforcement must be changed and verified together.

## Enable APIM's identity

Open the APIM instance and its **Security > Managed identities** configuration. Enable and save the intended system-assigned identity, or follow the documented user-assigned setup.

```screenshot-callouts
image: ../../images/learn-apim-identity.png
title: Enable the APIM identity
caption: Microsoft Learn documentation screenshot. The publisher highlights the tab, Save button, and On status. Enable the intended identity and save; this screen alone grants neither backend access nor a Key Vault role.
learnSource: https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-use-managed-service-identity
labelsExpanded: true
railSide: right
callouts:
  - y: 137
    title: System assigned
    detail: This identity belongs to the APIM instance.
  - y: 289
    title: Save changes
    detail: Persist the configuration after enabling the identity.
  - y: 428
    title: Status On
    detail: Enabling an identity does not assign target permissions.
```

The image is a documentation example, not your tenant. The labels follow screen position, not click order.

## Publish one narrow operation

In the approved API Management instance, create/import a small HTTP API for the training backend, then define a **POST** operation such as `/training/orders/validate`.

Record:

| Value | Meaning |
| --- | --- |
| Public API path | The route partners call on the APIM gateway |
| Backend base URL | The trusted Function app base URL; not supplied by an arbitrary caller |
| Backend route | `/api/training/orders/validate` in this C# project |
| Partner API audience | The audience expected on inbound partner tokens |
| Allowed partner client | The approved caller application ID for this training operation |
| Backend audience | The resource/audience accepted by Function platform authentication |
| APIM identity | The workload permitted to call that backend |

APIM subscription keys can identify/limit a subscription where configured, but they are not a replacement for the partner's workload identity and authorization.

## Explain the policy before pasting it

The following is a training **API/operation policy**, not a deployment template. Create the named values listed below first, review inherited policies, and substitute environment values only through approved configuration.

```xml
<policies>
  <inbound>
    <base />
    <validate-azure-ad-token tenant-id="{{tenant-id}}"
                            header-name="Authorization"
                            failed-validation-httpcode="401"
                            failed-validation-error-message="Unauthorized">
      <client-application-ids>
        <application-id>{{partner-client-id}}</application-id>
      </client-application-ids>
      <audiences>
        <audience>{{partner-api-audience}}</audience>
      </audiences>
      <required-claims>
        <claim name="roles" match="any">
          <value>TrainingOrders.Validate</value>
        </claim>
      </required-claims>
    </validate-azure-ad-token>
    <set-backend-service base-url="{{function-base-url}}" />
    <rewrite-uri template="/api/training/orders/validate"
                 copy-unmatched-params="false" />
    <set-header name="x-functions-key" exists-action="override">
      <value>{{training-function-key}}</value>
    </set-header>
    <authentication-managed-identity resource="{{function-api-audience}}"
                                     ignore-error="false" />
  </inbound>
  <backend>
    <base />
  </backend>
  <outbound>
    <base />
  </outbound>
  <on-error>
    <base />
  </on-error>
</policies>
```

| Policy element | Why it is present |
| --- | --- |
| `<base />` | Applies inherited policy at that position; inspect the effective policy rather than assuming it is harmless |
| `validate-azure-ad-token` | Validates the intended tenant/client/audience and the required **application role** |
| `set-backend-service` | Routes to a trusted configured backend |
| `rewrite-uri` | Maps the public operation to the existing Function route without forwarding unrelated query parameters |
| `set-header ... override` | Supplies the approved backend Function key; the caller cannot choose it |
| `authentication-managed-identity` | Obtains APIM's backend resource token and sets the outgoing Bearer header |
| `ignore-error="false"` | Token acquisition failure does not silently continue as an unauthenticated success path |

`TrainingOrders.Validate` is an example **application role you must define and assign** for the approved app-only caller. A delegated `scp` claim is not the same thing; a delegated design needs its own explicit claim/authorization policy.

The backend resource value must be the one its authentication configuration accepts. Do not put an OAuth `/.default` scope string or the Key Vault audience here just because those appeared in another SDK example.

## Named values to provision

| Display name used by the policy | Type / source |
| --- | --- |
| `tenant-id` | Plain, approved tenant ID |
| `partner-client-id` | Plain, approved application/client ID, not its object ID |
| `partner-api-audience` | Plain, actual expected inbound audience |
| `function-base-url` | Plain, trusted HTTPS backend root |
| `function-api-audience` | Plain, expected backend resource/audience |
| `training-function-key` | Key Vault-backed secret named value |

Follow [Named values and Key Vault](#/learn/dynamics-365-integrations/api-management/named-values-and-key-vault) for access and rotation. An identity used to resolve that secret also needs its own vault permission; the backend token does not supply it.

## What must remain true

- Inbound partner authorization happens **before** its Authorization header is replaced for the backend.
- The backend rejects unauthorized direct callers; APIM is not its only trust assumption.
- A valid APIM token does not itself grant Dataverse table access.
- The unchanged Function key remains protected and required in this combined example.
- Backend HTTP 400 or a missing/invalid response is not rewritten into `ValidatedOnly`.

## Check your understanding

**Question:** Can the partner's gateway-audience token be forwarded as if it were the Function's backend token?

**Answer:** Not unless the backend was explicitly designed to accept it. This example deliberately uses separate audiences and identities.

**Question:** Does the policy create the app role, resource, identity, or named values?

**Answer:** No. Those prerequisites must be configured and verified separately.

## References

- [Validate Entra tokens policy](https://learn.microsoft.com/en-us/azure/api-management/validate-azure-ad-token-policy)
- [Managed-identity authentication policy](https://learn.microsoft.com/en-us/azure/api-management/authentication-managed-identity-policy)
- [APIM managed identities](https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-use-managed-service-identity)
- [Function/App Service Entra authentication](https://learn.microsoft.com/en-us/azure/app-service/configure-authentication-provider-aad)
- [Policy configuration and inheritance](https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-policies)
