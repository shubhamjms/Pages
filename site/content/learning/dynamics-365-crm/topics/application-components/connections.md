---
title: Connections
summary: "Distinguish Dataverse record connections from connectors, authenticated connections and solution connection references."
updated: "2026-12-03"
---

## What it is

**“Connection” can mean two different things.** In a model-driven app, a **Dataverse record connection** links two rows and can describe their roles. In Power Apps or Power Automate, a **service connection** is an authorized link that an app or flow uses to call a service.

Jump to the [model-driven app](#/learn/dynamics-365-crm/application-components/connections#connect-two-records), [maker's Connections list](#/learn/dynamics-365-crm/application-components/connections#connector-and-service-connection), or [solution reference](#/learn/dynamics-365-crm/application-components/connections#connection-reference-in-a-solution). Use the expand icon to zoom in or **Read the labels** below each screenshot.

| Term | The question it answers | Example |
|---|---|---|
| **Dataverse record connection** | How are these two records involved with each other? | Link Alex Taylor to SR-001 as a Stakeholder where supported. |
| **Connector** | Which service and operations can I use? | Microsoft Dataverse offers actions for reading and updating rows. |
| **Connection** | Which authenticated link is used here? | An approved connection to Dataverse in the learning environment. |
| **Connection reference** | Which connection should the solution use in this environment? | Request Data, mapped to an approved connection in test. |

A reference is not a password or a permission grant. Rebind it to an approved connection in the target environment as needed. Native model-driven forms do not use a flow's connection to grant the signed-in user access to rows.

## What users see

### Connect two records

On an eligible record, **Related → Connections** opens the connection grid if the form and privileges allow it. Check the linked row and the role that explains why it is there. **Connect → To Another** opens the entry form in supported apps.

```screenshot-callouts
image: ../../images/part07-learn-record-connection.png
title: Read a record connection
caption: Microsoft Learn screenshot from a model-driven app. This New Connection form links Dataverse rows; it does not sign in to a service. Nothing is saved during this tour.
learnSource: https://learn.microsoft.com/en-us/power-apps/user/add-connection-role
railSide: right
callouts:
  - y: 64
    title: New Connection form
    detail: Creates a record association, not a Power Automate sign-in.
  - y: 173
    title: Name and As this Role
    detail: Name identifies the linked row. The role explains its involvement.
  - y: 242
    title: Stakeholder
    detail: An example connection role. It is not a security role.
  - y: 354
    title: New Connection Role
    detail: Defines a role for reuse. Use an existing suitable role first.
```

In the course example, **Customer** is the lookup that identifies Contoso Ltd as SR-001's customer. A **Stakeholder** connection could describe Alex's involvement without replacing that lookup, changing the owner, or granting access to the request. Makers can inspect [Can have connections](#/learn/dynamics-365-crm/application-components/tables#checkbox-reference) and the [role definitions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/configure-connection-roles) separately.

### Whose identity is used

Casey opens a request in the app under Casey's own privileges. A separate flow might later send a notification. That doesn't mean every action in the flow used Casey's identity, nor does the notification resolve the request.

**Inspect the action's connection and execution settings.** The flow owner, the person who changed a row, and the effective identity of an action can differ. Supported **Run as** settings and instant-flow connection choices also depend on configuration and permissions.

## What makers configure

### Connector and service connection

At [make.powerapps.com](https://make.powerapps.com), select the approved environment and find **Connections** (possibly under **More**). **New connection** first asks which connector to use. Authentication or other setup depends on that choice. The Connections list is where you inspect instances that already exist.

```screenshot-callouts
image: ../../images/part07-learn-connector-picker.png
title: Pick a service connector
caption: Microsoft Learn screenshot of the New connection chooser. For setup and licensing, check current documentation rather than relying on the older sample labels.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/add-manage-connections#create-a-new-connection
callouts:
  - y: 31
    title: New connection
    detail: Choose a connector before following its setup prompts.
  - y: 221
    title: Connector name
    detail: SharePoint names a service and its operations, not a signed-in account.
  - y: 371
    title: Start setup
    detail: The plus begins setup for the connector on that row.
```

```screenshot-callouts
image: ../../images/part07-learn-service-connection.png
title: Inspect existing connections
caption: Microsoft Learn screenshot of an earlier Power Apps Connections list. The original documentation obscures the account names. Use this example to identify the connection status and menu; don't change the account during inspection.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/add-manage-connections#update-or-delete-a-connection
railSide: right
callouts:
  - y: 247
    title: Status column
    detail: Shows connection health, not a guarantee of access to each row.
  - y: 378
    title: A connection instance
    detail: This SharePoint row has settings and a status of its own.
  - y: 450
    title: Connection menu
    detail: Use Details to inspect. Switching accounts or deleting changes setup.
```

### Connection reference in a solution

For a solution-aware flow, open the approved **solution → Connection references**. Inspect the reference and the connection it points to. Compare that with the reference selected for the specific action in the flow. Do not create, sign in, share or remap a connection for this tour.

```screenshot-callouts
image: ../../images/part07-learn-connection-reference.png
title: Read a connection reference
caption: Microsoft Learn maker screenshot of a OneDrive connection reference. The reference identifies the connection to use; the solution does not contain its credentials.
learnSource: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference#manually-add-a-connection-reference-using-solution-explorer
callouts:
  - y: 199
    title: Display name
    detail: A readable name for the reference in the solution.
  - y: 302
    title: Name
    detail: Technical name of the reference. The prefix comes from the publisher.
  - y: 493
    title: Connector
    detail: Selects the service, here OneDrive for Business.
  - y: 594
    title: Connection
    detail: Selects the authorized connection instance for that service.
```

## Example

### Worked settings example

In the fictional support app, a solution-aware flow could read **SR-001** with the Dataverse connector and send an approved notification using a messaging connector. Inspect those two actions separately: being authorized to **read the request** does not imply authorization to **send the message**. This lesson does not run the flow or send anything.

| Action | What to verify |
|---|---|
| **Read SR-001** | Microsoft Dataverse connector → **Request Data** reference → an approved connection for this environment. Verify the action's effective identity can read the row. |
| **Send a notification** | A supported messaging connector → its own reference and approved connection. Verify the sending identity and recipient policy separately. |

When moving the solution to another environment, keep the reference in the solution and check its mapping to the target connection. If authentication fails, inspect connection health and binding. If only a particular row is denied, check the action's effective identity and access rather than assuming a healthy connection has every privilege.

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

#### Is a connection role a security role?

No. A connection role describes a link between rows. Dataverse security controls access to the records.

#### Does exporting a solution export credentials?

No. A connection reference specifies a binding. Provide authorized connections in the target environment.

#### Does an automation always run as the person who changed the record?

No. Check the connector, connection and execution settings of the action. Do not infer identity or access from the trigger alone.

## References

- [Find record connections in a model-driven app](https://learn.microsoft.com/en-us/power-apps/user/add-connection-role) · [Configure Dataverse connection roles](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/configure-connection-roles)
- [Manage connections in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/add-manage-connections)
- [Connection references in solutions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference)
- [Dataverse trigger and Run as behavior](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger)
- [Part 14 - Build a solution-aware flow](#/learn/dynamics-365-crm/power-automate-cloud-flows)
