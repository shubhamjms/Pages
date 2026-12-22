---
title: "Choose and configure the Logic Apps workflow"
summary: "Separate the hosting model, workflow state, trigger, and connector before connecting CRM to a backend."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Choose workflow state and the actual connector execution path before depending on private connectivity or a particular identity."
  commonError: "Assuming every managed connector executes inside a Standard app's VNet or that an HTTP icon always means an inbound request."
  remember: "Validate the limited Function result rather than renaming it to a completed CRM or warehouse business outcome."
---

## What this page builds toward

Northstar wants an orchestrated path from a relevant CRM event to a small validation API, with an explicit failure outcome. The workflow is not automatically a durable warehouse integration merely because a designer shows green actions.

The [next page](#/learn/dynamics-365-integrations/logic-apps/managed-identity-and-key-vault) configures the identity and secret boundary. The [failure-handling page](#/learn/dynamics-365-integrations/logic-apps/scopes-retries-and-observability) supplies a no-external-call exercise before connecting real services.

## Four choices, not one checkbox

| Choice | Consumption | Standard |
| --- | --- | --- |
| Resource model | A Consumption resource normally contains one workflow | A Standard app can contain multiple workflows |
| Execution environment | Multitenant service model | Single-tenant runtime/app model; other deployment options have their own support matrix |
| Workflow kind | Stateful Consumption behavior | Stateful or stateless according to the supported design |
| Configuration/deployment | Workflow resource and managed connections | App settings, workflow files, local tooling, connections and supported application hosting |
| Network planning | Check trigger/connector/service execution paths | Check app VNet/private access **and** whether an action is built-in or a managed connector |
| Cost | Actions/connector usage and applicable charges | Provisioned/runtime capacity plus storage/connector and other applicable charges |

Use the currently documented plan and regional capabilities. "Standard" is not a synonym for "every connector runs privately inside my VNet."

## Know where an action executes

| Surface | Meaning | What to verify |
| --- | --- | --- |
| Trigger | Starts a workflow run | Polling/push/request behavior, filters, permissions, concurrency |
| Built-in action | Runs through the applicable workflow runtime capability | Runtime support, local/private connectivity, authentication options |
| Managed connector | Uses the connector's service/connection infrastructure | Supported auth, connection identity, service reachability and limits |
| Custom connector | Describes an external API for supported consumption | The API still needs hosting, security and an actual network route |
| Child workflow / Function | Delegates a defined responsibility | Input/output contract, source authentication and timeout/failure handling |

**Request** is the callable inbound trigger. A built-in **HTTP action** sends an outbound request. An **HTTP polling trigger** is a different mechanism again. Read the operation type, not just an icon labeled HTTP.

## Create an approved sandbox workflow

1. Select the intended subscription, resource group, region and workflow hosting model. Review charges first.
2. For Standard, configure the required storage/runtime/deployment settings and create an explicitly named workflow such as `TrainingOrderValidation`.
3. Use a stateful workflow for this teaching path so persisted run status can be inspected. This is a choice for the exercise, not a rule that stateless is always wrong.
4. Start with the no-external-call exercise rather than immediately enabling a broad CRM trigger.
5. Add the intended source only after its permissions and filters are understood.

For a Dataverse connector trigger, choose the correct environment/table/event and the connector's supported authentication mode. Do not assume the managed identity option available on HTTP exists for every Dataverse connector operation.

If using a native Dataverse webhook and a Request trigger instead, protect the endpoint and map **execution-context JSON**. That is not the same body as the custom validation API.

```integration-diagram
id: logic-validator-route
title: A workflow delegates a bounded validation step
caption: The Function's response means validation only. The workflow must not rename that result to warehouse acceptance.
steps:
  - label: Relevant CRM event
    detail: Starts an approved workflow
    via: Workflow builds lab input
  - label: Logic App
    detail: Coordinates the chosen steps
    via: Calls the protected API
  - label: Validation Function
    detail: Returns ValidatedOnly
    via: Workflow checks the result
  - label: Training run status
    detail: Records its limited outcome
```

## Define the training API call

Use the existing synthetic contract:

```json
{
  "orderNumber": "TRAINING-1001",
  "customerNumber": "TRAINING-C104",
  "quantity": 2
}
```

The HTTP Function's route is `/api/training/orders/validate`. Its expected result is **HTTP 200**, `outcome = ValidatedOnly`, and `warehouseCalled = false`.

| Check | Why it matters |
| --- | --- |
| Body type and required data | Wrong schema is not fixed by a successful connection |
| HTTP status | An HTTP action returning 400/500 must not become a completed business order |
| Outcome fields | A 200 response with a different or missing contract is not the promised training result |
| Authentication | The caller identity and any required Function key are explicit |
| Retry policy | The validation exercise is harmless, but real writes need a repeat/uncertain-outcome contract |
| Payload/history protection | Do not put credentials in Compose actions or diagnostic messages |

Do not pass the live CRM event body unchanged into this validation endpoint. Build the three synthetic fields for the lab; a production mapper needs its own defined contract and tests.

## What to inspect before enabling a real trigger

- Which identity reads CRM and which identity calls the backend?
- Can a status update retrigger the same flow indefinitely?
- Are split-on, concurrency, pagination and loops creating more runs/calls than expected?
- Is every accepted operation eventually completed, rejected, or explicitly pending?
- Does a successful notification action hide an earlier business failure?

## Check your understanding

**Question:** Does a managed connector always execute from the Standard app's VNet?

**Answer:** No. Verify the selected operation's execution and networking model.

**Question:** Does calling a Function make the surrounding workflow transactional with Dataverse?

**Answer:** No. Each external operation retains its own failure and side-effect boundary.

## References

- [Create a Standard workflow](https://learn.microsoft.com/en-us/azure/logic-apps/create-single-tenant-workflows-azure-portal)
- [Create a Consumption workflow](https://learn.microsoft.com/en-us/azure/logic-apps/quickstart-create-example-consumption-workflow)
- [Single-tenant and multitenant differences](https://learn.microsoft.com/en-us/azure/logic-apps/single-tenant-overview-compare)
- [Trigger and action schema](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-workflow-actions-triggers)
