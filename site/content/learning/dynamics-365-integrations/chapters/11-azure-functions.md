---
title: "11 - Azure Functions"
summary: "Choose function types and hosting, compare CRM integration routes, and build C# isolated-worker HTTP, queue, Dataverse, and Key Vault examples."
type: chapter
level: beginner
updated: "2026-12-23"
draft: false
learningNotes:
  bestPractice: "Separate trigger, binding, worker model, hosting plan, identity, and business responsibility when configuring a Function."
  commonError: "Copying retired runtime or Anonymous values from a historical screenshot into the current protected lab."
  remember: "Our validation-only Function does not create warehouse orders; use the capstone for a real processing journey."
sequenceTopics: true
topics:
  - triggers-bindings-hosting
  - crm-integration-options
  - build-http-function
  - build-queue-function
  - call-dataverse
  - deployment-and-operations
---

## What it is

Azure Functions hosts code that responds to a trigger. The function can validate a message, transform data, call an API, or update Dataverse. It is the processing component, not automatically the queue, database, or API gateway.

| Component | Purpose |
| --- | --- |
| Function app | Deployment and configuration boundary for functions |
| Trigger | Starts execution, such as HTTP, Service Bus, or a timer |
| Binding | Connects supported input/output resources |
| Hosting plan | Controls available scaling, networking, execution, and cost characteristics |
| Application configuration | Supplies non-secret settings and references to protected configuration |

## How we use it

### Read the detailed pages in order

| Page | What it explains |
| --- | --- |
| [Types, triggers, bindings, and hosting](#/learn/dynamics-365-integrations/azure-functions/triggers-bindings-hosting) | Core triggers, a simple hosting choice, and Microsoft Learn links for advanced options |
| [CRM integration options](#/learn/dynamics-365-integrations/azure-functions/crm-integration-options) | Webhook, brokered event, flow/Logic App, API gateway, scheduled pull, and outbound Dataverse routes |
| [Build an HTTP function](#/learn/dynamics-365-integrations/azure-functions/build-http-function) | A complete C# project, exact downloadable files, JSON validation, responses, and local checks |
| [Build a queue function](#/learn/dynamics-365-integrations/azure-functions/build-queue-function) | Trigger binding, identity-based connection, settlement, dead-lettering, and repeated delivery |
| [Call Dataverse](#/learn/dynamics-365-integrations/azure-functions/call-dataverse) | Token audience, application user, roles, and a read-only WhoAmI function |
| [Deployment and operations](#/learn/dynamics-365-integrations/azure-functions/deployment-and-operations) | Configuration, host storage, deployment checklist, monitoring, limits, and failure diagnosis |

Use the separate [Key Vault access guide](#/learn/dynamics-365-integrations/security-and-networking/key-vault-access) for secret references, direct SDK access, identities, roles, networking, and rotation.

Choose the trigger from the integration pattern. An HTTP function receives a request; a Service Bus-triggered function consumes brokered work.

Then define validation, authentication, dependency timeouts, retry ownership, and telemetry. Hosting-plan and trigger behavior matter: do not copy a timeout or scaling assumption from a different plan.

Use the downloaded **C# / .NET 10 isolated** project. For other runtime targets, App Service or Container Apps options, use [Microsoft Learn: hosting comparison](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale).

### See the actual capstone names together

![Original Azure-style training illustration connecting CaptureNativeCrmMessage, ProcessCrmOperation, their two queues, and the exact NativeBus and DispatchBus setting prefixes.](../images/training-function-bindings.svg)

*Original training illustration, not a live Azure portal screenshot. This is the complete capstone's two-queue design, not the smaller validation-only project. Names of functions and configuration keys match the downloadable code; the namespace is fictional.*

**CRM context** enters `CaptureNativeCrmMessage` through `crm-capstone-context`. After intent is persisted, a different `DispatchEnvelope` wakes `ProcessCrmOperation` through `crm-capstone-dispatch`. `ReconcilePendingCrmOrders` is a Timer function, not another queue registration.

The [deployment visual guide](#/learn/dynamics-365-integrations/azure-functions/deployment-and-operations) explains the numbered settings and permissions. The [Azure capstone](#/learn/dynamics-365-integrations/end-to-end-order/azure-capstone-setup) contains the exact downloadable settings and receiver/worker code.

## Northstar example

```integration-diagram
id: queue-triggered-function
title: A Function processes brokered CRM work
caption: This is the production architecture concept. The downloadable training consumer validates only synthetic messages; it deliberately does not call a real warehouse.
steps:
  - label: Dataverse
    detail: Emits configured event data
    via: Native endpoint delivery
  - label: Service Bus queue
    detail: Retains pending messages
    via: Function trigger receives
  - label: Azure Function
    detail: Validates and maps data
    via: Sends business request
  - label: Warehouse API
    detail: Reports business acceptance
    via: Worker records outcome
  - label: Dataverse status
    detail: Tracks the confirmed result
```

A queue-triggered Function translates Northstar's order contract into the warehouse API request. It records the correlation ID and distinguishes a temporary warehouse outage from invalid product data.

An unhandled retry is not a substitute for deciding whether the warehouse operation can safely repeat.

## Check your understanding

**Question:** Does deploying an HTTP function automatically give it durable background processing?

**Answer:** No. A long-running request or an in-memory task is not a durable queue. Design the handoff and worker explicitly.

## References

- [Azure Functions overview](https://learn.microsoft.com/en-us/azure/azure-functions/functions-overview)
- [Functions hosting options](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale)
- [C# isolated-worker guide](https://learn.microsoft.com/en-us/azure/azure-functions/dotnet-isolated-process-guide)
- [Triggers and bindings](https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings)
