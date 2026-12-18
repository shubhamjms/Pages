---
title: 15 - Webhooks
summary: Register the webhook first, choose a supported authentication type, and then register the step that posts the execution context.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## Register the webhook first

A webhook is a service endpoint with contract `8`. Register the webhook before you register its step. Dataverse posts the execution context to the **Endpoint URL** only after both records exist. The Plug-in Registration Tool stores the registration. It does not host the endpoint.

The endpoint owner must already know which of the three authentication options the URL expects. Do not invent a fourth option in the dialog.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Register a webhook before its step
    accDescr: Confirm the URL and its authentication, register the webhook, and only then register the step that posts the execution context.
    READY["URL on port 80 or 443"] --> AUTH["Owner names the authentication type"]
    AUTH --> REG["Register New Web Hook"]
    REG --> SAVE["Save the webhook"]
    SAVE --> STEP["Register New Step on that webhook"]
```

An Azure Function HTTP trigger is registered on [Function HTTP trigger](./12-endpoint-function-http.md), using this webhook dialog. A function that only listens to a queue, topic, or event hub is not registered here. Open [Function on a queue or hub](./13-endpoint-function-listener.md). Event Grid is not this dialog. Open [Event Grid](./14-endpoint-event-grid.md).

```screenshot-callouts
image: ../images/prt-webhook-menu.png
title: Register the function here
caption: Microsoft Learn Register menu. An Azure Function HTTP trigger uses Register New Web Hook. Register New Service Endpoint is for Service Bus or Event Hubs, not the function URL.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook
labelsExpanded: true
callouts:
  - y: 332
    title: Not the function
    detail: Service Bus or Event Hubs. Not an Azure Function URL.
  - y: 371
    title: Azure Function
    detail: Register the HTTP trigger here. Shortcut Ctrl+W.
```

1. Confirm the URL. HTTP must use port 80. HTTPS must use port 443. No other port can be registered.
2. Ask the endpoint owner which authentication it validates: **HttpHeader**, **WebhookKey**, or **HttpQueryString**.
3. In the connected tool, select **Register > Register New Web Hook**. The documented shortcut is Ctrl+W.
4. Enter **Name**, **Endpoint URL**, and the authentication value. The value area changes with the authentication type.
5. Save the webhook. It appears in the tree and still receives nothing.
6. Select that webhook and use **Register New Step**. The step says which message and table post to it.

## What can be registered as a webhook

| Can be registered here | Condition |
| --- | --- |
| An HTTP endpoint you control | Port 80 only, and it must accept the posted execution context. |
| An HTTPS endpoint you control | Port 443 only, and it must reject a request that lacks the expected authentication. |
| An Azure Function | Use **WebhookKey** and enter only the secret value. The function expects the query name `code`. |
| Any of the three authentication schemes | The endpoint must validate the value Dataverse sends. Dataverse does not apply your business rules. |

| Cannot be registered here | Use instead |
| --- | --- |
| Azure Service Bus queue, topic, relay, or event hub | **Register New Service Endpoint** |
| A compiled plug-in class | **Register New Assembly**, then a step on that type |
| A virtual-table external database | **Register New Data Provider** |
| A URL on a port other than 80 or 443 | Change the endpoint. The registration cannot store another port. |
| An authentication scheme that is not a header, a `code` query value, or query pairs | The endpoint must accept one of the three supported types. |
| The step itself | Save the webhook first. The step is the next dialog. |

## Supported authentication types

There are three supported types. The endpoint must allow the one you select. Microsoft requires the same three pieces of information for every type:

| Field | What to enter | How the tool uses it |
| --- | --- | --- |
| **Name** | A unique description of this webhook. | Identifies the registration and its system job. |
| **Endpoint URL** | The URL that receives the execution context. | Must be reachable on port 80 for HTTP or port 443 for HTTPS. No other port is supported. |
| **Authentication** | `HttpHeader`, `WebhookKey`, or `HttpQueryString`. | Selects where the proof of origin is placed. The endpoint owner decides which one is valid. |

The value area changes with the authentication type. Its on-screen caption will be labeled from the captured dialog. What you type is not the same for every type:

| Authentication | What you enter | What Dataverse sends |
| --- | --- | --- |
| **HttpHeader** | One or more header pairs, such as a key and value on separate lines. | Those headers on the HTTP request. |
| **WebhookKey** | Only the secret value. Do not type `?code=` or the key name. | A query string `?code=` plus that value. This matches Azure Functions, which expect the key name `code`. |
| **HttpQueryString** | One or more query pairs. | Those pairs on the URL. |

The stored authentication value can be set here, but it cannot be read back from the registration. If you lose it, set a new value. Do not include the value in a screenshot.

## Azure Functions

There is no Register New Azure Function command. Open the page that matches the function you built:

| Function | Open this page |
| --- | --- |
| HTTP trigger | [Function HTTP trigger](./12-endpoint-function-http.md). It uses this webhook dialog and **WebhookKey**. |
| Service Bus or Event Hub trigger | [Function on a queue or hub](./13-endpoint-function-listener.md). Register the entity, not the function. |
| Event Grid trigger | [Event Grid](./14-endpoint-event-grid.md). It is not this dialog. |

Any request that does not carry the expected authentication should fail at the endpoint. Dataverse does not check your business rules. The endpoint does.

## Register the webhook step

Registering the step is like registering a plug-in step, with two differences:

- You cannot enter secure or unsecure configuration.
- The handler is the webhook, not a C# class.

You still choose the message, table, filtering attributes, stage, execution mode, and whether a successful asynchronous system job is deleted. If the message supports filtering attributes and you leave them empty, the tool prompts you to set them. Set them. An unfiltered Update step posts every update of that table.

| Mode | What you can learn from it | Limit |
| --- | --- | --- |
| **Asynchronous** | A system job records success or failure. Review it under **Settings > System > System Jobs**. Delete successful jobs only to save space. | The original Dataverse operation can already have committed. |
| **Synchronous** | The post happens immediately, so the operation waits. | If the remote endpoint accepts the post and the Dataverse operation later rolls back, the remote post cannot be recalled. |

A webhook can also be called by plug-in or workflow code without a registered step. That is a different design. This dialog only creates the endpoint registration.

```screenshot-callouts
image: ../images/prt-webhook-step.png
title: Step on a webhook
caption: Microsoft Learn webhook step. The handler is the webhook. Filtering attributes limit which updates are posted. Do not copy the contact example unless that is your table.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook
labelsExpanded: true
callouts:
  - y: 145
    title: Message
    detail: Choose the operation that posts the execution context.
  - y: 205
    title: Filtering Attributes
    detail: On Update, list the columns that should trigger the post.
  - y: 248
    title: Webhook handler
    detail: The handler is the webhook, not a C# class.
  - y: 410
    title: Stage and mode
    detail: Asynchronous records a system job. Synchronous waits.
  - y: 455
    title: Delete successful jobs
    detail: Removes successful system jobs. It does not delete the row.
  - y: 515
    title: Register New Step
    detail: Register after the message, table, and filters are set.
```

## Still to capture

The Register menu and webhook step above are labeled. Microsoft Learn has not published the webhook registration dialog, so there is no official image of the **WebhookKey** value area or of a separate Azure Function form. Do not invent one. The secret must stay out of any later capture. |

Sources: [Register a WebHook](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook) and [Use webhooks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks).
