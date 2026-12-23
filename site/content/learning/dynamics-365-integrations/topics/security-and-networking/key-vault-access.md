---
title: "Key Vault access from Azure Functions"
summary: "Configure identity, secret data-plane permissions, networking, references, SDK calls, rotation, and safe diagnostics."
updated: "2026-12-23"
learningNotes:
  bestPractice: "Grant the actual resolver or SDK identity secret data-plane access and verify network and rotation behavior independently."
  commonError: "Revealing a secret in logs or assuming Contributor, an attached identity, or a private endpoint automatically grants secret reads."
  remember: "App-setting references, SecretClient calls, and APIM named values use different configuration and refresh mechanisms."
---

## What Key Vault does

Key Vault centrally protects **secrets**, **keys**, and **certificates**. These are different resource types with different operations and roles. This guide focuses on reading a secret required by an integration.

Prefer direct managed-identity authentication to a destination when that destination supports it. A vault is useful when a credential is genuinely necessary; it should not become an excuse to add a secret to a secretless route.

```integration-diagram
id: vault-secret-access
title: Follow the identity to a secret and back
caption: The Function requests the token and secret. Key Vault does not call the partner API, and access to a vault does not grant Dataverse access.
steps:
  - label: Azure Function
    detail: Runs as a managed identity
    via: Requests a vault token
  - label: Microsoft Entra ID
    detail: Issues the resource token
    via: Function sends SecretGet
  - label: Azure Key Vault
    detail: Checks roles and network
    via: Returns to the Function
  - label: Azure Function
    detail: Uses the secret in memory
    via: Makes the partner request
  - label: Partner API
    detail: Enforces its own contract
```

## Know which identity and identifier you are configuring

Use the sample's system-assigned Function identity in Azure. Your local developer identity is separate and needs its own approved access.

## Control plane is not secret read access

For an RBAC vault, grant the intended reader **Key Vault Secrets User** at the approved scope. Contributor is not secret-read permission. If the vault uses access policies instead, configure the corresponding secret permission.

## Choose one of two access mechanisms

| Use | Choose |
| --- | --- |
| Code already reads a configuration key, such as `Lab__WarehouseKey` | App-setting reference |
| Code explicitly retrieves a secret | `SecretClient`; the read-only example is below |

Do not configure both mechanisms for the same value without a reason. Do not fall back to a hardcoded secret if either path fails.

An unresolved capstone reference fails with `UnresolvedSecretReference`; do not print or hardcode the secret to fix it.

**More detail:** [Microsoft Learn: Key Vault references, identities and refresh](https://learn.microsoft.com/en-us/azure/app-service/app-service-key-vault-references), [secret access with RBAC](https://learn.microsoft.com/en-us/azure/key-vault/general/rbac-guide).

## Option A: Key Vault reference

```screenshot-callouts
image: ../../images/learn-key-vault-secret-properties.png
title: Secret-version properties
caption: Microsoft Learn secret-version screen with the value hidden. The identifier shown belongs to a version; use a versionless reference when that mechanism requires automatic adoption of later versions. Do not reveal or screenshot a real secret to prove access.
learnSource: https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-portal
labelsExpanded: true
railSide: right
callouts:
  - y: 486
    title: Secret identifier
    detail: Distinguish the secret name from a version-pinned URI.
  - y: 739
    title: Enabled state
    detail: A disabled version cannot be treated as a valid credential.
  - y: 1042
    title: Show secret value
    detail: Do not reveal the value for routine troubleshooting.
```

1. Open the **Function app's Identity** configuration and enable/attach the intended identity.
2. In the **vault's Access control (IAM)**, grant the workload an appropriate secret-read role for an RBAC vault. For a legacy policy vault, configure the required secret permission instead.
3. Create a synthetic training secret through an appropriately authorized authoring identity.
4. In the Function app's application settings, use a reference value such as:

```text
PartnerApiKey = @Microsoft.KeyVault(SecretUri=https://<vault-name>.vault.azure.net/secrets/<secret-name>)
```

5. Inspect the reference's resolution status before relying on it.
6. Read `PartnerApiKey` as ordinary application configuration; do not log its value.

The line above describes a portal setting, not a literal environment-variable assignment command. Replace placeholders in an approved environment only.

A version in the URI pins the reference to that version. Omitting it allows adoption of the latest version through the platform's refresh behavior. References are cached and normally refreshed within 24 hours; configuration changes and the documented refresh API provide other refresh paths. Rotation is not guaranteed to be instantaneous.

For a user-assigned identity, `keyVaultReferenceIdentity` expects its **resource ID**. Attaching an identity alone does not necessarily select it for reference resolution, and a client ID is not a resource ID.

## Option B: SecretClient with C#

The [complete training project](#/learn/dynamics-365-integrations/azure-functions/build-http-function) registers a reusable `SecretClient` with the selected credential in `Program.cs`. Local development uses a developer credential; deployment uses the system-assigned managed identity.

```training-code
KeyVaultAccessFunction.cs
```

`GetSecretAsync` proves a permitted read of a fixed, configured training secret. This endpoint returns **SecretReadVerified**, never the secret value. Known access errors return an explicit failure category; other failures propagate to the host's error handling.

The check does not call a partner API. In a real implementation, use the value only in the necessary outbound authentication path and avoid retaining it longer than required. Reuse SDK clients; define any value-cache TTL and rotation behavior explicitly.

## Private networking is an independent requirement

Verify:

- The hosting plan supports the required outbound network path.
- VNet integration routes the app's outbound traffic as required.
- A private endpoint, if used, is approved and connected.
- Private DNS resolves the vault to the expected private address from the workload.
- The vault permits the intended network access.
- The workload still has the required data-plane permission.

Microsoft's current reference guide distinguishes Flex Consumption routing from other Linux hosting cases and documents `outboundVnetRouting.applicationTraffic` for newer API versions. Follow that guidance rather than blindly copying old `vnetRouteAllEnabled` examples.

Do not make the vault publicly accessible as the first response to an access error. An expected public-IP 403 followed by a successful private-IP SecretGet can also appear in the documented reference-resolution flow; inspect the full evidence.

## Failure checklist

| Symptom | What to inspect |
| --- | --- |
| 401 / token acquisition error | Credential selection, tenant, identity availability and token audience |
| 403 | Correct principal, data-plane role/policy, scope, propagation, firewall and network path |
| 404 | Correct vault/secret/version and enabled/available secret state |
| 429 | SDK retry guidance, call volume and excessive secret polling |
| DNS / connection timeout | DNS resolution, private endpoint, VNet routing and service reachability |
| Literal `@Microsoft.KeyVault(...)` reaches code | Failed reference resolution or incorrect reference configuration |
| Works locally, fails in Azure | Different identities, different network paths, or missing cloud role assignment |
| Old value after rotation | Pinned version, platform reference cache, or your application's own cache |

## Check your understanding

**Question:** Does Contributor on the resource group automatically mean the Function can read secret values?

**Answer:** Not under the RBAC data-plane model. Grant the appropriate data-plane rights to the actual workload identity.

**Question:** Does a Key Vault token authorize a Dataverse request?

**Answer:** No. Request the correct Dataverse audience and configure Dataverse environment authorization separately.

## References

- [Key Vault references for App Service and Functions](https://learn.microsoft.com/en-us/azure/app-service/app-service-key-vault-references)
- [Key Vault RBAC and access planes](https://learn.microsoft.com/en-us/azure/key-vault/general/rbac-guide)
- [.NET secret client](https://learn.microsoft.com/en-us/azure/key-vault/secrets/quick-create-net)
- [Functions networking](https://learn.microsoft.com/en-us/azure/azure-functions/functions-networking-options)
