---
title: "Build a C# isolated HTTP function"
summary: "Build and inspect a complete validation-only training project without pretending a warehouse integration is implemented."
updated: "2026-12-23"
learningNotes:
  bestPractice: "Use the exact downloadable files, run offline checks first, and verify deployed authentication separately from local behavior."
  commonError: "Interpreting ValidatedOnly as a warehouse submission or copying Anonymous and retired runtime values from a source screenshot."
  remember: "This HTTP handler validates synthetic input. Its success response explicitly says no warehouse was called."
---

## What this lab does and does not do

The endpoint accepts a small **synthetic order contract**, validates it, and returns `ValidatedOnly`. It does **not** create an ERP order, write Dataverse records, or accept native Dataverse webhook context.

Use an approved sandbox. The same project also contains a queue consumer: **never bind it to a real business queue**. It completes valid synthetic messages after validation, which is the purpose of that training consumer.

```integration-diagram
id: http-validation-lab
title: This lab validates a custom request only
caption: HTTP 200 means validation succeeded. The response explicitly states that no warehouse was called.
steps:
  - label: Test HTTP client
    detail: Sends synthetic JSON data
    via: POSTs the custom contract
  - label: HTTP Function
    detail: Parses and validates input
    via: Returns the lab outcome
  - label: Test client
    detail: Sees ValidatedOnly or error
```

## Get the complete project

Create a `CrmIntegrationTraining` directory and save **all** files below together. The files shown in these guides are the same files offered for download; the project targets .NET 10 and the isolated worker.

| Files | Purpose |
| --- | --- |
| [CrmIntegrationTraining.csproj](./content/labs/crm-functions/CrmIntegrationTraining.csproj), [Program.cs](./content/labs/crm-functions/Program.cs) | Dependencies, startup, DI and credential choice |
| [OrderValidator.cs](./content/labs/crm-functions/OrderValidator.cs), [Responses.cs](./content/labs/crm-functions/Responses.cs), [TrainingSettings.cs](./content/labs/crm-functions/TrainingSettings.cs) | Contract, validation, JSON responses and explicit configuration checks |
| [ValidateOrderFunction.cs](./content/labs/crm-functions/ValidateOrderFunction.cs), [QueueValidationFunction.cs](./content/labs/crm-functions/QueueValidationFunction.cs) | HTTP and queue training entry points |
| [DataverseIdentityFunction.cs](./content/labs/crm-functions/DataverseIdentityFunction.cs), [KeyVaultAccessFunction.cs](./content/labs/crm-functions/KeyVaultAccessFunction.cs) | Read-only identity and secret-access checks |
| [SampleChecks.cs](./content/labs/crm-functions/SampleChecks.cs), [host.json](./content/labs/crm-functions/host.json), [local.settings.example.json](./content/labs/crm-functions/local.settings.example.json) | Offline checks and configuration examples |
| [TrainingQueueSender.cs](./content/labs/crm-functions/TrainingQueueSender.cs) | An explicitly invoked synthetic queue sender; required by the current Program and offline message-contract checks |

Create a local `.gitignore` containing:

```text
bin/
obj/
local.settings.json
```

## Project and startup

**Version warning:** Microsoft's published image below shows **.NET 6** and **Anonymous**. Those are historical screenshot values, not this lab's recommendations. Open the downloaded project with its **.NET 10 isolated** target and retain its **Function** authorization requirement.

```screenshot-callouts
image: ../../images/learn-vs-functions-settings.png
title: Visual Studio project fields
caption: Original Microsoft Learn Visual Studio screenshot. Use it to locate the worker, trigger, storage, and authorization choices; do not copy the pictured retired runtime or Anonymous setting into this lab.
learnSource: https://learn.microsoft.com/en-us/azure/azure-functions/functions-create-your-first-function-visual-studio
labelsExpanded: true
railSide: right
callouts:
  - y: 191
    title: Functions worker
    detail: Choose a supported isolated target; this lab uses .NET 10.
  - y: 258
    title: Trigger type
    detail: HTTP creates an HTTP entry point, not a hosting plan.
  - y: 292
    title: Local host storage
    detail: Configure the emulator or approved host storage.
  - y: 377
    title: Authorization
    detail: Our sample uses Function, not pictured Anonymous.
```

### Why these project selections?

| Use in this lab | Simple reason |
| --- | --- |
| **.NET 10 isolated** | Matches the downloaded project; do not copy the screenshot's old runtime |
| **HTTP trigger** | The test client sends a request |
| **Function authorization** | Protects the deployed endpoint; do not switch to Anonymous to fix access |
| Local emulator storage | Supports local host testing; not a cloud storage setting |
| Tested package set | Keeps the sample compatible and reproducible |
| **200 with `ValidatedOnly`** | Validation finished; no warehouse was called |

**More detail:** [Microsoft Learn: create a C# Function](https://learn.microsoft.com/en-us/azure/azure-functions/functions-create-your-first-function-visual-studio), [HTTP authorization](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-http-webhook-trigger). For a hosting choice, use the [short hosting guide](#/learn/dynamics-365-integrations/azure-functions/triggers-bindings-hosting).

```training-code
CrmIntegrationTraining.csproj
```

```training-code
Program.cs
```

Startup reuses SDK/HTTP clients and does not read a secret. Local development uses a developer credential; deployment uses the system-assigned identity. The queue host binding is configured separately.

The separate `--send-training-message ... --confirm-training` mode deliberately writes one synthetic broker message when an authorized learner invokes it. It does not start the Functions host. Follow the [sender guide](#/learn/dynamics-365-integrations/service-bus/message-contract-and-sender) before using that mode; the offline `--self-test` path never sends.

## Define and validate the contract

```training-code
OrderValidator.cs
```

Unknown JSON members are rejected. The `TRAINING-` prefix and quantity range 1-10 are **lab rules**, not platform limits. Missing input and wrong types are not silently converted into successful orders.

```training-code
Responses.cs
```

The response helper uses Worker 2.x JSON behavior, preserving the status selected on `HttpResponseData`.

## Write the HTTP entry point

```training-code
ValidateOrderFunction.cs
```

Read the attributes:

- `[Function]` gives the function its host-visible name.
- `[HttpTrigger]` selects HTTP, the allowed verb, and route.
- `AuthorizationLevel.Function` requires the appropriate key on deployed endpoints unless other platform behavior is configured. It is not end-user authorization.
- `HttpRequestData` and `HttpResponseData` are the isolated worker HTTP model used here.
- JSON/validation failures are logged and return 400; valid input returns 200 with a deliberately limited outcome.

## Build and run the offline checks

Install the supported .NET SDK, then:

```powershell
dotnet build .\CrmIntegrationTraining.csproj
dotnet .\bin\Debug\net10.0\CrmIntegrationTraining.dll --self-test
```

These **13 checks** (eight validation and five message-contract checks) run **without starting the Functions host or contacting Azure**:

```training-code
SampleChecks.cs
```

Use the matching .NET runtime. If a validation environment intentionally runs a newer compatible major runtime, `dotnet exec --roll-forward Major` is an explicit test-run option, not a substitute for deploying a supported runtime.

## Start the Functions host only after setup

Current Azure Functions Core Tools, a local storage emulator or approved host storage, and the documented service access are separate prerequisites. Copy the example to `local.settings.json`, replace placeholders, and use only a new dedicated training queue. Do not commit the local file.

```training-code
host.json
```

```training-code
local.settings.example.json
```

```powershell
func --version
func start
```

```screenshot-callouts
image: ../../images/learn-vs-functions-debug.png
title: Local runtime route output
caption: Historical Microsoft Learn runtime-console image launched from Visual Studio. It shows where mapped routes and local URLs appear, not the current runtime version or the names in our project. Use current Core Tools v4 and the routes in your own console.
learnSource: https://learn.microsoft.com/en-us/azure/azure-functions/functions-create-your-first-function-visual-studio
labelsExpanded: true
railSide: right
callouts:
  - y: 229
    title: Mapped route
    detail: Check the actual route and allowed HTTP methods.
  - y: 349
    title: Development host
    detail: Local success does not prove cloud authorization.
  - y: 522
    title: Local URL
    detail: Use your current console URL, not this old sample path.
```

Core Tools commonly relaxes HTTP key enforcement locally; do not use a local success as proof of deployed security. Verify the current `--enableAuth` behavior when testing host authorization.

Send this body to `POST http://localhost:7071/api/training/orders/validate`:

```json
{"orderNumber":"TRAINING-1001","customerNumber":"TRAINING-C104","quantity":2}
```

Expected: HTTP 200 and `{"outcome":"ValidatedOnly","warehouseCalled":false}`. A non-training ID, missing customer, out-of-range quantity, invalid JSON, or unknown field must not produce that success result.

## References

- [C# isolated-worker guide](https://learn.microsoft.com/en-us/azure/azure-functions/dotnet-isolated-process-guide)
- [Run Azure Functions locally](https://learn.microsoft.com/en-us/azure/azure-functions/functions-run-local)
- [HTTP trigger reference](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-http-webhook-trigger)
