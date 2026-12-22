---
title: "23 - Security and networking"
summary: "Protect every trust boundary with suitable identity, permissions, secrets, and connectivity."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Identify the actual principal and grant only the target data-plane operations it needs, then verify the network path separately."
  commonError: "Granting management access and assuming it allows secret reads, queue receive, or Dataverse row updates."
  remember: "A managed identity removes credential storage only where the complete target authentication path supports it."
sequenceTopics: true
topics:
  - key-vault-access
---

## What it is

Integration security combines identity, authorization, data protection, and network reachability. A private endpoint does not grant Dataverse privileges; a valid token does not make an unreachable service reachable.

## How we use it

### Follow the identity to the resource

The [Key Vault access guide](#/learn/dynamics-365-integrations/security-and-networking/key-vault-access) walks through system/user-assigned identity, control-plane versus data-plane permissions, secret references versus SDK access, network restrictions, rotation, local development, and a C# access-check function.

Do not treat **Function keys**, **Entra access tokens**, **Azure RBAC**, and **Dataverse roles** as interchangeable. They protect different boundaries.

| Component | Responsibility |
| --- | --- |
| Microsoft Entra ID | Workload identity and token issuance |
| Dataverse security roles | Permitted business-data access |
| Azure RBAC or service-specific authorization | Access to Azure resources and data operations |
| Managed identity | Supported Azure workload identity without stored application credentials |
| Key Vault | Protected secrets, keys, and certificates where credentials are necessary |
| VNet and private endpoint | Supported private connectivity and resource exposure controls |
| DNS, firewall, VPN, ExpressRoute | Name resolution, reachability, and network boundaries |
| Power Platform data policies | Govern which connectors can be combined in applicable environments |

Prefer secretless authentication where supported. When an endpoint requires SAS or another credential, restrict its scope, store it appropriately, and plan rotation. A Key Vault secret still needs an authorized caller and a renewal process.

Private networking support depends on the service, SKU, hosting plan, and Power Platform configuration. Draw the complete connection path and verify it; do not assume "put it in a VNet" solves every hop.

## Northstar example

```integration-diagram
id: resource-authorization
title: A token is only one part of resource access
caption: Reachability and target authorization must both succeed. Reading Key Vault does not grant Dataverse permissions.
steps:
  - label: Function identity
    detail: Is assigned to the workload
    via: Requests a resource token
  - label: Microsoft Entra ID
    detail: Issues the audience token
    via: Workload calls resource
  - label: Target resource
    detail: Checks roles and network
    via: Allows a specific action
  - label: Authorized result
    detail: Does not grant other access
```

The worker can send approved warehouse requests and update only the required Dataverse data. Production configuration is separate from development. Logs exclude authorization headers, connection strings, and unnecessary customer details.

## Check your understanding

**Question:** Should the sender receive a namespace management key just because it works?

**Answer:** No. Use the narrowest supported rights, such as send-only access when that is all the workload needs.

## References

- [Managed identities overview](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview)
- [Key Vault overview](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
- [Azure Private Link](https://learn.microsoft.com/en-us/azure/private-link/private-link-overview)
