---
title: "27 - Follow an order end to end"
summary: "Bring the course together in a no-deployment architecture exercise for Northstar's order integration."
type: lab
level: intermediate
updated: "2026-12-18"
draft: false
sequenceTopics: true
topics:
  - local-capstone
  - dataverse-sandbox-setup
  - azure-capstone-setup
learningNotes:
  bestPractice: "Run the local scenario and recovery checks first, then explicitly opt into approved sandbox identities and resources."
  commonError: "Calling a mock acceptance a production integration, or skipping the distinction between local, adapter, and live-cloud verification."
  remember: "The capstone must prove durable intent, safe repetition, frozen mapping, and a conditional CRM result update."
---

## What it is

This is now an executable **local-first training lab**, with separate opt-in Dataverse and Azure adapters. Northstar needs an approved training order to reach a mock warehouse even when an attempt loses its result. The code records durable intent, freezes the mapped request, handles repetition, and conditionally writes the result back to CRM.

The continuing Northstar example is `NS-1001`; the executable local lab labels its synthetic source record **`TRAINING-NS-1001`** so it cannot be confused with a real customer order.

The local host runs without any tenant or Azure access. The cloud adapter compiles, but live sandbox setup and deployment require your explicit authorization and configuration; they are not performed by this course.

This completes the main **CRM / CE path**. The warehouse can be any approved external system; this design does not require Finance and Operations, Business Central, or dual-write. The next sections are optional ERP appendices.

## How we use it

| Workshop | What you can run |
| --- | --- |
| [Local capstone and recovery tests](#/learn/dynamics-365-integrations/end-to-end-order/local-capstone) | Loopback ASP.NET Core API, SQLite state, seeded CRM mock, real HTTP mock warehouse, failure/retry and OpenAPI |
| [Dataverse sandbox setup](#/learn/dynamics-365-integrations/end-to-end-order/dataverse-sandbox-setup) | Guarded real CRM reads and conditional writes, custom status columns, actual training order data, and reconciliation |
| [Azure capstone setup](#/learn/dynamics-365-integrations/end-to-end-order/azure-capstone-setup) | C# isolated Functions, native context receiver, dispatch queue, Azure Table state, mock warehouse and timer reconciliation |

[Download the complete capstone source](./content/labs/crm-capstone/crm-capstone.zip). The archive contains only allowlisted code, settings examples, the fixture, and instructions—not local credentials, build output, or databases.

| Step | Required behavior |
| --- | --- |
| Confirm | Validate the order and record delivery intent using an appropriate transaction boundary |
| Dispatch | Retry sending pending intent; tolerate duplicate sends |
| Consume | Validate the version and map stable customer/product identifiers |
| Submit | Use the warehouse's supported idempotency or outcome-query strategy |
| Record result | Distinguish warehouse acceptance from successful message delivery |
| Recover | Retain failed work, alert an owner, and reconcile missing outcomes |

The downloadable implementation stores an operation identifier and Pending state on the CRM row, then captures it in a separate conditional operation store. A missed capture/send can be repaired by scanning Pending source records. This is a deliberately explained consistency boundary, not a claim that unrelated systems share one transaction.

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

**Practice:** Run the local failure-after-accept scenario, inspect the warehouse's existing operation, then retry the same ID. Verify one warehouse effect and a Completed CRM status. The topic pages contain the code, commands, expected results and cleanup.

## References

- [Azure integration architecture](https://learn.microsoft.com/en-us/azure/architecture/integration/integration-get-started)
- [Service Bus message settlement](https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-transfers-locks-settlement)
- [Retry pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
