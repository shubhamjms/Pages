---
title: Security scenarios and answers
summary: Practice diagnosing empty grids, read-only rows, lookup permissions, sharing, business unit scope, and protected columns.
updated: "2026-12-17"
---

## Start with these practice rows

These are **expected results**, not live tests. Casey and Jordan have **User** Read and Write and no reviewer profile. Morgan has access to **Support, East, and West**, plus the reviewer profile. Assume no other grants unless stated.

| Row | Owning business unit | Owner |
|---|---|---|
| SR-101 | East | Casey |
| SR-102 | East | Jordan |
| SR-103 | West | Dispatch owner team |
| SR-104 | Finance | Finance owner team |

Open a permitted row and look for **Check Access** on the command bar or overflow menu. An authorized administrator can check another user without broadening that user's access.

```screenshot-callouts
image: ../../images/part11-learn-check-access.png
title: Read the Check Access panel
caption: Microsoft Learn shows administrator access. Verify your results with the intended non-admin user.
labelsExpanded: true
callouts:
  - y: 309
    title: Choose the user
    detail: In User lookup, an authorized admin can select the test user.
  - y: 538
    title: Find what granted access
    detail: Read the role, team, and business unit. Check the granted actions.
```

## Scenario 1 - The app opens but the request list is empty

**Problem:** Casey can open the app but sees no requests.

**Answer:** Check the view filter, then **Service Request Read** and its scope. Opening the app doesn't grant Read on the table.

**Verify:** In an unfiltered practice view, check **SR-101** (owned) and **SR-102** (unshared).

## Scenario 2 - Read is wider than Write

**Problem:** In this case only, Casey has **Read = Business Unit** and **Write = User**. Casey can open SR-102 but cannot edit its summary.

**Answer:** East is in Read scope. Write reaches Casey's own row, not Jordan's.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Casey can read both East requests but edit only her own
    accDescr: Casey's Read at Business Unit covers both rows in East. Write at User covers Casey's own SR-101 only, so Jordan's SR-102 is read-only for Casey in this scenario.
    CASEY["Casey in East<br/>Read = Business Unit<br/>Write = User"]
    OWN["SR-101 in East<br/>Owner: Casey"]
    PEER["SR-102 in East<br/>Owner: Jordan"]
    CASEY --> OWN
    CASEY --> PEER
    OWN --> EDIT["Read: Yes<br/>Write: Yes"]
    PEER --> READ["Read: Yes<br/>Write: No"]
```

**Verify:** Edit an ordinary field on SR-101, then try the same change on SR-102.

## Scenario 3 - A note cannot be attached

**Problem:** Casey can open SR-101 and create a Note, but attaching that Note to the request fails.

**Answer:** Check **Append on Note** and **Append To on Service Request**, plus rights on both rows.

**Verify:** Attach a synthetic note to SR-101 and retest a row outside Casey's access.

## Scenario 4 - Give access without changing the owner

**Problem:** Jordan should read SR-101 for a handover, while Casey remains its owner.

**Answer:** **Share** Read on SR-101. Jordan still needs base Read on the table.

**Verify:** Jordan can read but not edit SR-101. Casey remains owner. Other unshared rows stay out of reach.

## Scenario 5 - A manager can open West but not Finance

**Problem:** Morgan can open SR-103 in West but cannot open SR-104 in Finance.

**Answer:** **Parent: Child Business Units** reaches West from Support, not its sibling Finance.

See the [business unit map and all five Read levels](#/learn/dynamics-365-crm/security-and-administration/access-levels#compare-the-same-read-privilege-at-each-level) to trace those two rows.

**Verify:** Compare SR-103 and SR-104. If Finance opens, trace the extra grant.

## Scenario 6 - The row opens but Manager Review is protected

**Problem:** Casey opens SR-101 but cannot see a known nonblank Manager Review value.

**Answer:** Casey has row access but no column Read grant. Morgan needs both the row grant and profile.

**Verify:** Casey cannot read or edit the review. Morgan can do both on SR-101 but the profile does not open SR-104.

## Scenario 7 - A narrow role did not reduce access

**Problem:** A narrower role was added for Casey, but Casey can still read a Finance request.

**Answer:** Grants are cumulative. A team role, a share, another direct role, or enabled hierarchy security can still provide that access.

**Verify:** Find the grant in Check Access and retest after an approved correction.

**Evidence:** Record user, row, action, expected and actual result, and grant source. Mark unavailable tests **Not run**.

**References:** [Check Access in a model-driven app](https://learn.microsoft.com/en-us/power-apps/user/access-checker) · [Dataverse record access](https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined) · [Column security profiles](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security).
