---
title: 22 - Solution architecture and design
summary: defend a requirement-led architecture with alternatives, boundaries, permissions, measurable targets and owned risks before migration/release.
type: chapter
level: advanced
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-22: start-here
  step-1-write-a-one-page-workload-charter: step-1-write-a-one-page-workload-charter
  step-2-connect-requirements-to-components-and-tests: step-2-connect-requirements-to-components-and-tests
  step-3-draw-the-boundaries-and-identify-authoritative-data: step-3-draw-the-boundaries-and-identify-authoritative-data
  step-4-record-configuration-versus-code-decisions: step-4-record-configuration-versus-code-decisions
  step-5-review-identity-privacy-and-environment-responsibilities: step-5-review-identity-privacy-and-environment-responsibilities
  step-6-define-measurable-workload-and-performance-budgets: step-6-define-measurable-workload-and-performance-budgets
  step-7-plan-recovery-and-make-unresolved-risks-visible: step-7-plan-recovery-and-make-unresolved-risks-visible
  step-8-hold-the-design-review-and-publish-the-decision: step-8-hold-the-design-review-and-publish-the-decision
  official-references-for-this-part-22: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Review architecture before delivery
    REQUIREMENTS["Requirements"] --> CHOICES["Design choices"]
    CHOICES --> RISKS["Risks and constraints"]
    RISKS --> REVIEW["Design review"]
```

**Prerequisites:** shared foundations, written business requirements, the project's current design, and the development/integration modules relevant to the chosen solution. Deployment experience is not required before this review.

**Planned topics:**

- **Trace the need:** outcomes, personas, measurable acceptance and explicit exclusions.
- **Defend the design:** data ownership, configuration versus code, boundaries, dependencies and security.
- **Review delivery risks:** capacity, performance, recovery, cost, environment responsibilities and named owners.

## Start here

Architecture is the explanation of how the selected parts work together, not a requirement to use every technology in Parts 15-21. Keep the Customer Onboarding and Service-Request App as one bounded workload. Basic requirements already exist; this is the review before migration and release.

Prepare a design workbook, not a new tenant. Diagrams, estimates and proposed targets can be completed locally. Connections, environment changes, security configuration, data access, load tests and deployments need separate approval. An approved design is not evidence that the solution has passed runtime acceptance.

## Step 1 - Write a one-page workload charter

State the problem in business language: authorized staff register a synthetic customer's request, progress it, record a resolution, and give the right audience an accurate service report. Identify the business owner and who accepts the result.

List Operator A, Operator B, a supervisor, an integration identity only if needed, and a support owner. Describe each persona's tasks and data scope before selecting roles. Record the expected number of users, working hours, supported devices, data sensitivity, source systems and environments.

Write explicit exclusions: no ERP implementation, no real customer data, no mandatory AI, and no extra PCF/Canvas/custom-page build unless standard UX fails a documented task. Label unknown volumes or entitlements as assumptions with an owner and review date, not facts.

**Expected result:** one charter with an owner, bounded scope, personas, assumptions and a business acceptance decision-maker.

**Microsoft Learn:** [Power Platform Well-Architected](https://learn.microsoft.com/en-us/power-platform/well-architected/); [Architecture guidance](https://learn.microsoft.com/en-us/power-platform/architecture/).

## Step 2 - Connect requirements to components and tests

Give requirements stable IDs and distinguish a business requirement from a suggested implementation. Start this traceability table; adapt the selected scope rather than copying all optional extensions into it.

| Requirement | Acceptance evidence | Likely component and later evidence |
|---|---|---|
| REQ-01: staff work only with permitted requests | Allowed work succeeds; another team's restricted record cannot be read or changed | Model-driven forms/views plus actual role, team and row access; Parts 11 and 25 |
| REQ-02: resolution has a meaningful summary | Valid resolution persists; blank/whitespace resolution is rejected through every approved write path | Reviewed server rule; selected Part 17/18 implementation and entry-point tests |
| REQ-03: external delivery, only if justified | The five selected fixtures have accepted/duplicate receipts; failure is explicit | Part 19's bounded export and receiver contract |
| REQ-04: migrated training data supports the report | Part 23's ten source requests become five eligible and five held; the five accepted requests reconcile to three open and two resolved | Approved keys/mapping, migration evidence and Part 24 report |
| REQ-05: another person can release and support the app | Versioned target smoke tests, recovery evidence and independent handover | Parts 25-28 |

Add test IDs, owner, risk and evidence location to each row. Link only selected requirements to the capstone. Removing an integration requirement needs business approval; marking a required but untested component "not applicable" is not a pass.

**Expected result:** every selected requirement has a measurable result, component owner and planned test; every proposed component has a requirement.

**Microsoft Learn:** [Well-Architected pillars](https://learn.microsoft.com/en-us/power-platform/well-architected/pillars); [Prepare-to-go-live acceptance](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

## Step 3 - Draw the boundaries and identify authoritative data

Draw users, the model-driven app, Dataverse, chosen automation, any external receipt service, and reporting as separate boxes. Label every arrow with direction, identity, permitted data, synchronous/asynchronous behavior and failure owner. Add development, test and any approved production boundary; do not put credentials in the drawing.

List the customer/request relationship, custom Request Stage versus system Status, ownership, keys, resolution fields and historical source timestamps. Identify which system owns each value and which process may change it. A copied reporting dataset and a receipt ledger are not automatically authoritative for business state.

For each crossing, answer: what starts it, what transaction contains it, what can fail after a commit, how is a repeated attempt recognized, and who reconciles an unknown outcome? The form, synchronous plug-in, cloud flow and external endpoint do not share one automatic distributed transaction.

**Expected result:** a readable context/data-flow diagram and data dictionary with explicit trust, transaction and ownership boundaries.

**Microsoft Learn:** [Model-driven app architecture](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview); [Dataverse event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework); [Environment strategy](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm).

## Step 4 - Record configuration-versus-code decisions

Write a short architecture decision record (ADR): ID/date, requirement, options, chosen option, reason, consequences, dependencies, owner and a condition that would make you revisit it.

For example, ADR-01 keeps the standard model-driven form because its supported fields/views meet the task. ADR-02 chooses server validation only where the rule must protect approved non-form writes; record the actual registration, bypass/concurrency limitations and tests from Part 17. A custom API is justified only when a named operation and contract are needed, not because every project must have one.

Use the same reasoning for flows versus synchronous logic, integration versus a manual task, and PCF versus Canvas/custom pages versus no extra UI. Preserve Parts 14 and 18-21's limits: neither a trigger filter, an optimistic update, a delivery key nor client-side validation creates universal exactly-once processing or authorization.

**Expected result:** at least three reviewed decisions, including one deliberately rejected customization and one documented failure/consistency trade-off.

**Microsoft Learn:** [Operational Excellence guidance](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/); [Custom API purpose](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api).

## Step 5 - Review identity, privacy and environment responsibilities

Make a matrix of persona, app access, table privileges, row scope, protected columns, operation privilege and expected deny cases. Review cumulative roles, teams, ownership and sharing; do not assume one restrictive role cancels another grant. Separate a deployment identity, a flow/connection owner, the runtime caller and a report consumer.

Record the approved development/test targets, who may change configuration, allowed connectors/endpoints, data classification, retention and diagnostic access. Data policies govern connector use; they do not replace Dataverse row permissions or secure an already-exported file. Use approved secret handling, not passwords in environment-variable text, source code, ADRs or screenshots.

Check actual licensing, capacity, host support and tenant policies with the responsible administrator. Do not enable a connector, relax a data policy, create a broad application user or provision an environment merely to remove a worksheet blocker.

**Expected result:** a reviewed access/data-handling matrix with permission tests and named platform/security owners.

**Microsoft Learn:** [Security roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges); [Data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention); [Well-Architected Security](https://learn.microsoft.com/en-us/power-platform/well-architected/security/).

## Step 6 - Define measurable workload and performance budgets

Record expected rows now/after a year, peak users, request rate, payload size, attachments, audit/log growth, reporting refresh and dependency latency. Distinguish storage capacity, licensed request entitlements, service-protection limits and the user's performance target.

For a small approved training exercise, propose 30 measured operations at an agreed dataset size and concurrency, zero failures, and nearest-rank p95 at most 2,000 ms. Part 25 explains the exact calculation. These are project learning targets, not a Microsoft SLA or evidence that five fixtures represent production scale.

Name the measured operation and start/end boundaries; separate cold/warm runs and browser/network/server time where possible. Record the planned tools, maximum test load, owner and stop conditions before any live measurement. Scale estimates are assumptions until representative testing validates them.

**Expected result:** a budget sheet with units, volumes, measurement method, acceptance threshold and an approved test plan rather than "the app should be fast."

**Microsoft Learn:** [Performance Efficiency](https://learn.microsoft.com/en-us/power-platform/well-architected/performance-efficiency/); [Dataverse service protection](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Capacity management](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage).

## Step 7 - Plan recovery and make unresolved risks visible

List dependency outage, expired connection, denied permission, partial migration, repeated flow/integration delivery, stale report and bad release as separate risks. Record detection, containment, authorized recovery, verification, communication and owner for each. Never prescribe blind replay of a write whose outcome is unknown.

Define RTO as the maximum acceptable time to restore the agreed service, including verification, and RPO as the acceptable recoverable-data loss window. Parts 27-28 use proposed training objectives of **240 minutes RTO** and **1,440 minutes RPO**. The platform owner must confirm feasibility; a diagram or backup icon does not establish either objective.

Check the actual environment's backup eligibility, retention, capacity and restore destinations. Identify external data/effects and components outside the recovery scope. Capture risks as Open, Mitigated or Accepted with an authorized decision, owner and date; unknown recovery capability remains a release blocker where required.

**Expected result:** a risk/recovery register that distinguishes proposed objectives, tabletop calculations and actual authorized recovery evidence.

**Microsoft Learn:** [Reliability guidance](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/); [Environment backup/restore constraints](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

## Step 8 - Hold the design review and publish the decision

Walk the charter, traceability, boundary diagram, schema, ADRs, access matrix, budgets and recovery risks through a review with the business, data, security/platform and support owners. Ask each reviewer to explain one failure path, not just approve a happy-path screenshot.

Record the design version/date, attendees, decisions, dependencies, actions and a clear **Ready for the next rehearsal** or **Blocked** result. Conditional design agreement must name its conditions; it is not release or production approval. Missing tenant access can leave a well-prepared design with host validation pending.

Hand Parts 23-28 the same requirement IDs, selected scope and proposed targets. A later scope/identity/schema change must update affected decisions and tests instead of silently invalidating the approved design.

**Expected result:** a versioned design pack with explicit decisions, owners and prerequisites for migration, testing and release.

**Microsoft Learn:** [Well-Architected review framework](https://learn.microsoft.com/en-us/power-platform/well-architected/); [Go-live readiness review](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live).

## Official references for this part

- [Power Platform Well-Architected](https://learn.microsoft.com/en-us/power-platform/well-architected/)
- [Architecture guidance](https://learn.microsoft.com/en-us/power-platform/architecture/)
- [Well-Architected pillars](https://learn.microsoft.com/en-us/power-platform/well-architected/pillars)
- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)
- [Model-driven app overview](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)
- [Event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Environment strategy](https://learn.microsoft.com/en-us/power-platform/alm/environment-strategy-alm)
- [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/)
- [Custom APIs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api)
- [Security roles](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
- [Security pillar](https://learn.microsoft.com/en-us/power-platform/well-architected/security/)
- [Performance Efficiency](https://learn.microsoft.com/en-us/power-platform/well-architected/performance-efficiency/)
- [Service protection](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
- [Dataverse capacity](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage)
- [Reliability](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/)
- [Backup and restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)

**Practice goal:** defend a requirement-led architecture with alternatives, boundaries, permissions, measurable targets and owned risks before migration/release.

**Readiness check:** another reviewer can trace every selected component to a need, find its failure/recovery owner, and distinguish design approval from unperformed environment validation.
