---
title: "Create the namespace, queue, and topic design"
summary: "Read the real portal fields, separate competing consumers from fan-out, and choose broker settings deliberately."
updated: "2026-12-23"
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
| Native Dataverse Azure service endpoint in the full capstone | `crm-capstone-context` | Dataverse execution context, not `TrainingOrder` |
| Captured-operation worker in the full capstone | `crm-capstone-dispatch` | `DispatchEnvelope`, sent after durable capture |
| Illustrative topic fan-out | `crm-order-events` | An explicitly versioned event shared with independent subscribers |

Keep these contracts on separate queues. A native Dataverse message must not be sent to a consumer that only understands the synthetic training schema.

![Original Azure-style training illustration locating the namespace host, native context queue and separate dispatch queue used by the CRM capstone.](../../images/training-servicebus-queue.svg)

*Original training illustration, not a live portal screenshot. The example counts are drawn, and the namespace is fictional. The queue names match the capstone configuration.*

Read **1** as the namespace host, **2** as the native CRM context entity, and **3** as the separate dispatch entity. **Service Bus Explorer** inspects messages; **Shared access policies** supplies the native producer's approved SAS setup. The Function receiver's Entra role is configured separately. See [the policy and read-only Peek walkthrough](#/learn/dynamics-365-integrations/service-bus/identity-and-dataverse-delivery).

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

### Why choose this Service Bus tier?

| Need | Consider |
| --- | --- |
| Compatible queue-only exercise | **Basic** |
| Topics, sessions or duplicate detection | **Standard** |
| Required dedicated capacity/private-network features | **Premium** |

Use the approved subscription, region and network policy. A costlier tier does not fix missing permissions or enlarge Dataverse's native context limit.

**More detail:** [Microsoft Learn: Service Bus tier comparison](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-premium-messaging).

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

| Setting | Lab choice | Simple reason |
| --- | --- | --- |
| Queue name | `training-orders` | Matches the small sender/validator |
| Sessions | Off | Matches this non-session handler |
| Duplicate detection | Off for repeat observation | Lets the exercise observe repeated sends |
| TTL | Approved short window, e.g. 30 minutes | Disposable training retention; not a production recommendation |
| Max delivery count | Chosen lab value, e.g. 5 | Repeated failures go to the DLQ |
| Lock duration | One minute for the quick validator | Temporary processing ownership; not message retention |
| Expired-message dead-lettering | Enable for the expiry exercise | Makes expired work inspectable |
| Auto-delete on idle | Off | Avoid deleting the queue between lessons |

The capstone's five business attempts are a different counter. Its fresh delivery IDs do not replace the stable business-operation ID. Do not delete/recreate a populated queue just to change a setting.

**More detail:** [Microsoft Learn: locks and settlement](https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-transfers-locks-settlement), [message expiration](https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-expiration).

Keep the two capstone queues separate: native context and `DispatchEnvelope` need different parsers. A topic/subscription design needs matching bindings, not a topic name pasted into the queue setting.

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
