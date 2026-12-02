---
title: 23 - Data migration and data quality
summary: profile and rehearse TRAIN-B01 with exact 10/5/5 source accounting, verified target outcomes, relationship/value checks and a controlled repeat/cutover plan.
type: chapter
level: advanced
updated: "2026-12-01"
draft: false
legacyAnchors:
  start-here-23: start-here
  step-1-inventory-the-source-and-freeze-a-training-manifest: step-1-inventory-the-source-and-freeze-a-training-manifest
  step-2-write-the-mapping-before-opening-an-import-wizard: step-2-write-the-mapping-before-opening-an-import-wizard
  step-3-select-the-tool-and-rehearse-parent-first-loading: step-3-select-the-tool-and-rehearse-parent-first-loading
  step-4-classify-valid-and-held-rows-without-silently-repairing-them: step-4-classify-valid-and-held-rows-without-silently-repairing-them
  step-5-submit-only-the-eligible-batch-and-capture-real-outcomes: step-5-submit-only-the-eligible-batch-and-capture-real-outcomes
  step-6-reconcile-keys-relationships-and-values-not-just-totals: step-6-reconcile-keys-relationships-and-values-not-just-totals
  step-7-rehearse-repeat-and-unknown-outcome-recovery: step-7-rehearse-repeat-and-unknown-outcome-recovery
  step-8-produce-a-cutover-checklist-and-a-gono-go-decision: step-8-produce-a-cutover-checklist-and-a-gono-go-decision
  official-references-for-this-part-23: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Reconcile accepted and rejected migration records
    SOURCE["Source data"] --> MAP["Map and transform"]
    MAP --> IMPORT["Import"]
    IMPORT --> VERIFY["Reconcile"]
    IMPORT --> REJECT["Rejected rows"]
```

**Prerequisites:** Part 22's design review, Parts 09 and 11, approved source data, and an appropriate learning/test target environment.

**Planned topics:**

- **Prepare deliberately:** source profiling, explicit mappings, active keys, relationships and business validation.
- **Account for every row:** separate preflight holds, submissions, accepted/rejected/unknown outcomes and repeat effects.
- **Rehearse cutover:** freezes, approved identities, reconciliation, recovery, sign-off and retained evidence.

## Start here

Migration is a controlled change to data, not just a successful file upload. Use this new synthetic batch independently of Part 09's earlier import exercise. Do not add its counts to that exercise's counts.

Use two small worksheets/files below. Display labels are teaching aliases, not guaranteed target metadata. Reuse reviewed source-key columns where possible; otherwise request approval for the needed schema and mapping. No import, connection, real data export, bulk update, cleanup or production cutover is performed by reading this lesson.

## Step 1 - Inventory the source and freeze a training manifest

Create batch **TRAIN-B01** with a source-system identifier, extract time, file names/digests, row counts, owner and classification. Keep the original unchanged; do transformations in a separately versioned working copy. Agree whether a complete replacement, one-time migration or ongoing synchronization is actually needed.

The parent fixture contains two customers:

```csv
AccountKey,AccountName
C001,Northwind Demo
C002,Contoso Demo
```

The request fixture contains ten source rows, not ten unique valid requests. `Row` identifies the input line; `RequestKey` is the proposed external business identifier.

```csv
Row,RequestKey,AccountKey,Stage,Priority,SourceCreatedAt,ResolutionSummary
M01,MIG-001,C001,New,Normal,2026-11-30T23:30:00Z,
M02,MIG-002,C001,In progress,High,2026-12-01T00:15:00Z,
M03,MIG-003,C002,Resolved,Normal,2026-11-30T10:00:00Z,Training issue resolved
M04,MIG-004,C002,New,High,2026-12-01T08:00:00Z,
M05,MIG-005,C001,Resolved,Normal,2026-11-30T20:00:00Z,Training setup completed
M06,MIG-006,C999,New,Low,2026-12-01T01:00:00Z,
M07,MIG-007,C001,New,Urgent,2026-12-01T02:00:00Z,
M08,MIG-008,C002,Resolved,Normal,2026-12-01T03:00:00Z,
M09,MIG-009,C001,New,Normal,2026-12-01T04:00:00Z,
M10,MIG-009,C001,New,Normal,2026-12-01T05:00:00Z,
```

Use an approved empty batch namespace for the golden exercise, or record the existing key baseline and adjust created/updated expectations. Never delete existing records to force an empty target.

**Expected result:** immutable originals with **two parent rows and ten request rows**, a batch identity, and a known target baseline.

**Microsoft Learn:** [Import/export approaches](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/import-export-data); [Data access privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges).

## Step 2 - Write the mapping before opening an import wizard

Map the source-system plus source key to reviewed alternate-key columns, AccountKey to the actual customer lookup, Stage to the custom Request Stage choice, and Priority to verified Low/Normal/High options. Generate the required title as `Training MIG-001`, and so on. Add the approved training batch marker without overwriting unrelated rows.

Map `SourceCreatedAt` to an approved **Source Created At** timestamp column, not directly to the system Created On field. Record its actual DateTime behavior and the import tool's timezone interpretation; the reporting exercise assumes a verified UTC instant with User Local behavior. Date Only and Time Zone Independent are different contracts.

Record required fields, maximum lengths, trimming/null rules, owners, lookup matching and actual numeric choice values. Never match a customer by a non-unique display name or turn an unknown choice into zero. If current server policy requires a specific resolution operation, agree an authorized historical-data route; do not disable validation to make the fixture import.

**Expected result:** a signed mapping with actual table/column/key/choice/lookup/timezone metadata and no guessed target fields.

**Microsoft Learn:** [Define alternate keys](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records); [Date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field).

## Step 3 - Select the tool and rehearse parent-first loading

For this small exercise, use the approved Excel/CSV import experience supported by the actual table/editor. Read its create/update and key-mapping behavior before running it. Larger recurring transformations may justify dataflows or a reviewed integration tool; tool choice does not remove reconciliation or licensing/identity requirements.

In the correct approved environment/solution, verify table access, create/update/lookup/ownership privileges and key status. Wait for alternate keys to become **Active**; creation is asynchronous and an unsuccessful key is a blocker. Load or match the two parents first and record their actual GUIDs against C001/C002 before loading children.

Keep the execution identity, batch size, dependencies, business rules, plug-ins and flows in the rehearsal plan. Do not select "skip" or bypass options merely to get a green job. A migration tool's "upsert" label must be verified against its actual target matching behavior.

**Expected result:** a justified tool/identity plan and two verified parent mappings, with actual loading still approval-gated.

**Microsoft Learn:** [Excel/CSV import experience](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export); [Import and dataflow choices](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/import-export-data); [Alternate-key definition/status](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity).

## Step 4 - Classify valid and held rows without silently repairing them

Profile all source rows before submission. The training policy holds **every occurrence** of a duplicate RequestKey; it does not arbitrarily keep the first or last copy. Check missing parents, approved choices and the resolved-summary rule independently.

| Rows | Preflight disposition | Reason |
|---|---|---|
| M01-M05 | Eligible: 5 | Unique keys, known parents, approved values and summaries |
| M06 | Held: 1 | C999 has no approved parent mapping |
| M07 | Held: 1 | Urgent is not an approved Priority choice |
| M08 | Held: 1 | Resolved has no meaningful summary |
| M09-M10 | Held: 2 | Both occurrences of MIG-009 are quarantined |

Verify **10 = 5 eligible + 5 held**. Keep row-level reason and owner; held rows were never submitted and are not target import errors. Correcting a held source row creates a new reviewed manifest/version, not a retroactive change to the original accounting.

Duplicate-detection rules and alternate-key uniqueness are different mechanisms. Neither excuses a documented source deduplication policy or validates lookup/business meaning.

**Expected result:** exactly the stated five eligible and five held rows, including both duplicate occurrences and a resolvable issue owner.

**Microsoft Learn:** [Alternate keys](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records); [Duplicate detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean).

## Step 5 - Submit only the eligible batch and capture real outcomes

After approval, map/import the five eligible requests using the reviewed tool. Retain the job/run ID, batch, identity, UTC start/end, target GUID, source key and per-row result. Do not infer success from the file upload finishing.

The golden first load into the empty selected namespace has **5 submitted = 5 accepted + 0 rejected + 0 unknown**. Keep the five preflight holds in a separate ledger. Accepted means the target result was verified, not merely queued.

Use a separate controlled failure rehearsal: an explicit target rejection for MIG-004 would give **5 = 4 accepted + 1 rejected + 0 unknown**. A timeout without a confirmed result instead gives **5 = 4 accepted + 0 rejected + 1 unknown** and blocks completion. These are alternative scenarios, not additional rows in the golden load.

**Expected result:** every submitted row has an accepted, explicit rejected, or unresolved-unknown outcome and sanitized evidence; no partial batch is reported as complete.

**Microsoft Learn:** [Import results and supported mapping](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export); [Upsert behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record).

## Step 6 - Reconcile keys, relationships and values, not just totals

Read back only the permitted TRAIN-B01 rows. Match each accepted source key to exactly one actual GUID. Check the mapped title, stage, priority, summary, customer GUID, batch marker and source timestamp; a total of five can still conceal a missing row plus a duplicate or wrong relationship.

For the golden accepted requests expect **C001: 3**, **C002: 2**, **New: 2**, **In progress: 1**, **Resolved: 2** and **High priority: 2**. Verify that held keys did not appear through this import. Reconcile parents separately: two parent mappings, not seven combined "request" rows.

Have the data owner sign the exceptions report, including actual target rejections and unknowns. Keep permitted target evidence and transformation version with the manifest; do not export unrelated customer records as proof.

**Expected result:** five unique accepted request keys with exact value/relationship/time matches, zero unexplained differences, and five separately accounted preflight holds.

**Microsoft Learn:** [Import/export verification](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export); [Date/time semantics](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field).

## Step 7 - Rehearse repeat and unknown-outcome recovery

Before any repeat, inspect the stored result by the approved key and compare intended values. With an active reviewed key and a tool configured for the intended upsert, repeating the same five golden keys must still leave **five unique requests and zero additional created requests**. Record actual matched/updated behavior; do not assume the tool skipped writes.

Standard-table Upsert can execute Create/Update processing. Stable keys prevent duplicate identity; they do not guarantee that flows, approvals, notifications or external effects execute once. Check those effects using Parts 14 and 19's ledgers/contracts.

For the unknown MIG-004 scenario, establish whether a matching row committed and reconcile it before a permitted retry. A missing/unreadable result is not proof of no commit. Stop/escalate unresolved conflicts; do not change keys, manufacture a new request or blindly replay the whole batch. Observe the actual service's throttling and approved retry budget.

**Expected result:** a repeat/recovery record showing unchanged request cardinality, inspected side effects and explicit handling of unknown/conflicting outcomes.

**Microsoft Learn:** [Standard versus elastic Upsert behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record); [Service-protection limits](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits).

## Step 8 - Produce a cutover checklist and a go/no-go decision

Write a timed checklist: approved source freeze/change capture; package/schema/key readiness; backup/recovery eligibility; parent load; child load; row/value/relationship reconciliation; automation/integration/report checks; business approval; controlled reopening; and hypercare ownership.

Name the person who can stop the run, the last safe checkpoint and the authorized contingency for partial data or already-sent external effects. A solution import does not move this business dataset, and deleting the imported rows is not a universal rollback.

Archive eight items: manifest, original/working files, mapping, key/parent proof, preflight ledger, target outcome ledger, reconciliation/repeat evidence, and signed cutover/recovery decision. Without actual target access, finish the local profiling and mark import/cutover **Not run / Blocked**, not "migration successful."

**Expected result:** a repeatable, approved rehearsal with every source/submitted row accounted for and a truthful cutover decision.

**Microsoft Learn:** [Go-live and cutover readiness](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live); [Backup/restore scope](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments).

## Official references for this part

- [Import/export approach selection](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/import-export-data)
- [Security roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Maker alternate-key configuration](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records)
- [Date/time behavior](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/behavior-format-date-time-field)
- [Excel/CSV import/export](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-import-export)
- [Alternate-key metadata/status](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity)
- [Duplicate detection](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean)
- [Upsert](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record)
- [Service protection](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
- [Prepare to go live](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-to-go-live)
- [Backup/restore](https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments)

**Practice goal:** profile and rehearse TRAIN-B01 with exact 10/5/5 source accounting, verified target outcomes, relationship/value checks and a controlled repeat/cutover plan.

**Readiness check:** distinguish held, rejected and unknown rows; prove key/value/lookup reconciliation and repeat effects; do not substitute a successful job badge for migration acceptance.
