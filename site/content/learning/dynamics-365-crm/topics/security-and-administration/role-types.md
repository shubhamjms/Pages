---
title: Security role types
summary: Compare direct user and team assignments, then see how team inheritance affects access to owned rows.
updated: "2026-12-17"
---

## Which kind of role are you looking at?

**User and Team are two ways to assign a Dataverse security role, not two separate role types.** The role defines **what is allowed**; the assignment determines **who receives the grant**. **User (Basic)** on a privilege is an access level, not an assignment.

```screenshot-callouts
image: ../../images/part11-training-role-list.png
title: Actual security roles in the admin center
caption: Cropped from the approved training environment. These are role definitions, not people or proof that a role is assigned. Installed apps can add roles to the list.
labelsExpanded: true
callouts:
  - y: 51
    title: Role name
    detail: Open the name to inspect the role's tables and privileges.
  - y: 102
    title: App Opener
    detail: Baseline for opening an app; business-table access is separate.
  - y: 301
    title: Approvals User
    detail: A role for approvals. Its name alone does not grant request access.
```

In this environment, **Basic User** opened with a notice that its privileges can't be edited. The next two guides use **Approvals User** and **P07 Lab Service Request** to show the editor, not to recommend that role for service agents.

After opening a role, [see the three editor tabs and how to read a table row](#/learn/dynamics-365-crm/security-and-administration/table-privileges#find-the-three-areas-of-a-role).

## Check direct roles and roles from teams

| Assign to | Who gets the privileges? | When it fits |
|---|---|---|
| **User (direct)** | Casey gets the role directly, independent of team membership. | One person needs a specific responsibility. |
| **Team** | Members get the role's privileges through an **owner team** or **Microsoft Entra group team**. Check the inheritance setting for Basic privileges. | Dispatch members need the same grants. |

An **access team** can receive rights to specific shared rows, but it **cannot be assigned a security role**.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Two ways Casey can receive a Dataverse role
    accDescr: A role can be assigned directly to Casey or to the Dispatch owner team. Casey receives team grants through membership, and both sets of grants can apply.
    ROLE["Security role<br/>Privileges and access levels"]
    ROLE -->|Assign to User| USER["Casey receives it directly"]
    ROLE -->|Assign to Team| TEAM["Dispatch receives the role"]
    USER --> GRANTS["Casey's effective privileges<br/>Grants can add together"]
    TEAM -->|Casey is a member| GRANTS
```

### What changes with Basic Read?

Compare these setups on their own: the **Service Request** role has **Read = User (Basic)**, Casey owns **SR-101**, Dispatch owns **SR-103**, and Casey is a Dispatch member with no other grants.

- **Assign the role to Casey:** she can read her own SR-101.
- **Assign it to Dispatch with Team privileges only:** she can read the team's SR-103, but this role doesn't grant Read on her SR-101.
- **Assign it to Dispatch with Direct User (Basic) access level and Team privileges:** she can read **both** SR-101 and SR-103.

```screenshot-callouts
image: ../../images/part11-learn-team-inheritance.png
title: Which rows does the team role reach?
caption: Microsoft Learn reference. Look for Member's privilege inheritance in the role's properties. Both options apply to roles assigned to a team.
labelsExpanded: true
railSide: right
callouts:
  - y: 346
    title: Team privileges only
    detail: Basic Read covers the team's rows, not Casey's own rows.
  - y: 361
    title: Direct User and Team
    detail: Basic Read also covers Casey's own rows.
```

**Where to check:** In the Power Platform admin center, open **Manage > Environments > your environment > Settings > Users + permissions > Security roles**. Check the role's **Members** for direct user or team assignments. If the role is assigned to Dispatch, verify Casey's membership under **Teams**, then use [Check Access](#/learn/dynamics-365-crm/security-and-administration/scenarios#start-with-these-practice-rows) on the row to confirm what grants access.

## Pick a built-in role for the job

| Job | Role to check | Key limit |
|---|---|---|
| Run a model-driven app | **App Opener** or approved baseline such as **Basic User** | The user still needs the app and business-table grants. |
| Build apps and flows | **Environment Maker** | Does not grant general access to Dataverse data or schema customization. |
| Customize tables and forms | **System Customizer** | Not an everyday data role. |
| Administer Dataverse | **System Administrator** | Broad access; not suitable for testing an agent's denial. |

App-specific roles such as **Salesperson** come with installed apps. Custom roles such as **Northstar Request Agent** define grants for your own business needs. Tenant admin roles and **Environment Admin** (for environments without Dataverse) are separate from Dataverse data roles.

**References:** [Predefined roles](https://learn.microsoft.com/en-us/power-platform/admin/database-security) · [Team privilege inheritance](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges#define-the-privileges-and-properties-of-a-security-role) · [Which teams can receive roles](https://learn.microsoft.com/en-us/power-platform/admin/manage-teams#types-of-teams).
