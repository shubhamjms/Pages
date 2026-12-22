---
title: "All main CRM-to-Function integration routes"
summary: "Choose HTTP, brokered events, orchestration, scheduled reads, or outbound Dataverse calls without confusing their contracts."
updated: "2026-12-18"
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

For native webhook registration, a Function key can be supplied through the supported header/key mechanism, such as a configured `x-functions-key` header. Keep it secret and plan rotation. Do not assume the native webhook obtains an arbitrary Entra token for your receiver.

For Entra-protected APIs, design the supported caller path explicitly, for example an authenticated backend or a properly configured workflow/APIM route. A Function key is a shared secret, not a user identity or a Dataverse security role.

An HTTP receiver should return success only for the result its contract actually guarantees. If work continues later, persist it before acknowledging. Do not start an in-memory background task after returning and call that durable processing.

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
