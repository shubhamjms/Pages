---
title: "02 - Understand the integration patterns"
summary: "Compare immediate requests, background work, events, batches, synchronization, and virtualization."
type: chapter
level: beginner
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Choose the required timing and delivery behavior before choosing a service or writing a trigger."
  commonError: "Calling a queued or accepted operation completed before the destination confirms the actual business result."
  remember: "A request asks for work, an event announces a fact, synchronization maintains copies, and virtualization accesses a source."
---

## What it is

A pattern describes how systems interact. It is not a product name. Here we apply the patterns to CRM / CE and Dataverse. Azure Functions can participate in several patterns; choosing Functions alone does not define the architecture. F&O has its own optional pattern-selection lesson at the end of the course.

| Pattern | What the caller expects | Example |
| --- | --- | --- |
| Request-response | A result from the current request | Retrieve a customer's current credit status |
| Asynchronous messaging | Work accepted for later processing | Submit an order to a queue |
| Event-driven | Interested consumers react to a change | Notify subscribers that an order was confirmed |
| Batch | A group of records processed together | Load a nightly supplier file |
| Synchronization | Selected records remain aligned | Exchange customer changes between CRM and ERP |
| Virtualization | External data is accessed through a local definition | Display external stock through a virtual table |
| Analytics | Data is made available for analysis | Combine sales and finance trends |

## How we use it

Choose the business timing first. Does a person need the final answer before continuing, or can the interface show a pending status?

An HTTP response saying "accepted" is not proof that the warehouse completed an order. Similarly, using an asynchronous programming method in a client does not change a server-side operation into a durable background job.

Synchronization also needs rules for ownership, deletion, conflicts, and repeated delivery. It is more than running a copy every minute.

### Follow the operational patterns

These are responsive diagrams: the numbered steps run left to right on a wide screen and top to bottom on a narrow screen. Each path ends with the meaning of its result.

```flow-explorer
id: integrations-operational-patterns
title: Four ways to exchange operational work
expanded: true
cases:
  - label: Request-response - ask and wait
    steps:
      - { label: "1. Caller asks", detail: A backend requests the current credit status using a supported API. }
      - { label: "2. Service processes", detail: The service authorizes the operation and produces a result or error. }
      - { label: "3. Caller receives", detail: The caller waits within a bounded deadline and interprets the response. }
    outcome: Use when the next decision needs this answer. A timeout can leave the outcome of a write uncertain.
  - label: Queue - submit business work
    steps:
      - { label: "1. Producer submits", detail: A producer sends an identified order operation to a durable queue. }
      - { label: "2. Broker retains", detail: Accepted work waits for a consumer within configured retention limits. }
      - { label: "3. Worker handles", detail: A worker calls the destination and tracks completion or an exception. }
    outcome: Use for independent processing and outage buffering. Queue acceptance is not business completion.
  - label: Event - announce a fact
    steps:
      - { label: "1. Fact occurs", detail: The warehouse confirms an order and publishes an acceptance event. }
      - { label: "2. Route to subscribers", detail: Configured subscribers receive the matching notification. }
      - { label: "3. Consumers react", detail: Notifications and analytics react without resubmitting the original order. }
    outcome: Use when interested systems react to a fact. Define delivery, repetition and ordering behavior.
  - label: Batch - process a group
    steps:
      - { label: "1. Collect records", detail: A schedule or file arrival identifies the product data to process. }
      - { label: "2. Validate and load", detail: A pipeline maps keys and records accepted and rejected rows. }
      - { label: "3. Reconcile", detail: Compare expected rows with successful and explicitly failed outcomes. }
    outcome: Use when grouped processing and its delay are acceptable. Scheduling a job is not proof every row loaded.
```

### Follow the data-access patterns

```flow-explorer
id: integrations-data-patterns
title: Three different relationships with external data
expanded: true
cases:
  - label: Synchronization - keep selected copies aligned
    steps:
      - { label: "1. Detect changes", detail: Read changes using a supported event or incremental extraction mechanism. }
      - { label: "2. Match and map", detail: "Apply external identifiers, field ownership and conflict rules." }
      - { label: "3. Apply and checkpoint", detail: Persist results and advance recovery-safe progress tracking. }
    outcome: Copies exist in more than one system. Decide how to handle deletes, missed work and update loops.
  - label: Virtualization - access data in place
    steps:
      - { label: "1. App requests", detail: The user opens supported external data through a virtual table definition. }
      - { label: "2. Provider queries", detail: The configured provider accesses the external system under its access model. }
      - { label: "3. App displays", detail: The supported result is returned without an ordinary replicated local table. }
    outcome: Useful when external data should remain external. Runtime latency, availability and provider limits still matter.
  - label: Analytics - make data available for analysis
    steps:
      - { label: "1. Link or extract", detail: Configure a supported analytical link or export for the relevant product. }
      - { label: "2. Combine and model", detail: Authorized analytical tools combine sales and warehouse information. }
      - { label: "3. Report insights", detail: A report shows trends with an explicitly understood freshness delay. }
    outcome: Use for analysis, not as the only confirmation of a just-completed operational write.
```

### When to use and when to avoid

| Pattern | Good fit | Avoid this assumption |
| --- | --- | --- |
| Request-response | The caller genuinely needs a result before proceeding | A slow dependency can never affect the user |
| Queue | Work must be processed independently of the caller | Message redelivery cannot happen |
| Event | Multiple consumers react to a fact | Every subscriber sees events once and in the same order |
| Batch | Volume or scheduling favors grouped exchange | A successful job submission means all rows succeeded |
| Synchronization | Both systems need selected local data | Two-way copy is safe without ownership rules |
| Virtualization | A supported provider can meet runtime needs | External data gains every normal Dataverse feature |
| Analytics | Historical analysis and reporting | Reporting freshness equals operational transaction timing |

## Northstar example

Northstar can submit `NS-1001` in the background because a short warehouse delay is acceptable. A salesperson sees "Awaiting warehouse" until confirmation arrives. Analytics refresh separately and do not control order acceptance.

One business journey can use several patterns: queue the order command, receive an acceptance event, and later analyze fulfillment times. Keep the responsibilities separate even when the same Azure subscription hosts them.

## Check your understanding

**Question:** Does near-real-time mean immediate and guaranteed?

**Answer:** No. Processing, connectivity, retries, and backlog affect latency. Define an observable business target and what happens when it is missed.

**Question:** Is a virtual table the same as a synchronization job that runs very frequently?

**Answer:** No. Synchronization maintains selected copies. A virtual table accesses an external source through a provider and has different runtime dependencies.

**Question:** Is "Create this warehouse order" the same contract as "This warehouse order was accepted"?

**Answer:** No. The first requests work; the second announces a fact. Name and handle them accordingly.

## References

- [Azure integration architecture](https://learn.microsoft.com/en-us/azure/architecture/integration/integration-get-started)
- [Dataverse business events](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/business-events)
