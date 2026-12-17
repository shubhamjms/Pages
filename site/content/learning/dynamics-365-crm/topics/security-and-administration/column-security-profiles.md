---
title: Column security profiles
summary: Secure an eligible Manager Review column, grant the right profile permissions, and test with non-admin users who can already open the row.
updated: "2026-12-16"
---

## Protect a column without hiding the whole row

Casey can open a request, but only approved reviewers should see or change **Manager Review**. Secure that column and grant reviewer access through a profile.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Column security is an additional check after row access
    accDescr: The user must have the needed table privilege and row access. For a secured Manager Review column, a non-administrator also needs the corresponding profile permission to read or set the value.
    ROW["Table privilege and row access pass"] --> PROFILE{"Manager Review is secured<br/>Does a profile grant this action?"}
    PROFILE -->|Yes| ALLOW["Read or update is allowed<br/>Masking still applies if configured"]
    PROFILE -->|No| BLOCK["Original value stays protected"]
```

Test with a **non-admin user**; System Administrator access doesn't prove the field is protected.

## Enable security on the eligible column

In **Power Apps > Solutions > your solution > Tables > Service Request > Columns**, open **Manager Review**. Use an eligible custom text column; lookups, primary name, formula, and system status columns aren't substitutes.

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

In the admin center, go to **Environments > Settings > Users + permissions > Column security profiles**. Open the approved profile, add reviewers under **Users** or **Teams**, then edit **Column Permission > Manager Review**.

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
| **Read** | Allowed | Morgan can see the review on a permitted row. |
| **Read unmasked** | Not Allowed | If a mask is configured, **One record** or **All records** can allow explicit unmask requests. This example uses no mask. |
| **Update** | Allowed | Morgan can set a review if row Write is also granted. |
| **Create** | Not Allowed | Leave the review empty on new requests. |

**Verify:** Use a known, nonblank synthetic review value. Casey should open the row without seeing or changing the review; Morgan should do both on an allowed row. A denied read may show a placeholder or no value. **Not Allowed** in one profile does not cancel a grant from another. Check that reports or derived values don't expose the review.

**References:** [Configure column-level security and profiles](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security) · [Read unmasked and masking rules](https://learn.microsoft.com/en-us/power-platform/admin/create-manage-masking-rules#grant-permissions-to-a-secured-column-with-a-masking-rule).
