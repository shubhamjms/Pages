---
title: "05 - Identity and Dataverse access"
summary: "Separate token acquisition, application identity, environment access, and record permissions."
type: chapter
level: beginner
updated: "2026-12-18"
draft: false
sequenceTopics: true
topics:
  - application-user-workshop
learningNotes:
  bestPractice: "Verify the effective caller, token audience, application user, and least-privilege Dataverse role in the target environment."
  commonError: "Substituting an object ID for a client ID, or assuming a valid token grants access to every table."
  remember: "Azure resource permissions, Key Vault secret access, and Dataverse security roles authorize different operations."
---

## What it is

Authentication establishes who is calling. Authorization determines what that identity can do. A valid Microsoft Entra ID token is not a substitute for Dataverse permissions.

For a typical server-to-server integration, an Entra application identity is represented by an application user in the target Dataverse environment. Appropriate security roles grant the required access.

## How we use it

Continue with the [application-user and access workshop](#/learn/dynamics-365-integrations/identity-and-access/application-user-workshop) for the current admin-center path, a permission checklist, and sandbox verification.

```screenshot-callouts
image: ../images/learn-entra-app-overview.png
title: App identity properties
caption: Microsoft Learn's sample app overview has identifiers masked. It illustrates the ID fields only; the tutorial also describes other sign-in flows. Do not copy its Multiple organizations choice or configure username/password sign-in for this server integration by default.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-register-app-azure-active-directory
labelsExpanded: true
railSide: right
callouts:
  - y: 397
    title: Application client ID
    detail: Identifies the app; do not substitute its object ID.
  - y: 477
    title: Object ID
    detail: This is a directory object identifier, not the client ID.
  - y: 556
    title: Directory tenant ID
    detail: Identifies the directory issuing the token.
```

The setup sequence for a future sandbox exercise is:

1. Identify the calling workload and its supported authentication method.
2. Configure its Entra identity and credentials or supported secretless authentication.
3. Create or configure the application user in the intended environment.
4. Assign a least-privilege security role.
5. Request a token for the correct Dataverse resource and test a permitted operation.

| Term | Meaning |
| --- | --- |
| Tenant | The identity directory boundary |
| App registration / service principal | Application definition and its tenant identity |
| Application user | The application identity represented inside Dataverse |
| Security role | Allowed Dataverse privileges and access scope |
| Delegated access | Application acts with a signed-in user's context |
| Application access | Workload acts without an interactive user |

Managed identity can remove stored credentials when the complete calling scenario supports it. Do not assume every connector or native endpoint uses the same authentication mechanism.

## Northstar example

```integration-diagram
id: application-access
title: An application identity enters Dataverse
caption: Token issuance and Dataverse authorization are separate checks. Azure resource permissions do not replace the application user's role.
steps:
  - label: External worker
    detail: Uses its configured identity
    via: Requests a resource token
  - label: Microsoft Entra ID
    detail: Issues a Dataverse token
    via: Worker presents token
  - label: Dataverse
    detail: Resolves user and privileges
    via: Authorizes the operation
  - label: Business operation
    detail: Runs only with allowed rights
```

Northstar's warehouse-status worker only needs to read order identifiers and update approved integration-status fields. Giving it System Administrator because a test failed would hide a permissions problem rather than solve it.

## Check your understanding

**Question:** Does a token for one Dataverse environment automatically authorize another?

**Answer:** No. Check the resource audience, environment-specific application user, and privileges in the destination.

## References

- [Server-to-server authentication](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-single-tenant-server-server-authentication)
- [Manage application users](https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users)
