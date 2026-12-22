---
title: "Create the namespace, queue, and topic design"
summary: "Read the real portal fields, separate competing consumers from fan-out, and choose broker settings deliberately."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Keep native CRM context and synthetic training messages on compatible destinations, with deliberate entity and delivery settings."
  commonError: "Confusing a namespace host with a queue path or leaving a true subscription rule beside an intended restrictive filter."
  remember: "Workers share queue work; matching topic subscriptions receive independent copies and have independent failures."
---

## What we are building

The smallest brokered example has a namespace, a queue, an authorized sender, and an authorized receiver. The namespace is the resource container; **the queue is the destination entity inside it**.

Use an approved sandbox. Creating Azure resources can incur charges. This page describes setup; it does not create resources for you.

| Teaching route | Example entity | Body contract |
| --- | --- | --- |
| Synthetic C# sender and validation-only Function | `training-orders` | The small `TrainingOrder` JSON used by the lab |
| Native Dataverse Azure service endpoint | `crm-order-context` | Dataverse execution context, not `TrainingOrder` |
| Illustrative topic fan-out | `crm-order-events` | An explicitly versioned event shared with independent subscribers |

Keep the first two queues separate. A native Dataverse message must not be sent to a consumer that only understands the synthetic training schema.

## Create the namespace

In the Azure portal, open **Service Bus**, choose **Create**, and select the intended subscription, resource group, name, region, and tier. Review ownership, cost, residency, and network requirements before creating it.

```screenshot-callouts
image: ../../images/learn-sb-create-namespace.png
title: Namespace creation fields
caption: Microsoft Learn documentation screenshot. Contoso names and East US are the publisher's example, not your environment or a required region. The labels identify fields; they do not prescribe defaults.
learnSource: https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-quickstart-portal
labelsExpanded: true
railSide: right
callouts:
  - y: 284
    title: Subscription
    detail: Confirm the approved billing and deployment boundary.
  - y: 472
    title: Namespace name
    detail: This creates the host name, not a queue.
  - y: 528
    title: Location
    detail: Select the region required by your design.
  - y: 607
    title: Pricing tier
    detail: Standard or Premium is needed for topics.
```

**Basic** supports simpler queue scenarios but not topics/subscriptions. **Standard** is a useful teaching starting point when those capabilities are required. **Premium** has a different capacity/isolation model and features such as supported private networking; verify the current tier matrix and regional availability. Do not select Premium or public access solely to make a tutorial pass.

After creation, record the namespace host, for example `<approved-name>.servicebus.windows.net`. A .NET SDK or Function identity-based setting normally takes that **host without `https://`**.

## Create the dedicated training queue

Open the namespace, select **Entities > Queues > + Queue**, and create `training-orders`.

```screenshot-callouts
image: ../../images/learn-sb-create-queue.png
title: Queue delivery settings
caption: Microsoft Learn's original queue dialog shows orders-queue and example values. Our synthetic sample uses training-orders. Read the table below for deliberate lab choices rather than copying all values from the picture.
learnSource: https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-quickstart-portal
labelsExpanded: true
railSide: right
callouts:
  - y: 118
    title: Queue name
    detail: This is the entity path inside the namespace.
  - y: 247
    title: Max delivery count
    detail: Repeated delivery can eventually move work to the DLQ.
  - y: 424
    title: Lock duration
    detail: A lock is temporary ownership, not retention.
  - y: 620
    title: Sessions
    detail: Keep off for the non-session training consumer.
```

| Setting | Deliberate teaching choice | Why / production consideration |
| --- | --- | --- |
| Queue name | `training-orders` | The sample sender deliberately targets only this name |
| Sessions | Off | The existing sample is not a session-enabled consumer; enable sessions only with matching producer and receiver design |
| Duplicate detection | Off for the repeat-observation exercise | Lets you observe repeated sends; enable/configure broker deduplication separately when required, without assuming exactly-once business work |
| Default message TTL | A short approved training window, such as 30 minutes | The sample message also requests 30 minutes; entity limits and actual expiry behavior still apply |
| Max delivery count | An explicitly chosen lab value, such as 5 | Determines when repeated delivery needs investigation; not a universal recommendation |
| Lock duration | One minute is enough to start the validation-only lab | Real processing needs measured duration, renewal, concurrency, and deadline decisions |
| Expired-message dead-lettering | Decide explicitly; enable for an expiry-inspection exercise | Otherwise do not assume every expired message appears in the DLQ |
| Auto-delete on idle | Off while learning unless intentionally planned | Do not let a quiet business queue disappear unexpectedly |

Some properties cannot be changed freely after creation. Review immutable features before deciding to recreate an entity; a delete/recreate action can discard messages and disrupt senders.

## Queue versus topic: what changes?

```flow-explorer
id: broker-delivery-models
title: One shared work list or independent copies?
expanded: true
cases:
  - label: Queue - competing workers share the work
    steps:
      - { label: "1. Send once", detail: A producer sends an identified operation to the queue. }
      - { label: "2. One receiver locks it", detail: Competing workers receive different available work. }
      - { label: "3. Handle and settle", detail: The receiver completes or explicitly recovers the message. }
    outcome: Use when one logical consumer must do the work. Redelivery remains possible.
  - label: Topic - each matching subscription has its own work
    steps:
      - { label: "1. Publish once", detail: A producer publishes a fact to the topic. }
      - { label: "2. Match subscriptions", detail: Each matching subscription receives its independent copy. }
      - { label: "3. Consumers act", detail: Each consumer handles and settles its own subscription message. }
    outcome: Use when independent consumers need the same fact. Their failures and DLQs are separate.
```

## Topic and subscription checklist

For `crm-order-events`, create a subscription for each independent responsibility, such as `notifications` and `audit`. A Function reading a subscription needs both topic and subscription names in its trigger configuration.

Choose filters against the **actual message metadata**. A correlation filter on an application property is not automatically a JSON-body filter. If you add a restrictive rule but leave an existing true/default rule, the subscription may still receive everything. Inspect the effective rules and test matching/nonmatching cases before removing or changing any rule.

```integration-diagram
id: subscription-consumer-route
title: Follow one matching subscription copy
caption: Another matching subscription can receive its own copy. Workers competing within this one subscription share its work.
steps:
  - label: Event producer
    detail: Publishes a versioned fact
    via: Sends to the topic
  - label: Topic and filter
    detail: Matches a configured rule
    via: Adds a matching copy
  - label: Audit subscription
    detail: Retains its independent copy
    via: Its worker receives
  - label: Audit worker
    detail: Records and settles its copy
```

## Verify before connecting CRM

- The entity exists in the intended namespace; the SDK setting is a host, not a connection string or an entity name.
- The receiver's session mode matches the queue/subscription.
- The actual caller has data-plane access and network reachability.
- Topic rules select the intended events and do not silently drop all messages.
- Backlog, message age, and dead-letter counts have an owner.

## Check your understanding

**Question:** Are two workers on one queue equivalent to two topic subscriptions?

**Answer:** No. Workers share a queue's work; subscriptions have independent matching copies.

**Question:** Does a one-minute lock mean the message expires after one minute?

**Answer:** No. Lock duration and message TTL solve different problems.

## References

- [Create a Service Bus namespace and queue](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-quickstart-portal)
- [Queues, topics, and subscriptions](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions)
- [Subscription filters](https://learn.microsoft.com/en-us/azure/service-bus-messaging/topic-filters)
- [Service Bus features and tiers](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-premium-messaging)
