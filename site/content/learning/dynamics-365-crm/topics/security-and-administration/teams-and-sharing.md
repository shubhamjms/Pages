---
title: Teams, ownership, and sharing
summary: Tell owner, access, and Microsoft Entra group teams apart, and identify how a person got access to a particular row.
updated: "2026-12-16"
---

## Choose the collaboration model

| Team type | Owns rows and takes roles? | Use it for |
|---|---|---|
| **Owner team** | Can do both | Dispatch owns a set of requests. |
| **Access team** | Neither | A group collaborates on a specific row without taking ownership. |
| **Microsoft Entra group team** | Can do both | Entra group membership drives who belongs to the Dataverse team. |

In the admin center, use **Environments > Settings > Users + permissions > Teams** to check the team type, unit, roles, and members.

## Trace the grant to the row

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Four ways a privilege can reach a Dataverse row
    accDescr: Dataverse first checks whether a user has the required table privilege. Ownership, role scope, sharing, or configured hierarchy can then give the user rights to the specific row.
    PRIVILEGE["First: required table privilege"] --> GRANT{"What reaches this row?"}
    GRANT --> OWN["Ownership<br/>User or eligible team owns it"]
    GRANT --> ROLE["Role access<br/>Access level covers its unit"]
    GRANT --> SHARE["Sharing<br/>User or team received row rights"]
    GRANT --> HIERARCHY["Hierarchy access<br/>Only where configured and applicable"]
```

A narrow role does not remove a wider role, share, or inherited grant. A share still requires the base table privilege. A manager title alone doesn't grant hierarchy access.

| Need | Use |
|---|---|
| Jordan can read **SR-101**; Casey stays owner. | **Share** Read on that row. |
| Dispatch becomes the owner. | **Assign** to the owner team, then check who still has access. |
| A manager regularly needs Support rows. | Set justified access depth instead of sharing rows one at a time. |

See the [Check Access screenshot and worked scenarios](#/learn/dynamics-365-crm/security-and-administration/scenarios#start-with-these-practice-rows) for a way to confirm which grant applies.

**References:** [Dataverse teams](https://learn.microsoft.com/en-us/power-platform/admin/manage-teams) · [How record access is determined](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined) · [Hierarchy security](https://learn.microsoft.com/en-us/power-platform/admin/hierarchy-security).
