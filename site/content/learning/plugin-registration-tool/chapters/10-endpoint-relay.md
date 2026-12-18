---
title: 10 - Relay endpoint
summary: Register a Service Bus relay as OneWay, TwoWay, or Rest, and have the listener running before Dataverse posts.
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
---

Read the shared screens in [Common endpoint details](./07-service-endpoints.md) first. A relay is one Azure object and three designations. Pick the row that matches what the listener does. There is no fourth relay dialog.

## This scenario

| Item | OneWay | TwoWay | Rest |
| --- | --- | --- | --- |
| Command | **Register New Service Endpoint** | **Register New Service Endpoint** | **Register New Service Endpoint** |
| Designation | **OneWay** | **TwoWay** | **Rest** |
| Stored contract | `1` | `4` | `3` |
| Azure object | Service Bus relay | Service Bus relay | REST relay |
| Policy rights | **Send** | **Send** and **Listen** | **Send** and **Listen** |
| Message format | **.NET Binary**, **JSON**, or **XML** | **.NET Binary**, **JSON**, or **XML** | **.NET Binary**, **JSON**, or **XML** |
| Listener at post time | Must already be listening | Must already be listening | Must already be listening |
| What the listener returns | Nothing | A string. The out-of-box endpoint plug-in does not use it. | A string. The out-of-box endpoint plug-in does not use it. |

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Choose a relay designation
    accDescr: A relay that returns nothing is OneWay. A relay that can return a string is TwoWay. The same return pattern against a REST relay is Rest. All three must be listening when Dataverse posts.
    RELAY["Relay is already created"] --> RETURN{"Can the listener return a string?"}
    RETURN -->|No| ONE["OneWay, policy Send"]
    RETURN -->|Yes, Service Bus relay| TWO["TwoWay, policy Send and Listen"]
    RETURN -->|Yes, REST relay| REST["Rest, policy Send and Listen"]
```

## Create this first

1. Create the relay in a namespace that uses SAS authorization.
2. For **OneWay**, the policy needs **Send**.
3. For **TwoWay** or **Rest**, the policy needs **Send** and **Listen** before you copy the string.
4. Copy the relay string from [Where to get these values](#where-to-get-these-values), not only the namespace.

**Listen** is the extra right. A queue does not need it. A two-way or REST relay does.

```screenshot-callouts
image: ../images/prt-endpoint-policy.png
title: Relay policy rights
caption: Microsoft Learn Azure Service Bus policy. Send is required for every relay. Listen is also required for TwoWay and Rest. Copy Primary Connection String. The keys are masked.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration
labelsExpanded: true
railSide: right
callouts:
  - y: 155
    title: Send
    detail: Required for OneWay, TwoWay, and Rest.
  - y: 193
    title: Listen
    detail: Required for TwoWay and Rest. OneWay does not need it.
  - y: 358
    title: Connection string
    detail: Copy the relay string, not only the namespace.
```

## Where to get these values

A relay used by this form is a WCF relay, not a hybrid connection and not a queue. Current Azure portal puts it under **Relays**. Older relays can still appear under a Service Bus namespace. The path is the relay name in either place. The shared string parts are in [How the connection string fills the form](./07-service-endpoints.md#how-the-connection-string-fills-the-form).

1. Sign in to the [Azure portal](https://portal.azure.com).
2. Search for **Relays** and open the Relay namespace. Do not open **Hybrid Connections**.
3. Open **WCF Relays**. If the relay does not exist, create it. Its name is the path you must see after **Next**.
4. On the Relay namespace page, select **Shared access policies** on the left menu.
5. Select the policy. **OneWay** needs **Send**. **TwoWay** and **Rest** need **Send** and **Listen**. **RootManageSharedAccessKey** includes both, because **Manage** covers them. A narrower policy is enough when it has the claims this designation needs.
6. Copy **Primary Connection String**. Do not copy only **Primary Key**.
7. If the relay already lives under a Service Bus namespace instead of a Relay namespace, open that relay there and copy its connection string. The path is still the relay name.

The labeled image on this page is the namespace policy blade. It shows where **Send**, **Listen**, and **Primary Connection String** are. A namespace string may not include `EntityPath`. After **Next**, if the path is empty, type the WCF relay name from step 3. Do not type a hybrid connection name, a queue name, or a topic name.

| Azure value | Where it is | What it fills |
| --- | --- | --- |
| Namespace host | Relay namespace name plus `.servicebus.windows.net` | **Namespace Address** |
| Relay name | **WCF Relays** | The path. Not a queue name. |
| Policy name | **Shared access policies** | **SAS Key Name** |
| Policy secret | Inside **Primary Connection String** | **SAS Key** |
| **Send** | The same policy | Required for **OneWay**, **TwoWay**, and **Rest**. Not a form field. |
| **Listen** | The same policy | Required for **TwoWay** and **Rest**. **OneWay** does not need it. |

## Set these values

1. Select **Register > Register New Service Endpoint** and paste the relay connection string.
2. Set **Designation Type** to **OneWay**, **TwoWay**, or **Rest**. Do not leave **Queue**, which is what the published form shows.
3. Confirm the path is the relay path from the connection string.
4. Set **Message Format**, keep **SASKey**, and leave **User Information Sent** as **None** unless the listener is approved to receive the caller.
5. Select **Save**.

**Rest** is the two-way pattern against a REST relay. It is not a way to register an arbitrary website. An HTTP URL you host is [Function HTTP trigger](./12-endpoint-function-http.md) or [Webhooks](./15-webhooks.md).

## Listener

One-way, two-way, and REST listeners must already be listening when Dataverse posts. If nothing is listening, Dataverse cannot post the message. A queue or topic does not have this limit. A relay does.

The **OneWay** listener's `Execute` method returns nothing. **TwoWay** and **Rest** can return a string. The out-of-box endpoint plug-in does not use that string, so do not register TwoWay or Rest in order to send a result back into the original Dataverse save.

## Do not

| Do not | Why |
| --- | --- |
| Register a relay as **Queue** | The queue holds a message. A relay needs a running listener. |
| Omit **Listen** on TwoWay or Rest | The post cannot complete the two-way contract. |
| Expect the returned string to change the Dataverse row | The out-of-box plug-in does not use it. |

## After you save

Start the listener before you rely on the post. Then register the step on the saved relay node. The shared step fields are in [Common endpoint details](./07-service-endpoints.md#register-the-endpoint-step).

Sources: [Walkthrough: Configure Microsoft Azure (SAS)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration), [Create a Relay namespace](https://learn.microsoft.com/en-us/azure/azure-relay/relay-create-namespace-portal), and [Write a listener application](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-listener-application-azure-solution).
