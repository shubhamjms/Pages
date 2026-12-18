---
title: 13 - Function on a queue or hub
summary: When an Azure Function listens to Service Bus or Event Hubs, register that entity, not the function app.
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
---

This page is the split between a function URL and a function that only listens. Do not open **Register New Web Hook** for a Service Bus or Event Hub trigger. Register the entity the function listens to.

## This scenario

| Item | Set this |
| --- | --- |
| Command | **Register New Service Endpoint** |
| Designation | The designation of the entity, not a function designation. |
| What you register | The queue, topic, or event hub. Not the function app and not the function URL. |
| What the function does | It listens to that entity after Dataverse has posted. |
| HTTP trigger instead | [Function HTTP trigger](./12-endpoint-function-http.md) |
| Event Grid trigger instead | [Event Grid](./14-endpoint-event-grid.md) |

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Register the entity a function listens to
    accDescr: A function triggered by a queue, topic, or event hub is not registered. Register that entity, then register a step on it. The function reads the posted event.
    FN["Function trigger type"] --> KIND{"What triggers the function?"}
    KIND -->|Queue| Q["Queue endpoint page"]
    KIND -->|Topic| T["Topic endpoint page"]
    KIND -->|Event Hub| H["Event Hub endpoint page"]
    Q --> STEP["Register New Step on that endpoint"]
    T --> STEP
    H --> STEP
    STEP --> LISTEN["Function reads the entity"]
```

## Create this first

Create the queue, topic, or event hub, and deploy the function so its trigger points at that same entity. The function binding is an Azure setting. The Plug-in Registration Tool does not store it. The two connection strings are not interchangeable. [Where to get these values](#where-to-get-these-values) keeps them apart.

## Where to get these values

Dataverse and the function use different strings for the same entity. Register only the string Dataverse uses to post.

| Who uses it | Where to copy it | Which claim | Enter it in the tool? |
| --- | --- | --- | --- |
| Dataverse | The entity policy on the queue, topic, or event hub page | **Send** | Yes. Paste it on that entity's page. |
| The function | The function trigger connection, or the app setting that trigger uses | **Listen** | No. A Service Bus or Event Hub trigger is not a webhook and not a second endpoint. |

Open the entity page for the portal steps:

| Function trigger | Where Dataverse gets the string | Designation |
| --- | --- | --- |
| Service Bus queue | [Queue endpoint](./08-endpoint-queue.md#where-to-get-these-values) | **Queue** |
| Service Bus topic | [Topic endpoint](./09-endpoint-topic.md#where-to-get-these-values) | **Topic** |
| Event Hubs | [Event Hub endpoint](./11-endpoint-event-hub.md#where-to-get-these-values) | **Event Hub** |

The name in the function binding must be the same `EntityPath` you register. For a topic trigger, the binding also names a subscription. Create that subscription on the topic. Do not type it into the Plug-in Registration Tool. For an event hub trigger, the binding may name a consumer group. The default is `$Default`. That is also not a field on the registration form.

Do not copy **Get function URL** for this trigger. That URL belongs to [Function HTTP trigger](./12-endpoint-function-http.md).

## Set these values

Open the page for the entity. Use the same sections on each page: what to create, what to set, what the listener does, and what not to register.

| Function trigger | Open this page | Designation |
| --- | --- | --- |
| Service Bus queue | [Queue endpoint](./08-endpoint-queue.md) | **Queue** |
| Service Bus topic | [Topic endpoint](./09-endpoint-topic.md) | **Topic** |
| Event Hubs | [Event Hub endpoint](./11-endpoint-event-hub.md) | **Event Hub** |

Then register a step on that saved endpoint. The shared step is in [Common endpoint details](./07-service-endpoints.md#register-the-endpoint-step).

## Listener

The function is the listener, but it is not a registration record. Dataverse posts to the queue, topic, or event hub. The function runs when that entity receives the event. A queue or topic post can succeed before the function is running. An event hub consumer reads retained events. None of these posts is a reply that can reject the original Dataverse save.

## Do not

| Do not | Why |
| --- | --- |
| Register the function app as a service endpoint | The app is not a queue, topic, relay, or event hub. |
| Paste the function URL into **Register New Web Hook** | That URL is not what this trigger calls. Web Hook is for an HTTP trigger. |
| Register both the entity and the function URL for the same trigger | One destination receives the post. Register the entity. |

## After you save

Confirm the function trigger uses the same queue, topic, or event hub you registered. Then cause the Dataverse operation and read the system job named for that endpoint.

Sources: [Walkthrough: Configure Microsoft Azure (SAS)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration) and [Work with Dataverse event data in your Azure Event Hub solution](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/work-event-data-azure-event-hub-solution).
