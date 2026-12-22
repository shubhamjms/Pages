---
title: "Connect the capstone to an approved Dataverse sandbox"
summary: "Configure the actual application identity, source fields and training order before enabling guarded real reads and writes."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Approve the environment and permissions, create explicit training data, and test the actual ETag and source schema before writing."
  commonError: "Using fixture GUIDs as live row IDs or treating a TRAINING- prefix as a replacement for Dataverse authorization."
  remember: "The local host remains loopback-only; opting into Dataverse does not deploy Azure or provision a real warehouse."
---

## Scope and approval

**Lab type: opt-in Dataverse sandbox plus local mock warehouse.** Run the local checks first. This page describes configuration and provides working adapters; the course does not sign in, create an application user, or change a tenant for you.

Choose an approved development environment, appropriately authorized identity, and explicitly synthetic order data. Do not reuse real customer orders.

## Required source fields

Create these **text** columns on `salesorder` in the approved solution:

| Default logical name | Suggested lab length | Purpose |
| --- | --- | --- |
| `learn_integrationoperationid` | 100 | A stable submission GUID string |
| `learn_integrationstate` | 100 | `Pending`, `Completed`, or `Rejected` source status |
| `learn_externalorderid` | 100 | Mock warehouse acceptance identity |

These are proposed workshop fields, not built-in Dynamics columns. If your publisher prefix differs, set `Lab__OperationColumn`, `Lab__StateColumn`, and `Lab__ExternalIdColumn` to the **actual logical names**. Update image selections and registration filters to match.

Do not create a Choice column and send text strings as if the types were interchangeable.

## Prepare one real training order

Use the existing Sales order application and approved setup:

- Name starts with `TRAINING-`.
- Customer lookup points to an approved synthetic customer.
- Transaction currency has a valid ISO currency code.
- One to five product-based lines, each with a valid product reference.
- Lab quantities are greater than 0 and at most 10; price is nonnegative.
- Required product/pricing/application data satisfies the real Sales business rules.
- No unrelated automated process overwrites the training integration columns.

The adapter does not manufacture product/catalog/currency records or bypass Sales pricing/validation. Write-in products without a product GUID need a different mapper; this lab rejects them explicitly.

Read the actual order GUID and ETag. Do not use the fixture's GUID as if it existed in your environment.

## Configure identity and permission

Follow the [application-user workshop](#/learn/dynamics-365-integrations/identity-and-access/application-user-workshop). The local adapter uses an approved developer `DefaultAzureCredential`; the deployed Function adapter selects its managed identity.

Discuss source Read/Write, order lines, product/currency/customer reads, business-unit access and any secured custom columns. Azure Table or Service Bus roles do not authorize Dataverse.

```integration-diagram
id: sandbox-source-to-local
title: A real sandbox source can use the local processor
caption: The source is Dataverse, while operation state and warehouse remain local. This proves a different boundary from an Azure deployment.
steps:
  - label: Approved local identity
    detail: Obtains a Dataverse token
    via: Reads the training order
  - label: Dataverse sandbox
    detail: Stores conditional intent
    via: Local processor captures
  - label: SQLite and HTTP mock
    detail: Process the frozen request
    via: Writes confirmed result
  - label: Dataverse training row
    detail: Shows guarded status update
```

## Explicitly opt in

Set in the terminal that will start the host:

```powershell
$env:Lab__Mode = 'Sandbox'
$env:Lab__SandboxConfirmation = 'I-CONFIRM-THIS-IS-A-SANDBOX'
$env:Lab__AllowWrites = 'true'
$env:Lab__DataverseUrl = 'https://REPLACE-WITH-APPROVED-SANDBOX.crm.dynamics.com/'
dotnet run --project .\LocalHost\CrmCapstone.LocalHost.csproj --no-launch-profile
```

Replace the URL before execution. **Do not use the `TrainingLocal` launch profile here**: it intentionally sets local mode. Keep the host on loopback.

The flags authorize code paths, not real platform permissions. A missing application user or role still fails.

## Submit and verify the actual source

Use the same local API sequence, but select the real training order ID:

1. `GET /api/lab/orders/<real-training-guid>` returns current selected data and ETag.
2. `POST .../submit` with a **new stable operation GUID** and observed `ExpectedVersion` conditionally writes the source operation + Pending.
3. `POST /api/lab/operations/<operation-guid>/process` maps and freezes the request, calls the local HTTP mock, and conditionally writes CRM status.
4. Inspect both operation status and the actual Dataverse row.
5. Repeat the same operation deliberately; verify no second mock effect.

```capstone-code
Core/DataverseOrdersClient.cs
```

The mapper retrieves required lines separately and does not assume the event contains them. The mock's order number uses the training name, not a claim about real ERP numbering.

## Missed notifications and amendments

The source operation field is a durable reference to submitted intent. If the second system never captured the event, `POST /api/lab/reconcile` scans approved Pending source rows and captures them.

An actual business amendment needs a new operation identity and an explicit policy. Do not edit quantities of a pending submission and expect a retry to remap it: the operation's request is deliberately frozen.

The old operation must not overwrite a newer source operation. The code checks this before initial mapping and before result write-back.

## Cleanup and expected evidence

- Remove temporary opt-in environment variables after stopping the host.
- Reset only the approved custom integration fields/order data according to your sandbox owner's process.
- Delete only synthetic records you created and were authorized to remove.
- Retain a sanitized record of the order GUID, operation, attempts, external ID and final status.

**Verification boundary:** local mocks and compiled adapters can be tested without a tenant. Real Dataverse responses, permissions and business rules are verified only when you run this approved sandbox path.

## References

- [Application users](https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users)
- [Server-to-server access](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-single-tenant-server-server-authentication)
- [Conditional operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api)
