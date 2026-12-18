---
title: 12 - Azure Function HTTP trigger
summary: Register an HTTP-triggered Azure Function as a webhook with WebhookKey, not as a service-endpoint designation.
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
---

This is not **Register New Service Endpoint**. An HTTP-triggered Azure Function is a webhook. Read the shared webhook fields in [Webhooks](./15-webhooks.md) after you confirm this is the function you built.

## This scenario

| Item | Set this |
| --- | --- |
| Command | **Register New Web Hook** |
| Designation | None. There is no Azure Function designation. |
| Stored contract | `8`, because a webhook is a service endpoint with that contract. |
| Azure object | An Azure Function with an HTTP trigger |
| Authentication | **WebhookKey**. Enter only the secret value. |
| URL | HTTPS on port 443, or HTTP on port 80. No other port can be registered. |
| Listener at post time | The function must accept the POST. A synchronous step waits. An asynchronous step records a system job. |

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Register an HTTP-triggered Azure Function
    accDescr: Copy the function URL and key, register a webhook with WebhookKey, enter only the key value, and then register a step on that webhook.
    COPY["Copy the function URL and key"] --> HOOK["Register New Web Hook"]
    HOOK --> KEY["WebhookKey, value only"]
    KEY --> SAVE["Save the webhook"]
    SAVE --> STEP["Register New Step"]
```

## Create this first

1. Create the HTTP-triggered function and confirm it accepts a POST body.
2. Copy the function URL and its key from [Where to get these values](#where-to-get-these-values).
3. Remove any `?code=` suffix from the URL before you paste it. Dataverse adds `?code=` itself.

## Where to get these values

An HTTP function does not use a Service Bus connection string. The URL and the key come from the function. **WebhookKey** sends the key as `?code=`. You enter only the secret.

1. Sign in to the [Azure portal](https://portal.azure.com).
2. Search for the function app and open it.
3. Select **Functions**, then open the HTTP-triggered function.
4. Select **Get function URL**. The copied URL has this shape: `https://<app>.azurewebsites.net/api/<function>?code=<key>`.
5. Split that URL before you open the Plug-in Registration Tool.

| Piece of the function URL | Enter it here | Do not enter |
| --- | --- | --- |
| `https://<app>.azurewebsites.net/api/<function>` | **Endpoint URL** | The `?code=` suffix |
| The value after `code=` | **WebhookKey**, value only | The word `code`, or `?code=` |
| `code` | Nothing. **WebhookKey** sends that name. | A second query name |

If you need the secret without the URL, open **Function keys** on that function and copy the `default` key value. A host key from **App keys** on the function app also works, and it can call every function in the app. Do not copy the master key named `_master`. That key is an administrator secret, not the value this registration should store.

The `azurewebsites.net` URL is HTTPS on port 443. A custom domain must still be port 443 for HTTPS or port 80 for HTTP. No other port can be registered.

## Set these values

1. Select **Register > Register New Web Hook**. The documented shortcut is Ctrl+W.
2. Set **Name** and **Endpoint URL**.
3. Set **Authentication** to **WebhookKey**.
4. Paste only the key value. Do not type the name `code`, and do not type `?code=`.
5. Save the webhook. It still receives nothing until it has a step.

```screenshot-callouts
image: ../images/prt-webhook-menu.png
title: Function uses Web Hook
caption: Microsoft Learn Register menu. An HTTP-triggered Azure Function uses Register New Web Hook. Register New Service Endpoint is for a queue, topic, relay, or event hub.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook
labelsExpanded: true
callouts:
  - y: 332
    title: Not this function
    detail: Service Bus or Event Hubs. Not the function URL.
  - y: 371
    title: HTTP function
    detail: Register the HTTP trigger here. Shortcut Ctrl+W.
```

Microsoft has not published the webhook registration dialog or an Azure Function registration dialog. Do not invent one. The authentication fields are in [Webhooks](./15-webhooks.md).

## Listener

The function is the listener. It must reject a request that does not carry the expected `code` value. Dataverse does not apply your business rules.

A synchronous step reports an endpoint-unavailable error to the user if the function cannot be reached. An asynchronous step records success or failure in a system job. If the function accepts the post and the Dataverse operation later rolls back, the remote post cannot be recalled.

## Do not

| Do not | Why |
| --- | --- |
| Paste the function URL into **Register New Service Endpoint** | There is no Azure Function designation on that form. |
| Append `?code=` to the URL | **WebhookKey** sends that query name. Typing it yourself duplicates it. |
| Use this page for a Service Bus or Event Hub trigger | Register the entity on [Function on a queue or hub](./13-endpoint-function-listener.md). |

## After you save

Register a step on the saved webhook. The step fields, including filtering attributes and synchronous or asynchronous mode, are in [Webhooks](./15-webhooks.md#register-the-webhook-step).

Sources: [Register a WebHook](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook) and [Azure Functions access keys](https://learn.microsoft.com/en-us/azure/azure-functions/function-keys-how-to).
