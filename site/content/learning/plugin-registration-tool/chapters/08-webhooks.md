---
title: 08 - Webhooks
summary: Register an HTTPS webhook, choose its authentication, and then register the step that posts the execution context.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
---

## What a webhook registration is

A webhook is a service endpoint with contract `8`. Dataverse posts the execution context to the **Endpoint URL**. The endpoint must accept that post and must validate the authentication value. The Plug-in Registration Tool stores the registration. It does not host the endpoint.

Select **Register > Register New Web Hook**. The documented shortcut is Ctrl+W.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Webhook registration
    accDescr: Register the webhook with a name, HTTPS endpoint, and one authentication option. Then register a step. Asynchronous delivery creates a system job. Synchronous delivery cannot be recalled after the remote post is sent.
    URL["HTTPS endpoint you control"] --> REG["Register New Web Hook"]
    REG --> AUTH{"Which authentication does the endpoint expect?"}
    AUTH --> HEADER["HttpHeader"]
    AUTH --> KEY["WebhookKey"]
    AUTH --> QUERY["HttpQueryString"]
    HEADER --> STEP["Register New Step"]
    KEY --> STEP
    QUERY --> STEP
    STEP --> MODE{"Execution mode"}
    MODE -->|Asynchronous| JOB["System job records success or failure"]
    MODE -->|Synchronous| NOW["Post happens immediately and cannot be recalled"]
```

## Webhook fields

Microsoft requires three pieces of information:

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

The Register menu and webhook step above are labeled. The webhook registration dialog is not. Capture it with the secret cropped:

| Screenshot | Labels to place |
| --- | --- |
| Webhook dialog with **WebhookKey** selected | Name; Endpoint URL; Authentication; value area, with the secret cropped out |
| Same dialog with **HttpHeader** selected | Header value area, so the label difference is visible |

Sources: [Register a WebHook](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook) and [Use webhooks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks).
