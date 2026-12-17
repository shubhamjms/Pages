---
title: Column security profiles
summary: Secure an eligible Manager Review column, grant the right profile permissions, and test with non-admin users who can already open the row.
updated: "2026-12-17"
---

## Protect a column without hiding the whole row

Casey can open a request, but only approved reviewers should see or change **Manager Review**. Secure that column and grant reviewer access through a profile. This is a separate check from the security role, not an “if stage is Resolved” rule.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Column security is an additional check after row access
    accDescr: The user must have the needed table privilege and row access. If Manager Review is secured, a non-administrator also needs the corresponding column permission through their own profile assignment or a team.
    ROW["Table privilege and row access pass"] --> PROFILE{"Manager Review is secured<br/>Does a user or team profile grant this action?"}
    PROFILE -->|Yes| ALLOW["Read or update is allowed<br/>Masking still applies if configured"]
    PROFILE -->|No| BLOCK["Original value stays protected"]
```

## What conditions must be met?

1. **The column supports security.** An eligible custom text column works for this example. Primary name, lookup, and formula columns, columns on virtual tables, and system columns such as Status and Status Reason aren't substitutes.
2. **Security is enabled on that column.** An authorized System Administrator configures it. With no applicable grant, an ordinary user cannot access the secured value. The setting protects the column across the environment, not just on one form.
3. **The caller already has the table privilege and row access.** A column profile cannot open the app, give a user the row, or grant table Write. It grants the additional permission to read, create, or update the specific secured value.
4. **A profile grants that column action to the user or a team they belong to.** Adding a member without setting the column permission is not enough. Test with a **non-admin user**; System Administrators bypass column security.

## Enable security on the eligible column

In **Power Apps > Solutions > your solution > Tables > Service Request > Columns**, open **Manager Review**. Expand **Advanced options > General**. If **Enable column security** is unavailable, check the column's type and purpose rather than trying to secure an unsupported field.

```screenshot-callouts
image: ../../images/part11-training-column-checkbox.png
title: An eligible column in the actual maker portal
caption: Cropped from an unsaved text column in the training environment. The checkbox was available but left unchecked. The existing Request Title primary name column had the same checkbox disabled.
labelsExpanded: true
callouts:
  - y: 44
    title: General settings
    detail: Find this group under Advanced options in the column editor.
  - y: 92
    title: Enable column security
    detail: An available checkbox means the column is eligible.
  - y: 143
    title: Masking rule
    detail: Optional for supported secured columns. Leave it out of this lab.
```

```screenshot-callouts
image: ../../images/part11-learn-enable-column-security.png
title: Turn on column security
caption: Microsoft Learn uses Mobile Phone. In the exercise, use Manager Review.
labelsExpanded: true
callouts:
  - y: 103
    title: Advanced options
    detail: Expand this section in the column editor.
  - y: 407
    title: Enable column security
    detail: Check this box and save. Then grant access in a profile.
```

## Set the profile and permissions

1. In the **Power Platform admin center**, go to **Manage > Environments > your environment > Settings > Users + permissions > Column security profiles**.
2. Open the approved profile, or use **New Profile** to create one such as **Northstar Reviewers** in an authorized lab.
3. Open **Column Permission**, find **Manager Review** under the correct table, and select **Edit**. Save the intended permissions. If the column isn't listed, verify that it supports security and that enabling security was saved in the same environment.
4. Assign the profile to the approved reviewers. Use **Users > Add Users** for a direct assignment, or **Teams > Add Teams** to grant it through membership. In the picker, choose only the approved user or team and select **Add**. Check membership again on the corresponding tab.

```screenshot-callouts
image: ../../images/part11-training-profile-users.png
title: Assign a column security profile to a user
caption: Actual Profile A screen in the training environment. The Users tab was empty. Profile A is a UI example, not the Northstar Reviewers profile.
labelsExpanded: true
callouts:
  - y: 36
    title: Add Users
    detail: Use this command for a direct assignment to an approved user.
  - y: 114
    title: Profile name
    detail: Confirm you are in the intended profile before assigning it.
  - y: 175
    title: Permissions and members
    detail: Column Permission sets grants. Users and Teams give them to members.
```

```screenshot-callouts
image: ../../images/part11-training-profile-teams.png
title: Assign the profile to a team instead
caption: Actual Teams tab for the same training profile. No teams were assigned, and no assignment was made during inspection.
labelsExpanded: true
callouts:
  - y: 30
    title: Current team assignments
    detail: Confirm which teams already receive this profile.
  - y: 101
    title: Add Teams
    detail: Assign to an approved team when its members need the same grants.
```

```screenshot-callouts
image: ../../images/part11-learn-column-permissions.png
title: Choose profile permissions
caption: Microsoft Learn reference; use the reviewer settings in the table below.
labelsExpanded: true
callouts:
  - y: 109
    title: Read
    detail: See the value, masked if a mask applies.
  - y: 174
    title: Read unmasked
    detail: Request the original value when masking is used.
  - y: 241
    title: Update
    detail: Set the field on an existing row.
  - y: 306
    title: Create
    detail: Set the field on a new row.
```

| Profile permission | Reviewer setting | What to check |
|---|---|---|
| **Read** | Allowed | Morgan can see the review on a permitted row. If a mask is configured, normal reads show the masked value. |
| **Read unmasked** | Not Allowed | With Read allowed and a masking rule in place, **One record** or **All records** permits an explicit request for the original value. It is not a switch to always unmask the form. This example uses no mask. |
| **Update** | Allowed | Morgan can set the review on an existing row only if row Write is also granted. |
| **Create** | Not Allowed | In this profile Morgan cannot set the review when creating a request, even with table Create. Leave the review empty on new requests. |

## Check the result as an ordinary user

Use a known, nonblank synthetic review value. These are **expected results**, not changes made in the training environment:

- **Casey: row access, no profile grant.** Open the request. The original review should not be visible or writable. Display can be a lock, a placeholder, or no value.
- **Morgan: row Read/Write and the reviewer profile.** Open the same request, read the review, and verify an approved update. On a new request, the reviewer profile does not grant permission to enter the review at creation.
- **Morgan: profile grant, no access to a different request.** The profile must not make that other row accessible.

If Casey can still see the value, check for System Administrator access and other direct or team profile grants. **Not Allowed** in one profile does not cancel a grant from another. Also check for copies in unsecured columns, reports, or derived values.

**References:** [Configure column-level security and profiles](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security) · [Read unmasked and masking rules](https://learn.microsoft.com/en-us/power-platform/admin/create-manage-masking-rules#grant-permissions-to-a-secured-column-with-a-masking-rule).
