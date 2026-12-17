---
title: Access levels and business units
summary: Compare None, User, Business Unit, Parent Child Business Units, and Organization on the same Service Request rows.
updated: "2026-12-17"
---

## Access level means which rows

Set the **access level** separately for each privilege. In the [worked example](#/learn/dynamics-365-crm/security-and-administration/access-levels#compare-the-same-read-privilege-at-each-level), only **Read** changes. A wider Read scope does not widen Write.

```screenshot-callouts
image: ../../images/part11-training-read-levels.png
title: How access levels look in the Read dropdown
caption: Actual dropdown captured in the training environment for P07 Lab Service Request under Approvals User. Read was set to None; the menu was opened for inspection only. Write is a separate privilege with its own setting.
labelsExpanded: true
callouts:
  - y: 36
    title: Read and Write
    detail: These are two different privileges. Each has its own dropdown.
  - y: 229
    title: User
    detail: Gray person icon. Basic scope, not a way to assign the role.
  - y: 282
    title: Parent Child Business Unit
    detail: Red people icon. This unit plus units below it.
  - y: 336
    title: Organization
    detail: Green hierarchy icon. All units in this environment.
  - y: 390
    title: Business Unit
    detail: Blue people icon. This unit only, not its children.
  - y: 445
    title: None
    detail: Red blocked icon. No grant from this role for Read.
```

To see these choices, select a **User or Team**-owned table row in an editable role's **Tables** tab, then open the dropdown under **Read**. You can close it without picking an option. On an **Organization**-owned table, the available levels for applicable privileges are **Organization** and **None**.

| Level in the role editor | Reach of this grant |
|---|---|
| **None** | No grant from this role. Other grants can still apply. |
| **User (Basic)** | Own rows. Eligible team ownership or shares can also grant row access. |
| **Business Unit (Local)** | The role's unit, not its children. |
| **Parent: Child Business Units (Deep)** | The role's unit and its descendants, not its parent or siblings. |
| **Organization (Global)** | All units in this Dataverse environment. |

## Compare the same Read privilege at each level

Morgan has one role assigned directly in **Support** and owns **SR-105**. Keep the same five Service Requests, owners, and owning business units for every comparison. Assume no other roles, team grants, shares, or hierarchy access. These are teaching examples, not live access tests.

### Map the five requests first

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 20, rankSpacing: 30, padding: 10}
---
flowchart TD
    accTitle: Where the five Northstar requests belong
    accDescr: Northstar is the root business unit. Support and Finance are siblings. Morgan's role is in Support, the owning business unit for SR-105 and SR-106. East and West are children of Support. The Finance request is outside that branch.
    ROOT["Northstar<br/>Root business unit"] --> SUPPORT["Support: Morgan's role unit<br/>SR-105: Morgan's own request<br/>SR-106: coworker's request"]
    ROOT --> FINANCE["Finance: sibling of Support<br/>SR-104"]
    SUPPORT --> EAST["East: child of Support<br/>SR-101"]
    SUPPORT --> WEST["West: child of Support<br/>SR-103"]
```

### Walk through each Read level

Follow each arrow from the scope Morgan chose to the rows it covers. Each case tests the same role on its own.

```flow-explorer
id: part11-read-reach
title: Which requests can Morgan read?
expanded: true
cases:
  - label: None
    steps:
      - { label: No Read grant, detail: This role grants no Read on Service Request. }
      - { label: Rows reached, detail: "No requests, including the one Morgan owns." }
    outcome: 0 of 5 sample rows.
  - label: User (Basic)
    steps:
      - { label: Own rows in this example, detail: Morgan has no other grants on the sample rows. }
      - { label: Rows reached, detail: SR-105 only. }
    outcome: 1 of 5 sample rows. The coworker's SR-106 is outside this grant.
  - label: Business Unit (Local)
    steps:
      - { label: Support only, detail: "Includes a coworker's row in the same unit, but not rows owned by a child unit." }
      - { label: Rows reached, detail: SR-105 and SR-106. East and West are outside this grant. }
    outcome: 2 of 5 sample rows.
  - label: Parent Child Business Units (Deep)
    steps:
      - { label: Support and units below it, detail: Follow the branches from Support to East and West. Finance is not a child of Support. }
      - { label: Rows reached, detail: "SR-105 and SR-106 in Support, SR-101 in East, and SR-103 in West." }
    outcome: 4 of 5 sample rows. Finance's SR-104 is outside this grant.
  - label: Organization (Global)
    steps:
      - { label: All business units, detail: "The grant reaches across the environment, including sibling units." }
      - { label: Rows reached, detail: "SR-105, SR-106, SR-101, SR-103, and SR-104." }
    outcome: 5 of 5 sample rows. Read does not grant Write.
```

### Quick check: every row side by side

Here, **No** means this role does not grant Read on the row. Another grant can change the user's effective access.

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
