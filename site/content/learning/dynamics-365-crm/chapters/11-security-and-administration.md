---
title: 11 - Security and administration
summary: Compare security roles, table privileges, access levels, teams, and column profiles in labeled Dataverse examples.
type: chapter
level: beginner
updated: "2026-12-17"
draft: false
topics:
  - security-layers
  - role-types
  - table-privileges
  - access-levels
  - teams-and-sharing
  - column-security-profiles
  - scenarios
sequenceTopics: true
legacyAnchors:
  start-here-11: start-here
  step-1-define-personas-and-expected-access-before-editing-roles: step-1-define-personas-and-expected-access-before-editing-roles
  step-2-separate-users-business-units-and-team-types: step-2-separate-users-business-units-and-team-types
  step-3-create-or-tailor-approved-runtime-roles: step-3-create-or-tailor-approved-runtime-roles
  step-4-verify-ownership-sharing-and-cumulative-access: step-4-verify-ownership-sharing-and-cumulative-access
  step-5-configure-app-access-and-justified-column-protection: step-5-configure-app-access-and-justified-column-protection
  step-6-plan-auditing-and-administrative-responsibilities: step-6-plan-auditing-and-administrative-responsibilities
  step-7-execute-positive-and-negative-tests-as-the-real-personas: step-7-execute-positive-and-negative-tests-as-the-real-personas
  step-8-complete-the-eight-item-security-evidence-pack: step-8-complete-the-eight-item-security-evidence-pack
  official-references-for-this-part-11: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Dataverse access and security
    accDescr: App access lets a user open the app. A security role grants an action on a table, and the level and applicable row grants determine which rows the action reaches. A secured field needs a separate column profile permission for non-admin users.
    APP["App access<br/>Can I open it?"] --> PRIVILEGE["Table privilege<br/>What can I do?"]
    PRIVILEGE --> ROW["Access level and row grants<br/>Which requests can I act on?"]
    ROW --> PROFILE["Column profile<br/>Can I see or set this secured value?"]
```

**Prerequisites:** Parts 09-10 and approved test personas with the necessary entitlements.

## Start here

**Privilege = what you can do. Access level = how far that grant reaches.** With only **Read at Business Unit** and **Write at User** on Service Request, Casey can read a coworker's request in her unit but cannot edit it.

| Visual guide | What you'll learn |
|---|---|
| [Security layers](#/learn/dynamics-365-crm/security-and-administration/security-layers) | What to check from app access to a protected value. |
| [Security role types](#/learn/dynamics-365-crm/security-and-administration/role-types) | See the actual role list and how user and team assignments differ. |
| [Table privileges](#/learn/dynamics-365-crm/security-and-administration/table-privileges) | See the three role editor tabs, read a real table row, and find all eight actions. |
| [Access levels](#/learn/dynamics-365-crm/security-and-administration/access-levels) | Read the actual dropdown, then follow the same five requests through each access level. |
| [Teams and sharing](#/learn/dynamics-365-crm/security-and-administration/teams-and-sharing) | How another person gets access to a row. |
| [Column security profiles](#/learn/dynamics-365-crm/security-and-administration/column-security-profiles) | Check eligible columns, assign a profile to a user or team, and verify the field without changing who can open the row. |
| [Security scenarios](#/learn/dynamics-365-crm/security-and-administration/scenarios) | Seven worked checks, including where to use **Check Access**. |

Use the guides first, then the practice checklist below. The training captures show the existing role settings, not live Northstar access tests. Any changes require an authorized administrator and an approved scope. Test with eligible non-admin users on synthetic rows, not shared credentials or an admin session.

## Step 1 - Define personas and expected access before editing roles

| Test | Agent | Manager |
|---|---|---|
| Read and edit requests | Own rows only | Approved service scope |
| Read or set Manager Review | No | Only on accessible rows with the profile |
| Delete requests or manage security | No | No for this exercise |

Confirm these sample boundaries against the approved policy before editing roles.

**Microsoft Learn:** [Roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [How record access is determined](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined).

## Step 2 - Separate users, business units, and team types

Record each test user's business unit, direct roles, and [team memberships](#/learn/dynamics-365-crm/security-and-administration/teams-and-sharing). Inspect the existing setup; don't reorganize users for the exercise.

**Microsoft Learn:** [Dataverse teams](https://learn.microsoft.com/en-us/power-platform/admin/manage-teams); [Business units](https://learn.microsoft.com/en-us/power-platform/admin/create-edit-business-units); [Ownership and security](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

## Step 3 - Create or tailor approved runtime roles

1. In **Security roles**, create or copy an approved runtime role and review the copied defaults.
2. Set the minimum [privileges](#/learn/dynamics-365-crm/security-and-administration/table-privileges) and [access levels](#/learn/dynamics-365-crm/security-and-administration/access-levels) for the request and its related tables.
3. Assign the role to the approved users or teams. Record assignments separately from the role definition.

**Microsoft Learn:** [Create/edit security roles](https://learn.microsoft.com/en-us/power-platform/admin/create-edit-security-role); [Privilege and inheritance definitions](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

## Step 4 - Verify ownership, sharing, and cumulative access

Compare an owned row, an unshared coworker row, and a row outside the manager’s scope. Use [Check Access](#/learn/dynamics-365-crm/security-and-administration/scenarios#start-with-these-practice-rows) to explain any unexpected grant.

**Microsoft Learn:** [Record-access checks](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined); [Cumulative roles and teams](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

## Step 5 - Configure app access and justified column protection

Verify that each persona can open the app. Follow the [column security guide](#/learn/dynamics-365-crm/security-and-administration/column-security-profiles) for Manager Review. Test that an agent can open a row without seeing its known, nonblank review value.

**Microsoft Learn:** [Share a model-driven app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app); [Column-security profiles and limits](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).

## Step 6 - Plan auditing and administrative responsibilities

With the administrator, agree what to audit, who can inspect the log, and how long to keep it. If approved, verify a synthetic change in the audit log. A timeline entry is not audit evidence.

**Microsoft Learn:** [Manage Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing); [Admin-center responsibilities](https://learn.microsoft.com/en-us/power-platform/admin/admin-documentation).

## Step 7 - Execute positive and negative tests as the real personas

Run the [scenario checks](#/learn/dynamics-365-crm/security-and-administration/scenarios) with the intended non-admin users. Include both a permitted and a denied operation; a filtered view or a hidden button does not prove a denial. Record expected and actual results separately.

**Microsoft Learn:** [Record authorization](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined); [Column-security testing](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).

## Step 8 - Complete the eight-item security evidence pack

1. Approved scope and access policy.
2. Test users, units, and teams.
3. Roles, privileges, and levels.
4. Ownership and sharing.
5. App access and column profiles.
6. Auditing decisions.
7. Expected and observed access tests.
8. Open issues and owners. Mark missing tests **Not run**.

**Microsoft Learn:** [Security-role design](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Record access](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined); [Column protection](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).

## Official references for this part

- [Security roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [How record access is determined](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined)
- [Column security](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security)
- [Auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing)
