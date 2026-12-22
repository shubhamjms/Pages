---
title: "Choose the event schema, subscription, and access path"
summary: "Separate CloudEvents from the Event Grid schema, publisher access from delivery access, and validation from authorization."
updated: "2026-12-22"
learningNotes:
  bestPractice: "Choose and test the input/output schema, subscription filters, caller identity, destination access and endpoint validation together."
  commonError: "Implementing the proprietary validation event for a CloudEvents webhook or treating a source string as proof of authenticity."
  remember: "Event Grid Basic push routing and Event Grid namespace delivery models have different capabilities; do not combine their settings blindly."
---

## Scope of this workshop

This example uses a **custom event announcing a training warehouse acceptance**, not a new order command and not a native Dataverse Plug-in Registration Tool designation.

The compiled handler uses a Function **Event Grid trigger** with a `CloudEvent` parameter. A generic custom HTTP webhook has its own schema-dependent validation and delivery implementation.

## Recognize the envelope

Microsoft currently recommends CloudEvents for new event schemas while continuing to support the proprietary Event Grid schema.

| Question | CloudEvents 1.0 | Event Grid schema |
| --- | --- | --- |
| Type field | `type` | `eventType` |
| Producer/source | `source` | Applicable `topic` metadata |
| Identity | `id` within its source scope | `id` under the publisher contract |
| Versioning | `specversion` plus an intentional business event/data version | `dataVersion` plus schema metadata |
| JSON content type | Applicable CloudEvents HTTP binding, commonly `application/cloudevents+json` for structured events | `application/json` |
| Generic webhook ownership check | Documented CloudEvents OPTIONS abuse-protection handshake | Documented subscription-validation event flow |

CloudEvents is an envelope, not a universal business schema. `data` still needs its own required fields, types and semantic version.

## Inspect the synthetic acceptance fact

```capstone-code
Fixtures/training-cloudevent.json
```

The fixed source `/northstar/training-warehouse` and type `Northstar.Training.OrderAccepted.v1` intentionally narrow the exercise. The GUID event ID identifies one fact; the business operation GUID identifies the order submission journey. A repeat delivery retains the same event identity.

These are synthetic values, not an actual event captured from your tenant or automatically published by the existing capstone. Publishing a notification after a real business commit needs a deliberate reliable handoff/outbox/reconciliation design.

## Configure a subscription against the actual resource

1. Select the appropriate topic/resource type and supported input schema.
2. Select the intended output schema for the subscription.
3. Configure the target Function using the supported Event Grid endpoint integration.
4. Filter the intended event types and subjects; add data filters only against supported paths/types.
5. Configure the documented delivery authentication and resource access.
6. Configure supported delivery limits, dead-letter storage and its access.
7. Test a matching event, a nonmatching event, an invalid contract and an unavailable handler.

Do not treat schema conversion as arbitrary serialization: supported input/output conversions have limits. Do not copy namespace pull-delivery settings into a Basic custom-topic push walkthrough.

```integration-diagram
id: grid-subscription-selection
title: A subscription selects facts and delivers to a handler
caption: Publisher access and target access are separate. A filter limits delivery; it is not the backend's authorization policy.
steps:
  - label: Approved publisher
    detail: Sends the agreed envelope
    via: Topic checks send access
  - label: Topic and subscription
    detail: Select type and subject
    via: Uses target authentication
  - label: Function event trigger
    detail: Receives the chosen schema
    via: Validates business data
  - label: Receipt store
    detail: Persists the handled fact
```

## Validation does not authorize business work

For generic CloudEvents webhooks, the documented OPTIONS handshake uses headers such as `WebHook-Request-Origin` and an appropriate allowed-origin response. It proves that the destination agrees to receive traffic. It is not proof that an arbitrary POST is authorized to create an order.

A supported Event Grid Function trigger integration handles its documented endpoint mechanics. Do not expose a new anonymous `/api/...` route and assume the extension configures that unrelated route.

For the proprietary schema, subscription validation can arrive as a validation event with a validation code; that is a different handshake. Do not send it to the CloudEvent business decoder as though it were `OrderAccepted`.

## Identity and network boundaries

| Hop | Verify |
| --- | --- |
| Publisher -> topic | Supported Entra/data role or approved key mechanism; no keys in browser code or examples |
| Event Grid -> target | Supported destination authentication and permissions for the exact target type |
| Function -> receipt store | Function workload identity, Table data-plane rights and network access |
| Operator -> subscription | Management rights; not automatic authority to inspect all secret values |

The `source` field can be copied into an arbitrary JSON body. The training decoder's source check validates the **contract**, not transport trust. Establish the authenticated source and allowed resource path separately.

A Function private endpoint or internal app does not automatically make it reachable from the selected push-delivery service. Verify the supported network/endpoint combination rather than opening public access as an unexplained fallback.

## Expected learning result

You can name the exact envelope, event/data version, source, type, filters, publisher identity, delivery mechanism, handler identity and recovery destination. The course does not create that subscription for you.

## References

- [CloudEvents with Event Grid](https://learn.microsoft.com/en-us/azure/event-grid/cloud-event-schema)
- [Event Grid schema](https://learn.microsoft.com/en-us/azure/event-grid/event-schema)
- [CloudEvents endpoint validation](https://learn.microsoft.com/en-us/azure/event-grid/end-point-validation-cloud-events-schema)
- [Event Grid trigger](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-event-grid-trigger)
- [Event filtering](https://learn.microsoft.com/en-us/azure/event-grid/event-filtering)
