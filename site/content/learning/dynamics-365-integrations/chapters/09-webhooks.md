---
title: "09 - Dataverse webhooks"
summary: "Send event execution context to an HTTP receiver and understand what delivery does not guarantee."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
sequenceTopics: true
topics:
  - execution-context-walkthrough
learningNotes:
  bestPractice: "Parse the actual execution-context contract and acknowledge deferred work only after a durable handoff."
  commonError: "Deserializing native Dataverse context as a custom order object or assuming Target contains every current field."
  remember: "Receiver authentication, payload interpretation, durable acceptance, and downstream completion are separate responsibilities."
---

## What it is

A Dataverse webhook sends an HTTP POST containing event execution-context data to a registered endpoint. The receiver can be an Azure Function, a hosted API, or another compatible HTTPS service.

The payload is not automatically a complete business document. Available attributes depend on the message, execution context, and configured images.

## How we use it

The [execution-context walkthrough](#/learn/dynamics-365-integrations/webhooks/execution-context-walkthrough) annotates the real native JSON shape, compares Target with images, and uses the capstone's compiled decoder. Its fixture is synthetic, not a capture of your tenant.

1. Define the receiver's contract and supported authentication.
2. Host it and verify that Dataverse can reach it.
3. Register the webhook and a narrowly scoped processing step.
4. Choose synchronous or asynchronous execution deliberately.
5. Validate payloads, handle repeated delivery, and monitor failures.

The registration supports documented key/header options; do not assume it automatically obtains an arbitrary OAuth token for your receiver. Protect secrets from logs and URLs where possible.

A webhook is not a queue. When the destination needs long processing or outage buffering, design a durable handoff. Acknowledging before work is durably accepted can lose business work.

## Northstar example

```integration-diagram
id: webhook-route
title: Dataverse delivers context to HTTPS
caption: A receiver must durably accept deferred work before acknowledging it. This is execution-context delivery, not automatically a warehouse order document.
steps:
  - label: Dataverse event
    detail: Produces execution context
    via: Authenticated HTTP POST
  - label: Webhook receiver
    detail: Validates caller and payload
    via: Persists deferred work
  - label: Durable handoff
    detail: Retains accepted work
    via: Receiver acknowledges
  - label: Dataverse delivery
    detail: Observes the HTTP response
```

Northstar receives an order-change notification, validates the request, and records durable work before acknowledging it. Warehouse completion is tracked separately.

## Check your understanding

**Question:** Does an HTTP success response always mean the warehouse created the order?

**Answer:** No. Its meaning depends on the receiver's contract. It may acknowledge only durable acceptance.

## References

- [Use Dataverse webhooks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks)
- [Register a webhook](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/register-web-hook)
