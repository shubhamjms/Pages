---
title: 09 - Topic endpoint
summary: Register a Service Bus topic as designation Topic, then attach the step that posts the execution context.
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
---

Read the shared screens in [Common endpoint details](./07-service-endpoints.md) first. This page changes only the values that belong to a topic. The published form shows a queue. There is no separate topic dialog.

## This scenario

| Item | Set this |
| --- | --- |
| Command | **Register New Service Endpoint** |
| Designation | **Topic** |
| Stored contract | `5` |
| Azure object | A Service Bus topic |
| Policy rights | **Send** |
| Message format | **.NET Binary**, **JSON**, or **XML**. The listener must read the same one. |
| Listener at post time | No. A subscription receives the message. The post can succeed before your subscriber is running. |

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Register a topic endpoint
    accDescr: Create the Service Bus topic, paste its SAS connection string, set designation Topic, save, and then register a step.
    CREATE["Create the topic"] --> STRING["Copy the topic SAS string"]
    STRING --> FORM["Designation Topic"]
    FORM --> SAVE["Save"]
    SAVE --> STEP["Register New Step"]
```

## Create this first

1. Create the Service Bus topic in a namespace that uses SAS authorization.
2. Add a shared-access policy with **Send**. A topic does not need **Listen**.
3. Create the subscription that should receive the message. Dataverse posts to the topic, not to a subscription name.
4. Copy the topic string from [Where to get these values](#where-to-get-these-values). Do not copy the queue string or only the namespace string.

## Where to get these values

These values come from the topic in the Azure portal. The subscription is a listener setting. It is not a field on the registration form. The shared string parts are in [How the connection string fills the form](./07-service-endpoints.md#how-the-connection-string-fills-the-form).

1. Sign in to the [Azure portal](https://portal.azure.com).
2. Search for **Service Bus** and open the namespace that should receive the Dataverse post.
3. On the left menu, expand **Entities** and select **Topics**. If the topic does not exist, create it. The topic name is the path. It is not a queue name.
4. Open that topic. On its left menu, select **Shared access policies**.
5. A topic has no default policy. Select **Add**, name the policy, and select **Send**. A topic does not need **Listen**.
6. Open the policy and copy **Primary Connection String**. Do not copy only **Primary Key**.
7. Before you paste, confirm `EntityPath=` is the topic name. It must not be a subscription name, and it must not be `topic/Subscriptions/<name>`.

Create the subscription for the listener on the same topic. Open the topic, select **Subscriptions**, and select **+ Subscription**. The name you enter there is what the subscriber or function binding reads. Dataverse posts to the topic. Do not type the subscription name into the Plug-in Registration Tool.

| Azure value | Where it is | What it fills |
| --- | --- | --- |
| Namespace host | Namespace name plus `.servicebus.windows.net` | **Namespace Address** |
| Topic name | **Entities > Topics** | The path. This is `EntityPath`. |
| Subscription name | **Subscriptions** on that topic | Nothing in this tool. The listener uses it. |
| Policy name | **Shared access policies** on the topic | **SAS Key Name** |
| Policy secret | Inside **Primary Connection String** | **SAS Key** |
| **Send** | The same policy | Not a form field. Required before the post can succeed. |

`Endpoint=sb://<namespace>.servicebus.windows.net/;SharedAccessKeyName=<policy>;SharedAccessKey=<secret>;EntityPath=<topic>`

After **Next**, the path must be the topic. If it is empty, you pasted the namespace string. If it is a queue name, you pasted the wrong entity.

## Set these values

1. Select **Register > Register New Service Endpoint**.
2. Paste the topic connection string and select **Next**.
3. Set **Designation Type** to **Topic**. Do not leave the published example value **Queue**.
4. Confirm the path is the topic from that string. Do not treat the **Queue Name** caption on the published screenshot as a second field you must fill with a queue.
5. Set **Message Format**, keep **SASKey**, and leave **User Information Sent** as **None** unless the subscriber is approved to receive the caller.
6. Select **Save**.

The labeled form is on [Common endpoint details](./07-service-endpoints.md). Its **Designation Type** shows **Queue** because that is the published example. Change that field to **Topic**.

## Listener

A topic listener must use the Azure SDK. The subscriber reads a subscription. Dataverse does not wait for that subscriber to be running.

If an Azure Function is triggered by this topic, register the topic here. Do not register the function. Continue in [Function on a queue or hub](./13-endpoint-function-listener.md).

## Do not

| Do not | Why |
| --- | --- |
| Select **Queue** because the published screenshot says Queue | That screenshot is an example. This destination is a topic. |
| Paste a queue connection string | The path would not be the topic. |
| Register an HTTP function URL here | That is [Function HTTP trigger](./12-endpoint-function-http.md). |

## After you save

Register the step on the saved topic node. The shared step fields are in [Common endpoint details](./07-service-endpoints.md#register-the-endpoint-step).

Sources: [Walkthrough: Configure Microsoft Azure (SAS)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration), [Service Bus topics and subscriptions](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dotnet-how-to-use-topics-subscriptions), and [Service Bus shared access signatures](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-sas).
