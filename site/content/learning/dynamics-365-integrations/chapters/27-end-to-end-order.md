---
title: "27 - Follow an order end to end"
summary: "Bring the course together in a no-deployment architecture exercise for Northstar's order integration."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
---

## What it is

This is a worked design exercise, not an executable lab. Northstar needs order `NS-1001` to reach its warehouse even when that system is temporarily offline. Salespeople need an honest status, and support needs a recoverable failure path.

This completes the main **CRM / CE path**. The warehouse can be any approved external system; this design does not require Finance and Operations, Business Central, or dual-write. The next sections are optional ERP appendices.

## How we use it

| Step | Required behavior |
| --- | --- |
| Confirm | Validate the order and record delivery intent using an appropriate transaction boundary |
| Dispatch | Retry sending pending intent; tolerate duplicate sends |
| Consume | Validate the version and map stable customer/product identifiers |
| Submit | Use the warehouse's supported idempotency or outcome-query strategy |
| Record result | Distinguish warehouse acceptance from successful message delivery |
| Recover | Retain failed work, alert an owner, and reconcile missing outcomes |

The dispatcher and durable-intent mechanism require implementation in a later lab. A normal row update followed by an unrelated send is not automatically atomic.

If using native Dataverse service endpoints instead, preserve their supported delivery behavior and add monitoring/reconciliation appropriate to that design. Native endpoint registration does not automatically add the durable-intent mechanism described here.

## Northstar example

```integration-diagram
id: complete-order-path
title: Follow one safely identified order submission
caption: This linear path is only the delivery route. Result recording, exceptions, and reconciliation described above are also required.
steps:
  - label: Dataverse intent
    detail: Records submission durably
    via: Dispatcher retries sending
  - label: Service Bus queue
    detail: Retains the identified work
    via: Worker receives a message
  - label: Integration Function
    detail: Validates and maps payload
    via: Uses the same operation ID
  - label: Warehouse API
    detail: Applies its repeat contract
    via: Worker persists the result
  - label: Dataverse status
    detail: Reflects confirmed evidence
```

The warehouse accepts the order, then the worker crashes before updating Dataverse. On redelivery, the same operation ID lets the destination return or identify the existing result where supported. Northstar records that result without creating another warehouse order.

Without destination-side support, investigate and reconcile the uncertain outcome rather than blindly promising exactly-once behavior.

## Check your understanding

**Question:** Which services are deliberately absent?

**Answer:** APIM, Event Grid, Event Hubs, and Durable Functions are not required by this simple scenario. Add them only when publication, event fan-out, streaming, or long-running orchestration is actually needed.

**Practice:** Write down the owner, identifier, retry rule, success evidence, and recovery action for each step. The table above is the starting answer; a later lab will turn it into tested configuration and code.

## References

- [Azure integration architecture](https://learn.microsoft.com/en-us/azure/architecture/integration/integration-get-started)
- [Service Bus message settlement](https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-transfers-locks-settlement)
- [Retry pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
