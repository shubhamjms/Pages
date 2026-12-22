---
title: "Function types, triggers, bindings, and hosting"
summary: "Separate what starts a function, how it connects, how C# runs, and where the app is hosted."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Choose the trigger, connection, isolated worker, and hosting plan as four separate decisions and verify their compatibility."
  commonError: "Calling HTTP a hosting plan, adding two triggers to one function, or copying retired in-process packages."
  remember: "Exactly one trigger starts a function; optional bindings or SDK clients connect its other resources."
---

## Four different decisions

"What type of Azure Function?" can mean four different things. Do not answer an HTTP requirement with a hosting-plan name.

| Decision | Examples | What it controls |
| --- | --- | --- |
| Trigger | HTTP, Timer, Service Bus, Event Grid | What starts one execution |
| Connection mechanism | Input/output binding or an SDK/HTTP client | How code reads or writes another service |
| Programming model | C# isolated worker | How your code runs relative to the Functions host |
| Hosting plan | Flex Consumption, Premium, Dedicated, Container Apps | Scaling, network features, cost, and supported runtime/OS combinations |

Each function has **exactly one trigger**. Bindings are optional; one function can have several input/output bindings. A Function app can contain several functions with different triggers.

```integration-diagram
id: function-trigger-worker
title: The host receives a trigger; your worker executes code
caption: A trigger is not the hosting plan. An output binding or SDK call is an additional connection, not a second trigger.
steps:
  - label: Trigger source
    detail: Provides an event or request
    via: Functions host dispatches
  - label: Isolated C# worker
    detail: Executes the function method
    via: Uses a binding or client
  - label: Destination service
    detail: Applies its own access rules
```

## Trigger catalog for integration work

| Trigger | CRM-related use | What you write or configure |
| --- | --- | --- |
| **HTTP** | Receive a webhook, API request, or flow call | `[HttpTrigger]`, verbs, route, access controls, request/response contract |
| **Timer** | Scheduled reconciliation or incremental pull | `[TimerTrigger]`, schedule/time zone, checkpointing, overlap and recovery policy |
| **Service Bus** | Process queue/subscription work independently | `[ServiceBusTrigger]`, entity, connection prefix, lock/settlement, DLQ handling |
| **Event Grid** | React to a supported discrete event | `[EventGridTrigger]`, event subscription, filtering, validation and delivery settings |
| **Event Hubs** | Process telemetry or activity streams | `[EventHubTrigger]`, consumer group, partitions, batch handling, checkpoints |
| **Blob Storage** | Process an arriving file | `[BlobTrigger]`, supported source mode, path, storage identity and poison handling |
| **Queue Storage** | Consume a simpler storage queue | `[QueueTrigger]`, visibility/retry/poison behavior and storage access |
| **Cosmos DB change feed** | React to supported document changes | `[CosmosDBTrigger]`, monitored container, lease storage, identity and replay behavior |
| **Other extensions** | SQL changes, Kafka, or another supported event source | Verify the extension's current runtime, hosting, identity, and delivery support |

Attributes and extension packages must match the **isolated worker**. Do not copy `Microsoft.Azure.WebJobs.*` in-process examples into this project.

The downloadable project deliberately implements HTTP and Service Bus examples, not every extension in this table. The other triggers need their matching packages, configuration, and tests.

## Durable Functions is a coordination model

Durable adds **client/starter**, **orchestrator**, **activity**, and optionally **entity** roles. An HTTP or queue function can start an orchestration. Activities perform external work; deterministic orchestrator code coordinates it and can replay. Durable entities manage small stateful objects.

This is different from selecting Premium or increasing an HTTP timeout. Continue with [Durable Functions](#/learn/dynamics-365-integrations/durable-functions).

## Choose a hosting plan

| Option | Investigate when | Check carefully |
| --- | --- | --- |
| **Flex Consumption** | New supported serverless workloads, variable load, VNet integration | Region/runtime support, memory/concurrency, always-ready cost, deployment model |
| **Premium** | Event-driven scaling with prewarmed capacity and richer hosting needs | Minimum running capacity, scaling, network and container requirements |
| **Dedicated / App Service plan** | Existing suitable plan or predictable provisioned capacity | Always On, scaling responsibility, shared capacity, billing |
| **Container Apps** | Functions alongside containerized services | Container image, environment/network, scaling and operational model |
| **Legacy Consumption** | Assessing an existing application | Current migration/support guidance; do not use old Linux Consumption assumptions for .NET 10+ |

Microsoft's current hosting comparison recommends Flex for new serverless apps and lists Linux Consumption as retired. Availability and limits change: verify the linked plan documentation before deployment.

## C# worker and runtime choice

The sample uses **Functions v4, .NET 10, isolated worker**, with the current `Azure.Functions.Sdk` project model. The isolated guide also documents .NET 11. New projects should not use the in-process model: its support ended on **10 November 2026**.

The SDK version, worker package, binding extensions, .NET target, operating system, and hosting plan must be compatible. A successful local compile does not prove a region/plan supports deployment.

## Check your understanding

**Question:** Can one function have both an HTTP trigger and a Service Bus trigger?

**Answer:** No. Create two function methods, share appropriate services/business logic, and give each method one trigger.

**Question:** Does using an SDK client mean a binding is required too?

**Answer:** No. SDK/HTTP clients can perform connections directly and often give more explicit error/transaction control.

## References

- [Triggers and bindings](https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings)
- [Hosting and scaling](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale)
- [C# isolated-worker guide](https://learn.microsoft.com/en-us/azure/azure-functions/dotnet-isolated-process-guide)
- [Durable Functions overview](https://learn.microsoft.com/en-us/azure/azure-functions/durable/durable-functions-overview)
