---
title: "Logic Apps identity, backend access, and Key Vault"
summary: "Follow each connection's effective identity and distinguish Standard app-setting references from connector secret retrieval."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Map each connection to its effective identity, target audience, data permission, secret mechanism, and network route."
  commonError: "Assuming managed identity satisfies an unchanged Function-key requirement or pasting an app-setting reference into any action."
  remember: "Protect sensitive data through every consuming step; securing one action does not erase the value from all workflow history."
---

## Draw the permission boundary first

Enabling a Logic App identity creates or attaches a principal. It does **not** automatically grant access to Key Vault, Dataverse, Service Bus, or a Function.

```integration-diagram
id: logic-managed-http
title: A workflow identity calls a protected backend
caption: The HTTP action requests its target audience and the backend authorizes the caller. A separate CRM connector can use a different connection identity.
steps:
  - label: Logic App HTTP action
    detail: Selects a managed identity
    via: Requests a resource token
  - label: Microsoft Entra ID
    detail: Issues the backend token
    via: Action sends Bearer token
  - label: Function platform auth
    detail: Checks issuer and audience
    via: Authorizes the workload
  - label: Function handler
    detail: Validates the input contract
```

## System-assigned and user-assigned setup

1. Open the **Logic App resource**, not merely one connector card.
2. Open **Identity** and confirm the intended system-assigned identity, or attach a previously approved user-assigned identity.
3. Record the principal used for **role assignment** separately from the client/resource IDs used by supported configuration fields.
4. Grant only the rights needed on each target.
5. Select the intended identity in the specific supported trigger/action or connection.

```screenshot-callouts
image: ../../images/learn-logic-identity.png
title: Standard app identity screen
caption: Microsoft Learn's Standard Logic App example shows an empty User assigned list and the Add action. It does not show a completed role assignment or prove that a connector is using this identity.
learnSource: https://learn.microsoft.com/en-us/azure/logic-apps/authenticate-with-managed-identity
labelsExpanded: true
railSide: right
callouts:
  - y: 146
    title: User assigned tab
    detail: Select the identity type required by the design.
  - y: 311
    title: Add an identity
    detail: Attach an approved identity resource before selecting it.
  - y: 543
    title: Resource Identity
    detail: This belongs to the Logic App, not a CRM security role.
```

Supported authentication modes differ by connector and hosting/deployment option. Current Microsoft guidance also lists limitations for Standard hybrid deployment. Inspect the live support table rather than generalizing from the HTTP action.

## Authenticate to the training Function

Configure the Function's **platform authentication** to require an approved Entra caller, issuer/tenant, audience and allowed workload identity. Merely validating a token's signature is not permission for every application in the directory.

The C# training endpoint still has `AuthorizationLevel.Function`. Therefore, in this combined teaching route:

- The workflow sends an Entra token satisfying the platform's authentication/authorization.
- It also supplies the required Function key through a protected header.
- The Function validates the body and returns only `ValidatedOnly`.

Do not delete platform authentication and assume a shared Function key is equivalent. Conversely, do not claim managed identity alone satisfies an unchanged Function-key requirement.

For a separately reviewed Entra-only backend, the handler's key requirement can be deliberately changed only while platform access is enforced and verified. That is **not** a silent change to this sample.

## Standard HTTP action fragment

The following is an **action fragment**, not a complete deployable workflow. Configure the non-secret `TrainingValidatorUrl` and `TrainingFunctionAudience` app settings. Configure `TrainingFunctionKey` as an approved **Key Vault-backed app setting**, not a literal key in source.

```json
{
  "Validate_training_order": {
    "type": "Http",
    "inputs": {
      "uri": "@appsetting('TrainingValidatorUrl')",
      "method": "POST",
      "headers": {
        "Content-Type": "application/json",
        "x-functions-key": "@appsetting('TrainingFunctionKey')"
      },
      "body": {
        "orderNumber": "TRAINING-1001",
        "customerNumber": "TRAINING-C104",
        "quantity": 2
      },
      "authentication": {
        "type": "ManagedServiceIdentity",
        "audience": "@appsetting('TrainingFunctionAudience')"
      },
      "retryPolicy": {
        "type": "none"
      }
    },
    "runtimeConfiguration": {
      "secureData": {
        "properties": ["inputs", "outputs"]
      }
    },
    "runAfter": {}
  }
}
```

The audience must match the backend app's actual expected token audience; it is not the Key Vault URL, an APIM gateway URL, or necessarily the Function's hostname. The supported identity-selection field for a user-assigned HTTP action is separate from attaching the identity.

`retryPolicy = none` makes this teaching action's repeat behavior explicit. It is not a rule that every read must avoid retries. For a real side effect, first define idempotency and uncertain-result handling.

`secureData` hides the action's inputs/outputs from ordinary run-history viewing. It does not authorize the HTTP call, remove sensitive values from unrelated downstream actions, or prevent privileged workflow editors from changing the design.

## Two Key Vault paths

| Mechanism | Applicable use | Identity and access | Important limit |
| --- | --- | --- | --- |
| **Standard app-setting reference** | Existing action reads `@appsetting('TrainingFunctionKey')` | The app's selected reference identity needs secret-read permission and network access | Uses App Service reference-resolution/cache behavior; not a Consumption workflow feature |
| **Supported Key Vault connector action** | Workflow deliberately retrieves a secret | The connector's configured identity and required data permissions | The retrieved value can enter workflow data/history unless secured |
| **A Function SecretClient helper** | Code owns the retrieval responsibility | The Function's identity, not automatically the Logic App's | Returning the secret to the workflow is unnecessary and often unsafe |

For the first path, the application setting's value resembles:

```text
@Microsoft.KeyVault(SecretUri=https://<vault-name>.vault.azure.net/secrets/<secret-name>)
```

This syntax is resolved by the hosting platform. It is not an expression to paste into an arbitrary Consumption action body. See the [Key Vault access guide](#/learn/dynamics-365-integrations/security-and-networking/key-vault-access) for reference identity, RBAC versus access policy, pinned/versionless secrets, and refresh behavior.

For the connector path, verify the operation's required permissions and configure secret input/output protection on every relevant step. Never put a secret in a Compose action merely to see whether it works.

## Verify every hop

| Problem | Check |
| --- | --- |
| Token acquisition fails | Selected identity, supported operation, tenant/resource, and environment restrictions |
| Backend 401/403 | Expected audience/issuer, allowed caller, app role/authorization design, and the unchanged Function-key requirement |
| Vault 403 | Actual secret-reader principal, data-plane role/policy, scope, propagation and network rules |
| Works from the app but not a managed connector | Different execution path or connector-specific access support |
| Private endpoint unreachable | VNet integration, DNS, connector execution location and target firewall |
| Old secret after rotation | Reference version/cache or connector/application caching; do not assume immediate refresh |

## Check your understanding

**Question:** Does granting the Logic App Key Vault access grant its Dataverse connector permission to update accounts?

**Answer:** No. Those are different identities/targets and authorization models.

**Question:** Is a secret removed from all later steps just because one action has Secure Outputs?

**Answer:** No. Review propagation and protection across every consuming action.

## References

- [Managed identities and supported connectors](https://learn.microsoft.com/en-us/azure/logic-apps/authenticate-with-managed-identity)
- [Logic Apps security](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-securing-a-logic-app)
- [Key Vault app-setting references](https://learn.microsoft.com/en-us/azure/app-service/app-service-key-vault-references)
- [Function/App Service Entra authentication](https://learn.microsoft.com/en-us/azure/app-service/configure-authentication-provider-aad)
