---
title: 27 - Operations, monitoring, and support
summary: prepare and independently rehearse an owned incident/recovery runbook, with correlated evidence, safe replay decisions and exact tabletop RTO/RPO calculations.
type: chapter
level: advanced
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-27: start-here
  step-1-assign-service-ownership-and-define-operational-signals: step-1-assign-service-ownership-and-define-operational-signals
  step-2-find-the-right-diagnostics-and-control-their-lifetime: step-2-find-the-right-diagnostics-and-control-their-lifetime
  step-3-correlate-an-incident-without-assuming-all-ids-are-equal: step-3-correlate-an-incident-without-assuming-all-ids-are-equal
  step-4-rehearse-detection-diagnosis-and-safe-remediation: step-4-rehearse-detection-diagnosis-and-safe-remediation
  step-5-review-backup-eligibility-and-the-complete-recovery-scope: step-5-review-backup-eligibility-and-the-complete-recovery-scope
  step-6-calculate-rto-and-rpo-from-explicit-recovery-evidence: step-6-calculate-rto-and-rpo-from-explicit-recovery-evidence
  step-7-schedule-maintenance-and-close-incidents-with-evidence: step-7-schedule-maintenance-and-close-incidents-with-evidence
  step-8-have-a-second-support-person-execute-the-runbook: step-8-have-a-second-support-person-execute-the-runbook
  official-references-for-this-part-27: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Diagnose and recover with approved operational procedures
    MONITOR["Monitor"] --> ALERT["Detect failure"]
    ALERT --> DIAGNOSE["Diagnose"]
    DIAGNOSE --> RECOVER["Approved recovery"]
    RECOVER --> VERIFY["Verify and document"]
```

**Prerequisites:** knowledge of the deployed components, Part 26 delivery evidence, approved diagnostic access, and identified support/admin owners. Actual backup/restore exercises additionally need an eligible approved environment and authorized administrator participation.

**Planned topics:**

- **Observe and diagnose:** correlated runs, traces, outcomes, alerts and sanitized evidence.
- **Recover with authority:** controlled failures, replay safety, backup limitations and measured recovery objectives.
- **Operate continuously:** identity/capacity maintenance, runbooks, escalation and tested support ownership.

## Start here

Support is the ability to detect a problem, explain its impact, act within authority, verify the stored/business result and communicate clearly. It is not leaving verbose tracing on permanently or repeatedly pressing Resubmit.

Start with a locally prepared runbook and tabletop scenarios. Real tracing/auditing changes, outbound failures, replay, connection repair, backup/restore or production actions require their own approval. A local incident worksheet is not evidence that a tenant was recovered.

## Step 1 - Assign service ownership and define operational signals

List each selected app, flow, plug-in/API, integration, report and connection with a business owner, technical support owner, platform/admin owner and escalation contact. Include service hours, severity rules, access request route and communication responsibilities.

For each component choose a meaningful signal: failed/stuck runs, age of pending work, rejected/unknown outcomes, receipt backlog, stale report, denied legitimate work, capacity pressure or connection expiry. A green scheduled job is not enough if expected business output is absent.

As a training alert policy, define **three consecutive failed observations within five minutes** with an owner and deduplication/recovery rule. Review the real workload before applying that policy; repeated notifications must not become an unbounded alert storm.

**Expected result:** an owned service/component register with actionable signals, alert recipients and a clear escalation path.

**Microsoft Learn:** [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/); [Check service health](https://learn.microsoft.com/en-us/power-platform/admin/check-online-service-health).

## Step 2 - Find the right diagnostics and control their lifetime

For flows, inspect the actual run history, trigger/input scope, failed action, retry details and final status under approved access. For selected server code, use the authorized plug-in traces/system jobs and actual correlation/message/type details. Use app diagnostics and approved integration/receiver logs for their own boundaries.

Enable or increase tracing only with an owner, purpose, time window, permitted level and stop/cleanup plan. Check current retention, access and storage; traces are not a permanent archive. Some diagnostic details may be restricted, so blank detail is not proof that no execution occurred.

Dataverse auditing requires appropriate environment/table/column configuration and permissions. It is not automatically a log of every read, every external action or every failed transaction, and is not a backup. Never put tokens, passwords, full connector bodies or unrelated personal data in traces or support exports.

**Expected result:** a diagnostic-access/retention map that distinguishes run history, code tracing, business audit and external evidence.

**Microsoft Learn:** [Cloud-flow failure diagnosis](https://learn.microsoft.com/en-us/power-automate/fix-flow-failures); [Plug-in logging/tracing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing); [Manage Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing).

## Step 3 - Correlate an incident without assuming all IDs are equal

Open an incident record with detection time, earliest known disruption time, affected environment/version, symptom, scope, user/business impact, reporter and severity. Record what still works and what is deliberately paused.

Map request GUID/business key, flow run ID, API correlation/operation ID, integration delivery key and receiver receipt to the same incident where applicable. These are different identifiers; cross-service correlation needs explicit propagation or a mapping, not matching timestamps alone.

Compare expected versus actual persisted state. Distinguish invalid data, access denial, expired/broken connection, throttling, dependency outage and platform service health. State "unknown" when evidence cannot establish whether a write/notification completed.

**Expected result:** one sanitized incident timeline with correlated evidence, an impact statement and a defensible failure classification.

**Microsoft Learn:** [Tracing/correlation evidence](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing); [Service-protection responses](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Platform service health](https://learn.microsoft.com/en-us/power-platform/admin/check-online-service-health).

## Step 4 - Rehearse detection, diagnosis and safe remediation

Choose one authorized synthetic test failure or a clearly labeled tabletop: a test connection is unavailable, an integration dependency rejects work, or a required value fails validation. Record the fault boundary, affected keys, expected alert and strict stop condition before starting.

Exercise the three-in-five-minute alert policy: two consecutive failures are below threshold; the third within the window raises one incident. Use UTC observation times and an inclusive five-minute boundary. A success breaks the sequence and allows rearming; further failures during the same open incident must not create duplicate incidents.

Use the incident evidence to propose the smallest approved correction. Preserve least privilege: do not replace the runtime connection with a broad administrator connection to make an access error disappear. After correction, run a permitted probe and inspect the stored/receiver result.

Do not blindly resubmit a flow or write after a timeout; earlier actions may have committed even if a later action failed. Reconcile approval IDs, request state and receipt/delivery identity before replay under the actual component contract.

**Expected result:** a controlled incident with observed or tabletop-labeled detection, root cause, authorized action, duplicate-effect checks and verification.

**Microsoft Learn:** [Fix cloud-flow failures](https://learn.microsoft.com/en-us/power-automate/fix-flow-failures); [Service limits/retry signals](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Operational guidance](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/).

## Step 5 - Review backup eligibility and the complete recovery scope

With the authorized administrator, record actual environment type, backup availability, retention, valid recovery points, supported destination, capacity, privileges and restore procedure. Trial-type environments do not support the documented system/manual backup path; manual/default and restore-destination restrictions also matter. Do not convert an environment or change licensing for this lesson without approval.

Identify everything outside the recovery operation: external receipt service/data, emails/approvals already sent, source/package repository, separate Power BI artifacts, identities/secrets and components not covered by the documented backup scope. Only solution-contained apps/flows are included in the documented Dataverse environment backup scope for those assets.

Before an authorized restore/replay, agree containment, owner approval, impact on unrelated apps/data, recovery point, external-effect reconciliation and the isolated validation plan. Verify connections/endpoints and automation state before allowing a restored test environment to send real outbound work.

Actual restore duration can exceed a day depending on size/scope. Do not promise Part 22's proposed four-hour objective because a tiny tabletop calculation passes.

**Expected result:** an administrator-reviewed recovery scope/eligibility record, or an explicit unsupported/blocked capability with an alternative decision owner.

**Microsoft Learn:** [Backup/restore support, scope and restrictions](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments); [Reliability planning](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/).

## Step 6 - Calculate RTO and RPO from explicit recovery evidence

Use this **tabletop fixture** to learn the arithmetic:

```json
{
  "exerciseType": "Tabletop",
  "disruptionStartedAt": "2026-12-01T10:00:00Z",
  "lastVerifiedRecoverablePoint": "2026-11-30T18:00:00Z",
  "serviceValidatedAt": "2026-12-01T11:30:00Z",
  "rtoTargetMinutes": 240,
  "rpoTargetMinutes": 1440
}
```

Observed recovery time is disruption start to **validated usable service**, not merely the operator starting a restore: **90 minutes**, within 240. The recoverable-data gap is last verified good recoverable point to disruption: **960 minutes (16 hours)**, within 1,440.

A service validated at 14:01Z instead gives 241 minutes and misses this RTO. A good recoverable point at 09:59Z on the preceding day gives 1,441 minutes and misses this RPO. Equality meets the stated targets. Missing/invalid timestamps make the result unknown, not zero.

For a real rehearsal, prove the data cutoff and restored records, dependencies, permissions, pending work and external effects. Backup job completion time is not automatically the recoverable-data cutoff. Label this fixture **tabletop arithmetic passed** only; actual restore feasibility, authorization and service recovery remain separate evidence.

**Expected result:** exact time/data-gap calculations with inclusive boundaries and a clear distinction between objectives, tabletop results and real verified recovery.

**Microsoft Learn:** [Reliability objectives](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/); [Backup/restore verification limits](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

## Step 7 - Schedule maintenance and close incidents with evidence

Create an owned calendar for connection/identity expiry, owner departure, license/capacity review, service updates, failed/stuck work, report freshness, trace/audit retention, backup/recovery readiness and supported dependency versions. Record approvals for changes; do not turn off validation, auditing or controls as routine cleanup.

For each closed incident retain the symptom/impact, cause, timeline, authorized correction, actual verification, remaining data/effect reconciliation, communications and follow-up action. Separate restoring service from proving no duplicate/lost business work.

Record known limitations and recurrence-prevention actions with owners/dates. A workaround is not automatically a permanent fix, and a platform service-health resolution is not proof that the app's queued work recovered.

**Expected result:** an operational calendar and incident record that another support person can use without reconstructing the original investigation.

**Microsoft Learn:** [Capacity management](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage); [Auditing administration](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing); [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/).

## Step 8 - Have a second support person execute the runbook

Include eight runbook sections: service/owners; access and permissions; healthy signals and alert policy; diagnostic/correlation steps; fault classification; approved remediation/replay limits; recovery/verification/communications; maintenance and escalation.

Ask a second authorized person to identify the affected component/version, locate permitted evidence, explain a failed/unknown outcome, choose the safe escalation/action and reproduce the tabletop or approved test incident without using the maker's credentials.

Record the attempt, gaps, corrected instructions and retest. Mark actual operating/recovery capability Ready only when its required environment tests and owner approvals exist; keep unsupported backups, untested restores and missing diagnostic access visible.

**Expected result:** a tested, owned runbook and truthful support/recovery readiness decision, not an unreviewed document dump.

**Microsoft Learn:** [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/); [Production support readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Backup/restore constraints](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

## Official references for this part

- [Operational Excellence](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/)
- [Service health](https://learn.microsoft.com/en-us/power-platform/admin/check-online-service-health)
- [Cloud-flow failures](https://learn.microsoft.com/en-us/power-automate/fix-flow-failures)
- [Plug-in tracing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing)
- [Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing)
- [Service protection](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
- [Backup/restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)
- [Reliability](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/)
- [Capacity](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage)
- [Go-live/support readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)

**Practice goal:** prepare and independently rehearse an owned incident/recovery runbook, with correlated evidence, safe replay decisions and exact tabletop RTO/RPO calculations.

**Readiness check:** diagnose without leaking data or escalating privilege, identify authorized recovery limits, and distinguish mathematical/tabletop success from a proven recoverable service.
