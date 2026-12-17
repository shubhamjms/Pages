---
title: Access levels and business units
summary: Compare None, User, Business Unit, Parent Child Business Units, and Organization on the same Service Request rows.
updated: "2026-12-16"
---

## Access level means which rows

Set the **access level** separately for each privilege. The example below changes **Read** only.

| Level in the role editor | Reach of this grant |
|---|---|
| **None** | No grant from this role. Other grants can still apply. |
| **User (Basic)** | Own rows. Eligible team ownership or shares can also grant row access. |
| **Business Unit (Local)** | The role's unit, not its children. |
| **Parent: Child Business Units (Deep)** | The role's unit and its descendants, not its parent or siblings. |
| **Organization (Global)** | All units in this Dataverse environment. |

For **organization-owned** tables, choose **Organization** or **None** for applicable privileges.

## Compare the same Read privilege at each level

Morgan's role is in **Support**, Morgan owns **SR-105**, and there are no other grants. The diagram highlights what **Parent: Child Business Units** reaches from Support.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Business unit tree for the Northstar access example
    accDescr: The root has Support and Finance as children. East and West sit under Support. A role with Parent Child depth from Support reaches Support, East and West, but not Finance.
    ROOT["Northstar root<br/>Outside this grant"] --> SUPPORT["Support: role's unit<br/>SR-105 and SR-106 included"]
    ROOT --> FINANCE["Finance: sibling unit<br/>SR-104 excluded"]
    SUPPORT --> EAST["East: child unit<br/>SR-101 included"]
    SUPPORT --> WEST["West: child unit<br/>SR-103 included"]
    classDef inScope fill:#e7f5ed,stroke:#74a78f,color:#193528
    classDef outOfScope fill:#f3f4f6,stroke:#9ca3af,color:#374151
    class SUPPORT,EAST,WEST inScope
    class ROOT,FINANCE outOfScope
```

| Morgan's Read level | SR-105: own, Support | SR-106: coworker's, Support | SR-101: East | SR-103: West | SR-104: Finance |
|---|---|---|---|---|---|
| **None** | No | No | No | No | No |
| **User** | Yes | No | No | No | No |
| **Business Unit** | Yes | Yes | No | No | No |
| **Parent: Child Business Units** | Yes | Yes | Yes | Yes | No |
| **Organization** | Yes | Yes | Yes | Yes | Yes |

```screenshot-callouts
image: ../../images/part11-learn-business-units.png
title: Compare two sibling units
caption: Microsoft Learn's Woodgrove example shows why Division A access does not cross into Division B.
labelsExpanded: true
railSide: right
callouts:
  - y: 35
    title: Common parent
    detail: Woodgrove contains both divisions.
  - y: 106
    title: Sibling units
    detail: Division B is not a child of Division A.
  - y: 273
    title: Role with a unit
    detail: The role's business unit is part of the access check.
```

**Unexpected access?** Check the row's **Owning Business Unit**, the granting role's unit, and [other grants](#/learn/dynamics-365-crm/security-and-administration/teams-and-sharing). With modernized business units, don't assume the owner's home unit owns the row.

**References:** [Dataverse privilege access levels](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges#access-levels) · [Business unit ownership and modernized units](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds) · [How access checks work](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined#access-check).
