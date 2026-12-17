---
title: Custom APIs, business events, and callbacks
summary: Separate calls from subscriptions, see how to configure a cataloged Action trigger, and design reliable completion notifications.
updated: "2026-12-17"
---

## Calling an Action and listening for it are different

| What the flow or system needs to do | Use |
|---|---|
| Ask Dataverse to resolve one row now | **Perform a bound action** in a flow, or call the Web API/SDK. The caller handles the result of that call. |
| Start a flow when a configured Action is successfully performed | **When an action is performed**, using a cataloged Dataverse Action. |
| Notify a partner after a longer job or confirm delivery | A durable job or event record, a worker, and either polling or an authenticated callback to the partner. |

The current **Resolve Request** lab has **Allowed Custom Processing Step Type = None** and no external delivery. Treat the following as a separate design, not an instruction to change the lab's existing API.

## Trigger a flow from a Dataverse business event

Suppose Northstar wants an event named **Request Resolved** that means the transition actually happened, not merely that someone called the Action.

1. Define a separate Action if you want to expose an explicit event. For the business-event pattern, use **Async Only** for additional processing steps so subscribers can't change or cancel its main behavior. That setting is locked after save.
2. In your solution, create a root **Catalog** and a child **Category**. Create a **Catalog Assignment** for the Action under that category. Making a Custom API alone doesn't list it in the trigger.
3. In the Dataverse **When an action is performed** trigger, select **Catalog → Category → Table name → Action name**. For a Global Action, use **(none)** as the table. Give the flow's connection the appropriate read access to discover the Action and the minimum rights to do its own work.
4. Test with synthetic data. Map only needed inputs or outputs into the flow, and use a stable event ID to deduplicate delivery. If you subscribe to a resolve command itself rather than a dedicated completion event, check `Outcome`: `AlreadyResolved` is a successful response but isn't a new transition.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Catalog and subscribe to a Dataverse Action
    accDescr: In the solution, a catalog contains a category. A catalog assignment exposes the Action. A subscribed flow reacts asynchronously and can hand off to a partner.
    CATALOG["1. Catalog<br/>Solution event group"] --> CATEGORY["2. Category<br/>Service Request events"]
    CATEGORY --> ASSIGN["3. Catalog Assignment<br/>Expose the selected Action"]
    ASSIGN --> TRIGGER["4. Flow trigger<br/>When an action is performed"]
    TRIGGER --> DELIVER["5. Process asynchronously<br/>Deduplicate and track delivery"]
```

## Design a callback that can recover

- **Publish only after a committed transition.** If losing a notification is unacceptable, write a pending **event record (outbox)** in the same Dataverse transaction as the business change. A separate worker delivers committed events. A separate best-effort call to emit an event can fail after the row is saved.
- **Choose delivery to fit the receiver.** Use a flow for low-code orchestration, a queue for buffering and retries, or an asynchronous webhook for an approved HTTP receiver. A direct Dataverse webhook sends execution context; if the partner should receive only specific fields, send a curated payload from a worker or flow instead.
- **Plan for repeat deliveries.** Keep a stable `EventId` across attempts, send only necessary fields, authenticate to a preconfigured receiver, and keep delivery status. A retry or a lost acknowledgment must not cause the receiver to apply the same event twice.
- **For long-running work**, return an operation ID and an accepted status, not a completion claim. Persist the final status so the caller can poll an authorized endpoint if the callback is missed. A JavaScript Promise callback is only local response handling; it isn't a server notification.

**References:** [Dataverse business events](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/business-events) · [Catalogs and assignments](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/catalog-catalogassignment) · [Power Automate's Action trigger](https://learn.microsoft.com/en-us/power-automate/dataverse/action-trigger) · [Dataverse webhooks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks).
