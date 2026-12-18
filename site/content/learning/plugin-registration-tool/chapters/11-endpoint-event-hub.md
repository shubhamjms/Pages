---
title: 11 - Event Hub endpoint
summary: Register an event hub as designation Event Hub, with XML or JSON and SAS authorization only.
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
---

Read the shared screens in [Common endpoint details](./07-service-endpoints.md) first. An event hub uses the same Service Endpoint Registration form. Microsoft has not published a separate Event Hub dialog. The published form shows **Queue**. Change the designation.

## This scenario

| Item | Set this |
| --- | --- |
| Command | **Register New Service Endpoint** |
| Designation | **Event Hub** |
| Stored contract | `7` |
| Azure object | An event hub |
| Policy rights | SAS authorization only. Copy the event hub connection string. |
| Message format | **XML** or **JSON** only. Do not select **.NET Binary**. |
| Listener at post time | No active relay is required. A consumer reads retained events. This is not a reply to the original Dataverse save. |

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Register an event hub endpoint
    accDescr: Create the event hub, paste its SAS connection string, set designation Event Hub and XML or JSON, save, and then register a step.
    CREATE["Create the event hub"] --> STRING["Copy the event hub SAS string"]
    STRING --> FORM["Designation Event Hub"]
    FORM --> FORMAT["XML or JSON"]
    FORMAT --> STEP["Register New Step"]
```

## Create this first

1. Create the event hub in Azure. An Azure subscription and an event hub license are required.
2. Copy the event hub connection string. Do not copy a Service Bus queue, topic, or relay string.
3. Confirm the namespace uses SAS. ACS is not permitted for this designation. Copy the event hub string from [Where to get these values](#where-to-get-these-values).

## Where to get these values

Copy the string for the event hub, not the string for the Event Hubs namespace. The namespace string can post to every event hub in that namespace, and it does not name this one. The shared string parts are in [How the connection string fills the form](./07-service-endpoints.md#how-the-connection-string-fills-the-form).

1. Sign in to the [Azure portal](https://portal.azure.com).
2. In the search box, enter **Event Hubs**, and then select **Event Hubs**.
3. Open your Event Hubs namespace.
4. On the left menu, select **Event Hubs** under **Entities**, and then select the event hub. Its name is the path.
5. On the event hub page, select **Shared access policies** under **Settings**.
6. An event hub has no default policy. Create a policy with **Send**. **Listen** is for a consumer. Dataverse only needs **Send** to post. **Manage** is more access than this registration needs.
7. Select the policy, then select the copy button next to **Connection string-primary key**. Event Hubs uses that label. It is the same kind of string that Service Bus calls **Primary Connection String**.
8. Confirm the copied string contains `EntityPath=` and the event hub name. Do not copy **RootManageSharedAccessKey** from the namespace page. That string has no `EntityPath`.

A consumer group is not a field on this form. A function or other consumer chooses it. The default name is `$Default`. Do not look for it on **Service Endpoint Registration**.

| Azure value | Where it is | What it fills |
| --- | --- | --- |
| Namespace host | Event Hubs namespace name plus `.servicebus.windows.net` | **Namespace Address** |
| Event hub name | **Entities > Event Hubs** | The path. This is `EntityPath`. |
| Policy name | **Shared access policies** on that event hub | **SAS Key Name** |
| Policy secret | Inside **Connection string-primary key** | **SAS Key** |
| **Send** | The same policy | Not a form field. Required for the post. |
| Consumer group | The event hub, or the function binding | Nothing in this tool. |

`Endpoint=sb://<namespace>.servicebus.windows.net/;SharedAccessKeyName=<policy>;SharedAccessKey=<secret>;EntityPath=<event-hub>`

After **Next**, set **Designation Type** to **Event Hub** and **Message Format** to **XML** or **JSON**. The string does not choose those two fields.

## Set these values

1. Select **Register > Register New Service Endpoint**.
2. Paste the event hub connection string and select **Next**.
3. Set **Designation Type** to **Event Hub**. Do not leave **Queue**.
4. Set **Message Format** to **XML** or **JSON**.
5. Keep SAS authorization. Do not choose another authorization type.
6. Leave **User Information Sent** as **None** unless the consumer is approved to receive the caller.
7. Select **Save**.

The labeled form is on [Common endpoint details](./07-service-endpoints.md). Use it for the field positions. Change **Designation Type** and restrict **Message Format** as this page says.

## Listener

A consumer reads retained events. Dataverse does not wait for a relay listener, and the event is not a reply that can reject the original save. Register a step for the table and message that should publish the event. That step is the same shared step as the other service endpoints.

If an Azure Function is triggered by this event hub, register the event hub here. Do not register the function. Continue in [Function on a queue or hub](./13-endpoint-function-listener.md).

## Do not

| Do not | Why |
| --- | --- |
| Select **.NET Binary** | Event Hub allows **XML** or **JSON** only. |
| Choose **Event Hub** for an Event Grid function | Event Grid is [Event Grid](./14-endpoint-event-grid.md). |
| Expect a separate Event Hub registration form | Microsoft documents the same PRT form and a contract type of **Event Hub**. |

## After you save

Register the step on the saved event hub node. The shared step fields are in [Common endpoint details](./07-service-endpoints.md#register-the-endpoint-step). Check the system job with the same name as the endpoint. A failed job is the first place to read the error.

Sources: [Work with Dataverse event data in your Azure Event Hub solution](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/work-event-data-azure-event-hub-solution), [Get an Event Hubs connection string](https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-get-connection-string), and [Walkthrough: Configure Microsoft Azure (SAS)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration).
