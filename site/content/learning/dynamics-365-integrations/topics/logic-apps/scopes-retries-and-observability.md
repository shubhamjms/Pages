---
title: "Scopes, retries, and honest workflow results"
summary: "Build and test failure handling without turning a successful notification into a false business success."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Test failed, timed-out, and skipped paths and preserve the original business outcome after Catch and Finally."
  commonError: "Calling a successful Compose or notification action proof that validation, fulfillment, or recovery actually happened."
  remember: "The no-external-call exercise teaches control flow; it does not verify CRM, Azure permissions, or a production backend."
---

## Name the business outcome separately

A workflow action can succeed while the business operation is rejected, pending, or unconfirmed. A Catch scope that sends an email must not hide an earlier failure.

```integration-diagram
id: workflow-outcome-evaluation
title: A final decision uses evidence from the work
caption: This follows the failure branch. Cleanup success does not erase the failed Try scope or prove an order was fulfilled.
steps:
  - label: Try scope
    detail: Attempts the required work
    via: Failure selects Catch
  - label: Catch scope
    detail: Records a safe error category
    via: Finally performs cleanup
  - label: Finally scope
    detail: Does not invent success
    via: Final decision checks Try
  - label: Failed business outcome
    detail: Remains visible to support
```

## Read a real scope screenshot carefully

```screenshot-callouts
image: ../../images/learn-logic-scope.png
title: A scope groups actions
caption: Microsoft Learn's teaching screenshot contains Compose and Delay actions. Their names Validate order, Fulfill order, and Complete order do not implement real validation, fulfillment, or a warehouse call.
learnSource: https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-control-flow-run-steps-group-scopes
labelsExpanded: true
railSide: right
callouts:
  - y: 76
    title: Scope boundary
    detail: Group related actions so their combined status can be evaluated.
  - y: 171
    title: Compose, not validation
    detail: This example action only produces configured text.
  - y: 273
    title: Delay, not fulfillment
    detail: Waiting does not submit or fulfill an order.
  - y: 374
    title: Name versus evidence
    detail: A business-like label does not prove a business result.
```

## Configure run-after explicitly

| Step | Run after | Purpose |
| --- | --- | --- |
| Try | The approved trigger/preconditions | Perform the work |
| Catch | Try **Failed** or **TimedOut** | Classify and record a safe failure |
| Finally | Appropriate completed/skipped states of Try and Catch | Cleanup or bookkeeping, not a success override |
| Final decision | Finally's configured completion states | Preserve a failure if required work or cleanup failed |

`runAfter` dependencies are evaluated together, not as arbitrary alternatives between predecessor actions. A default success-only dependency can silently skip the Catch you intended to run.

Cancellation/abortion can stop processing differently from the four usual `runAfter` statuses. Do not promise that cleanup always runs after the workflow is forcibly stopped.

## No-external-call scope exercise

Before adding CRM, queues, email, or a real API, use this **Standard stateful `workflow.json`** example in an approved training app. It has no connector calls and no secret values. Cloud executions still create run history and can incur charges.

The body is either `{"simulateFailure":false}` or `{"simulateFailure":true}`. A Parse JSON action validates it; the deliberate failure branch parses invalid JSON. No action in this exercise fulfills an order.

```json
{
  "definition": {
    "$schema": "https://schema.management.azure.com/providers/Microsoft.Logic/schemas/2016-06-01/workflowdefinition.json#",
    "contentVersion": "1.0.0.0",
    "parameters": {},
    "triggers": {
      "Training_request": {
        "type": "Request",
        "kind": "Http",
        "inputs": { "schema": {} }
      }
    },
    "actions": {
      "Try": {
        "type": "Scope",
        "actions": {
          "Parse_training_request": {
            "type": "ParseJson",
            "inputs": {
              "content": "@triggerBody()",
              "schema": {
                "type": "object",
                "required": ["simulateFailure"],
                "additionalProperties": false,
                "properties": { "simulateFailure": { "type": "boolean" } }
              }
            },
            "runAfter": {}
          },
          "Choose_training_case": {
            "type": "If",
            "expression": "@equals(body('Parse_training_request')?['simulateFailure'], true)",
            "actions": {
              "Simulate_failure": {
                "type": "ParseJson",
                "inputs": { "content": "not-json", "schema": { "type": "object" } },
                "runAfter": {}
              }
            },
            "else": {
              "actions": {
                "Compose_training_result": {
                  "type": "Compose",
                  "inputs": { "outcome": "SimulatedSuccess", "externalCalls": 0 },
                  "runAfter": {}
                }
              }
            },
            "runAfter": { "Parse_training_request": ["Succeeded"] }
          }
        },
        "runAfter": {}
      },
      "Catch": {
        "type": "Scope",
        "actions": {
          "Record_training_failure": {
            "type": "Compose",
            "inputs": { "category": "TrainingFailure", "externalCalls": 0 },
            "runAfter": {}
          }
        },
        "runAfter": { "Try": ["Failed", "TimedOut"] }
      },
      "Finally": {
        "type": "Scope",
        "actions": {
          "Record_training_cleanup": {
            "type": "Compose",
            "inputs": { "cleanup": "TrainingOnly" },
            "runAfter": {}
          }
        },
        "runAfter": {
          "Try": ["Succeeded", "Failed", "Skipped", "TimedOut"],
          "Catch": ["Succeeded", "Failed", "Skipped", "TimedOut"]
        }
      },
      "Evaluate_training_outcome": {
        "type": "If",
        "expression": "@and(equals(actions('Try')?['status'], 'Succeeded'), equals(actions('Finally')?['status'], 'Succeeded'))",
        "actions": {
          "Finish_training_success": {
            "type": "Terminate",
            "inputs": { "runStatus": "Succeeded" },
            "runAfter": {}
          }
        },
        "else": {
          "actions": {
            "Finish_training_failure": {
              "type": "Terminate",
              "inputs": {
                "runStatus": "Failed",
                "runError": { "code": "TrainingFailure", "message": "Review run history. No external service was called." }
              },
              "runAfter": {}
            }
          }
        },
        "runAfter": { "Finally": ["Succeeded", "Failed", "Skipped", "TimedOut"] }
      }
    },
    "outputs": {}
  },
  "kind": "Stateful"
}
```

This is a workflow file, **not an ARM deployment template**. For a Consumption designer's definition, use the inner definition in the appropriate editor rather than assuming the Standard wrapper is accepted unchanged.

The example has no Response action: an inbound request's acceptance is not its final simulated outcome. Inspect **run history and final run status**. Protect any Request callback URL according to the selected inbound authentication model; do not publish its signature.

## Make retries safe before enabling them

Current guidance lets supported actions retry selected timeouts, 429s and server failures. Defaults can differ by operation; inspect the actual action.

| Failure | Response |
| --- | --- |
| Invalid contract / permanent rejection | Correct or reject explicitly; do not loop forever |
| Temporary read failure | Bounded retry/backoff according to the service guidance |
| Uncertain write outcome | Resolve the existing operation using its idempotency/outcome contract before repeating |
| Permission failure | Fix the actual identity/role configuration rather than masking it with retries |
| Throttling | Honor applicable retry guidance and reduce unsafe concurrency |

Coordinate workflow action retries, SDK retries, source-trigger redelivery, and manual resubmission. Otherwise one business operation can generate many attempts.

## Observe without leaking data

- Use safe operation/correlation identifiers, action names, durations, outcome categories, and dependency statuses.
- Secure sensitive action inputs/outputs and their downstream consumers.
- Do not include keys, bearer tokens, callback signatures, or complete customer documents in failure notifications.
- Alert on failed runs, skipped essential actions, stale pending work, backlog, and missing business results.
- Resubmit a production run only after checking whether earlier external actions already succeeded.

## Check your understanding

**Question:** The Catch and Finally scopes succeeded. Must the original business operation be marked completed?

**Answer:** No. Preserve the failed or uncertain business result.

**Question:** Does a successful no-call scope exercise verify backend permissions?

**Answer:** No. It verifies workflow control-flow behavior only; real connection tests are separate.

## References

- [Scope actions and scope status](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-control-flow-run-steps-group-scopes)
- [Error handling and retry policies](https://learn.microsoft.com/en-us/azure/logic-apps/error-exception-handling)
- [Workflow definition structure](https://learn.microsoft.com/en-us/azure/logic-apps/workflow-definition-language-schema)
- [Trigger and action reference](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-workflow-actions-triggers)
