---
title: 07 - Service endpoints
summary: Register the Azure endpoint first, choose a supported contract, and only then attach the step that posts the execution context.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## Register the endpoint first

**Register New Service Endpoint** stores an Azure destination. It does not upload a DLL, and it does not start your listener. Register this destination before **Register New Step**. A step cannot post to an endpoint that is not already in the tree.

Use this command for Azure Service Bus or Event Hubs. Use **Register New Web Hook** when the destination is an HTTP or HTTPS URL you host. Both are stored as service-endpoint records, but they are different dialogs and different contracts.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Register a service endpoint before its step
    accDescr: Create the Azure messaging entity, paste its SAS connection string, choose the designation type and message format, save the endpoint, and only then register a step.
    ENTITY["Azure queue, topic, relay, or event hub"] --> STRING["Copy its SAS connection string"]
    STRING --> DIALOG["Register New Service Endpoint"]
    DIALOG --> TYPE["Set designation type and message format"]
    TYPE --> SAVE["Save the endpoint"]
    SAVE --> STEP["Register New Step on that endpoint"]
```

1. Create the Azure messaging entity first. The documented entities are a Service Bus queue, topic, relay, or event hub. The namespace must use SAS authorization.
2. Give that entity a shared-access policy with at least **Send**. A two-way relay also needs **Listen**. Copy the entity connection string. Do not copy only the namespace.
3. In the Plug-in Registration Tool, connect to the target environment. The signed-in user needs the System Customizer or System Administrator role.
4. Select **Register > Register New Service Endpoint**.
5. Check **Let's Start with the connection string from the Azure Service Bus Portal** and paste the connection string.
6. Select **Next**.
7. On **Service Endpoint Registration**, set **Designation Type** and **Message Format**. Optionally set **User Information Sent** and **Description**. Confirm the name. The later system job uses that name.
8. Select **Save**. After a few seconds the endpoint appears under the connected organization. It still receives nothing until it has a step.

Registered service endpoints support only port 80 for HTTP and port 443 for HTTPS.

The Azure policy must allow **Send** before you copy the string. A two-way relay also needs **Listen**. Copy **Primary Connection String** for the queue, topic, relay, or event hub. Do not copy only the namespace, and do not copy the key into a note.

```screenshot-callouts
image: ../images/prt-endpoint-policy.png
title: Copy the Azure string
caption: Microsoft Learn Azure Service Bus policy. Send is required. Copy Primary Connection String for the messaging entity, not the namespace alone. The keys are masked.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration
labelsExpanded: true
railSide: right
callouts:
  - y: 155
    title: Send
    detail: Required. The endpoint uses this right to post the execution context.
  - y: 193
    title: Listen
    detail: Also required for a two-way relay. A queue does not need it.
  - y: 358
    title: Connection string
    detail: Copy Primary Connection String. Do not copy only the namespace.
```

```screenshot-callouts
image: ../images/prt-endpoint-connection.png
title: Paste the connection string
caption: Microsoft Learn first registration screen. Select the connection-string option and paste the entity string. The example key is already masked. Do not copy the fourthcoffee names.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration
labelsExpanded: true
callouts:
  - y: 36
    title: Use the connection string
    detail: Select this option. Do not type the namespace by hand.
  - y: 75
    title: Entity connection string
    detail: Paste the queue, topic, relay, or event hub string. The key is already masked.
  - y: 160
    title: No string option
    detail: Leave this unselected. This walkthrough starts from the Azure string.
  - y: 280
    title: Next
    detail: Continue to designation type and message format.
```

```screenshot-callouts
image: ../images/prt-endpoint-registration.png
title: Set the endpoint contract
caption: Microsoft Learn Service Endpoint Registration form. The example is a queue named myqueue. Choose the designation and format for your entity. The SAS key is masked.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration
labelsExpanded: true
callouts:
  - y: 106
    title: Name
    detail: The system job uses this name. Make it recognizable.
  - y: 131
    title: Namespace address
    detail: Filled from the connection string. This is the Service Bus namespace.
  - y: 159
    title: Designation Type
    detail: Queue in this example. Match the Azure entity, not a webhook.
  - y: 186
    title: Queue name
    detail: The path inside the namespace. A topic or relay shows its own path.
  - y: 213
    title: Message format
    detail: JSON here. The listener must read this same format.
  - y: 239
    title: Authorization type
    detail: SASKey for a current namespace. Do not choose ACS.
  - y: 292
    title: SAS key
    detail: The policy secret. It is masked. Do not copy it into a note.
  - y: 319
    title: User information
    detail: None unless the listener is approved to receive the caller.
  - y: 448
    title: Save
    detail: Saves the endpoint. It still needs a step before it receives posts.
```

```screenshot-callouts
image: ../images/prt-endpoint-saved.png
title: Endpoint saved in the tree
caption: Microsoft Learn tree after Save. The new node is a ServiceEndpoint, not an assembly. Select it before Register New Step. Do not copy the sample name.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration
labelsExpanded: true
callouts:
  - y: 118
    title: Register menu
    detail: The endpoint is created from Register, before any step.
  - y: 265
    title: Saved endpoint
    detail: The ServiceEndpoint node. Select it, then register its step.
```

## Supported types

**Designation Type** is the contract. It must match the Azure entity whose connection string you pasted. A queue contract does not post to a relay.

| Designation | Stored contract | Azure entity | Must a listener be running? |
| --- | --- | --- | --- |
| **Queue** | `2` | Service Bus queue | No. The queue holds the message until a listener reads it. |
| **Topic** | `5` | Service Bus topic | No. A subscription receives the message. The post can succeed before your subscriber is running. |
| **OneWay** | `1` | Service Bus relay | Yes. If nothing is listening, Dataverse cannot post the message. The listener's `Execute` method returns nothing. |
| **TwoWay** | `4` | Service Bus relay | Yes. The listener can return a string. The out-of-box endpoint plug-in does not use that string. |
| **Rest** | `3` | REST relay | Yes. This is the two-way pattern against a REST endpoint. The out-of-box plug-in does not use the returned string. |
| **Event Hub** | `7` | Event Hubs | No active relay is required. A consumer reads retained events. This is not a reply to the original Dataverse save. |

Queue and topic listeners must use the Azure SDK. One-way, two-way, and REST listeners must already be listening when Dataverse posts.

The same table can store other contract values. Do not select them in this dialog unless the captured form shows them:

| Stored contract | Value | Use this dialog? |
| --- | --- | --- |
| **Queue (Persistent)** | `6` | Only if the live designation list shows it. Do not guess it from the Queue row. |
| **Webhook** | `8` | No. Use **Register New Web Hook**. |
| **Event Grid** | `9` | No. This value is not part of the Service Bus registration walkthrough. |
| **Managed Data Lake** | `10` | No. Not a Service Bus destination. |
| **Container Storage** | `11` | No. Not a Service Bus destination. |

**Message Format** is independent of the designation. The listener must read the same format:

| Form choice | What the listener sees | Use it when |
| --- | --- | --- |
| **.NET Binary** | Content type `application/msbin1` | The listener is .NET and can deserialize `RemoteExecutionContext` directly. |
| **JSON** | Content type `application/json` | The listener is not .NET, or you want a readable body. This is the usual choice. |
| **XML** | Content type `application/xml` | The listener expects XML. |

**User Information Sent** is stored as the user claim: `None`, `UserId`, or `UserInfo`. Use `None` unless the listener is approved to receive the caller's identifier.

## What can be registered as an endpoint

This command registers the Azure destination, not your listener program and not a Dataverse table.

| Can be registered here | What you supply |
| --- | --- |
| Service Bus queue | Entity connection string, designation **Queue** |
| Service Bus topic | Entity connection string, designation **Topic** |
| Service Bus relay | Entity connection string, designation **OneWay**, **TwoWay**, or **Rest** |
| Event hub | Entity connection string, designation **Event Hub** |

| Cannot be registered here | Use instead |
| --- | --- |
| An HTTP or HTTPS URL you host | **Register New Web Hook** |
| A compiled plug-in DLL | **Register New Assembly**, then a step on the plug-in type |
| A virtual-table external database | **Register New Data Provider**, after the provider assembly is registered |
| A Service Bus namespace with no queue, topic, relay, or event hub | Create the messaging entity first, then paste that entity's connection string |
| An endpoint on a port other than 80 or 443 | Change the Azure address. Another port is not a valid registration. |
| A listener that has not been deployed | You can still register a queue, topic, or event hub. A relay registration will fail at post time until the listener is running. |

The connection string fills the address and SAS authorization. Confirm these stored values rather than retyping the secret:

| Stored value | What it identifies |
| --- | --- |
| **Name** | The registration name. The system job uses this same name. |
| **Description** | Your note. It is not the message body sent to Azure. |
| **Solution Namespace** | The Service Bus namespace, not the Dataverse solution. |
| **Path** | The queue, topic, relay, or event hub inside that namespace. |
| **Namespace Address** | The full address Dataverse posts to. It must agree with the namespace and path. |
| **SAS Key Name** | The shared-access policy name, not a Dataverse user. |
| **SAS Key** | The policy secret. Crop it out of every screenshot. |
| **Authorization Type** | **SAS Key** for this walkthrough. ACS is a legacy option. Do not select it for a SAS namespace. |

Select **Save**. The endpoint is now in the tree. The next action is the step, not a second endpoint registration.

## Register the endpoint step

1. Select the new service endpoint.
2. Select **Register > Register New Step**.
3. Set **Message** and **Primary Entity**. The Azure walkthrough uses `Create` and `account` only as an example. Use the message and table you actually need.
4. Set the stage. A service-endpoint post is asynchronous. It is not a way to reject the original save.
5. Leave configuration boxes empty. An endpoint step does not take plug-in configuration.
6. Select **Register New Step**.

```screenshot-callouts
image: ../images/prt-endpoint-step.png
title: Step on a service endpoint
caption: Microsoft Learn example. The handler is a service endpoint, not a C# class. The walkthrough uses Create of account only as an example.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-register-azure-aware-plug-in-using-plug-in-registration-tool
labelsExpanded: true
callouts:
  - y: 148
    title: Message
    detail: Choose the operation that should post the context.
  - y: 178
    title: Primary Entity
    detail: Use the table you need, not the example account table.
  - y: 280
    title: Endpoint handler
    detail: The handler is the service endpoint, not a plug-in class.
  - y: 360
    title: Execution order
    detail: Rank this post among other steps in the same stage.
  - y: 540
    title: Post-operation
    detail: An endpoint post is asynchronous. It cannot reject the save.
  - y: 608
    title: Register New Step
    detail: Register only after the message and table are correct.
```

The post happens after the operation is queued. Microsoft's walkthrough says to wait and then open the system job with the same name as the endpoint. The job can be successful, waiting, or failed. A failed job is the first place to read the error. It is not fixed by registering the endpoint a second time.

## Still to capture

The endpoint step above is labeled. These screens are not in the current image set:

| Screenshot | Labels to place |
| --- | --- |
| System Jobs list | Job whose name matches the endpoint; status |

Sources: [Walkthrough: Configure Microsoft Azure (SAS)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration), [Walkthrough: Register an Azure-aware plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-register-azure-aware-plug-in-using-plug-in-registration-tool), [Write a listener application](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/write-listener-application-azure-solution), and [serviceendpoint EntityType](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/reference/serviceendpoint?view=dataverse-latest).
