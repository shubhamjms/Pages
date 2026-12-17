---
title: Table privileges and what they do
summary: Learn all eight Dataverse table privileges, including how Append and Append To work together and how Assign differs from Share.
updated: "2026-12-16"
---

## Privilege means what action is allowed

Read a role setting as **table + privilege + access level**. For example, **Service Request + Read + Business Unit** lets Casey read requests in the role's unit. It doesn't give her **Write** at the same level.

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

In **Security roles > Tables**, check each privilege on the selected table. A **Permission Settings** preset can change multiple grants at once. Tasks like activating rules or exporting to Excel are separate privileges.

**Next:** [See which rows each access level reaches](#/learn/dynamics-365-crm/security-and-administration/access-levels).

**References:** [Dataverse privileges and levels](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges) · [Privilege checks before row access](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined#privilege-check).
