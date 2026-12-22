---
title: "13 - Azure Logic Apps"
summary: "Orchestrate services with connectors, controlled state, and visible failure paths."
type: chapter
level: beginner
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Configure workflow state, connector identity, retries, and explicit failure paths before connecting a broad CRM trigger."
  commonError: "Letting a successful error notification hide the original failed or uncertain business operation."
  remember: "A designer action label is not evidence that validation, fulfillment, or a destination call actually happened."
sequenceTopics: true
topics:
  - workflow-and-connector-setup
  - managed-identity-and-key-vault
  - scopes-retries-and-observability
---

## What it is

Azure Logic Apps builds workflows from triggers, actions, and control structures. It is useful when orchestration, connectors, and Azure operations are central to an integration.

Power Automate and Logic Apps overlap, but they have different deployment, licensing, hosting, and operational models. Neither is automatically the right choice for every workflow.

## How we use it

### Open the detailed setup guides

| Page | What you will configure or inspect |
| --- | --- |
| [Workflow and connector setup](#/learn/dynamics-365-integrations/logic-apps/workflow-and-connector-setup) | Standard/Consumption, workflow kind, triggers, connector execution location, and a synthetic validator call |
| [Identity and Key Vault](#/learn/dynamics-365-integrations/logic-apps/managed-identity-and-key-vault) | Which identity calls each target, HTTP audience, connector access, secret retrieval, and network checks |
| [Scopes, retries, and support](#/learn/dynamics-365-integrations/logic-apps/scopes-retries-and-observability) | A failure-safe Try/Catch/Finally design, run-after JSON, secure history, and recovery tests |

| Workflow element | Purpose |
| --- | --- |
| Trigger | Starts the workflow on a schedule, request, or supported event |
| Connector action | Calls a supported operation using a configured connection |
| Condition, loop, scope | Controls branching, iteration, and grouped processing |
| Run-after behavior | Routes execution after success, failure, timeout, or skipping |
| Run history | Helps investigate inputs, actions, durations, and outcomes |

Compare Standard and Consumption before designing networking, deployment, connector usage, and cost. Stateful and stateless workflow behavior also differs.

Protect sensitive inputs and outputs, limit concurrency where ordering matters, and define the retry policy for actions that can create side effects.

For B2B document exchange, investigate supported XML, flat-file, EDI, and integration-account capabilities. Those are additional requirements, not default features every simple flow needs.

## Northstar example

### Configure the workflow, not just the happy path

| Area | What to set or verify |
| --- | --- |
| Workflow model | Standard/Consumption, stateful/stateless support, deployment and network requirements |
| Trigger | Request/schedule/event source, caller authentication, schema, filters and concurrency |
| Connection | Effective identity for each connector; managed identity only where that connector/action supports it |
| Control flow | Conditions, loops and scopes with bounded parallelism |
| Error path | Run-after conditions for failed/timed-out/skipped actions, safe error recording, and a final business status |
| Secrets and payloads | Approved secret retrieval/references and sensitive-input/output handling |
| Operations | Run-history retention, alerting, cost per operation/hosting model, and ownership |

An exception scope that sends a notification should not erase the failure by reporting the business process as completed. Validate the business result before updating CRM.

For private resources, verify the selected plan, connector execution location, gateway/VNet support and DNS. A connector icon does not prove that the service can reach an on-premises API.

If custom code is a small part of an otherwise connector-led workflow, call a Function for that step. If almost all processing is code, a Function may be simpler than a large orchestration of HTTP actions.

```integration-diagram
id: logic-app-file-route
title: A workflow controls a file-processing scenario
caption: Run history records action outcomes. Explicit failure scopes must preserve business failures instead of hiding them behind a successful notification.
steps:
  - label: File or request trigger
    detail: Starts an approved workflow
    via: Validates the input
  - label: Logic App scope
    detail: Coordinates controlled steps
    via: Uses connector identity
  - label: Backend operation
    detail: Processes accepted input
    via: Returns business status
  - label: Result and exception log
    detail: Records the real outcome
```

A Logic App receives a supplier file notification, validates the file, calls a processing API, and sends an actionable failure notification. It records a rejected file separately from a temporary API outage.

## Check your understanding

**Question:** Does a green final notification action prove every earlier business operation succeeded?

**Answer:** No. Run-after paths can finish after failures. Define and inspect the actual business outcome, not only the last action's color.

## References

- [Azure Logic Apps overview](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview)
- [Logic Apps error handling](https://learn.microsoft.com/en-us/azure/logic-apps/error-exception-handling)
