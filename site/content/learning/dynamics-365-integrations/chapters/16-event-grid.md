---
title: "16 - Azure Event Grid"
summary: "Route discrete events to interested subscribers and distinguish notification from a business command."
type: chapter
level: intermediate
updated: "2026-12-22"
draft: false
sequenceTopics: true
topics:
  - schemas-subscriptions-and-auth
  - handler-delivery-and-recovery
learningNotes:
  bestPractice: "Choose a supported publisher, schema, subscription filter, destination identity, and delivery-recovery path."
  commonError: "Treating Event Grid as a generic Dataverse endpoint designation or a transactional order-processing queue."
  remember: "A discrete event announces a fact; subscribers need their own handling for repeated or out-of-order notifications."
---

## What it is

Azure Event Grid routes events between publishers and subscribers. An event reports that something happened; the publisher does not need to know every consumer's implementation.

An instruction such as "create this order and report acceptance" has a different business contract from a notification such as "this order was accepted."

## How we use it

Continue with [schemas, subscriptions, and authentication](#/learn/dynamics-365-integrations/event-grid/schemas-subscriptions-and-auth), then [the compiled receipt handler and recovery guide](#/learn/dynamics-365-integrations/event-grid/handler-delivery-and-recovery). They separate CloudEvents validation from proprietary Event Grid validation and explain where delivery can stop.

```screenshot-callouts
image: ../images/learn-event-grid-topic.png
title: Event Grid topic properties
caption: Microsoft Learn custom-topic creation screen. A topic provides an event ingress; it is not a Service Bus queue, and creating it does not subscribe Dataverse automatically. Region and subscription values are publisher examples.
learnSource: https://learn.microsoft.com/en-us/azure/event-grid/custom-event-quickstart-portal
labelsExpanded: true
railSide: right
callouts:
  - y: 283
    title: Resource group
    detail: Confirm ownership, lifecycle, and deployment scope.
  - y: 410
    title: Topic name
    detail: Identifies this event-publishing resource.
  - y: 450
    title: Region
    detail: Verify residency and supported destination paths.
```

| Element | Responsibility |
| --- | --- |
| Event source or publisher | Produces the event |
| Topic or supported event resource | Entry point for the chosen Event Grid model |
| Event subscription | Defines destination and filtering |
| Handler | Reacts to a matching event |
| Delivery configuration | Defines applicable retry, retention, and dead-letter behavior |

Validate the supported event schema, endpoint validation requirements, authentication, and delivery model. Features differ between Event Grid resource types and delivery modes.

For webhook-style push delivery, plan for duplicate and out-of-order events. A dead-letter destination preserves failed notifications for investigation; it is not automatic business repair.

Do not assume a Dataverse row update can be pointed directly at Event Grid using any Plug-in Registration Tool designation. Confirm a supported native source or design a webhook/intermediary publisher.

## Northstar example

### Configure the event resource and subscription

1. Select the appropriate Event Grid resource/delivery model; namespaces, basic event routing and their features are not interchangeable.
2. Choose a supported schema, such as the applicable Event Grid schema or CloudEvents format.
3. Configure publisher authentication/authorization independently of subscriber authentication.
4. Define subscription filters and an approved destination.
5. Implement the documented endpoint-validation handshake for that model; a compatible Functions extension can handle supported integration details.
6. Configure delivery/retry/retention and dead-letter behavior supported by the selected model.
7. Test duplicate and out-of-order handling, not only one successful event.

Record a unique event identity, subject/source/type, version and business reference. An event body should not contain a secret just because a subscriber can read it.

Use a publisher/intermediary for Dataverse when the required native source/contract is unavailable. Event Grid does not become a generic Plug-in Registration Tool designation merely because it has an HTTP endpoint.

Alert on failed deliveries and dead-letter growth. Correcting a subscriber does not itself replay every failed event; document the recovery path.

```integration-diagram
id: event-grid-notification
title: Route an order-accepted fact
caption: The publisher here is the warehouse application, not an assumed native Dataverse-to-Event-Grid registration.
steps:
  - label: Warehouse publisher
    detail: Reports an accepted order
    via: Publishes a discrete event
  - label: Event Grid
    detail: Applies subscription filters
    via: Delivers a matching event
  - label: Notification handler
    detail: Handles possible redelivery
    via: Records its own outcome
  - label: Notification result
    detail: Does not resubmit the order
```

After the warehouse accepts `NS-1001`, an event notifies analytics and a customer-notification service. Neither subscriber should submit the original warehouse order again.

## Check your understanding

**Question:** Should Event Grid automatically replace Service Bus for order commands?

**Answer:** No. Choose according to delivery semantics, consumer expectations, ordering, and business responsibility, not because both products move messages.

## References

- [Event Grid overview](https://learn.microsoft.com/en-us/azure/event-grid/overview)
- [Compare Azure messaging services](https://learn.microsoft.com/en-us/azure/service-bus-messaging/compare-messaging-services)
