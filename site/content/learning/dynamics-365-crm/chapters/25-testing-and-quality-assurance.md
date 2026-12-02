---
title: 25 - Testing and quality assurance
summary: execute the selected solution-level test/UAT pack with exact expected outcomes, meaningful failures, performance calculations and a defensible release recommendation.
type: chapter
level: advanced
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-25: start-here
  step-1-agree-scope-risks-and-release-gates: step-1-agree-scope-risks-and-release-gates
  step-2-choose-the-right-evidence-layer-and-supported-tools: step-2-choose-the-right-evidence-layer-and-supported-tools
  step-3-prepare-isolated-data-identities-and-a-reproducible-baseline: step-3-prepare-isolated-data-identities-and-a-reproducible-baseline
  step-4-execute-functional-negative-and-repeated-processing-cases: step-4-execute-functional-negative-and-repeated-processing-cases
  step-5-calculate-the-exact-performance-gate-and-then-measure-honestly: step-5-calculate-the-exact-performance-gate-and-then-measure-honestly
  step-6-validate-accessibility-devices-and-complete-business-journeys: step-6-validate-accessibility-devices-and-complete-business-journeys
  step-7-run-uat-and-manage-defects-through-retest: step-7-run-uat-and-manage-defects-through-retest
  step-8-publish-the-test-summary-and-release-recommendation: step-8-publish-the-test-summary-and-release-recommendation
  official-references-for-this-part-25: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Evidence-based solution acceptance
    CRITERIA["Acceptance criteria"] --> CASES["Test cases"]
    CASES --> RESULTS["Actual results"]
    RESULTS --> DECISION["Release decision"]
```

**Prerequisites:** the components being tested, approved test personas/data, and measurable acceptance criteria from Part 22.

**Planned topics:**

- **Plan coverage:** requirements, risks, personas, data, entry points and supported tools.
- **Test beyond the happy path:** stored results, denied access, failures, repeats, performance and accessibility.
- **Make an evidence-based decision:** actual results, defects, retests, UAT approval and explicit release blockers.

## Start here

Developer tests started in Stage 3. This part reuses those tests and adds solution-level integration, nonfunctional and business acceptance. A local helper test, solution-checker report or screenshot is not an end-to-end or non-admin security pass.

Create a test workbook with case ID, requirement, build/environment, persona, prerequisites, exact input/actions, expected result, actual result, stored-result evidence, status, defect and tester/time. Use **Pass**, **Fail**, **Blocked**, **Not run** or **Not applicable - reviewed**; never convert an unexecuted case into Pass.

## Step 1 - Agree scope, risks and release gates

Copy Part 22's selected requirements and component inventory. Build a coverage matrix across each approved entry point: model-driven UI, selected Canvas/custom page, imports, flows, selected server operations and integration. Do not assume a form test covers an API or a code unit test covers actual registration.

Prioritize cross-team access, invalid resolution, unknown write outcome, repeated delivery, wrong environment/configuration, inaccurate reporting and recovery. Identify who can authorize test data, failures, load, diagnostic access and reset procedures.

For the training release, require every mandatory selected case to pass, zero unresolved Critical/High defects, no unresolved data/access violation, and business/security/platform approval. These are project gates, not Microsoft certification rules.

**Expected result:** a reviewed coverage/gate matrix with owners and explicit scope for optional components.

**Microsoft Learn:** [Go-live testing and acceptance](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Well-Architected review](https://learn.microsoft.com/en-us/power-platform/well-architected/).

## Step 2 - Choose the right evidence layer and supported tools

Reuse relevant language, SDK, Power Fx and DOM tests from Parts 15-21 as developer evidence. Preserve their limits: mocks do not validate actual Dataverse metadata, authentication, delegation, transactions or persistence.

Run solution checker on the reviewed exportable unmanaged solution when authorized; triage every relevant finding. It performs static analysis, not a live UAT, security-permission or full runtime test. A clean report does not replace the rest of this lesson.

Canvas Test Studio is for Canvas apps, not a universal model-driven/custom-page host validator. Check actual feature/host support before selecting automation. **Power Platform Test Engine is deprecated**; do not make a new course dependency on it. Follow the current deprecation notice and replacement automation guidance rather than old setup tutorials. Manual repeatable cases remain necessary where automation is unavailable.

**Expected result:** each test has an appropriate execution/evidence layer and a supported, recorded tool/version or a justified manual procedure.

**Microsoft Learn:** [Solution checker](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker); [Canvas Test Studio scope](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/test-studio); [Test Engine deprecation notice](https://learn.microsoft.com/en-us/power-platform/important-changes-coming#deprecation-of-test-engine).

## Step 3 - Prepare isolated data, identities and a reproducible baseline

Record the actual app/solution/component versions, environment and connection identities. Obtain approved non-admin test personas with known role/team/sharing/field permissions. Do not change the same account's privileges mid-test and treat cached sessions as independent identities.

Keep the five accepted TRAIN-B01 requests frozen for migration/report reconciliation. Use separately identified QA records/keys for edits, invalid resolution, repeated events and deletion/reset tests; record creation and cleanup approval. Seed expected state explicitly instead of depending on yesterday's run.

Give each run an ID and preserve relevant correlation/run IDs, expected row snapshots and a sanitized evidence location. No credentials, real customer payloads or full authorization headers belong in the test pack.

**Expected result:** a reproducible, permitted baseline with clearly separated golden and mutable QA data and actual persona/session evidence.

**Microsoft Learn:** [Security-role behavior](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Environment separation](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm).

## Step 4 - Execute functional, negative and repeated-processing cases

Adapt this minimum matrix to the selected scope; attach the actual steps and stored-result check to each case.

| Case | Action | Required result/evidence |
|---|---|---|
| QA-01 | Authorized user updates a dedicated QA request | Correct GUID/fields persist; no unrelated row changes |
| QA-02 | Resolve with blank/whitespace, then a valid summary | Invalid operation is rejected with unchanged intended state; valid selected path persists |
| QA-03 | Other-team persona attempts restricted read/write | Access is denied according to platform behavior; no restricted values leak |
| QA-04 | Missing input, pending request or failed UI save | Correct validation/error state; no fabricated success or silent draft loss |
| QA-05 | Selected approval succeeds, rejects, fails and repeats | Actual outcome/attempt identity is recorded; duplicate effects are accounted for |
| QA-06 | Selected custom API gets invalid/unauthorized/stale/repeated input | Contract, caller checks, conflict behavior and stored result match Part 18 |
| QA-07 | Selected export delivers five fixtures, repeats and loses a response | Receipts/ledger reconcile; no unbounded retry or assumed exactly-once behavior |
| QA-08 | Migration golden and rejected/unknown scenarios | Separate 10/5/5 preflight accounting and exact submitted-outcome equations |
| QA-09 | Reporting filters, timezone, freshness and audience | Expected 5/3/2 totals and applicable allowed/denied consumer results |
| QA-10 | Required target dependency/connection is missing | Deployment/runtime blocks visibly; diagnosis and correction are recorded |
| QA-11 | Keyboard, assistive technology and supported device/host | Task, focus, labels, errors and layout work in the actual selected host |
| QA-12 | Controlled incident/recovery exercise | Detection, authorized action, data/effect reconciliation and verification are evidenced |

For a non-selected extension, record the scope decision and reviewer instead of inventing a pass. For a selected but inaccessible environment or device, use Blocked/Not run. A denied read may surface as unavailable/not found rather than one mandatory HTTP status; prove the data is not exposed.

**Expected result:** actual positive, negative, repeat and stored-result evidence for every selected case, with honest statuses for the rest.

**Microsoft Learn:** [Go-live integration/UAT readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Dataverse event execution](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework); [RLS consumer testing](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security).

## Step 5 - Calculate the exact performance gate and then measure honestly

First use this **synthetic worksheet**, not a fabricated benchmark. Durations are milliseconds for 30 operations, all successful:

```json
{
  "fixtureOnly": true,
  "method": "nearest-rank",
  "percentile": 95,
  "requiredSamples": 30,
  "targetMs": 2000,
  "successfulOperations": 30,
  "failedOperations": 0,
  "durationMs": [
    1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200,
    1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200, 1200,
    1800, 1800, 1800, 1800, 1800, 1800, 1800, 1800, 1900, 2200
  ]
}
```

Sort the 30 values, calculate `ceil(0.95 * 30) = 29`, and take the **29th** value: **p95 = 1,900 ms**, so the stated p95 threshold passes. Maximum is still 2,200 ms and must be reported. Replacing the 1,900 value with 2,100 makes p95 2,100 and fails. Exactly 2,000 meets this inclusive threshold; 2,001 does not.

The overall case also requires 30 successful operations, zero failures and valid complete measurements. A fast error, missing timeout duration, dropped outlier or 29 samples cannot be turned into a performance pass.

For actual testing, obtain an approved load budget, representative data/concurrency, named operation/start-end boundaries and stop conditions. Record the real samples, errors, cold/warm conditions and bottlenecks. Do not launch load against a shared/production tenant merely to replace these fixture values.

**Expected result:** a correct fixture calculation plus separately labeled actual measurements or an explicit blocked live-performance case.

**Microsoft Learn:** [Performance Efficiency](https://learn.microsoft.com/en-us/power-platform/well-architected/performance-efficiency/); [Service-protection limits](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits).

## Step 6 - Validate accessibility, devices and complete business journeys

With the actual intended users/hosts, test keyboard-only operation, visible focus, meaningful labels, reading order, error announcements, contrast and zoom/reflow. An automated scan or screenshot alone cannot establish screen-reader usability.

Test the agreed browser/device sizes and each selected host. Record actual dimensions/device and supported features; a viewport request that did not resize is not a mobile pass. Recheck custom-page/Canvas/PCF host limitations from their modules instead of advertising unsupported offline/device behavior.

Run a whole journey as the intended persona: open the app, find an allowed request, complete the valid task, inspect its stored result, observe selected downstream work and consume the permitted report. Test interrupted navigation/unsaved work without assuming every host supports the same exit prompt.

**Expected result:** actual accessibility/device/journey results with known host restrictions, blocked tests and remediation owners.

**Microsoft Learn:** [Experience Optimization](https://learn.microsoft.com/en-us/power-platform/well-architected/experience-optimization/); [Canvas accessibility](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessible-apps); [Custom-page limitations](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-issues).

## Step 7 - Run UAT and manage defects through retest

Give a business tester task-based scripts and expected outcomes, not a demonstration to watch. Record the actual build, persona, keys, time, result and business acceptance. A maker's successful session is not the business owner's signature.

For each defect record severity/impact, requirement/case, reproducible steps, sanitized evidence, expected/actual state, owner, fix build and retest. Retest the original failure and relevant regression paths; do not close a defect because its code changed.

A lower-risk exception needs an authorized owner, reason, mitigation and expiry/review date. It does not erase the failed result or override mandatory data/access/recovery gates. Critical/High issues remain blockers under this training release policy.

**Expected result:** reproducible UAT results and defect histories showing verified fixes or explicit outstanding blockers.

**Microsoft Learn:** [Business acceptance and readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/).

## Step 8 - Publish the test summary and release recommendation

Summarize selected cases by Pass/Fail/Blocked/Not run/reviewed exclusion, requirement coverage, persona/entry-point coverage, checker findings, performance/device/accessibility results, defects and UAT decisions. Count statuses against the agreed denominator; a high pass percentage cannot hide one mandatory failed case.

Attach exact build/environment and evidence references, named reviewers and a **Recommend release** or **Blocked** decision. Part 26 still requires target-specific validation and release approval; this report cannot authorize production changes by itself.

Without tenant execution, retain the prepared test plan and local fixture/developer results as such. Do not fill the Actual column with the expected text or infer approval from missing feedback.

**Expected result:** an auditable test/UAT summary that makes every unresolved required check visible before deployment.

**Microsoft Learn:** [Go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist); [Solution checker scope](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker).

## Official references for this part

- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)
- [Well-Architected](https://learn.microsoft.com/en-us/power-platform/well-architected/)
- [Solution checker](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker)
- [Canvas Test Studio](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/test-studio)
- [Test Engine deprecation](https://learn.microsoft.com/en-us/power-platform/important-changes-coming#deprecation-of-test-engine)
- [Security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Environment strategy](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm)
- [Event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Power BI RLS](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [Performance Efficiency](https://learn.microsoft.com/en-us/power-platform/well-architected/performance-efficiency/)
- [Service protection](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
- [Experience Optimization](https://learn.microsoft.com/en-us/power-platform/well-architected/experience-optimization/)
- [Canvas accessibility](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/accessible-apps)
- [Custom-page limitations](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-issues)
- [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/)
- [Go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist)

**Practice goal:** execute the selected solution-level test/UAT pack with exact expected outcomes, meaningful failures, performance calculations and a defensible release recommendation.

**Readiness check:** required cases actually passed across intended identities/entry points, defects were retested, and missing host/device/approval evidence remains visibly blocked.
