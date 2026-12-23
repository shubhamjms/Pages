---
title: "Function types, triggers, bindings, and hosting"
summary: "Pick the trigger and basic hosting setup for the CRM lab; use Microsoft Learn for advanced options."
updated: "2026-12-23"
learningNotes:
  bestPractice: "Choose the trigger, connection, isolated worker, and hosting plan as four separate decisions and verify their compatibility."
  commonError: "Calling HTTP a hosting plan, adding two triggers to one function, or copying retired in-process packages."
  remember: "Exactly one trigger starts a function; optional bindings or SDK clients connect its other resources."
---

## Four different decisions

"What starts the function?" and "where does it run?" are different choices.

| Decision | Examples | What it controls |
| --- | --- | --- |
| Trigger | HTTP, Timer, Service Bus, Event Grid | What starts one execution |
| Connection mechanism | Input/output binding or an SDK/HTTP client | How code reads or writes another service |
| Programming model | C# isolated worker | How your code runs relative to the Functions host |
| Hosting plan | Flex Consumption or Premium | Where the app runs and how it scales/bills |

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

| Use in this course | Trigger | Simple reason |
| --- | --- | --- |
| Receive a CRM webhook or API call | **HTTP** | A caller sends a request |
| Process queued CRM work | **Service Bus** | Work can wait until a worker is available |
| Recover missed/pending work | **Timer** | Check on a schedule |

Use the matching isolated-worker attribute and extension. Other sources, including Event Grid, Event Hubs and Blob Storage, have their own triggers.

**More detail:** [Microsoft Learn: triggers and bindings](https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings).

## Durable Functions is a coordination model

Use Durable when a process has several coordinated steps or waits. It is not a hosting plan. Continue with the [Durable Functions lesson](#/learn/dynamics-365-integrations/durable-functions).

## Why this hosting plan, not another?

For a new small sandbox, start by checking **Flex Consumption** support for your region, runtime and organization. No resource is deployed by this page.

| Need | Starting choice | Simple reason |
| --- | --- | --- |
| Occasional CRM API/queue work | **Flex Consumption, Linux** | Scales with usage; a useful starting point for this lab |
| Warm capacity or stricter startup requirements | **Premium** | Keeps capacity ready, with a higher minimum cost |

Have an existing App Service plan, container requirement, or older application? Use Microsoft's comparison rather than changing the lab blindly.

**More detail:** [Microsoft Learn: hosting-plan comparison, limits and migration guidance](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale).

## Memory, warm capacity, and timeouts

- **Memory:** 2,048 MB is the initial Flex measurement point; tune only after observing the workload.
- **Warm capacity:** enable only when startup latency or policy justifies its extra cost.
- **Long work:** use the queue or Durable; increasing a timeout does not keep an HTTP caller waiting indefinitely.

**More detail:** [Microsoft Learn: Flex memory and always-ready settings](https://learn.microsoft.com/en-us/azure/azure-functions/flex-consumption-plan), [concurrency](https://learn.microsoft.com/en-us/azure/azure-functions/functions-concurrency).

## C# worker and runtime choice

Use the downloaded **Functions v4 / .NET 10 isolated** project. Keep its worker and extensions compatible; changing a portal dropdown does not retarget the compiled code.

**More detail:** [Microsoft Learn: supported isolated-worker setup](https://learn.microsoft.com/en-us/azure/azure-functions/dotnet-isolated-process-guide).

## Check your understanding

**Question:** Can one function have both an HTTP trigger and a Service Bus trigger?

**Answer:** No. Create two function methods, share appropriate services/business logic, and give each method one trigger.

**Question:** Does using an SDK client mean a binding is required too?

**Answer:** No. SDK/HTTP clients can perform connections directly and often give more explicit error/transaction control.

**Question:** Will a larger plan fix a missing Dataverse role?

**Answer:** No. Capacity and authorization are different decisions. Inspect the denied identity and permission instead of increasing the plan.

## References

- [Triggers and bindings](https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings)
- [Hosting and scaling](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale)
- [C# isolated-worker guide](https://learn.microsoft.com/en-us/azure/azure-functions/dotnet-isolated-process-guide)
- [Durable Functions overview](https://learn.microsoft.com/en-us/azure/azure-functions/durable/durable-functions-overview)
