---
title: Connectors and connections
summary: Choose commonly used connectors and distinguish the service, the signed-in connection, and the reference stored in a solution.
updated: "2026-12-15"
---

## Choose the service that owns the work

| Connector | Common choices | Use it for | Check before use |
|---|---|---|---|
| **Microsoft Dataverse** | Row change trigger, Get a row by ID, List rows, Update a row | Read and update Northstar requests and track an approval attempt. | Correct environment, target row, table permissions, and connection identity. |
| **Approvals** | Create an approval, Wait for an approval, Start and wait for an approval | Request an actual decision and read the outcome. | Approver, approval type, exact outcomes, and timeout/recovery plan. |
| **Office 365 Outlook** | Send an email (V2), When a new email arrives (V3) | Notify the approved mailbox or process incoming messages. | Sender/shared mailbox rights, recipients, and sensitive content. Sending an email isn't recording an approval. |
| **Microsoft Teams** | Post a message in a chat or channel | Post a short, permitted notification to a working team. | The team's audience, supported posting identity, and allowed content. |
| **SharePoint** | Get items, Create item, Create file | Store supporting documents or work with an approved list. | Correct site and library/list, file permissions, and duplicate file behavior. |
| **Excel Online (Business)** | List rows present in a table | Import or inspect a small, controlled workbook whose range is formatted as a table. | File access, table name, and concurrent edits. Don't use a shared workbook as a transactional request queue. |
| **HTTP / custom connector** | Approved API request or a named operation defined by your team | Integrate when a suitable built-in connector is unavailable. | Approved endpoint, authentication, data policy, licensing, rate limits, and response contract. |

Choose the built-in connector when it meets the requirement. Verify the exact action, licensing, environment data policy (DLP), and access before relying on any combination of connectors. **Condition, Scope (Control), and Compose** don't sign in to a service; they work within the flow.

## Three terms to keep separate

```mermaid
---
config:
  htmlLabels: false
---
flowchart LR
    accTitle: How a solution flow reaches a service
    accDescr: The cloud flow uses a connection reference. The reference is mapped to an authenticated target-environment connection. The connection uses the connector to reach the service.
    FLOW["1. Flow action<br/>Update Service Request"] --> REF["2. Connection reference<br/>Solution component"]
    REF --> CONNECTION["3. Connection<br/>Authenticated in this environment"]
    CONNECTION --> SERVICE["4. Connector and service<br/>Dataverse"]
```

| Term | What it answers |
|---|---|
| **Connector** | “Which service and operations are available?” |
| **Connection** | “Which account or supported application identity is authenticated to that service?” |
| **Connection reference** | “Which connection should this solution component use in this environment?” It doesn't carry your password or an already authenticated session to another environment. |

## Configure and deploy a connection reference

In the solution, select **New → More → Connection Reference** if the designer hasn't already created the appropriate reference. Give it a meaningful name, pick the **Connector**, select the approved **Connection**, and select **Create**. In the flow, check which reference each connector card uses.

```screenshot-callouts
image: ../../images/part14-learn-reference.png
title: Create a connection reference
caption: Microsoft Learn reference uses OneDrive for Business with a redacted sample account. For Northstar, choose the approved connector and connection for the action you're configuring.
labelsExpanded: true
railSide: right
callouts:
  - y: 193
    title: Display name
    detail: Name the reference for its service and purpose.
  - y: 300
    title: Name
    detail: The technical reference name includes the publisher prefix.
  - y: 394
    title: Description
    detail: Explain the purpose or where the reference is used.
  - y: 488
    title: Connector
    detail: Pick the service. This example shows OneDrive for Business.
  - y: 594
    title: Connection and Refresh
    detail: Pick the local connection. Refresh the list after creating one.
  - y: 933
    title: Create
    detail: Save the solution component, then check the flow uses it.
```

| Property | Northstar example | What it controls |
|---|---|---|
| **Display name** | `Northstar Requests - Dataverse` | The readable label you select in the designer. Name it for its purpose, not the current user's name. |
| **Name** | `ns_NorthstarRequestsDataverse` | The technical solution component name, including the publisher prefix. It isn't the connection ID or the sign-in account. |
| **Description** | `Read requests and record approval outcomes` | Optional documentation. It doesn't grant those permissions. |
| **Connector** | `Microsoft Dataverse` | The service type. It determines which connections can be selected. |
| **Connection** | Approved Dataverse connection in this environment | The authenticated connection that the reference points to. Choose an existing connection, or create one and **Refresh** the list. |

## See what changes between environments

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: The same reference maps to a local connection in each environment
    accDescr: The solution carries the flow and the reference name, not a signed-in account. DEV maps the reference to the dev connection. TEST maps it separately to the approved test connection.
    FLOW["Solution flow<br/>Action: Update a row"] --> REF["Connection reference<br/>Northstar Requests - Dataverse"]
    REF -->|DEV binding| DEV["DEV environment<br/>Approved dev connection"]
    REF -->|TEST binding| QA["TEST environment<br/>Approved test connection"]
    classDef reference fill:#eef3fc,stroke:#4269a1,color:#193c68;
    class REF reference
```

**On import:** Map references to approved connections in the target environment. Use **environment variables** for settings such as a site URL or test recipient; they aren't a substitute for authenticating the connector. Check whether import could enable the flow and plan activation so it can't contact real users before the checks are done.

**Identity check:** The person who modifies a Dataverse row, the flow owner, an instant flow's run-only user, and a connector's authenticated identity can be different. For supported instant flows, review **Run-only users** and whether a connection is shared or supplied by the run-only user. For Dataverse impersonation, use the documented **Run as** path only with approved privileges. Do not infer one connector's identity from another's.

**Quick exercise:** List the account/identity, required permissions, permitted data, and target mapping for Dataverse and Outlook independently. Confirm that revoking access on one connection would not be masked by a broad personal account on the other.

For deployment and repair steps, see [the connection reference checklist](#/learn/dynamics-365-crm/power-automate-cloud-flows/flow-configuration-playbook#set-up-and-verify-connection-references).

**References:** [Connector catalog](https://learn.microsoft.com/en-us/connectors/) · [Connection references in solutions](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference) · [Power Platform data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention) · [Dataverse Run As](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger).
