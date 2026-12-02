---
title: 24 - Reporting and analytics
summary: build the justified report and reconcile the five-row training population, date/freshness boundaries and actual consumer access.
type: chapter
level: advanced
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-24: start-here
  step-1-define-the-reporting-question-grain-and-definitions: step-1-define-the-reporting-question-grain-and-definitions
  step-2-calculate-the-expected-result-before-building-visuals: step-2-calculate-the-expected-result-before-building-visuals
  step-3-build-the-operational-chart-and-dashboard: step-3-build-the-operational-chart-and-dashboard
  step-4-add-power-bi-only-when-the-analytical-need-justifies-it: step-4-add-power-bi-only-when-the-analytical-need-justifies-it
  step-5-test-timezone-boundaries-and-freshness-separately: step-5-test-timezone-boundaries-and-freshness-separately
  step-6-verify-the-real-consumer-and-reporting-security-boundary: step-6-verify-the-real-consumer-and-reporting-security-boundary
  step-7-reproduce-and-correct-controlled-reporting-failures: step-7-reproduce-and-correct-controlled-reporting-failures
  step-8-publish-the-report-contract-and-evidence-pack: step-8-publish-the-report-contract-and-evidence-pack
  official-references-for-this-part-24: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Verify reporting accuracy and audience access
    DATA["Validated data"] --> REPORT["Report or dashboard"]
    REPORT --> ACCURACY["Accuracy"]
    REPORT --> ACCESS["Audience access"]
```

**Prerequisites:** data modeling, Part 11 security, agreed reporting questions, and appropriate reporting access. Part 23 is needed when the report uses the migrated training dataset.

**Planned topics:**

- **Answer the question:** choose a standard operational chart/dashboard or a justified analytical model.
- **Prove the numbers:** explicit grain, filters, choices, timezone, relationships and freshness.
- **Prove the audience:** actual consumer access, separate reporting security, exports and publication evidence.

## Start here

First build the simplest operational report that meets the task. Power BI is an alternative/addition only with a justified analytical need and approved access, not an extra licensing prerequisite for every learner.

Use only Part 23's **five accepted TRAIN-B01 requests**, not held rows, all rows in the environment or the earlier import fixture. Local worksheet calculations establish expected numbers; they do not prove a Dataverse chart, semantic model, refresh or permission test has run.

## Step 1 - Define the reporting question, grain and definitions

Write: "For the selected training batch, how many requests are open or resolved, for which customer, as of what source cutoff?" The grain is **one row per accepted request key**, not one row per approval, activity or relationship.

Define Open as the reviewed custom stages New, In progress and Waiting; Resolved is the reviewed Resolved value. Unknown/unmapped stages belong in a separate diagnostic category, not silently in Open. Do not substitute system Status or localized display text without an approved mapping.

Record batch filter, audience, customer scope, source cutoff, timezone, refresh target and acceptance owner. A date slicer, customer filter or security filter changes the population; label those changes visibly.

**Expected result:** a reporting contract whose row population, measures and business stage definitions are unambiguous.

**Microsoft Learn:** [Model-driven reporting options](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/reporting-overview); [Power BI star-schema/grain guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema).

## Step 2 - Calculate the expected result before building visuals

From the accepted fixture, build this independent reconciliation sheet:

| Audience/population | Requests | Open | Resolved | High priority |
|---|---|---|---|---|
| All five accepted TRAIN-B01 requests | 5 | 3 | 2 | 2 |
| C001 only: MIG-001, MIG-002, MIG-005 | 3 | 2 | 1 | 1 |
| C002 only: MIG-003, MIG-004 | 2 | 1 | 1 | 1 |

Prove **5 = 3 + 2** and **5 = 3 for C001 + 2 for C002** using keys, not just chart labels. Count requests, not distinct customers. If a join produces six rows, fix the model/grain rather than hiding the issue with a favorable visual.

For a separate negative fixture, add one unique request with an unmapped stage: expect six total, three Open, two Resolved and one Unmapped. The unclassified remainder must be visible and block the original five-row acceptance until resolved.

**Expected result:** expected totals and membership sets that can catch missing rows, join multiplication, wrong measures and hidden unknown stages.

**Microsoft Learn:** [Data-model relationships](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand); [Star-schema design](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema).

## Step 3 - Build the operational chart and dashboard

In the approved solution/table designer, create or select a view restricted to the intended batch and appropriate columns. Verify its actual filters and effective non-admin row access first.

Using the supported chart designer, create a chart named **Training requests by stage**: category = actual Request Stage column; series = Count of the actual request primary ID; view = the reviewed training population. Save/publish through the approved designer. If an editor differs, follow the current chart documentation rather than enabling a legacy feature.

Add the chart and supporting request list to an appropriate model-driven dashboard, associate it with the app where required, and publish the intended changes. As an approved consumer, check all five keys, stage segments and drill-down records against Step 2. Chart visibility alone does not grant data access.

**Expected result:** a working approved operational chart/dashboard whose count and drill-down population match the source sheet for that user.

**Microsoft Learn:** [Create/edit system charts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart); [Create/edit dashboards](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards).

## Step 4 - Add Power BI only when the analytical need justifies it

For the optional lane, record environment URL, allowed identity, minimum table/column set and Import versus DirectQuery decision. The Dataverse connector requires an enabled TDS endpoint and approved network/access configuration; do not enable settings or open ports just for this lesson without approval.

In Power BI Desktop use **Get data > Dataverse**, authenticate through the supported approved method, select the reviewed tables and choose Load/Transform as appropriate. Start with one request fact row per key and a unique customer dimension if needed. Review cardinality, filter direction, unmatched keys and data types; avoid a convenient many-to-many or bidirectional relationship that changes totals.

Use a count of the nonblank request ID at the established grain, a stage bar chart, and customer/batch filters. If using quick measures or DAX, document the exact formula and validate it in the actual model. Do not add an untested formula merely to finish the worksheet.

Import stores a separate copy; DirectQuery is not a promise of per-viewer source identity or zero cache. Verify the supported authentication/SSO and cache behavior of the selected configuration.

**Expected result:** either a justified, validated analytical model with recorded identity/mode/grain, or an approved decision to keep the operational dashboard only.

**Microsoft Learn:** [Dataverse connector requirements and modes](https://learn.microsoft.com/en-us/power-query/connectors/dataverse); [Relationship behavior](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand); [Semantic-model modes](https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand).

## Step 5 - Test timezone boundaries and freshness separately

Use the verified **Source Created At** instant, not Dataverse's import-time Created On. For these five fixtures, the UTC calendar day 2026-12-01 contains **two** rows: MIG-002 and MIG-004.

For an explicitly agreed India Standard Time calendar day 2026-12-01, use the half-open UTC window **[2026-11-30T18:30:00Z, 2026-12-01T18:30:00Z)**. It contains **four** rows: MIG-001, MIG-002, MIG-004 and MIG-005. Include the start and exclude the end. Use the actual audience/timezone model; do not hardcode a fixed offset for every user or for zones with daylight-saving changes.

For an Import freshness worksheet, source cutoff 10:00Z, refresh completed 10:05Z and viewed 10:30Z gives source age 30 minutes and refresh age 25 minutes. An agreed source-age limit of 60 minutes passes. Viewed at 11:30Z, source age is 90 minutes and fails. These are synthetic times on the same day, not observed refresh results.

Show source cutoff, last successful refresh/query evidence and an explicit stale/failed state. Maximum business-record timestamp is not proof of a successful refresh, and a successful refresh may still load an intentionally old source snapshot.

**Expected result:** exact date-boundary membership and a separately tested freshness rule with visible timezone/as-of information.

**Microsoft Learn:** [Dataverse date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field); [Power BI data refresh](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data).

## Step 6 - Verify the real consumer and reporting security boundary

For the model-driven report, repeat allowed/denied record and protected-column tests under the intended personas. A view filter or hidden chart is not security. Do not test only as a maker or administrator.

For the optional imported Power BI model, define an approved training role using **Modeling > Manage roles**, filter the reviewed customer key to C001, publish the intended model/report, and assign the intended consumer to that role in the service. Test the role and then the actual permitted consumer: the C001 fixture population is three, not five.

Power BI RLS applies to workspace Viewers, not Admins, Members or Contributors. Verify workspace/app access, role membership, export/build permissions and any cumulative role effects separately; administrator-only "it works" evidence is insufficient. Report/workspace sharing does not automatically implement Dataverse's row rules on an imported copy.

**Expected result:** recorded allowed/denied tests under actual consumer identities, including the three-row C001 population where that RLS lane is selected.

**Microsoft Learn:** [Dataverse role/row privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Power BI row-level security](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security).

## Step 7 - Reproduce and correct controlled reporting failures

In a permitted test copy, try a wrong stage filter, an extra relationship row, an unmapped stage and a stale source cutoff. For each, save expected versus actual keys/counts, root cause, correction and retest. Never modify production data to manufacture a demonstration.

Use a deliberately incorrect audience configuration only within an explicitly authorized test scope containing synthetic data. Unexpected broader access is a failed test: stop sharing, preserve sanitized evidence and ask the responsible owner to correct grants. Do not "fix" it with a visual-level filter.

When Excel/Word templates or exported files are justified, test their permitted population and access separately. Downloaded copies do not inherit future Dataverse permission changes or live refresh automatically; document approved storage, sharing and retention.

**Expected result:** at least one accuracy failure, one freshness failure and the relevant permitted/denied access evidence, each with a verified resolution or explicit blocker.

**Microsoft Learn:** [Reporting options and templates](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/reporting-overview); [RLS testing and limitations](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security); [Refresh troubleshooting](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data).

## Step 8 - Publish the report contract and evidence pack

Record the report/dashboard/model versions, solution or workspace location, population/measure definitions, mapped source fields, dependencies, audience, timezone, freshness target, owners and recovery steps. Power BI artifacts, workspace permissions and refresh credentials are not automatically transported by importing the Dataverse solution.

Ask a second authorized consumer to reproduce the appropriate Step 2 totals and the date/freshness checks. Capture actual publication, source/refresh and allowed/denied evidence without exporting unrelated rows.

Mark **Ready** only for the selected reporting lane with its required evidence. Otherwise use **Blocked**, identify the missing model/access/host test and retain the locally prepared expected-results sheet without claiming a deployed report.

**Expected result:** a reproducible reporting pack with proven accuracy, freshness, consumer access and operational ownership.

**Microsoft Learn:** [Operational reporting](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/reporting-overview); [Power BI refresh operations](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data); [Go-live readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

## Official references for this part

- [Reporting options](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/reporting-overview)
- [Star schema and grain](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)
- [Model relationships](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
- [System charts](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-system-chart)
- [Dashboards](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-dashboards)
- [Dataverse connector](https://learn.microsoft.com/en-us/power-query/connectors/dataverse)
- [Semantic-model modes](https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand)
- [Date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field)
- [Data refresh](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data)
- [Dataverse security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Power BI RLS](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)

**Practice goal:** build the justified report and reconcile the five-row training population, date/freshness boundaries and actual consumer access.

**Readiness check:** explain every number and filter, demonstrate allowed/denied audience behavior, and distinguish a local calculation or admin preview from a published, fresh, securely shared report.
