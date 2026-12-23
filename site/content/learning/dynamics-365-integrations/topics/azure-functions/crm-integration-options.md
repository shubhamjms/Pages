---
title: "All main CRM-to-Function integration routes"
summary: "Choose HTTP, brokered events, orchestration, scheduled reads, or outbound Dataverse calls without confusing their contracts."
updated: "2026-12-23"
learningNotes:
  bestPractice: "Name the actual source schema and caller identity before writing the handler or choosing its response."
  commonError: "Treating a native execution-context payload as the synthetic TrainingOrder JSON used by the validation exercise."
  remember: "A direct webhook, brokered event, workflow call, scheduled pull, and outbound Dataverse request have different contracts."
---

## Start with direction and the actual payload

An Azure Function is code hosting. Dynamics 365 does not automatically know its URL, identity, input format, or retry behavior.

| Route | How it starts | What reaches the Function | Important distinction |
| --- | --- | --- | --- |
| **Dataverse webhook -> HTTP Function** | Register the URL and an event step | Dataverse execution-context JSON | Not automatically your custom order JSON |
| **Dataverse Azure endpoint -> Service Bus -> Function** | Configure resource, endpoint and asynchronous step | Posted execution context in a broker message | Map it into the external business contract |
| **Power Automate / Logic Apps -> HTTP Function** | A trigger starts a workflow that calls the API | The body explicitly constructed by that workflow | Connection/caller identity and retry policy are separate decisions |
| **Client/backend -> APIM -> Function** | An authorized caller invokes your published API | Your versioned API contract | Avoid secrets in form JavaScript or browser code; enforce backend access too |
| **Timer Function -> Dataverse** | A schedule starts a pull/reconciliation run | Code retrieves changes through a supported API | Needs checkpoints, paging, limits, and a reset strategy |
| **Event Grid/Event Hubs/Blob -> Function -> CRM** | A supported external source triggers work | That source's schema | Use the matching extension and verify its guarantees |
| **Function -> Dataverse** | Any approved trigger starts a read or operation | Your code makes an authenticated request | Token audience, application user and Dataverse roles still apply |
| **Function -> Durable workflow** | A starter schedules an orchestration | An explicitly designed orchestration input | Persisted workflow coordination does not make an ERP call exactly once |

## Choose the actual PRT command

```screenshot-callouts
image: ../../../plugin-registration-tool/images/prt-webhook-menu.png
title: Real PRT menu, two routes
caption: Unchanged Microsoft Learn menu reused from the Plug-in Registration Tool course. There is no Register New Azure Function command. Register the HTTP URL as a Web Hook, or register the queue consumed by a Service Bus-triggered Function.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook
labelsExpanded: true
callouts:
  - y: 332
    title: Brokered route
    detail: Service Endpoint registers the queue; the Function listens separately.
  - y: 371
    title: Direct HTTP route
    detail: Web Hook registers the HTTP Function's protected URL.
```

The existing registration learning has the full [HTTP Function procedure](#/learn/plugin-registration-tool/endpoint-function-http) and [queue-triggered Function procedure](#/learn/plugin-registration-tool/endpoint-function-listener). Reuse those field instructions rather than inventing a Function designation in the service-endpoint dialog.

## Route A: HTTP delivery

```integration-diagram
id: function-http-route
title: A webhook can enter an HTTP-triggered function
caption: The native webhook uses its documented authentication options and execution-context payload. Add mapping before treating it as an external order.
steps:
  - label: Dataverse webhook
    detail: Has a configured event step
    via: POSTs execution context
  - label: HTTP Function
    detail: Checks auth and the contract
    via: Durably accepts long work
  - label: Work queue
    detail: Supports deferred processing
```

![Original Azure-style training illustration of CaptureCrmContext, its protected POST route, and the URL/key split used by PRT WebhookKey.](../../images/training-function-http.svg)

*Original training illustration, not a live portal screenshot. It shows the complete capstone receiver `CaptureCrmContext`, not the validation-only HTTP sample. The app name is fictional and the key is hidden.*

| Label | Use in this lab | Simple reason |
| --- | --- | --- |
| **1 - Receiver** | `CaptureCrmContext`, `POST /api/capstone/context` | Accepts native context, unlike the small validator |
| **2 - URL** | Endpoint without `?code=` | WebhookKey adds the query value |
| **3 - Key** | Function-scoped WebhookKey, value only | Protect this endpoint; never use `_master` |
| **4 - Body** | Native execution-context JSON | Target/images must be decoded before business mapping |

An approved **HttpHeader** carrying `x-functions-key` is another supported option. Keep secrets out of logs. Native webhook registration does not obtain an arbitrary Entra token.

Persist deferred work before acknowledging it. HTTP needs a reachable receiver; Service Bus can retain accepted work while its consumer is unavailable.

**More detail:** [Microsoft Learn: webhook authentication](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook), [Function keys](https://learn.microsoft.com/en-us/azure/azure-functions/function-keys-how-to).

## Route B: durable brokered delivery

```integration-diagram
id: function-broker-route
title: The queue decouples CRM delivery from processing
caption: Native endpoint data is not automatically a warehouse document. A lock may expire and a message may be delivered again.
steps:
  - label: Dataverse async service
    detail: Posts configured event data
    via: Uses the Azure endpoint
  - label: Service Bus queue
    detail: Retains accepted context
    via: Service Bus trigger runs
  - label: Function consumer
    detail: Maps and handles the work
    via: Records the real result
  - label: Integration status
    detail: Supports retries and support
```

Configure producer and consumer permissions separately. Native Dataverse Azure endpoint authorization settings are not automatically the same as the Function trigger's identity-based connection.

In the full capstone, **both ingress choices still use the dispatch queue and operation store** after capture. Choosing HTTP does not turn this implementation into a brokerless synchronous warehouse API. The [capstone configuration decisions](#/learn/dynamics-365-integrations/end-to-end-order/azure-capstone-setup) explain disabling an unused ingress listener and keeping only the intended registration.

## Route C: a scheduled pull

Use a Timer when polling or reconciliation is the requirement, not merely because registering a webhook looks difficult. Retrieve the required data through Dataverse APIs; follow continuation links, preserve a recovery-safe change token/watermark, and avoid overlapping writes.

Change tracking has table eligibility and lifecycle constraints. A full export, incremental synchronization, and a missing-outcome reconciliation job have different contracts.

## What should the Function actually do?

1. Establish caller/source trust.
2. Parse the **correct** source schema.
3. Validate version, required data and identifiers.
4. Map fields and lookups without guessing display labels.
5. Perform permitted work with bounded dependency calls.
6. Persist the outcome or an explicit recoverable failure.
7. Acknowledge according to the source contract.

The [HTTP lab](#/learn/dynamics-365-integrations/azure-functions/build-http-function) validates a **synthetic custom order**, not `RemoteExecutionContext`. Never register that endpoint as a native webhook and assume the shapes match.

## Check your understanding

**Question:** Does using a Function remove Dataverse throttling?

**Answer:** No. The Function is still a client when it calls Dataverse.

**Question:** Can a synchronous plug-in call make both systems roll back together?

**Answer:** No. Avoid making a slow external dependency part of an interactive save unless the requirement genuinely needs it and the failure behavior is acceptable.

## References

- [Dataverse webhooks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks)
- [Dataverse Azure integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration)
- [Service Bus trigger](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus-trigger)
- [Dataverse change tracking](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-change-tracking-synchronize-data-external-systems)
