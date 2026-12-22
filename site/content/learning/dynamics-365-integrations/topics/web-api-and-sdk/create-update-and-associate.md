---
title: "Create, conditionally update, and associate CRM rows"
summary: "Run a guarded contact workshop, inspect actual HTTP semantics, and keep cleanup limited to the record you created."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Capture the created GUID, re-read its version, and use conditional writes on only the approved synthetic record."
  commonError: "Retrying a create blindly after a lost response or adding a lookup display name where the API requires a relationship reference."
  remember: "A row create may return 204 by default or 201 with return=representation; neither changes the permission requirements."
---

## Prerequisites and safety

**Lab type: opt-in Dataverse sandbox.** Complete the [application-user workshop](#/learn/dynamics-365-integrations/identity-and-access/application-user-workshop) first.

The C# helper creates a Contact whose last name starts `TRAINING-CRMAPI-`, then permits read/update/delete only after verifying that prefix. The prefix is a code guard, not a substitute for least-privilege Dataverse security.

Never use a production URL, an administrator token as a troubleshooting shortcut, or an arbitrary customer GUID for cleanup.

## Create and read the returned identity

```integration-diagram
id: crm-contact-write
title: Create once, then protect later changes
caption: The record ID and version come from the real sandbox response. This path is not executed by the page.
steps:
  - label: Approved CRM client
    detail: Creates a synthetic contact
    via: Records GUID and ETag
  - label: Dataverse response
    detail: Identifies the created row
    via: Client re-reads the row
  - label: Conditional update
    detail: Uses the observed version
```

```http
POST [Sandbox URI]/api/data/v9.2/contacts
Authorization: Bearer [Dataverse token]
Content-Type: application/json
Accept: application/json
Prefer: return=representation

{
  "firstname": "Northstar",
  "lastname": "TRAINING-CRMAPI-example"
}
```

With `return=representation`, expect **201 Created** and data from the created record. Without that preference, Dataverse's default successful create can return **204 No Content** with `OData-EntityId`.

Capture the actual GUID and inspect the returned/read `@odata.etag`. Do not assume a name identifies one record or reconstruct an ID from display text.

## Update only the observed version

```http
PATCH [Sandbox URI]/api/data/v9.2/contacts([created-contact-guid])
Authorization: Bearer [Dataverse token]
Content-Type: application/json
If-Match: W/"[observed-version]"

{"firstname":"Northstar updated"}
```

The exact ETag is opaque. A conditional update can fail with **412 Precondition Failed** if another change occurred; reload and decide, rather than automatically overwriting.

Dataverse PATCH updates selected supplied properties. An absent property does not mean "clear it"; an explicit null may mean clear where the column allows it.

## Associate a lookup deliberately

For an explicitly approved synthetic Account parent, a Contact update can use:

```http
PATCH [Sandbox URI]/api/data/v9.2/contacts([created-contact-guid])
Content-Type: application/json
If-Match: W/"[observed-version]"

{"parentcustomerid_account@odata.bind":"/accounts([approved-training-account-guid])"}
```

This is a **separate optional relationship exercise**, not performed by the contact helper. Verify the actual navigation property, target type, target existence, Append/Append To and access scope. Do not set a lookup to `"Contoso"` and expect the API to identify the right Account.

## Inspect the exact C# helper and commands

```capstone-code
Core/DataverseContactsClient.cs
```

```capstone-code
LocalHost/ContactWorkshopCommands.cs
```

Download and extract the [complete source](./content/labs/crm-capstone/crm-capstone.zip), then configure the approved credential externally:

```powershell
$env:Lab__Mode = 'Sandbox'
$env:Lab__SandboxConfirmation = 'I-CONFIRM-THIS-IS-A-SANDBOX'
$env:Lab__DataverseUrl = 'https://REPLACE-WITH-APPROVED-SANDBOX.crm.dynamics.com/'
$env:Lab__AllowWrites = 'true'
dotnet build .\LocalHost\CrmCapstone.LocalHost.csproj
```

Replace the URL first. The commands below use the built DLL, avoiding a host launch:

```powershell
dotnet .\LocalHost\bin\Debug\net10.0\CrmCapstone.LocalHost.dll --crm-contacts create --confirm-training-write
dotnet .\LocalHost\bin\Debug\net10.0\CrmCapstone.LocalHost.dll --crm-contacts get <created-guid>
dotnet .\LocalHost\bin\Debug\net10.0\CrmCapstone.LocalHost.dll --crm-contacts update <created-guid> 'W/"<observed-version>"' --confirm-training-write
```

The angle-bracket values are placeholders. Use the actual returned GUID and unchanged ETag string. Each update command re-reads and checks the prefix/version before sending a conditional PATCH.

## Clean up exactly your created Contact

Read the contact again, then:

```powershell
dotnet .\LocalHost\bin\Debug\net10.0\CrmCapstone.LocalHost.dll --crm-contacts delete <created-guid> 'W/"<latest-version>"' --confirm-training-delete
```

This performs an approved **DELETE of one verified training contact**, not an environment cleanup or bulk deletion. If delete rights were not approved, leave a precise cleanup request for the authorized owner instead of elevating the integration identity.

Clear the temporary environment variables when finished; stop only any process you started. Do not place tokens, secrets, or local settings in the archive/source repository.

## Failure checks

| Case | Expected behavior |
| --- | --- |
| No sandbox confirmation | Code refuses access |
| Writes disabled | Create/update/delete refuses the write |
| Wrong prefix | Helper refuses the selected record |
| Stale observed version | Explicit conflict/precondition failure, not blind overwrite |
| Create response lost | Investigate the existing row; no automatic create retry in this helper |
| Missing privileges | Actual authorization failure remains visible |

## References

- [Create rows and return representation](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/create-table-row)
- [Update and delete rows](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/update-delete-entities-using-web-api)
- [Conditional operations and ETags](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api)
- [Associate and disassociate rows](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/associate-disassociate-entities-using-web-api)
