---
title: Flow controls
summary: Choose Condition, Switch, loops, Scope, parallel branches, or Terminate and see what each does to one run.
updated: "2026-12-15"
---

## Choose the control for the job

In the designer use **+ → Add an action**, then search for the control. **Scope** here means a container of actions. It has nothing to do with the **Dataverse trigger Scope**, which filters rows by ownership.

| Item | What it does | Northstar example or caution |
|---|---|---|
| **Condition** | Checks a true/false expression and runs one branch. | Does the re-read request still belong to the current approval attempt? If No, stop without sending. |
| **Switch** | Chooses a case for one exact value; use a **Default** branch for an unmatched value. | Route the connector's `Approve` and `Reject` outcomes. Default goes to review, not approval. |
| **Apply to each** | Runs the inner actions for each item in an array. | Use the `value` array from **List rows** for a bounded overdue batch. Keep it sequential if order matters or iterations share mutable state. |
| **Do until** | Repeats until a condition is met or the configured limits end the loop. | Only poll a service when necessary. Add a pause, set count and timeout limits, then check whether the expected state was reached. |
| **Scope (Control)** | Groups actions and exposes a combined status for run-after logic. | Group the reads and business actions inside **Try**. A scope is not a database transaction and won't roll back a sent message. |
| **Parallel branch** | Runs independent paths without waiting for each other first. | Only use this for actions with no ordering or shared-write dependency. Don't send an “approved” notification in parallel with the update that makes approval official. |
| **Terminate** | Ends the whole run with a configured status. | Use Failed for an unhandled technical failure. Don't mark a normal rejection as a connector failure. |

**Related tools:** **Delay / Delay until** pause a run; don't use endless waiting to replace a scheduled flow with stored state. **Run a Child Flow** calls a reusable flow; keep parent and child in the same solution, define explicit inputs/outputs, and check its connection setup. Neither is another way to set [Dataverse trigger Scope](#/learn/dynamics-365-crm/power-automate-cloud-flows/trigger-settings-and-scope#compare-the-four-dataverse-scopes).

## See a Scope and its properties

Select **+ → Add an action → Control → Scope**. Use **+ inside** the Scope to group actions. Use **+ outside** it to add a separate action or the next Scope. A Scope has no service connection of its own.

```screenshot-callouts
image: ../../images/part14-learn-scope.png
title: See what belongs inside a Scope
caption: Microsoft Learn reference. The outline shows which cards belong to the Scope. The example groups a Dataverse read and a CSV transformation.
labelsExpanded: true
railSide: right
callouts:
  - y: 33
    title: Scope header
    detail: Select the header to work with the container, not a child card.
  - y: 105
    title: Add inside the Scope
    detail: Use one of the plus signs inside the outline to add an action.
  - y: 307
    title: Actions in this Scope
    detail: List rows reads the data. Create CSV table shapes the result.
```

| Scope property or setting | What to set or inspect |
|---|---|
| **Display name** | Use a purpose such as **Try - Process request** or **Catch - Report failure**. A name alone doesn't change when it runs. |
| **Actions inside** | Put work that belongs to the same phase inside the outline. Each connector action keeps its own inputs, connection reference, and supported retry/timeout settings. |
| **Settings → Run after** | Select the **Scope that should run next**, then choose the preceding card and the statuses it must accept. For example, on **Catch**, select **Try** and enable failure/timeout. |
| **Tracking**, where available | Optional key/value metadata. Use a short, non-sensitive marker such as `phase` = `catch`, not row contents or credentials. |
| **Run history → Scope status** | The status is a result, not a setting. Expand the Scope to see the individual actions that succeeded, failed, timed out, or were skipped. |

[See the Catch Settings screen and the labeled Try/Catch/Finally diagram](#/learn/dynamics-365-crm/power-automate-cloud-flows/flow-configuration-playbook#wire-try-catch-and-finally).

## See Condition and Apply to each in the designer

**Condition → Parameters:** Choose a **left value**, an **operator**, and a **right value**. If there are multiple comparisons, use **AND** when all must pass or **OR** when any can pass. On the canvas, put each action in the **True** or **False** branch. This runs *inside* the flow; it isn't a trigger condition.

```screenshot-callouts
image: ../../images/part14-learn-condition.png
title: Read the parts of a Condition
caption: Microsoft Learn reference uses sample Excel values. For Northstar, compare the current attempt ID with the triggering attempt ID instead.
labelsExpanded: true
railSide: right
callouts:
  - y: 150
    title: Parameters tab
    detail: Set the comparison here; use the canvas to fill its branches.
  - y: 291
    title: AND or OR group
    detail: OR allows any match. AND requires every comparison to match.
  - y: 346
    title: One comparison row
    detail: Left value, comparison operator, and right value.
  - y: 462
    title: New item
    detail: Add another comparison only when your decision needs one.
```

**Apply to each → Parameters:** Choose the **array**, such as `value` from **List rows**, under **Select an output from previous steps**. Add the repeatable work **inside** the loop and use the **current item** there. With an empty array, the inner actions run zero times. Keep iterations sequential unless the work is independent and you've tested connector limits.

```screenshot-callouts
image: ../../images/part14-learn-apply-to-each.png
title: Choose the loop input
caption: Microsoft Learn reference shows the empty Apply to each input. For Northstar, choose the List rows value array, not the whole response or one row ID.
labelsExpanded: true
railSide: right
callouts:
  - y: 159
    title: Parameters and Settings
    detail: Choose the array in Parameters. Review loop concurrency in Settings.
  - y: 267
    title: Dynamic content
    detail: Use the lightning icon to find the value array from List rows.
```

## Read the other control settings

```flow-explorer
id: part14-control-settings
title: What to configure on each control
expanded: true
cases:
  - label: Switch - match one value
    steps:
      - { label: 'On: Outcome', detail: Use the approval action's outcome output. }
      - { label: 'Case Equals: Approve or Reject', detail: Set one exact value per case. Use Default for anything unexpected. }
    outcome: One matching case or Default runs.
  - label: Do until - repeat with a limit
    steps:
      - { label: Set the exit condition, detail: For example, stop polling when a job reports Complete. }
      - { label: Set Count and Timeout, detail: Include a delay for polling and check the final state after the loop. }
    outcome: Reaching a limit is not proof the job finished.
  - label: Parallel branch - start independent work
    steps:
      - { label: Split after the shared input, detail: Run independent reads on separate branches. }
      - { label: Join after both branches, detail: Configure the dependency and accepted statuses for the next action. }
    outcome: The reads can overlap without assuming which one finishes first.
  - label: Terminate - stop the run
    steps:
      - { label: 'Status: Failed', detail: Use it for an unhandled technical problem after required cleanup. }
      - { label: Code and Message when offered, detail: Use a short code and safe message without credentials or raw payloads. }
    outcome: The entire run ends, not just the Scope containing this card.
```

The labeled diagrams show the learning example, not additional screenshots from Power Automate.

## Branch on a known result

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Condition and Switch solve different decisions
    accDescr: A Condition checks whether the current attempt can proceed. If no, stop without side effects. If yes, an eventual approval outcome goes through a Switch with Approve, Reject, and Default paths.
    CHECK{"Condition<br/>Current attempt is eligible?"}
    CHECK -->|No| STOP["Stop without side effects"]
    CHECK -->|Yes| RESULT["After the approved claim<br/>Wait for the approval result"]
    RESULT --> CHOICE{"Switch on exact outcome"}
    CHOICE -->|Approve| A["Apply the permitted update<br/>Record Approved"]
    CHOICE -->|Reject| R["Record Rejected"]
    CHOICE -->|Default| U["Report unexpected result<br/>Never approve by default"]
```

**Try it safely:** In a manual no-write flow, accept an **Outcome** text input and add a Switch with `Approve` and `Reject` cases and a Default branch. Use a different **Compose** message in each. Run all three cases manually and inspect which Compose action ran. In the real approval lab, use the connector's exact outcome rather than guessing from email text.

**References:** [Scope controls](https://learn.microsoft.com/en-us/power-automate/scopes) · [Apply to each](https://learn.microsoft.com/en-us/power-automate/apply-to-each) · [Child flows](https://learn.microsoft.com/en-us/power-automate/create-child-flows).
