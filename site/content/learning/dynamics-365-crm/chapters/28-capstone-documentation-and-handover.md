---
title: 28 - Capstone, documentation, and handover
summary: complete and defend the selected project, then transfer a traceable eight-section pack through independent user/support exercises and an explicit acceptance decision.
type: chapter
level: advanced
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-28: start-here
  step-1-freeze-the-capstone-scope-and-acceptance-rubric: step-1-freeze-the-capstone-scope-and-acceptance-rubric
  step-2-assemble-a-traceable-eight-section-evidence-pack: step-2-assemble-a-traceable-eight-section-evidence-pack
  step-3-demonstrate-the-business-journey-with-separate-demo-data: step-3-demonstrate-the-business-journey-with-separate-demo-data
  step-4-defend-data-report-and-repeated-processing-correctness: step-4-defend-data-report-and-repeated-processing-correctness
  step-5-prove-quality-and-target-delivery-for-the-same-version: step-5-prove-quality-and-target-delivery-for-the-same-version
  step-6-train-another-authorized-user-using-the-task-guide: step-6-train-another-authorized-user-using-the-task-guide
  step-7-transfer-support-through-an-independent-runbook-exercise: step-7-transfer-support-through-an-independent-runbook-exercise
  step-8-record-the-final-decision-and-the-next-learning-branch: step-8-record-the-final-decision-and-the-next-learning-branch
  official-references-for-this-part-28: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Demonstrate, verify, explain, and hand over the project
    DEMO["Demonstrate"] --> EVIDENCE["Verify evidence"]
    EVIDENCE --> EXPLAIN["Defend choices"]
    EXPLAIN --> HANDOVER["Handover"]
```

**Prerequisites:** the relevant core modules, Parts 22-27 delivery evidence, and a defined capstone scope. Optional application/AI branches and every UI technology are not mandatory.

**Planned topics:**

- **Demonstrate the selected solution:** business workflow, permitted users and justified extensions.
- **Defend the evidence:** design, migration/report accuracy, tests, release and recovery limitations.
- **Transfer ownership:** usable documentation, independent user/support exercises, approvals and improvement backlog.

## Start here

The capstone joins prior evidence; it does not require every application branch, AI feature or UI technology. The result is a supported learning solution that another authorized person can use, explain and maintain.

Agree two distinct outcomes: **locally prepared learning pack** and **environment-verified operational handover**. The first is valuable preparation, but it cannot be relabeled as the second without actual approved environment, user, release and recovery evidence.

## Step 1 - Freeze the capstone scope and acceptance rubric

Write the selected business scenario, requirement IDs, persona matrix, components, environment/version, dataset, limitations and reviewers on the cover sheet. Link the Part 22 decisions and Parts 25-27 gates.

For each optional integration/API/PCF/Canvas/custom-page/AI branch, state Included or Not selected with an approved reason. A smaller justified solution is better than an untested collection of features. Not selected is not the same as a required component that failed.

Set the rubric: traceable design; correct allowed/denied business behavior; reconciled data/report; repeat/failure handling for selected automation; required test/UAT evidence; target release proof; owned operations/recovery; independent user/support handover. All mandatory items require evidence, not a weighted average that hides a data/access blocker.

**Expected result:** one reviewed scope/rubric with clear inclusion, reviewers and truthful local-versus-operational outcomes.

**Microsoft Learn:** [Success by Design](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/success-by-design); [Go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist).

## Step 2 - Assemble a traceable eight-section evidence pack

Use the existing project repository/approved document location. Create an index with section, owner, version/date, evidence location, requirement/case IDs, actual environment/build, status and reviewer.

| Pack section | Minimum content |
|---|---|
| 1. Business and design | Charter, requirements, context/data-flow diagram, ADRs, risks and acceptance targets |
| 2. Schema and access | Actual metadata/keys/choices/relationships, persona/role/row/field matrix and allowed/denied results |
| 3. App and selected extensions | Configuration/build instructions, supported registrations/contracts, developer tests and host limitations |
| 4. Automation and integration | Selected flow/API/export contracts, identities, attempts/receipts, repeat/unknown-outcome evidence |
| 5. Migration and reporting | Manifest/mapping, held/submitted outcomes, key/value/lookup reconciliation, report definitions/access/freshness |
| 6. Quality and UAT | Cases, actual results, defects/retests, performance/accessibility/device evidence and business decisions |
| 7. Release and configuration | Source/build/artifact version/digest, approved target mappings, import/smoke tests and recovery plan |
| 8. User and support handover | Task guides, owners/contacts, monitoring/runbook, recovery limits, training and improvement backlog |

Keep secrets out of the pack; provide access-request/secret-reference procedures through approved systems. Missing evidence remains Not run/Blocked, not an empty link or copied expected result.

**Expected result:** a navigable pack where a reviewer can trace an assertion to actual appropriately scoped evidence.

**Microsoft Learn:** [Operational documentation/ownership](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/); [ALM traceability](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm).

## Step 3 - Demonstrate the business journey with separate demo data

Use a separately marked synthetic DEMO/QA population for writes so the frozen TRAIN-B01 report fixture remains reproducible. Identify the actual user, environment, solution version and intended row before each action.

Show an authorized customer/request journey, valid progression/resolution and read-back of the stored result. Demonstrate blank/invalid resolution and another persona's restricted read/write. Show useful feedback without exposing restricted data. If a custom API, flow, integration or extra UI is selected, demonstrate its real registered/published behavior and one meaningful failure.

Keep the operator non-admin. An administrator may explain approved configuration separately, but must not silently perform the operator's denied action to rescue the demonstration. A toast, dialog close or successful HTTP response alone is not final business-state evidence.

**Expected result:** reproducible positive/negative business behavior under intended personas, with exact stored-result and selected downstream evidence.

**Microsoft Learn:** [Security-role behavior](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Event/transaction execution](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework); [Business acceptance](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

## Step 4 - Defend data, report and repeated-processing correctness

Explain the independent ledgers: ten source requests become five eligible plus five preflight holds; the golden first target load has five accepted and no unresolved rejected/unknown outcomes. Show the five unique keys and actual customer/value/time matches, not just totals.

Demonstrate the report population **5 = 3 Open + 2 Resolved**, C001's three/C002's two, the UTC versus agreed local-day boundary and current freshness evidence. For selected Power BI, demonstrate actual consumer/RLS behavior rather than administrator visibility.

For selected automation/integration, explain how stable attempts/keys and receipts are used, what an unknown write outcome means, what is safe to retry, and what is not guaranteed exactly once. Show actual repeat/outage evidence under the selected contract. Do not mix the independent migration/report and Part 19 export fixtures just because both contain five accepted items.

**Expected result:** a reviewer can reconcile every population/effect and identify the documented limits of the selected repeat/recovery design.

**Microsoft Learn:** [Import/export evidence](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export); [Upsert processing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record); [Reporting RLS](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security).

## Step 5 - Prove quality and target delivery for the same version

Walk the Part 25 summary: selected mandatory case statuses, denied/invalid paths, fixed and retested defects, real performance/device/accessibility evidence, checker findings and UAT approvers.

Match that evidence to Part 26's source/build, managed artifact/digest, actual target environment/version, configuration/identities, final import history and non-admin smoke tests. If the code/configuration changed after testing, identify affected checks and rerun them.

State pending approvals and recovery gaps explicitly. A locally calculated p95, prepared managed package or tabletop RTO/RPO is not proof of actual target performance, deployment or restore capability. A production release is outside this capstone unless separately authorized.

**Expected result:** one consistent version/evidence chain or an explicit blocked chain with owned actions.

**Microsoft Learn:** [Go-live readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Managed solution lifecycle](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm); [Backup/restore limits](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

## Step 6 - Train another authorized user using the task guide

Write short role-specific instructions for opening the correct app, locating permitted work, entering valid values, saving/verifying results, understanding rejection/validation, protecting unsaved work and requesting help. Include actual supported host/device limitations and sanitized screenshots where approved.

Ask a second user to complete one valid and one invalid/denied task using only that guide and their own approved identity. Record where they hesitate, the actual outcome and whether the instructions correctly distinguish "saved", "pending" and "failed/unknown."

Revise the guide and repeat the problematic task. Do not hand over the maker's account, a privileged connection or passwords as a substitute for provisioning the correct approved role.

**Expected result:** independently tested user instructions with real feedback, corrections and evidence of the intended access boundary.

**Microsoft Learn:** [Experience Optimization](https://learn.microsoft.com/en-us/power-platform/well-architected/experience-optimization/); [Security roles and permissions](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Training/go-live preparation](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

## Step 7 - Transfer support through an independent runbook exercise

Have the named support owner use Part 27's runbook to identify the version/component, inspect permitted diagnostics, correlate a sample incident, explain business impact and choose an authorized action/escalation.

Use a labeled tabletop or separately approved test failure. Ask the owner to explain unknown-outcome replay safety, alert thresholds, backup eligibility, the 240/1,440-minute proposed objectives and which actual recovery evidence exists. They must not promise a restore the environment cannot support.

Record contact/escalation coverage, access gaps, maintenance calendar, connection/owner changes, external dependencies and unresolved limitations. Correct the runbook and retest gaps. Ownership is accepted by the receiving person, not merely assigned by the author.

**Expected result:** a receiving support owner can operate the documented procedure independently and explicitly accepts its scope and limits.

**Microsoft Learn:** [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/); [Backup/restore responsibilities](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments); [Support transition/readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

## Step 8 - Record the final decision and the next learning branch

Review every mandatory rubric item with the business, quality, platform/security and support owners. Record actual signatures/decisions, versions, dates, unresolved defects/risks, accepted lower-risk exceptions and next review. Do not infer acceptance from silence.

Use **Ready for the agreed operational handover** only when mandatory runtime, UAT, release, access and required recovery evidence is complete. Otherwise record **Locally prepared / Operational handover blocked** with specific missing checks, owner and next action. Course reading completion is not a vendor certification, production approval or evidence of environment work.

Create a prioritized improvement backlog with business value, risk and owner. After the core roadmap, select an appropriate existing application or AI branch according to the job and actual entitlements. Specializations remain optional and separate from the 28 core parts.

**Expected result:** a defensible handover decision, independently usable documentation/support ownership and an honest next-step backlog.

**Microsoft Learn:** [Go-live checklist and decisions](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist); [Dynamics 365 guidance and specializations](https://learn.microsoft.com/en-us/dynamics365/guidance/).

## Official references for this part

- [Success by Design](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/success-by-design)
- [Go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist)
- [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/)
- [ALM overview](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm)
- [Security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)
- [Import/export](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export)
- [Upsert](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record)
- [Power BI RLS](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [Solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm)
- [Backup/restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)
- [Experience Optimization](https://learn.microsoft.com/en-us/power-platform/well-architected/experience-optimization/)
- [Dynamics 365 guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/)

**Practice goal:** complete and defend the selected project, then transfer a traceable eight-section pack through independent user/support exercises and an explicit acceptance decision.

**Readiness check:** another authorized person can use, explain and support the actual agreed solution without undocumented knowledge; missing runtime/release/recovery evidence remains blocked rather than disguised as completion.
