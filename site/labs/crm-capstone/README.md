# CRM integration capstone

This is a **training implementation**, not a production warehouse dispatcher.
Local mode uses a loopback-only ASP.NET Core host, SQLite, a seeded CRM mock, and
an idempotent HTTP mock warehouse. It demonstrates durable intent capture,
conditional processing leases, a frozen mapped request, recovery after
warehouse acceptance followed by a simulated failure, and conditional CRM
write-back.

## Build and verify locally

Use a supported, current patched .NET SDK/runtime. The projects target .NET 10.

```powershell
dotnet build .\LocalHost\CrmCapstone.LocalHost.csproj
dotnet .\LocalHost\bin\Debug\net10.0\CrmCapstone.LocalHost.dll --self-test
dotnet run --project .\LocalHost\CrmCapstone.LocalHost.csproj --launch-profile TrainingLocal
```

The self-test runs 47 offline checks, including failed source write-back,
frozen request repetition, active/expired leases, attempt exhaustion,
permanent rejection and protection of a newer source intent; it never accesses a tenant. A machine
intentionally testing on a newer compatible runtime can use
`dotnet exec --roll-forward Major <dll> --self-test`. Do not infer Azure runtime
support from that local option.

The host listens on `http://127.0.0.1:5088`. In development, its OpenAPI document
is `/openapi/v1.json`. Use `LocalHost\requests.http` or the course's PowerShell
walkthrough. The two seeded order IDs are:

- `11111111-1111-4111-8111-111111111111`
- `22222222-2222-4222-8222-222222222222`

Read the actual `version`, submit a stable GUID operation, process with the
deliberate failure option, then process **the same operation** again. Inspect
both CRM and mock-warehouse results. The local intent/operation stores are not
called Azure Service Bus.

## Dataverse opt-in

`Lab__Mode=Sandbox` plus
`Lab__SandboxConfirmation=I-CONFIRM-THIS-IS-A-SANDBOX` is required for real
Dataverse access. `Lab__AllowWrites=true` is additionally required for writes.
Set `Lab__DataverseUrl` to the approved HTTPS environment root and configure
the **actual** local identity's Dataverse application/user access.

Create the documented string columns on `salesorder`, use only orders named
`TRAINING-...`, and establish the required product/customer/currency/line data
and permissions. The default columns are:

- `learn_integrationoperationid`
- `learn_integrationstate`
- `learn_externalorderid`

The workshop's operation identifier is stored in the source row together with
`Pending`. A missed notification can be recovered by reconciliation. The
operation store is separate, not magically atomic with every Dataverse change.
The mock warehouse's `orderNumber` deliberately uses the training order's name;
the CRM GUID remains the actual record identity.

The guarded `--crm-contacts` commands create/read/update/delete only the contact
exercise's dedicated `TRAINING-CRMAPI-` records. They require explicit
confirmation and observed ETags for updates/deletes.

## Azure Functions opt-in

`Functions\CrmCapstone.Functions.csproj` builds a separate isolated-worker
adapter. It uses:

- a pre-created Azure Table for conditional operation/mock-warehouse state;
- a native Dataverse context queue or HTTP webhook receiver;
- a separate dispatch queue consumed by the processing worker;
- a protected mock-warehouse endpoint and its required key;
- managed identity and separately configured Function host binding identities;
- a timer reconciliation path.

Build the Function project directly. **No deployment happens during build.**
The example settings deliberately fail until sandbox access and resource
configuration are approved. Do not copy placeholders to production or start
the listeners on unrelated queues. Native context and dispatch contracts are
different.

Each dispatch message has a fresh broker delivery ID while the stable business
operation ID stays in its body. This intentionally permits reconciliation to
redeliver work without a duplicate-detection window suppressing the wake-up.
The operation store and mock warehouse enforce business repetition rules.

## Separate advanced-pattern examples

`Patterns\CrmCapstone.Patterns.csproj` is an independent isolated-worker app,
not extra listeners on the CRM dispatcher. It contains a synthetic durable
reservation/release workflow, a CloudEvent receipt handler, and an optional
`EventProcessorClient` stream reader. It reuses the conditional record stores.

```powershell
dotnet build .\Patterns\CrmCapstone.Patterns.csproj
dotnet .\Patterns\bin\Debug\net10.0\CrmCapstone.Patterns.dll --self-test
```

Its 16 offline checks exercise business repetition, source/event identity and
persist-before-checkpoint behavior. They do not execute Durable host replay,
Azure event delivery, partition ownership or live checkpoints.
The settings example deliberately has an invalid confirmation and all
Function entry points disabled. Follow the course setup before enabling only
the desired examples. SQLite is local-development only; distributed/cloud
training uses a pre-created Azure Table and appropriate workload permissions.

The explicitly confirmed `--read-training-stream --confirm-training` mode
reads the approved Azure stream and writes Table receipts plus Blob
checkpoints. It loads approved environment configuration, not a Core Tools
`local.settings.json` automatically. It is never invoked by site generation,
builds, or offline checks.

`Monitoring\*.kql` uses Log Analytics workspace tables. The JSON fixture and
self-contained datatable describe expected synthetic results; automated
checks do not claim to execute the Kusto engine. Configure the supported
telemetry export and inspect actual property names before using live queries.
The business-operation ID is not a distributed trace or invocation ID.

## Limits and cleanup

This exercise is bounded to small payloads, at most five order lines and 100
records per scan. It rejects unsupported/oversized scenarios rather than
silently truncating them. A production design needs paged scans, lease renewal,
explicit retry scheduling, mature authorization, telemetry, and lifecycle
management.

Stop only the processes you started. The local database is under
`LocalHost\bin\Debug\net10.0\data` unless explicitly overridden. Delete only that
named training database and its `-wal`/`-shm` sidecars after stopping the host.
Remove only the verified training contact/order/resources you created; do not
delete a shared resource group or purge unrelated keys/messages.
