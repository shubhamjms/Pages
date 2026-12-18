---
title: 14 - Event Grid
summary: Event Grid is not a designation on the published service-endpoint form and is not a webhook.
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
---

Use this page to avoid the wrong dialog. Event Grid is a stored service-endpoint contract. It is not a choice in the Service Bus registration walkthrough, and it is not **Register New Web Hook**.

## This scenario

| Item | Set this |
| --- | --- |
| Command | Neither **Register New Service Endpoint** nor **Register New Web Hook** |
| Designation | None on the published form |
| Stored contract | `9` |
| Azure object | An Event Grid subscription or a function with an Event Grid trigger |
| What this course can show | Why the other pages do not apply. Microsoft has not published a Plug-in Registration Tool dialog for this contract. |
| Closest wrong choice | **Event Hub**. That posts to Event Hubs, not Event Grid. |

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Event Grid is not either registration command
    accDescr: An Event Grid destination is not registered as a service endpoint designation and not as a webhook. Event Hub and an HTTP function are different destinations.
    GRID["Event Grid destination"] --> STOP["Do not use the two endpoint commands"]
    STOP --> HUB["Event Hub is a different page"]
    STOP --> HTTP["An HTTP function is a different page"]
```

## Create this first

Do not create a Service Bus queue, topic, relay, or event hub in order to represent Event Grid. Those are the other pages in this part. Creating one of them does not deliver an Event Grid event.

## Where to get these values

An Event Grid topic has its own endpoint and access key in the Azure portal. Those values are not a Service Bus connection string, and they are not the **Primary Connection String** on the other pages. Do not paste them into **Register New Service Endpoint**.

An Event Grid trigger also has a function URL. Do not register that URL with **Register New Web Hook** unless the function is an HTTP trigger. An Event Grid trigger is not called as a Dataverse webhook. Microsoft has not published a Plug-in Registration Tool dialog for contract `9`, so this course does not turn those Azure values into registration steps.

| If the Azure value you found is | It belongs on |
| --- | --- |
| A Service Bus **Primary Connection String** with a queue or topic `EntityPath` | [Queue](./08-endpoint-queue.md#where-to-get-these-values) or [Topic](./09-endpoint-topic.md#where-to-get-these-values) |
| An Event Hubs **Connection string-primary key** | [Event Hub](./11-endpoint-event-hub.md#where-to-get-these-values) |
| A function URL with `?code=` | [Function HTTP trigger](./12-endpoint-function-http.md#where-to-get-these-values) |
| An Event Grid topic endpoint or key | Nowhere in the two endpoint dialogs |

## Set these values

There is no published form to fill in for this contract. Do not add Event Grid to the **Designation Type** list from memory. The published form shows **Queue**, and the documented choices for that walkthrough are queue, topic, relay, and event hub.

| If you actually need | Open this page |
| --- | --- |
| An event hub | [Event Hub endpoint](./11-endpoint-event-hub.md) |
| An HTTP-triggered function | [Function HTTP trigger](./12-endpoint-function-http.md) |
| A function that listens to a queue, topic, or event hub | [Function on a queue or hub](./13-endpoint-function-listener.md) |
| The shared Service Bus form | [Common endpoint details](./07-service-endpoints.md) |

## Listener

An Event Grid function listens for Event Grid events. Registering an event hub, a webhook, or a Service Bus entity does not create that subscription. This course does not invent the missing registration steps.

## Do not

| Do not | Why |
| --- | --- |
| Select **Event Hub** and expect Event Grid delivery | Contract `7` and contract `9` are different destinations. |
| Register the function URL as a webhook unless the function is an HTTP trigger | An Event Grid trigger is not called as a Dataverse webhook. |
| Copy a Service Bus connection string onto this scenario | That string belongs to [Queue](./08-endpoint-queue.md), [Topic](./09-endpoint-topic.md), [Relay](./10-endpoint-relay.md), or [Event Hub](./11-endpoint-event-hub.md). |

## After you save

There is nothing to save in the Plug-in Registration Tool for this scenario. If a service-endpoint record with contract `9` already exists in the environment, do not edit it from the Service Bus walkthrough. Confirm what created it before you change it.

Source: [serviceendpoint EntityType](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/reference/serviceendpoint?view=dataverse-latest).
