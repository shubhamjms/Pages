---
title: Table privileges and what they do
summary: See the three tabs in the actual role editor, then learn the eight table privileges and how to read their access levels.
updated: "2026-12-17"
---

## Find the three areas of a role

In the **Power Platform admin center**, select **Manage > Environments > your environment > Settings > Users + permissions > Security roles**. Open the role by name. Its editor separates three kinds of permission:

- **Tables:** What can someone do to records in a particular table?
- **Miscellaneous privileges:** Can someone do a platform task, such as activating business rules?
- **Privacy-related privileges:** Can someone use a data-handling feature, such as exporting to Excel?

### Tables: find and read a table row

```screenshot-callouts
image: ../../images/part11-training-role-editor-tables.png
title: Tables tab in the actual role editor
caption: Cropped from the Approvals User role in the training environment. The grid was filtered to P07 Lab Service Request and no role values were changed.
labelsExpanded: true
callouts:
  - y: 42
    title: Three role tabs
    detail: Switch between Tables, Miscellaneous, and Privacy-related privileges.
  - y: 110
    title: Show all tables
    detail: Use this filter to find tables the role doesn't grant access to yet.
  - y: 199
    title: Table and logical name
    detail: Table is the display label. Name is the identifier used by code.
  - y: 268
    title: Custom Tables group
    detail: Expand this group to find the filtered training table.
  - y: 334
    title: Ownership and preset
    detail: The table is User or Team owned. This role has the No Access preset.
```

**Record ownership** describes who can own a row; it doesn't tell you who has been assigned this role. **Permission Settings** summarizes the preset for the table. Scroll right on the same row for the individual privileges, such as **Read** and **Write**. Each has its own [access level](#/learn/dynamics-365-crm/security-and-administration/access-levels).

## Privilege means what action is allowed

Read a role setting as **table + privilege + access level**. For example, **Service Request + Read + Business Unit** lets Casey read requests in the role's unit. It doesn't give her **Write** at the same level.

See the [diagram for two rows Casey can read but only one she can edit](#/learn/dynamics-365-crm/security-and-administration/scenarios#scenario-2-read-is-wider-than-write).

```screenshot-callouts
image: ../../images/part11-training-table-privileges.png
title: All eight table privileges on a real role
caption: Actual Permission Settings panel for P07 Lab Service Request in the training environment's Approvals User role. The existing No Access preset grants none of the eight actions from this role. This is not a test of a user's combined access.
labelsExpanded: true
callouts:
  - y: 29
    title: Permission Settings
    detail: Open More Actions on the table row to see this preset panel.
  - y: 154
    title: No Access preset
    detail: Each red blocked icon means this role grants no level for that action.
  - y: 262
    title: Create and Assign
    detail: Create adds a row. Assign changes which user or team owns it.
  - y: 318
    title: Read and Share
    detail: Read views a row. Share grants access without changing its owner.
  - y: 374
    title: Write and Append
    detail: Write edits a row. Append attaches this row to another.
  - y: 429
    title: Delete and Append To
    detail: Delete removes a row. Append To lets rows attach to it.
```

**Find this screen:** Open the role's **Tables** tab, choose **Show all tables** if the table has no grants yet, and search for the table. On its row, open **More Actions > Permission Settings** to inspect the preset. To see the reach of **one** privilege, use its dropdown in the selected row instead.

![Teaching diagram: 1. Table is Service Request; 2. Privilege is Read; 3. Access level is Business Unit. Casey can read requests in that unit, but this grant does not let her edit them.](../../images/part11-role-grid-example.svg)

| Privilege | What it lets you do |
|---|---|
| **Create** | Make a new request. |
| **Read** | View a request's permitted data. |
| **Write** | Change an existing request. Secured columns may need another grant. |
| **Delete** | Remove a request, not just close it. |
| **Append** | Attach this row to another row. |
| **Append To** | Let another row attach to this row. |
| **Assign** | Change the owner of the request. |
| **Share** | Give access to a request without changing its owner. |

## Append and Append To work as a pair

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: Append is on the note and Append To is on the request
    accDescr: The note is the row being attached, so it needs Append. The Service Request is the receiving row, so it needs Append To. The operation must also satisfy the applicable access and Create or Write requirements.
    NOTE["Note: the row you attach<br/>Needs Append"] -->|Attach note to request| REQUEST["Request: the receiving row<br/>Needs Append To"]
```

Check the applicable **Create** or **Write** permission as well. For many-to-many links, use **Append on both tables**, not the Note pattern.

## Inspect the role, not just its name

The other two tabs grant platform tasks. They don't replace the privileges on the Tables tab.

### Miscellaneous privileges: activate a business rule

```screenshot-callouts
image: ../../images/part11-training-role-editor-misc.png
title: Miscellaneous privileges in the actual editor
caption: The same training role, filtered to Activate Business Rules. Its existing privilege level was None; the screenshot is an inspection, not a recommendation.
labelsExpanded: true
callouts:
  - y: 41
    title: Miscellaneous privileges
    detail: Look here for tasks that aren't actions on a particular row.
  - y: 199
    title: Display name and key
    detail: The task name is on the left. The internal privilege name is on the right.
  - y: 262
    title: Activate Business Rules
    detail: This controls activation, not whether a user can edit a request.
```

### Privacy-related privileges: export to Excel

```screenshot-callouts
image: ../../images/part11-training-role-editor-privacy.png
title: Privacy-related privileges in the actual editor
caption: The same training role, filtered to Export to Excel. Its existing privilege level was None. No export was run.
labelsExpanded: true
callouts:
  - y: 41
    title: Privacy privileges
    detail: Look here for separate permissions to export or handle data.
  - y: 199
    title: Display name and key
    detail: Use the display name to find the feature and the key to identify it.
  - y: 262
    title: Export to Excel
    detail: This allows use of the export feature. It doesn't grant row Read.
```

On either task tab, scroll right to **Privilege Level**. The choices are **Organization** (grant the task) and **None** (no grant from this role), not the five levels used for user- or team-owned rows. Check other assigned roles before concluding a user lacks a privilege.

**Next:** [See which rows each access level reaches](#/learn/dynamics-365-crm/security-and-administration/access-levels).

**References:** [Dataverse privileges and levels](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges) · [Miscellaneous privileges](https://learn.microsoft.com/en-us/power-platform/admin/miscellaneous-privileges) · [Privacy-related privileges](https://learn.microsoft.com/en-us/power-platform/admin/privacy-related-privileges) · [Privilege checks before row access](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined#privilege-check).
