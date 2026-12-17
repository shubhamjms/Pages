---
title: 07 - Service endpoints
summary: Register an Azure Service Bus or Event Hubs endpoint, then attach the step that posts the execution context.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## What this action does

**Register New Service Endpoint** stores an Azure destination. It does not upload a DLL and it does not run your listener. After the endpoint exists, **Register New Step** tells Dataverse which message and table should post the execution context to it.

Use this for Azure Service Bus or Event Hubs. Use a webhook when the destination is your own HTTPS URL. The two registrations are different even though Dataverse stores both as service-endpoint records.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Service endpoint registration
    accDescr: Configure an Azure namespace with SAS authorization, register the service endpoint, then register a step for the message and table. A queue can receive the post without a running listener. A relay needs a listener. Check the system job for the result.
    AZURE["Azure namespace with SAS authorization"] --> DIALOG["Register New Service Endpoint"]
    DIALOG --> STEP["Register New Step on that endpoint"]
    STEP --> EVENT["Message runs in Dataverse"]
    EVENT --> POST["Execution context is posted"]
    POST --> JOB["System job shows success, waiting, or failure"]
```

## Before you open the dialog

- The signed-in user needs permission to register, normally System Customizer or System Administrator.
- The Azure namespace must already allow SAS authorization. Dataverse posts to that namespace.
- A queue can hold the message. A relay, topic subscription, or other listener-based endpoint needs an application listening. Otherwise the post has nowhere to go.
- The endpoint URL uses port 80 for HTTP or port 443 for HTTPS. Another port is not a valid registration.

## Endpoint fields

The dialog collects the values stored on the service endpoint. Capture the live dialog before treating a caption as final. These are the values the registration needs:

| Field | What to enter | Why it matters |
| --- | --- | --- |
| **Name** | A unique name for this destination. | The system job uses this name, so make it recognizable in **Settings > System > System Jobs**. |
| **Description** | What the endpoint receives and which system owns it. | This is the note a later administrator sees. It is not sent to Azure as the message body. |
| **Solution Namespace** | The Azure Service Bus namespace. | Identifies the namespace, not the Dataverse solution and not the queue. |
| **Path** | The queue, topic, or relay path inside that namespace. | The namespace alone does not say which queue receives the post. |
| **Contract** | `Queue`, `Topic`, `OneWay`, `TwoWay`, `Rest`, or `Event Hub`, matching the Azure entity you configured. | The contract must match the Azure entity. A queue contract does not post to a relay. |
| **User Information Sent** | `None` or `UserId`. | `UserId` includes the calling user's identifier in the posted context. Use `None` unless the listener is approved to receive that identifier. |
| **Message Format** | `.NET Binary`, `JSON`, or `XML`. | The listener must deserialize the same format. JSON is the usual choice for a non-.NET listener. |
| **Authorization Type** | `SAS Key` for a current SAS namespace. | ACS is a legacy option. Do not select it for a namespace that was configured with SAS. |
| **SAS Key Name** | The shared-access policy name. | This is the policy name, not the Dataverse user and not the namespace. |
| **SAS Key** | The key for that policy. | Treat it as a secret. Do not paste it into a note, screenshot, or source file. |
| **Namespace Address** | The Service Bus address for the namespace. | Confirms where Dataverse posts. It should agree with the namespace and path. |

Select the command that saves the endpoint. The endpoint now appears in the tree. It still receives nothing until it has a step.

## Register the endpoint step

1. Select the new service endpoint.
2. Select **Register > Register New Step**.
3. Set **Message** and **Primary Entity**. The Azure walkthrough uses `Create` and `account` only as an example. Use the message and table you actually need.
4. Set the stage. A service-endpoint post is asynchronous. It is not a way to reject the original save.
5. Leave configuration boxes empty. An endpoint step does not take plug-in configuration.
6. Select **Register New Step**.

The post happens after the operation is queued. Microsoft's walkthrough says to wait and then open the system job with the same name as the endpoint. The job can be successful, waiting, or failed. A failed job is the first place to read the error. It is not fixed by registering the endpoint a second time.

## Capture later

| Screenshot | Labels to place |
| --- | --- |
| Register New Service Endpoint | Name; Description; Solution Namespace; Path; Contract; User Information Sent; Message Format; Authorization Type; SAS Key Name; SAS Key; Namespace Address |
| Register New Step opened from the endpoint | Handler showing the endpoint rather than a C# class; Message; Primary Entity; Asynchronous |
| System Jobs list | Job whose name matches the endpoint; status |

Sources: [Walkthrough: Register an Azure-aware plug-in](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-register-azure-aware-plug-in-using-plug-in-registration-tool) and [Azure integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration).
