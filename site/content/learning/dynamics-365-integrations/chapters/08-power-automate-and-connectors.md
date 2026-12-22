---
title: "08 - Power Automate and connectors"
summary: "Understand triggers, actions, custom connectors, connection identity, and solution-aware flows."
type: chapter
level: beginner
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Filter relevant changes and deliberately bind each action to its intended connection and identity."
  commonError: "Updating an integration-status column and unintentionally triggering the same submission again."
  remember: "A connector describes operations; a connection supplies identity; a connection reference supports environment-specific binding."
---

## What it is

Power Automate cloud flows connect events and actions across services. A connector describes available operations and authentication. A connection supplies a configured identity; a connection reference lets solution components refer to an environment-specific connection.

A custom connector packages an API for use in supported Power Platform experiences. It does not host that API or remove the API's own limits.

## How we use it

A typical flow selects a Dataverse trigger, limits its triggering conditions, retrieves necessary related data, invokes another service, and handles success and failure explicitly.

| Topic | Design question |
| --- | --- |
| Trigger scope and filters | Which changes should start work? |
| Connection identity | Whose permissions does each action use? |
| Concurrency | Can two runs modify the same order? |
| Retry policy | Is repeating this action safe? |
| Error-handling scopes | Where are failure details recorded and escalated? |
| Solution packaging | How are connections and settings rebound after deployment? |

Premium connector licensing, request limits, data-loss-prevention policies, and ownership affect the design. Avoid a production integration depending on an employee's personal connection without a supported ownership strategy.

### Choose the right Dataverse trigger

| Surface | Direction and meaning |
| --- | --- |
| When a row is added, modified or deleted | A relevant CRM data change starts the flow; configure table, scope, and filters |
| When an action is performed | A cataloged Dataverse action starts the flow; select catalog, category, table/global scope, and action |
| Perform a bound or unbound action | An action inside a flow calls Dataverse; it is not the event trigger |

The action-performed trigger requires the action to be included in a catalog/category and suitable metadata read permissions. Microsoft recommends Custom API for new custom Dataverse actions. The trigger can expose action inputs and outputs as dynamic content; those still need an agreed contract.

For an unbound action, the trigger's table choice is `(none)`. Do not confuse a Dataverse action with an ordinary Power Automate action card or with an F&O business event.

## Northstar example

```integration-diagram
id: cloud-flow-route
title: A filtered CRM event starts a cloud flow
caption: Each connector action uses its configured connection. A flow's owner, connection identity, and target permissions must all be understood.
steps:
  - label: Dataverse trigger
    detail: Selects a relevant change
    via: Starts a cloud-flow run
  - label: Power Automate
    detail: Applies conditions and scope
    via: Uses its connection
  - label: Connector action
    detail: Calls a supported operation
    via: Reads the business result
  - label: Tracked outcome
    detail: Records success or failure
```

An order confirmation starts a notification flow. Updating its integration status must not trigger the same submission repeatedly. Northstar uses appropriate filters and explicit state transitions, not only a delay action.

## Check your understanding

**Question:** Does importing a solution copy a working production connection and its credentials?

**Answer:** Do not assume so. Bind and validate connection references in each target environment using the approved identity.

## References

- [Dataverse create, update, and delete trigger](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger)
- [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference)
- [Custom connectors overview](https://learn.microsoft.com/en-us/connectors/custom-connectors/)
- [When an action is performed](https://learn.microsoft.com/en-us/power-automate/dataverse/action-trigger)
