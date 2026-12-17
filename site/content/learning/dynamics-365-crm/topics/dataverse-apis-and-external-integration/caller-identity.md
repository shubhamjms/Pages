---
title: Who is calling Dataverse?
summary: Compare a signed-in user, an application user, and a flow connection; see how access is decided separately from sign-in.
updated: "2026-12-17"
---

## Sign-in and permission answer different questions

**Authentication** tells Dataverse who is calling. **Authorization** tells Dataverse what that identity may do. An access token for the right environment's Dataverse resource does not grant Read on Service Request by itself.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: Different callers must pass the same Dataverse permission checks
    accDescr: A signed-in user, an unattended application user, or the Dataverse connection in a flow makes a request as its own configured identity. Dataverse checks the identity's table privilege, row reach, and secured-column permissions.
    USER["Interactive app<br/>Signed-in user"] --> AUTH["Identify the actual caller"]
    SERVICE["Unattended service<br/>Dataverse application user"] --> AUTH
    FLOW["Power Automate<br/>Dataverse connection identity"] --> AUTH
    AUTH --> RIGHTS["Check table privilege + row access<br/>Then secured columns, if applicable"]
```

| Caller | Which identity needs permissions? | What to check |
|---|---|---|
| **Interactive app** | The signed-in user in a delegated call. | The target environment and the user's actual roles, team grants, and row access. |
| **Unattended service** | The application user mapped to its Microsoft Entra application identity in the target Dataverse environment. | The mapping, business unit, and least-privilege security roles. An Entra app registration is not itself a Dataverse role assignment. |
| **Power Automate** | The identity used by the Dataverse action's configured connection. | The connection reference and the connection selected in that environment. Don't assume the action runs as the person who changed the row. |

## If a read fails, check identity before retrying

- **401:** Start with authentication: is the intended identity signed in, and is the token valid for the target resource?
- **403:** Start with permissions and policy: does the actual caller have the required table privilege and access to the intended row or operation?

Read the actual error, not just the status. For this export, approve **Read** only at the needed scope and check column access separately. The source and receiver each have their own identity; never reuse a Dataverse bearer token at the receiver. The offline lab does not request tokens or connect to either service.

**See also:** [Part 11: Security roles](#/learn/dynamics-365-crm/security-and-administration/role-types) · [Part 14: Connections and connection references](#/learn/dynamics-365-crm/power-automate-cloud-flows/connectors-and-connections).

**References:** [Dataverse OAuth](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/authenticate-oauth) · [Manage Dataverse application users](https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users).
