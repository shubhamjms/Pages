---
title: "APIM named values and Key Vault secrets"
summary: "Configure the resolver identity, secret-read authorization, versionless references, refresh behavior, and network constraints."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Use the intended resolver identity, secret-read rights, supported network path, and a versionless reference when rotation is required."
  commonError: "Confusing APIM's four-hour named-value refresh with the separate Functions app-setting reference behavior."
  remember: "Changing a vault value does not itself regenerate a Function key or grant a partner permission to read the vault."
---

## Named value is the APIM configuration mechanism

A named value lets an APIM policy refer to configuration as `{{display-name}}`. It is not the same as a Function app setting or a Logic Apps expression.

| Type | What it stores | Appropriate use |
| --- | --- | --- |
| **Plain** | A literal value or supported expression | Tenant IDs, approved audiences, backend URLs, and other non-secret configuration |
| **Secret** | A value encrypted in APIM | A deliberate custom-secret configuration with its own rotation responsibility |
| **Key vault** | A reference to a Key Vault secret | A required credential whose source and lifecycle belong in Key Vault |

Avoid creating a secret simply because a named value can store one. If the destination supports appropriate workload identity, prefer that route. This sample still needs a Function key because its handler retains `AuthorizationLevel.Function`.

```integration-diagram
id: apim-vault-resolution
title: APIM resolves its secret independently of an API caller
caption: The APIM resolver identity reads Key Vault. A partner token never grants the partner direct secret access.
steps:
  - label: APIM named value
    detail: Refers to the selected secret
    via: Uses its resolver identity
  - label: Key Vault data plane
    detail: Checks secret-read access
    via: Supplies the current value
  - label: APIM configuration
    detail: Refreshes its resolved value
    via: Policy adds backend header
  - label: Function backend
    detail: Enforces its key requirement
```

## Prepare access, not an administrator shortcut

1. Enable the APIM instance's intended managed identity.
2. Identify the vault's permission model.
3. For an RBAC vault, give the resolver identity appropriate **Key Vault Secrets User** access. For the documented access-policy path, configure required **Get** and **List** secret permissions.
4. Verify network access and any applicable firewall/VNet prerequisites.
5. An authorized operator creates/stores the synthetic training backend key. Do not paste it into source, screenshots, a partner request, or a run-history message.

The operator selecting a secret in the portal and the workload resolving the secret are different principals. A successful portal picker does not prove the APIM identity can retrieve it.

## Add the Key Vault-backed named value

Open **APIs > Named values > + Add** on the APIM instance:

| Field | Training design |
| --- | --- |
| Name identifier | A stable approved identifier for the named-value resource |
| Display name | `training-function-key`, matching `{{training-function-key}}` in the policy |
| Type | **Key vault** |
| Secret identifier | The approved versionless secret URI, or select the intended secret |
| Client identity | The configured APIM identity that has secret-read access |

```screenshot-callouts
image: ../../images/learn-apim-named-value.png
title: Key Vault named value fields
caption: Microsoft Learn documentation screenshot. my-secret, my-vault, and Secret-test are publisher examples. The right pane selects a secret; no secret value is shown. The teaching policy uses the display name training-function-key instead.
learnSource: https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-properties
labelsExpanded: true
railSide: right
callouts:
  - y: 199
    title: Display name
    detail: Policies reference this name in double braces.
  - y: 328
    title: Type Key vault
    detail: Store a reference rather than a key in policy source.
  - y: 386
    title: Secret identifier
    detail: Use the intended versionless secret reference.
  - y: 447
    title: Client identity
    detail: This identity must have permission to read the secret.
```

Save and verify resolution. The currently documented Key Vault named-value integration is not available in APIM **workspaces**; check the current feature matrix for the actual resource/gateway arrangement.

## Three reference syntaxes that must not be mixed

| Place | Reference |
| --- | --- |
| APIM policy | `{{training-function-key}}` |
| Function/Standard Logic App application setting | `@Microsoft.KeyVault(SecretUri=...)` as the setting's value |
| Standard workflow expression reading an app setting | `@appsetting('TrainingFunctionKey')` |

Putting App Service's reference syntax into an APIM plain named value does not automatically invoke that platform's secret resolver.

## Rotation and refresh

Microsoft documents that a Key Vault-backed named value normally updates within **four hours** after the vault secret changes; manual refresh is also available through the supported portal/management API.

- Use a **versionless** secret identifier for automatic adoption of later versions.
- A version-pinned reference needs deliberate update; do not promise automatic rotation.
- Verify every component in the credential chain: changing the vault value does not itself regenerate a Function key.
- Plan a supported overlap/change sequence so the backend accepts the new value while callers/resolvers refresh.
- APIM's four-hour named-value behavior is **not** the Functions app-setting reference cache, whose guidance describes a different refresh period.
- Current named-value guidance limits retrievable Key Vault secret values to **1–4096 characters**. Do not treat this mechanism as a large document store.

Do not delete the vault, secret, or resolver identity while a policy depends on it. Changes should have an owner and a tested recovery path.

## Network-specific caveats

For the documented Key Vault firewall/trusted-service integration, Microsoft currently requires APIM's **system-assigned identity** and the specified trusted-service/firewall conditions. A user-assigned identity working against an unrestricted vault is not proof that the same firewall setup supports it.

For APIM in a VNet, review the documented Key Vault service endpoint, network security rules, and Entra connectivity requirements for that tier/topology. Private endpoint designs need their own supported routing and DNS plan.

Do not broaden public access merely to make the picker work. A workstation selecting a secret, the APIM control-plane resolver, and the gateway's backend network path can be different routes.

## Diagnose the right boundary

| Symptom | Investigate |
| --- | --- |
| Secret selection unavailable | Operator access, vault/tenant, resource support and portal reachability |
| Named value cannot resolve | Selected resolver identity, data role/policy, secret/version, firewall/network |
| Backend key rejected after rotation | Actual Function key state, version pinning, refresh delay and effective policy |
| APIM can read vault but backend token fails | Backend audience/authorization, not the vault role |
| API caller sees a key in diagnostics | Logging/tracing/header collection and privileged policy access; stop exposure rather than calling it encryption |

## Check your understanding

**Question:** Does a Key Vault reference hide a secret from every APIM administrator or policy editor?

**Answer:** No. Privileged users who can change policies can influence how an assigned identity or resolved value is used. Control editing, tracing and management access.

**Question:** Does refreshing the named value create a new backend Function key?

**Answer:** No. Credential issuance and reference refresh are separate operations.

## References

- [Named values, Key Vault, and refresh behavior](https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-properties)
- [APIM managed identity](https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-use-managed-service-identity)
- [Key Vault roles and access planes](https://learn.microsoft.com/en-us/azure/key-vault/general/rbac-guide)
- [Function/App Service Key Vault references](https://learn.microsoft.com/en-us/azure/app-service/app-service-key-vault-references)
