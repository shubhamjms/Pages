---
title: "Configure the CRM application user and verify access"
summary: "Use the current admin-center path and least-privilege roles before running any real sandbox API request."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Check the actual identity and environment role with a read-only request before enabling a training write."
  commonError: "Using the app's object ID instead of its client ID, or assigning administrator rights merely because a request failed."
  remember: "Authentication, environment membership, and each row/table privilege are separate checks."
---

## Prerequisites and safety

**Lab type: approved Dataverse sandbox.** This page does not create users or assign roles automatically. An administrator with appropriate rights must authorize the setup. No username/password or production secret is needed for the examples.

First complete the local capstone checks. For real access, choose either an approved developer identity or the supported workload identity setup. Do not assume the principal resolved on your laptop is the Function's deployed managed identity.

## Configure the application user

Microsoft's current Power Platform admin-center guidance uses:

1. **Manage > Environments**; open the intended sandbox.
2. **Settings > Users + permissions > Application users**.
3. **+ New app user > + Add an app**; select the intended app registration.
4. For a managed identity, enter its **application/client ID**, as described in the current guidance—not its resource name or principal/object ID.
5. Choose the intended business unit and required fields.
6. Select the approved security roles, save the selection, and create the application user.

The Entra overview screenshot in the parent lesson identifies client, object and tenant IDs. It is not the Application users form. The course intentionally does not fabricate an admin-center screenshot where the source page has none.

## Plan the privileges

| Exercise | Rights to discuss with the administrator |
| --- | --- |
| Identity check | Access required for the supported authentication path; WhoAmI does not prove every table privilege |
| Contact workshop | Read/Create/Write and, only for approved cleanup, Delete on the training Contact records |
| Order capstone | Read and Write on the intended Sales Order records; access to the custom integration columns |
| Order snapshot | Read on relevant order lines, products, customer references and transaction currencies |
| Relationships | Appropriate Append/Append To and target access when the exercise actually associates records |
| Column security | Additional permission if any required column is secured |

Privilege depth, business-unit ownership, teams, sharing and column security can affect the result. A role name alone is not the complete authorization specification. The lab's `TRAINING-` guard is an additional code restriction, **not a Dataverse security boundary**.

## Verify the effective caller

Send an authorized read-only request:

```http
GET [Sandbox URI]/api/data/v9.2/WhoAmI()
Authorization: Bearer [token for this Dataverse resource]
Accept: application/json
OData-Version: 4.0
OData-MaxVersion: 4.0
```

Record only safe identity/environment evidence. Never paste the token into a screenshot or a committed `.http` file. Then read one specifically approved training record and verify that a prohibited operation is denied.

```integration-diagram
id: crm-access-verification
title: Prove identity first, then a permitted record operation
caption: A valid WhoAmI response is not proof of all table rights. Do not use the administrator's account to hide missing workload access.
steps:
  - label: Intended caller
    detail: Requests a Dataverse token
    via: Sends read-only WhoAmI
  - label: Dataverse identity
    detail: Resolves the actual caller
    via: Test a permitted record
  - label: Training table
    detail: Checks the assigned rights
```

## Configure the guarded C# workshop

The capstone defaults to local mocks. Real CRM access requires:

```powershell
$env:Lab__Mode = 'Sandbox'
$env:Lab__SandboxConfirmation = 'I-CONFIRM-THIS-IS-A-SANDBOX'
$env:Lab__DataverseUrl = 'https://REPLACE-WITH-APPROVED-SANDBOX.crm.dynamics.com/'
```

Replace the URL **before** running. These environment variables do not contain a password or token. Use an approved sign-in mechanism such as a developer CLI session; actual credentials stay outside source control.

`Lab__AllowWrites=true` is an additional opt-in used only after write approval. The contact commands separately require explicit write/delete arguments. Do not set a write flag merely to make a failing read pass.

## Diagnose failures at the right boundary

| Symptom | Investigate |
| --- | --- |
| Cannot obtain a token | Actual credential, tenant, supported flow, identity/network access |
| HTTP 401 | Resource audience, token issuer/expiry and target environment |
| HTTP 403 | Application user, security role/depth, ownership, sharing or secured columns |
| Contact works, order fails | Different table/column and relationship permissions |
| Works in Visual Studio, fails in Azure | Different principal, credential selection and network |
| HTTP 429 | Service protection and concurrency, not an excuse to elevate privileges |

## Expected learning result

You can identify the app client ID, actual caller, environment, permitted operation and denied operation. Keep a small sanitized access checklist—not a copy of credentials.

## References

- [Manage application users](https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users)
- [Server-to-server authentication](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-single-tenant-server-server-authentication)
- [Dataverse security model](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
