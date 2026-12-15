---
title: Flow configuration playbook
summary: Configure connection references for deployment, wire Try/Catch/Finally, and test failure paths without sending an approval or changing data.
updated: "2026-12-15"
---

Use this page when you are about to build or release the Northstar approval flow. First decide **which connection can do the work**. Then decide **what the run should do when that work fails**.

## Set up and verify connection references

| Keep separate | Example |
|---|---|
| **Connector** | Microsoft Dataverse or Office 365 Outlook. |
| **Connection** | The authenticated identity permitted to read the requests or send from the approved mailbox. |
| **Connection reference** | The solution component your flow points to. Map it to the correct connection in each environment. |
| **Environment variable** | Configuration such as a notification mailbox address or SharePoint site URL. Changing the address doesn't change who authenticates. |

1. In your solution, select **New → More → Connection Reference**. Choose the connector, an approved connection, and a meaningful name such as **Northstar Requests - Dataverse**. See the [labeled maker screenshot](#/learn/dynamics-365-crm/power-automate-cloud-flows/connectors-and-connections#configure-and-deploy-a-connection-reference).
2. Open the flow in the same solution. Verify the reference used by the trigger and each connector action. The designer can reuse existing references, including ones from other solutions; don't assume that a working connection is the right dependency. Keep the intended reference in the flow's solution. Reuse it only when the identity, permissions, and maintenance owner should be shared.
3. During import to TEST or production, map each reference to an authenticated **target-environment connection** and set the target environment variables. Verify who is allowed to enable the flow and check whether import can turn it on. Plan the release so it cannot reach live users before checks are complete.
4. Before enabling, verify the target environment, sender, recipient, Dataverse permissions, and data policy with synthetic inputs. A successful import doesn't prove a connection can perform its actions. If the reference points to the right identity but authentication has expired, repair that connection. If it points to the wrong identity, remap the reference. **Check dependent flows before changing a shared reference.**

Use the [connection reference properties table and mapping diagram](#/learn/dynamics-365-crm/power-automate-cloud-flows/connectors-and-connections#configure-and-deploy-a-connection-reference) to check which value belongs in each field.

## Wire Try, Catch, and Finally

Add three **Scope** controls at the **same level** and name them `Try`, `Catch`, and `Finally`. They are ordinary scopes; the names alone don't make them behave like exception handlers. **Run after** on the next card controls what happens.

| Card | Depends on | Select these Run after statuses | What goes inside |
|---|---|---|---|
| **Try** | Normal starting path after the trigger or successful setup | **Is successful**, if there is a setup action before it | Re-read the row, check the attempt, claim eligible work, and record the result. A normal rejection or duplicate no-op is a business outcome, not a technical error. |
| **Catch** | **Try** | **Has failed**, **Has timed out** only | Find the failed action, log a sanitized attempt/run ID and known external ID, and notify the approved owner if needed. |
| **Finally** | **Catch** | **Is successful**, **Has failed**, **Has timed out**, **Is skipped** | Record a run summary or perform necessary cleanup. It runs on the success path because **Catch is skipped** when Try succeeds. |
| **Check final status** (Condition) | **Finally** | **Is successful**, **Has failed**, **Has timed out**, **Is skipped** | For this example, require both Try and the required Finally work to have succeeded. Otherwise use **Terminate → Failed** with a safe message. |

Select the card that should run **next**, then **Settings → Run after** and choose its dependency and statuses. See the [labeled Run after screenshot](#/learn/dynamics-365-crm/power-automate-cloud-flows/reliability-and-best-practices#configure-run-after-for-failure-and-timeout). For this three-scope pattern, **don't terminate inside Catch**. That would end the run before Finally. The shorter Try/Catch example can terminate in Catch because it has no Finally to run.

```screenshot-callouts
image: ../../images/part14-learn-catch-scope.png
title: Inspect the Catch Scope settings
caption: Microsoft Learn reference shows Has failed selected. For the Northstar pattern, also select Has timed out on Catch. The screenshot does not show Finally; use the table above to configure it separately.
labelsExpanded: true
callouts:
  - y: 89
    title: Settings on Catch
    detail: Select the Catch card. You are not editing Try here.
  - y: 146
    title: Run after
    detail: Open Run after on the Scope that should run next.
  - y: 236
    title: Try is the dependency
    detail: The checkboxes test the result of the Try Scope.
  - y: 311
    title: Has timed out
    detail: Select this too for Northstar. The reference leaves it off.
  - y: 372
    title: Has failed
    detail: Select this to run Catch when Try fails.
  - y: 515
    title: Tracked properties
    detail: Optional key and value metadata. Do not add sensitive content.
```

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: How Run after connects Try, Catch, Finally, and the final status
    accDescr: When Try succeeds, Catch is skipped. When Try fails or times out, Catch runs. Finally accepts all four Catch statuses. Then check both Try and Finally before returning success.
    TRY["Try<br/>Do the normal work"] -->|Failed or timed out| CATCH["Catch runs<br/>Log or report the failure"]
    TRY -->|Succeeded| SKIP["Catch is skipped"]
    CATCH -->|Succeeded, failed, or timed out| FINAL["Finally<br/>Record the summary or clean up"]
    SKIP -->|Skipped is enabled| FINAL
    FINAL -->|Check after any listed result| CHECK{"Try and Finally<br/>both succeeded?"}
    CHECK -->|Yes| DONE["Complete normally"]
    CHECK -->|No| FAIL["Terminate: Failed<br/>Keep the technical failure visible"]
```

For the final Condition, use this Boolean expression in the **Expression** editor (not in a trigger condition). It assumes the scopes' internal names are `Try` and `Finally`; verify them if you copied or renamed the cards. Compare the result to the Boolean `true`, not the text `'true'`.

```text
and(equals(actions('Try')?['status'], 'Succeeded'), equals(actions('Finally')?['status'], 'Succeeded'))
```

**Finally is not a guarantee on cancellation.** These settings allow successors to react to the four listed statuses during an executing run. They don't guarantee cleanup if the run is canceled or can no longer continue. For important external work, store enough state to reconcile it later. A Scope isn't a transaction: it cannot undo a sent email or unsend an approval.

## Catch the failure you actually have

| What happened | What to do next |
|---|---|
| **No run started** | Try and Catch never ran. Check the trigger, filters, flow state, connection, and policy first. |
| **Bad input or permission denied** | Don't retry unchanged. Record the issue and fix the input or permission. Don't broaden access just to pass a test. |
| **Temporary read failure or throttling** | On a supported safe action, use a bounded retry policy and backoff. Check the final failure if retries are exhausted. |
| **Create or send times out** | The side effect might already exist. Reconcile using the attempt ID, known external ID, and run evidence before resubmitting. |
| **An approver selects Reject** | Record a normal business rejection. Do not put it in Catch or change it into a technical failure. |
| **Catch or Finally fails** | Open the run and inspect that scope too. Don't assume a notification was delivered or a cleanup write succeeded. Preserve the failed status. |

Open **Run history**, expand the failing scope, and find the first failed action on the affected path. If you automate extraction, `result('Try')` returns results for **top-level actions in that scope**; it is not a recursive list of every nested action. Include identifiers and a brief error category in logs, not credentials or full request/response bodies.

## Test the wiring without sending anything

Create a separate manual practice flow with one **Text** input. In **Try**, use **Compose** with `int(...)` around that input's dynamic token in the Expression editor. In **Catch** and **Finally**, use separate Compose cards with short markers. Add the final Condition and Terminate as shown above. Don't add Dataverse writes, emails, or approvals.

| Test | Expected path in Run history |
|---|---|
| Enter `5` | Try succeeds → Catch is skipped → Finally runs → normal completion. |
| Enter `not-a-number` | Conversion fails in Try → Catch records its marker → Finally runs → final status is Failed. |
| In the practice flow only, also feed the invalid input into an `int(...)` Compose in Catch | Catch fails too → Finally still runs → final status remains Failed. |

Log the expected and observed results before reusing the pattern. In the real approval lab, also test a controlled timeout, a repeated attempt, and an unavailable notification connection. **Don't blindly resubmit a run with external writes.**

**References:** [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference) · [Power Automate Run after and errors](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling) · [Scope controls](https://learn.microsoft.com/en-us/power-automate/scopes) · [Workflow expression functions](https://learn.microsoft.com/en-us/azure/logic-apps/expression-functions-reference).
