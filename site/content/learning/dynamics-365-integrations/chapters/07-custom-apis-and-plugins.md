---
title: "07 - Custom APIs and plug-in boundaries"
summary: "Expose business operations and keep external side effects out of fragile synchronous paths."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Expose business intent with explicit inputs and outputs, and keep only necessary work in the synchronous Dataverse transaction."
  commonError: "Assuming an external HTTP side effect automatically rolls back when the Dataverse save fails."
  remember: "A Custom API defines an operation, a plug-in implements logic, and a cataloged business event exposes meaningful notification."
---

## What it is

A Custom API defines a named Dataverse operation with a request and response contract. A plug-in is server-side code registered for an operation in the event pipeline; it can implement a Custom API or react to supported messages.

These are not competing transports. An external application can call a Custom API through the Web API or SDK.

## How we use it

Use a business operation when callers should request an intent, such as "Submit order," rather than perform a fragile sequence of unrelated row updates.

| Decision | Why it matters |
| --- | --- |
| Pipeline stage | Determines which data is available and when validation occurs |
| Synchronous or asynchronous | Determines whether the caller waits |
| Filtering attributes and images | Control triggering and available before/after values |
| Transaction boundary | Determines which Dataverse changes can roll back together |
| External call | Creates an independent failure and side-effect boundary |

A permitted outbound HTTP call from a plug-in is possible, but a slow dependency can delay the original request. If an external service succeeds and the Dataverse transaction later rolls back, the external effect does not automatically disappear.

For reliable handoff, assess an asynchronous pattern or a durable intent/outbox design instead of assuming two systems share one transaction.

### Dataverse business events

Dataverse business events expose selected meaningful events through **catalogs and categories**. A custom action, commonly defined with a Custom API, can represent a fact such as "Order submitted" rather than forcing every subscriber to infer business meaning from a generic row update.

The existing Dataverse event framework remains relevant. A catalog improves discovery; it does not create a durable broker or mean the action contains all downstream processing.

For Power Automate's **When an action is performed** trigger, the action must be cataloged and the caller needs the documented access. See the [trigger choices](./08-power-automate-and-connectors.md#choose-the-right-dataverse-trigger).

These are **Dataverse** business events. F&O has a separate business/data event catalog in the optional ERP track; neither platform's event feature requires dual-write.

## Northstar example

```integration-diagram
id: custom-business-operation
title: A Custom API expresses business intent
caption: This path is inside Dataverse. An unrelated external API would have its own transaction and recovery boundary.
steps:
  - label: Authorized caller
    detail: Requests Submit order
    via: Calls the named operation
  - label: Custom API
    detail: Defines inputs and outputs
    via: Invokes its handler
  - label: Plug-in handler
    detail: Validates business intent
    via: Returns the agreed result
  - label: Caller
    detail: Distinguishes pending work
```

`Submit order` validates the order and records submission intent. A separate process delivers warehouse work. The response distinguishes "submission recorded" from "warehouse accepted."

## Check your understanding

**Question:** Can choosing synchronous execution make a warehouse API part of the Dataverse database transaction?

**Answer:** No. Waiting for an HTTP call does not create a distributed rollback boundary.

## References

- [Create and use Custom APIs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api)
- [Dataverse event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Dataverse business events and catalogs](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/business-events)
- [Trigger flows with Dataverse actions](https://learn.microsoft.com/en-us/power-automate/dataverse/action-trigger)
