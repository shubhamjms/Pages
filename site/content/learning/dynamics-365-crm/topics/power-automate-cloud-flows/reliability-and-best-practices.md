---
title: Reliability and best practices
summary: Prevent self-triggering loops and duplicate work, handle failure and timeout, and verify the result before rollout.
updated: "2026-12-15"
---

## Use these defaults for new flows

| Design habit | What to do | Northstar example |
|---|---|---|
| **Start narrowly** | Filter on the trigger or source where possible. Re-read critical state when the run acts on it. | Listen for Approval State updates and filter for Requested, then verify the current attempt. |
| **Make repeated work safe** | Give one business attempt one durable key. Check who can claim it before sending or creating anything. | Two updates for `SR-014-A1` are one attempt. Don't assign a new key in each trigger run. |
| **Keep actions small and named** | Name controls and cards after their purpose and leave enough context for the next maker. | `Read current request`, `Check current attempt`, `Store approval ID`. |
| **Use approved identities and configuration** | Build in a solution, map connection references, use environment-specific settings, and keep credentials out of expressions and test data. | Test and production use separate permitted recipients and mapped connections. |
| **Measure before tuning** | Read run history, query fewer rows, and check connector throttling and current limits before adding parallelism or retries. | A slow approval wait shouldn't serialize every request in a shared queue by default. |
| **Monitor what actually happened** | Record a sanitized run ID, business row ID, attempt ID, failure category, and any known external ID. | A green run isn't proof that the expected approval or row update exists. |

## Prevent loops and duplicate side effects

Do not watch every column when only one business event matters. A flow that updates its own trigger row can trigger itself. Keep unrelated bookkeeping columns out of **Select columns**; make its state writes ineligible for the Requested filter; and re-read the current state before it creates an approval. Avoid resetting Processing to Requested automatically after an error.

Seeing the same field/value twice doesn't prove that there were two submissions. In the approval lab, one authorized submit creates a stable **Approval Attempt ID**, the flow checks/claims it, and the returned **Approval ID** is stored before waiting. **Filtering, concurrency of one, and a plain read-then-write each have limits.** Concurrency settings apply to that flow only. With competing workers, use an approved atomic or uniquely keyed claim design and explicitly test how an uncertain result is recovered.

## Configure Run after for failure and timeout

1. Put the normal guarded work in a **Try** scope. Add a separate **Catch** scope.
2. Select **Catch → Settings → Run after**, choose **Try**, and select **Has failed** and **Has timed out** for this case. The classic designer may call this **Configure run after**. Use **Is skipped** only for an intentionally designed bypass or cleanup path; a skipped action isn't automatically an error.
3. In Catch, log the attempt and any known external ID, notify the approved owner if appropriate, and preserve the failed result, for example with **Terminate → Failed** after reporting. If reporting itself fails, leave evidence in Run history. A normal user rejection stays on the business outcome path.

```screenshot-callouts
image: ../../images/part14-learn-run-after.png
title: Choose what the next action runs after
caption: Microsoft Learn reference shows Send an email depending on List rows. In the Northstar pattern, configure Catch to depend on Try instead.
labelsExpanded: true
callouts:
  - y: 130
    title: Settings tab
    detail: Select the action or scope that should run next.
  - y: 292
    title: Prior action or scope
    detail: Select the dependency whose result you want to check.
  - y: 385
    title: Timeout and skipped
    detail: Enable each status only when it matches your handling plan.
  - y: 462
    title: Has failed
    detail: This sends the next action down the failure path.
```

```flow-explorer
id: part14-recovery-paths
title: What to do with each result
expanded: true
cases:
  - label: Request is rejected normally
    steps:
      - { label: Read the approval outcome, detail: The connector returns Reject. }
      - { label: Record business outcome, detail: Mark the attempt Rejected and do not assign the request. }
    outcome: Rejection is a valid decision, not a failed connector call.
  - label: Read fails temporarily
    steps:
      - { label: Check the error, detail: A temporary service or throttle error may clear. }
      - { label: Use bounded retries, detail: Retry a safe read where allowed, then report if it still fails. }
    outcome: Retry the read, not the entire approval submission.
  - label: Approval creation result is uncertain
    steps:
      - { label: Preserve the attempt ID, detail: The service may have created the approval before the response failed. }
      - { label: Reconcile before replay, detail: Check run history and the approval record with the authorized owner. }
    outcome: Do not automatically send a second approval.
```

**Retry policy** handles temporary problems on supported actions. Prefer bounded backoff for safe operations, and review the default on actions that create external work. A timeout isn't proof that nothing happened. Timing out **Wait for an approval** doesn't prove the approval was canceled; reconcile the stored approval ID before starting another.

## Run the release checks

- In the approved environment only, test **valid**, **invalid**, **duplicate**, **parallel**, **denied**, and **timeout** cases with synthetic rows and test recipients. On triggers, test both a row in scope and one out of scope.
- Confirm the actual row, approval, or message outcome along with the run status. Validate the test connection mapping and data policy; inspect what runs after failures. Don't put full payloads or credentials in notifications or logs.
- Record who owns the flow and its connections, how to stop new work, and how to handle already-running instances and pending approvals separately. Do not blindly resubmit runs with side effects.

For the full [Try/Catch/Finally configuration](#/learn/dynamics-365-crm/power-automate-cloud-flows/flow-configuration-playbook#wire-try-catch-and-finally), including a no-write failure test, continue to the playbook. Then apply the checks to [the Northstar approval lab](#/learn/dynamics-365-crm/power-automate-cloud-flows#step-1-define-the-event-outcome-and-flow-type).

**References:** [Run after and retry guidance](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling) · [Flow limits and configuration](https://learn.microsoft.com/en-us/power-automate/limits-and-config) · [Approval actions and outcomes](https://learn.microsoft.com/en-us/connectors/approvals/).
