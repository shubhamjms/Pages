---
title: 14 - Power Automate cloud flows
summary: Learn common cloud flow triggers, controls, data actions, and connectors, then apply reliable design habits to a Service Request approval.
type: chapter
level: beginner
updated: "2026-12-15"
draft: false
topics:
  - cloud-flow-basics
  - trigger-settings-and-scope
  - flow-controls
  - data-actions-and-expressions
  - connectors-and-connections
  - reliability-and-best-practices
  - flow-configuration-playbook
sequenceTopics: true
legacyAnchors:
  start-here-14: start-here
  step-1-define-the-event-outcome-and-flow-type: step-1-define-the-event-outcome-and-flow-type
  step-2-prepare-controlled-state-and-stable-attempt-identity: step-2-prepare-controlled-state-and-stable-attempt-identity
  step-3-create-a-solution-aware-flow-with-approved-connections: step-3-create-a-solution-aware-flow-with-approved-connections
  step-4-filter-re-read-and-claim-before-creating-side-effects: step-4-filter-re-read-and-claim-before-creating-side-effects
  step-5-create-track-and-wait-for-the-approval: step-5-create-track-and-wait-for-the-approval
  step-6-design-failure-timeout-and-recovery-paths-explicitly: step-6-design-failure-timeout-and-recovery-paths-explicitly
  step-7-test-outcomes-repeats-and-failures-on-approved-fixtures: step-7-test-outcomes-repeats-and-failures-on-approved-fixtures
  step-8-complete-the-eight-item-automation-evidence-pack: step-8-complete-the-eight-item-automation-evidence-pack
  official-references-for-this-part-14: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: From a request event to a tracked outcome
    accDescr: A Dataverse trigger starts a run for an eligible event. The flow re-reads the request, checks and claims the attempt, then tracks the approval and records the correct result.
    TRIGGER["Dataverse trigger<br/>Approval requested"] --> CHECK["Read current row<br/>Check and claim attempt"]
    CHECK -->|Stale or duplicate| SKIP["Stop without sending"]
    CHECK -->|Eligible claim| ACTION["Create approval<br/>Store ID, then wait"]
    ACTION --> OUTCOME["Approve or Reject<br/>Record business result"]
    ACTION --> FAILURE["Failure or timeout<br/>Investigate and recover"]
```

**Prerequisites:** Parts 08-11, agreed automation requirements, approved connections, and appropriate Power Automate access. Part 13 is needed only when the flow depends on process-stage data.

**Read in order:**

1. [Cloud flow basics](#/learn/dynamics-365-crm/power-automate-cloud-flows/cloud-flow-basics) — Choose what starts the flow and build a safe first run.
2. [Trigger settings and Dataverse scope](#/learn/dynamics-365-crm/power-automate-cloud-flows/trigger-settings-and-scope) — Configure Change type, Table, Scope, Select columns, Filter rows, and trigger conditions.
3. [Flow controls](#/learn/dynamics-365-crm/power-automate-cloud-flows/flow-controls) — Decide, repeat, group, run in parallel, or stop.
4. [Data actions and expressions](#/learn/dynamics-365-crm/power-automate-cloud-flows/data-actions-and-expressions) — Read one row or list many, filter and reshape arrays, and handle missing values.
5. [Connectors and connections](#/learn/dynamics-365-crm/power-automate-cloud-flows/connectors-and-connections) — Choose common connectors and manage who their actions run as.
6. [Reliability and best practices](#/learn/dynamics-365-crm/power-automate-cloud-flows/reliability-and-best-practices) — Prevent loops and duplicate work, handle failures, and test before enabling.
7. [Flow configuration playbook](#/learn/dynamics-365-crm/power-automate-cloud-flows/flow-configuration-playbook) — Map connection references by environment, wire Try/Catch/Finally, and test the failure path without writes.

Then return to the [Northstar approval walkthrough](#/learn/dynamics-365-crm/power-automate-cloud-flows#step-1-define-the-event-outcome-and-flow-type) below to put the pieces together.

**Visual references:** [Scope and control cards](#/learn/dynamics-365-crm/power-automate-cloud-flows/flow-controls#see-a-scope-and-its-properties) · [Connection reference fields](#/learn/dynamics-365-crm/power-automate-cloud-flows/connectors-and-connections#configure-and-deploy-a-connection-reference) · [Catch Settings and Run after](#/learn/dynamics-365-crm/power-automate-cloud-flows/flow-configuration-playbook#wire-try-catch-and-finally).

## Start here

A cloud flow starts with a **trigger**, then runs **actions**. A **control** decides what runs next; a **connector** provides access to a service such as Dataverse, Outlook, or Teams. Here, an approved request can start a tracked approval. The cloud flow doesn't guide a user through stages like Part 13's business process flow, and it cannot block the original Dataverse save like a synchronous validator.

Connections, flow activation, data changes, assignment, and approval notifications need explicit approval and test recipients. Saving a connected automated flow can make it runnable; prepare the guard conditions and isolated synthetic fixture before saving/enabling side effects.

## Step 1 - Define the event, outcome, and flow type

| Flow type | Typical event | Example consideration |
|---|---|---|
| Automated | A supported system/data event | A request becomes eligible for approval |
| Instant | An approved manual/app invocation | Validate supplied input and caller/connection behavior |
| Scheduled | A defined time/recurrence | Review a bounded set of eligible work |

Choose an automated row-modified example only when it fits. Agree what triggers approval, who may request it, who can approve, the allowed assignee, and which states represent approval, rejection, failure, and timeout.

Approval does not automatically resolve the business request or grant data permissions. A notification alone is not a completed operation.

**Expected result:** a defined input event, approved outcome/actions, and justified flow type.

**Microsoft Learn:** [Cloud flow types](https://learn.microsoft.com/en-us/power-automate/flow-types); [Approval workflow concepts](https://learn.microsoft.com/en-us/power-automate/modern-approvals).

## Step 2 - Prepare controlled state and stable attempt identity

Reuse suitable actual fields, or obtain approval for the following learning controls:

| Control | Example type/purpose | Ownership/validation requirement |
|---|---|---|
| Approval State | Single Choice: Draft, Requested, Processing, Approved, Rejected, Failed, Timed Out | Define and protect allowed state transitions |
| Approval Attempt ID | Text identifying one authorized submission | Stable for repeated events; a new authorized attempt uses a new ID |
| Processing Attempt ID | Text tracking the attempt already claimed | Workflow-controlled; do not expose arbitrary resets |
| Approval ID | Text storing the connector-returned approval identifier | Enables correlation and approved recovery |
| Approval Comments | Relevant decision information | Synthetic/permitted content only |

A sample attempt label such as `LEARN-001-A1` is not a Dataverse record GUID. Do not generate a different attempt ID for every duplicate trigger or reuse an old ID to bypass processing controls.

Agree the trusted submission mechanism and protect workflow-owned values. Filters and an app button do not authorize arbitrary state updates. If state ownership or competing writers cannot be controlled, use a reviewed durable atomic-claim/idempotency design before claiming reliability.

**Expected result:** actual state/identity definitions and authorization assumptions that distinguish a new request from a repeated event.

**Microsoft Learn:** [Column types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields); [Dataverse trigger behavior](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger); [Trigger/concurrency design](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers).

## Step 3 - Create a solution-aware flow with approved connections

1. Open the Part 08 project solution in the supported Power Automate solution experience.
2. Select **New > Automation > Cloud flow > Automated**.
3. Name the flow meaningfully and select the supported Dataverse row-change trigger.
4. Review each connector, connection reference, owner/run identity, data permission, entitlement, and environment policy.
5. Obtain activation/notification approval before saving/enabling the completed guarded flow.

Dataverse trigger registration has Callback Registration permissions distinct from deleting business requests. Have the administrator verify the documented minimum registration/data privileges, not grant broad business-record Delete access.

A connection reference points to a connection; it is not an exported password or proof the target environment has consent. Dataverse Run As/impersonation has specific requirements; do not enable delegation casually or assume actions always run as the person who changed the row.

**Expected result:** a solution-contained flow definition and reviewed identities/references, with missing consent/permissions explicitly Blocked.

**Microsoft Learn:** [Create a solution-aware flow](https://learn.microsoft.com/en-us/power-automate/create-flow-solution); [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference); [Dataverse registration and Run As](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger).

## Step 4 - Filter, re-read, and claim before creating side effects

For the bounded example, configure **Modified**, the actual request table, and the narrowest approved scope. Use actual scalar logical column names in Select columns; lookup columns are not supported by that filter.

Configure eligibility using the stored field types/values, not English Choice labels pasted into an OData expression. Select columns is not a "value changed" guarantee: repeated updates containing the same value can still cause events.

Before approval creation:

1. Re-read the current row by its actual identifier.
2. Confirm authorized Requested state, nonblank attempt ID, and a match between current and triggering attempt.
3. Skip stale/ineligible/already-claimed attempts explicitly; do not label them newly approved.
4. Persist Processing state and the current Processing Attempt ID before external notifications.

For a small single-owner learning flow, reviewed trigger concurrency of one plus a fresh-state check can serialize its own runs. This serializes the whole flow, including approval waits, and is not a production-throughput or cross-flow exactly-once guarantee.

Multiple active workers, external resets, or uncertain write outcomes require a durable atomic claim/recovery strategy. Do not claim filtering or a plain read-then-write alone solves those races.

**Expected result:** no side effect before eligibility/claim checks, explicit duplicate/stale handling, and understood concurrency assumptions.

**Microsoft Learn:** [Scalar filters and repeated Dataverse updates](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger); [Concurrency/trigger optimization](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers); [Flow limits](https://learn.microsoft.com/en-us/power-automate/limits-and-config).

## Step 5 - Create, track, and wait for the approval

Use the documented **Create an approval** action, persist its returned Approval ID, then **Wait for an approval** with that identifier. This separates creation from waiting so the approved recovery procedure can identify pending work.

For this learning example, configure one approved test manager, a supported approve/reject type, and permitted details. Map the actual case-sensitive connector result; multi-approver/custom-response designs need separate response/array semantics:

| Result | Business handling |
|---|---|
| `Approve` | Set Approved after any required allowed assignment/update succeeds and is verified |
| `Reject` | Record Rejected and the relevant decision information; do not treat it as technical failure |
| Unexpected response | Stop/report for review; never default to approval |
| Still waiting | Remain Processing with correlated approval identity; not a completed business outcome |

Use a validated configured assignee, not arbitrary user-supplied ownership or role data. Assignment is a separate authorized operation and does not grant a security role.

If approval creation or its identifier write has an uncertain outcome, investigate existing approvals/run evidence before retrying creation. A failed response is not proof no approval was sent.

**Expected result:** one correlated approval for the eligible attempt and explicit verified approval/rejection handling, without duplicate creation or automatic privilege/business-resolution claims.

**Microsoft Learn:** [Create/Wait actions and exact outcomes](https://learn.microsoft.com/en-us/connectors/approvals/); [Approval workflow guidance](https://learn.microsoft.com/en-us/power-automate/modern-approvals); [Update a Dataverse row](https://learn.microsoft.com/en-us/power-automate/dataverse/update).

## Step 6 - Design failure, timeout, and recovery paths explicitly

| Handling area | Design |
|---|---|
| Try | Guarded reads/claims, approval actions, and verified business updates |
| Catch / Run after | Handle actual failures/timeouts, capture sanitized run/attempt/error information, and notify the approved owner |
| Final outcome | Technical failure remains failed, such as a supported Terminate - Failed outcome; do not return business success after failed work |

Attempt a Failed/Timed Out state update only where safe; if that write or notification fails, preserve the failure in run history/monitoring rather than inventing a saved state.

Use approved wait timeouts within current run/connector limits. Timing out the wait does not automatically prove the separate approval request was canceled; resolve outstanding approval IDs through the authorized recovery procedure.

Retries are appropriate only for safe/idempotent operations with known outcomes. Do not blindly retry approval creation, assignment, non-idempotent external actions, or reset Processing to Requested on every error.

**Expected result:** observable technical failures and timeout ownership, with bounded safe retries and recovery that does not duplicate or conceal work.

**Microsoft Learn:** [Run after, errors and retries](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling); [Run/wait limits](https://learn.microsoft.com/en-us/power-automate/limits-and-config); [Approval action behavior](https://learn.microsoft.com/en-us/connectors/approvals/).

## Step 7 - Test outcomes, repeats, and failures on approved fixtures

| Test | Required observation |
|---|---|
| New valid attempt approved | One correlated approval and verified permitted final update/assignment |
| New valid attempt rejected | Rejected business outcome, no unintended approval/assignment |
| Missing connection/input/permission | Explicit blocked/failed work, not a fake success |
| Wait timeout | Timed-out handling and identified outstanding-approval recovery |
| Unrelated row update | No unintended approval side effect |
| Repeated update for the same attempt | No duplicate approval/notification work |
| Two queued/concurrent events for one attempt | Claim/state assumptions tested, not inferred from run count |
| Recovery after an uncertain external result | Existing approval checked before any new creation |
| Explicit new approved attempt | New stable identity and correct handling without replaying stale work |

Verify approval records, saved values/owner, run IDs, attempt IDs, and failure evidence—not just a green flow-run icon. Built-in request and final-outcome messages are different from unintended duplicate requests.

Saving/enabling/testing can send real messages or mutate data. If approved recipients or isolation are unavailable, keep the tests explicitly unperformed/Blocked.

**Expected result:** verified success/rejection/failure/repeat behavior within the stated assumptions, with no unexplained loops or duplicate side effects.

**Microsoft Learn:** [Approval testing](https://learn.microsoft.com/en-us/power-automate/modern-approvals); [Trigger/repeat behavior](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger); [Failure evidence](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling).

## Step 8 - Complete the eight-item automation evidence pack

1. Approved business event, flow type, outcomes, recipients, and allowed mutations.
2. Actual control fields, stable attempt identity, trusted submission/state ownership.
3. Solution/flow name, connection references, owner/Run As, licenses/policies and privileges.
4. Trigger scope/scalar filters, fresh-state/claim logic, and concurrency/atomicity assumptions.
5. Approval ID correlation, exact outcome branches and verified allowed final updates.
6. Failure/timeout/retry/recovery design and actual observed evidence.
7. Normal, rejection, unrelated, repeat, race, timeout, and uncertain-outcome tests.
8. Run/attempt records, remaining gaps/owners, and Ready or Blocked status.

**Expected result:** an explained and tested learning automation, without undocumented activation, unsafe retries, guessed identities, or unverified exactly-once claims.

**Microsoft Learn:** [Solution-aware flow creation](https://learn.microsoft.com/en-us/power-automate/create-flow-solution); [Reliable error handling](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling); [Trigger design](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers).

## Official references for this part

- [Flow types](https://learn.microsoft.com/en-us/power-automate/flow-types)
- [Solution-aware flows](https://learn.microsoft.com/en-us/power-automate/create-flow-solution)
- [Dataverse triggers, scalar filters, registration and Run As](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger)
- [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference)
- [Trigger and concurrency optimization](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers)
- [Approval workflow](https://learn.microsoft.com/en-us/power-automate/modern-approvals)
- [Approvals connector actions](https://learn.microsoft.com/en-us/connectors/approvals/)
- [Dataverse updates](https://learn.microsoft.com/en-us/power-automate/dataverse/update)
- [Error handling and retries](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling)
- [Flow limits](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Column types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields)

**Practice goal:** implement/test the approved request approval and permitted assignment workflow, then complete the eight evidence items with explicit identity, repeat, failure and recovery checks.

**Readiness check:** verify approval/rejection, saved updates, permissions, failures/timeouts and repeated events under documented concurrency/claim assumptions. Do not assume filters, retrying everything, green run history, or approval messages prove safe completed work.
