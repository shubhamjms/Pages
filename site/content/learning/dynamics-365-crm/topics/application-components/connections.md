---
title: Connections
summary: "Distinguish a connector, an authenticated connection and a solution connection reference."
updated: "2026-12-03"
---

## What it is

**A connector defines what a service can do. A connection is an authenticated link to that service.** A connection reference is the solution component that points a supported app or flow operation to a connection.

| Term | The question it answers | Example |
|---|---|---|
| **Connector** | Which service and operations can I use? | Microsoft Dataverse offers actions for reading and updating rows. |
| **Connection** | Which authenticated link is used here? | An approved connection to Dataverse in the learning environment. |
| **Connection reference** | Which connection should the solution use in this environment? | Request Data, mapped to an approved connection in test. |

A reference is not a password or a permission grant. Target environments need their own approved connection or binding. Native model-driven forms do not use this flow connection to give the signed-in user access to rows.

## What users see

Casey edits an approved request in the model-driven app under Casey's privileges. A separate flow might run later and return an outcome, such as a notification. That does not mean every action in the flow used Casey's identity.

**Inspect the action's connection and execution settings.** The flow owner, the person who changed a row, and the effective identity of an action can differ. Supported **Run as** settings and instant-flow connection choices also depend on configuration and permissions.

## What makers configure

At [make.powerapps.com](https://make.powerapps.com), select the approved environment. Look under **Connections** (possibly under **More**) for available connections. For a solution-aware flow, open the approved **solution → Connection references** to inspect what is bound. Use the images to recognize the creation panels; do not create, sign in, share or remap a connection for this tour.

![Microsoft Learn New connection chooser with four connector choices including SharePoint and Office 365 Outlook.](../../images/part07-learn-connector-picker.png)\
*Microsoft Learn connector picker. **New connection** starts by choosing a connector; this list shows services, not the accounts already authenticated to them. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/add-manage-connections#create-a-new-connection) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

![Microsoft Learn New Connection Reference dialog with display name, connector and connection fields.](../../images/part07-learn-connection-reference.png)\
*Microsoft Learn solution pane. **Connector** selects the service; **Connection** selects the authorized link; the reference has its own **Name**. This Microsoft sample uses OneDrive. Used with permission from Microsoft. [Source](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference#manually-add-a-connection-reference-using-solution-explorer) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

## Example

### Worked settings example

In the fictional support app, a solution-aware flow could read **SR-001** with the Dataverse connector and send an approved notification using a messaging connector. Inspect those two actions separately: being authorized to **read the request** does not imply authorization to **send the message**. This lesson does not run the flow or send anything.

**Settings to compare with the pane above:** Display name: **Request Data**; Connector: **Microsoft Dataverse**; Connection: the approved learning connection. **Request Data** is the solution component, not a credential. For the notification action, inspect its own connector, binding and authorized identity rather than reusing the Dataverse settings.

```mermaid
---
config:
  theme: neutral
  htmlLabels: false
---
flowchart LR
    accTitle: How a flow action reaches a service
    accDescr: A solution-aware flow action uses a connection reference, which is mapped to an approved authenticated connection in the target environment.
    STEP["Flow action"] --> REF["Connection reference"] --> LINK["Authenticated connection"] --> DATA["Dataverse"]
```

## Questions and answers

#### Does exporting a solution export credentials?

No. A connection reference specifies a binding. Provide authorized connections in the target environment.

#### Does an automation always run as the person who changed the record?

No. Check the connector, connection and execution settings of the action. Do not infer identity or access from the trigger alone.

## References

- [Manage connections in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/add-manage-connections)
- [Connection references in solutions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference)
- [Dataverse trigger and Run as behavior](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger)
- [Part 14 - Build a solution-aware flow](#/learn/dynamics-365-crm/power-automate-cloud-flows)
