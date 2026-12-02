---
title: 11 - Security and administration
summary: design and, with authorized administrator help, implement agent/manager access; complete the eight-item pack with actual allowed/denied tests.
type: chapter
level: beginner
updated: "2026-12-01"
draft: false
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
    USER["Users"] --> ROLE["Security role"]
    TEAM["Teams"] --> ROLE
    ROLE --> PRIVILEGES["Privileges"]
    PRIVILEGES --> RECORDS["Records"]
    USER --> PROFILE["Column security profile"]
    TEAM --> PROFILE
    PROFILE --> COLUMNS["Secured columns"]
```

**Prerequisites:** Parts 09-10 and approved test personas with the necessary entitlements.

**Planned topics:**

- **Users and teams:** business units, owner teams, access teams, and approved test personas.
- **Roles and privileges:** access levels, least privilege, and separation of duties.
- **Record access:** ownership, assignment, sharing, and team-based access.
- **App and column access:** distinguish application access from table/record privileges; configure column-security profiles for users or teams where needed.
- **Administration and verification:** auditing, allowed/denied permission tests, and access-denied troubleshooting.

## Start here

Part 10 configured the application. This part defines **who can use it, which data/actions they can access, and how that access is tested**.

Actual role creation/assignment, business-unit/team changes, column security, and auditing require authorized administrator participation and approved scope. Do not grant learners System Administrator simply to finish the exercise. All test users must have appropriate entitlements and sign in personally.

## Step 1 - Define personas and expected access before editing roles

Use approved non-administrator personas, such as Agent A, Agent B, and Manager, with known synthetic records and ownership.

| Task or data scope | Agent intent | Manager intent |
|---|---|---|
| Create/read/update own permitted requests | Allowed | Allowed within agreed service scope |
| Another agent's unshared request | Denied unless an explicit team/share rule applies | Allowed only within the agreed scope |
| Requests outside the manager's permitted boundary | Denied | Denied without another justified grant |
| Required customer/contact/category references | Minimum read/association access needed | Minimum access needed for the task |
| Protected manager-review value | Original value unavailable; no unauthorized create/update | Allowed only with row access and the approved profile |
| Delete requests or administer security | Denied for this runtime exercise | Denied unless separately authorized, not by job title alone |

This is an example business policy, not a ready-made role definition. Record the actual organization-approved boundaries before making changes.

**Expected result:** an agreed allow/deny matrix and test fixtures, rather than a broad role copied because it makes the app open.

**Microsoft Learn:** [Roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [How record access is determined](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined).

## Step 2 - Separate users, business units, and team types

| Component | Purpose | Important distinction |
|---|---|---|
| User | An entitled, authorized identity in the environment | Sign-in alone does not define all data access |
| Business unit | A boundary used with roles/access levels | Not automatically an exact copy of the organization chart |
| Owner/group team | Can own records and receive appropriate roles | Members can receive privileges through team membership |
| Access team | Provides record-specific collaboration | Does not own records or have security roles assigned to it |

Inspect the approved existing structure with the administrator. Do not create business units, reorganize users, or change group memberships solely to match a diagram.

Review all role/team memberships used by the test personas. Cumulative grants can give more access than one narrow-looking role suggests.

**Expected result:** a documented identity/unit/team arrangement that explains the intended access sources.

**Microsoft Learn:** [Dataverse teams](https://learn.microsoft.com/en-us/power-platform/admin/manage-teams); [Business units](https://learn.microsoft.com/en-us/power-platform/admin/create-edit-business-units); [Ownership and security](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

## Step 3 - Create or tailor approved runtime roles

Authorized administrators can reach **Manage > Environments > Settings > Users + permissions > Security roles** in the current admin experience.

1. Use an approved new/copy-role approach and meaningful names, such as Learning Request Agent and Learning Request Manager.
2. Include the minimum app-opening/runtime privileges and review any copied defaults.
3. Configure the relevant business-table privileges and record access levels.
4. Include appropriate Read/Append/Append To rights for related-record operations, not only Create/Write on the request.
5. Assign approved roles to the intended users/eligible teams and record the definitions versus environment-local assignments.

| Privilege | What it controls |
|---|---|
| Create / Read / Write | Adding, viewing, and changing permitted records |
| Append / Append To | Associating records where required |
| Assign / Share | Ownership transfer or access grants |
| Delete | Destructive record removal |

User/basic, business-unit, parent/child-unit, and organization access levels have different reach where applicable. Do not use organization-wide permissions as a universal fix.

**Expected result:** administrator-reviewed role settings that satisfy the matrix and essential app functions without unnecessary administrative or broad data rights.

**Microsoft Learn:** [Create/edit security roles](https://learn.microsoft.com/en-us/power-platform/admin/create-edit-security-role); [Privilege and inheritance definitions](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

## Step 4 - Verify ownership, sharing, and cumulative access

Test an own record, another user's unshared record, and a record outside the agreed manager scope. Check actual ownership/owning-unit/team and any sharing/inherited grants.

A record relationship or view filter does not itself authorize access. A restrictive-looking extra role cannot remove privileges already granted by another role/team.

If a controlled sharing example is explicitly approved, verify the new access while ownership remains unchanged. Assignment changes ownership and is a different operation. Do not bulk reassign or clear sharing from real data as a cleanup shortcut.

**Expected result:** explain every tested grant/denial from actual privilege and record-access sources, including unexpected access that must be corrected through approval.

**Microsoft Learn:** [Record-access checks](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined); [Cumulative roles and teams](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds).

## Step 5 - Configure app access and justified column protection

Model-driven app sharing and table/row/column permissions are separate checks. The app link alone does not grant the required data access.

For a justified protected manager-review column, an authorized administrator should verify that the selected column supports security, enable it in the approved solution, and configure profile membership/permissions.

| Layer | Check |
|---|---|
| App | Intended persona can open the appropriate application |
| Table/record | Base privileges and actual row access allow the required operation |
| Secured column/profile | Approved Read/Create/Update access, including masked/unmasked behavior when used |
| Other grants | Review additional roles, teams, and profiles that may broaden access |

Use a known nonempty **synthetic** review value so a blank/unreturned/masked value is not confused with missing source data. Do not assume column reads always throw an error when denied.

Profiles do not independently grant row access. Hiding a field is not column security, and System Administrator bypasses column protection—so an administrator-only test cannot pass this exercise.

**Expected result:** separate app, row, and protected-value tests using approved non-administrator personas.

**Microsoft Learn:** [Share a model-driven app](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app); [Column-security profiles and limits](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).

## Step 6 - Plan auditing and administrative responsibilities

Agree which environment/table/column audit capabilities are needed, who may inspect them, and retention/capacity/privacy responsibilities before enabling changes.

Where approved, use a controlled synthetic change to verify actual audit evidence and authorized access to it. A timeline activity is not the same as the platform audit log.

Keep tenant-wide policies, production auditing, license changes, and identity/group administration outside a learner's unapproved scope. Document the administrator/owner responsible for them instead of assuming permission.

**Expected result:** an approved audit/administration plan, actual evidence where implemented, and explicit unavailable/deferred checks.

**Microsoft Learn:** [Manage Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing); [Admin-center responsibilities](https://learn.microsoft.com/en-us/power-platform/admin/admin-documentation).

## Step 7 - Execute positive and negative tests as the real personas

| Test | Expected result under the agreed example policy |
|---|---|
| Agent opens app and creates/updates own valid request | Allowed; saved record and values verified |
| Agent reads another agent's unshared request | Not accessible unless the matrix explicitly permits a grant |
| Agent reads/sets protected manager-review data | Original value unavailable and unauthorized changes prevented |
| Manager reads/updates a request in permitted scope | Allowed with actual row/profile privileges |
| Manager accesses a request outside that scope | Not accessible without a separate justified grant |
| Runtime user deletes requests or configures security | Not allowed in this exercise |

Test with each person's own approved sign-in, not shared credentials or an administrator session. Use authorized retrieval/operation checks where needed; an absent page/button or filtered list is not sufficient proof of data denial.

Record expected/actual outcome, persona, record/scope, operation, relevant grants, and sanitized evidence. If access is unexpectedly broad, investigate cumulative roles/teams/shares/profiles and obtain approved corrections; do not hide the data to label the test passed.

**Expected result:** evidence for both allowed and denied operations, including protected values and record boundaries.

**Microsoft Learn:** [Record authorization](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined); [Column-security testing](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).

## Step 8 - Complete the eight-item security evidence pack

1. Approved administrator scope, entitled test personas, and business access matrix.
2. Existing users/units/teams and relevant memberships.
3. Actual runtime roles, table privileges/access levels, and essential app-opening rights.
4. Ownership, sharing, inheritance, and cumulative-grant observations.
5. App access and protected-column profile/membership results.
6. Audit configuration/evidence or explicit approved deferrals and ownership.
7. Positive/negative test results from non-administrator personas.
8. Unresolved issues, approved corrections, responsible owners, and Ready/Blocked status.

A role name, blank form field, or successful admin test is not complete security evidence. Missing test access and unverified denial remains an open acceptance issue.

**Expected result:** a reviewed least-privilege configuration and traceable test pack, without unapproved security or identity changes.

**Microsoft Learn:** [Security-role design](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Record access](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined); [Column protection](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).

## Official references for this part

- [Security roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Create/edit roles](https://learn.microsoft.com/en-us/power-platform/admin/create-edit-security-role)
- [How record access is determined](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined)
- [Ownership/cumulative access](https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds)
- [Teams](https://learn.microsoft.com/en-us/power-platform/admin/manage-teams)
- [Business units](https://learn.microsoft.com/en-us/power-platform/admin/create-edit-business-units)
- [Model-driven app sharing](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/share-model-driven-app)
- [Column security](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security)
- [Auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing)
- [Admin-center responsibilities](https://learn.microsoft.com/en-us/power-platform/admin/admin-documentation)

**Practice goal:** design and, with authorized administrator help, implement agent/manager access; complete the eight-item pack with actual allowed/denied tests.

**Readiness check:** verify least-privilege app/row/column access and administrative boundaries with non-administrator test personas. Account for every unexpected grant or unavailable test; neither hiding fields nor testing only as System Administrator passes.
