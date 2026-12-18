---
title: 08 - Queue endpoint
summary: Register a Service Bus queue as designation Queue, then attach the step that posts the execution context.
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
---

Read the shared screens in [Common endpoint details](./07-service-endpoints.md) first. This page changes only the values that belong to a queue.

## This scenario

| Item | Set this |
| --- | --- |
| Command | **Register New Service Endpoint** |
| Designation | **Queue** |
| Stored contract | `2` |
| Azure object | A Service Bus queue |
| Policy rights | **Send** |
| Message format | **.NET Binary**, **JSON**, or **XML**. The listener must read the same one. |
| Listener at post time | No. The queue holds the message until a listener reads it. |

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Register a queue endpoint
    accDescr: Create the Service Bus queue, paste its SAS connection string, set designation Queue, save, and then register a step.
    CREATE["Create the queue"] --> STRING["Copy the queue SAS string"]
    STRING --> FORM["Designation Queue"]
    FORM --> SAVE["Save"]
    SAVE --> STEP["Register New Step"]
```

## Create this first

1. Create the Service Bus queue in a namespace that uses SAS authorization.
2. Add a shared-access policy with **Send**. A queue does not need **Listen**.
3. Copy the queue string from [Where to get these values](#where-to-get-these-values). Do not copy only the namespace string.

## Where to get these values

These values come from the queue in the Azure portal. The tool splits the connection string. [How the connection string fills the form](./07-service-endpoints.md#how-the-connection-string-fills-the-form) shows the shared parts.

1. Sign in to the [Azure portal](https://portal.azure.com).
2. Search for **Service Bus** and open the namespace that should receive the Dataverse post.
3. On the left menu, expand **Entities** and select **Queues**. If the queue does not exist, select **+ Queue** and enter its name. That name is the path.
4. Open that queue. On its left menu, select **Shared access policies**.
5. A queue has no default policy. Select **Add**, name the policy, and select **Send**. A queue does not need **Listen**.
6. Open the policy and copy **Primary Connection String**. Do not copy only **Primary Key**.
7. Before you paste, confirm the string contains `EntityPath=` and the queue name from step 3.

**RootManageSharedAccessKey** is on the Service Bus namespace, not on the queue. Its string has no `EntityPath`. The published policy image is that namespace blade. Use it to recognize **Send** and **Primary Connection String**, then copy the string from the queue policy.

| Azure value | Where it is | What it fills |
| --- | --- | --- |
| Namespace host | Namespace name plus `.servicebus.windows.net` | **Namespace Address**, as `sb://` plus that host |
| Queue name | **Entities > Queues** | **Queue Name**. This is `EntityPath`. |
| Policy name | **Shared access policies** on the queue | **SAS Key Name**. This is `SharedAccessKeyName`. |
| Policy secret | Inside **Primary Connection String** | **SAS Key**. Do not paste the key by itself. |
| **Send** | The same policy | Not a form field. The post fails later if this claim is missing. |

`Endpoint=sb://<namespace>.servicebus.windows.net/;SharedAccessKeyName=<policy>;SharedAccessKey=<secret>;EntityPath=<queue>`

After **Next**, compare the form with that string. If **Queue Name** is empty, you pasted the namespace string. Go back and copy the queue policy string. Do not save the sample name `myqueue`.

## Set these values

1. Select **Register > Register New Service Endpoint**.
2. Select **Let's Start with the connection string from the Azure Service Bus Portal** and paste the queue string.
3. Select **Next**.
4. Set **Designation Type** to **Queue**. The published form labels the path **Queue Name**. Confirm it matches the queue in the connection string.
5. Set **Message Format**. **JSON** is the usual choice when the listener is not .NET.
6. Leave **Authorization Type** as **SASKey**. Do not choose ACS.
7. Leave **User Information Sent** as **None** unless the listener is approved to receive the caller.
8. Select **Save**.

```screenshot-callouts
image: ../images/prt-endpoint-registration.png
title: Queue on the shared form
caption: Microsoft Learn Service Endpoint Registration form. This published example is a queue named myqueue. Use your own queue name. The SAS key is masked.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration
labelsExpanded: true
callouts:
  - y: 159
    title: Designation Queue
    detail: This page uses Queue. Do not leave a relay or topic here.
  - y: 186
    title: Queue name
    detail: The queue path from the connection string. Not the namespace.
  - y: 213
    title: Message format
    detail: JSON in the example. The listener must read this same format.
  - y: 239
    title: SASKey
    detail: Keep SASKey. Do not choose ACS for a SAS namespace.
  - y: 448
    title: Save
    detail: Saves the queue endpoint. It still needs a step.
```

## Listener

The queue holds the message. Dataverse can post before your listener is running. A queue listener must use the Azure SDK. It does not need to be a running Service Bus relay.

If an Azure Function is triggered by this queue, do not register the function. Register this queue, then read [Function on a queue or hub](./13-endpoint-function-listener.md).

## Do not

| Do not | Why |
| --- | --- |
| Paste a topic, relay, or event hub string and leave **Queue** selected | The designation must match the entity in the string. |
| Register the function URL on this page | An HTTP function is [Function HTTP trigger](./12-endpoint-function-http.md). |
| Copy the sample name `myqueue` | It is Microsoft's example, not your queue. |

## After you save

The endpoint appears in the tree and still receives nothing. Register the step on that node. The shared step fields are in [Common endpoint details](./07-service-endpoints.md#register-the-endpoint-step).

Sources: [Walkthrough: Configure Microsoft Azure (SAS)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration), [Create a Service Bus queue in the portal](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-quickstart-portal), and [Service Bus shared access signatures](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-sas).
