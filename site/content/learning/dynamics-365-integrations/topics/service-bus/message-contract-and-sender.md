---
title: "Write and inspect a C# training sender"
summary: "Send an explicit synthetic contract with stable message identity and distinguish broker acceptance from business success."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Inspect the exact queue, developer identity, synthetic contract, operation ID, and explicit confirmation before sending."
  commonError: "Changing MessageId on a retry of the same intent or assuming ContentType validates an incompatible JSON body."
  remember: "The send command writes a broker message; offline checks never connect to Azure or imply warehouse acceptance."
---

## The sample's boundary

This sender targets the fixed queue **`training-orders`** in a public-Azure namespace you explicitly select. It creates a synthetic validation message, not a real CRM event or warehouse order.

Use only a dedicated, approved sandbox queue and identity. The send command below **writes one broker message** and may incur charges. We do not run it against Azure as part of the course build or offline checks.

```integration-diagram
id: csharp-training-send
title: A deliberate training command sends one message
caption: The command waits for broker acceptance. The validation-only consumer does not call a warehouse; repeated sends can still be received again.
steps:
  - label: Explicit CLI command
    detail: Requires training confirmation
    via: Builds the known contract
  - label: TrainingQueueSender
    detail: Uses the developer credential
    via: Sends to training-orders
  - label: Service Bus
    detail: Accepts or rejects the send
    via: Training consumer receives
  - label: Validation Function
    detail: Validates and settles only
```

## Body and broker metadata are different

The exact body is:

```json
{
  "orderNumber": "TRAINING-1001",
  "customerNumber": "TRAINING-C104",
  "quantity": 2
}
```

The Function's JSON contract rejects unknown properties. Do not add an `operationId` field to this body without updating the contract and its tests. The sample places operation identity in broker metadata instead.

| Broker field | Sample value | Meaning |
| --- | --- | --- |
| `MessageId` | CLI argument such as `TRAINING-SUB-1001-01` | Stable identity of the send operation; preserve on a retry of the same intent |
| `CorrelationId` | `TRAINING-TRACE-1001` | Trace the related training journey |
| `ContentType` | `application/json` | Describes the body format; it does not validate JSON |
| `Subject` | `TrainingOrderValidation` | Describes the message purpose |
| Application property `contractVersion` | `training-order-v1` | An explicit contract discriminator |
| `TimeToLive` | 30 minutes | A deliberate teaching retention request, not a universal production default |

A broker `MessageId` does not itself implement end-to-end idempotency. Duplicate detection is an entity feature with its own configured window; a consumer can still see repeated delivery after lock loss or a crash.

## Read the compiled sender

This helper belongs to the [complete C# isolated-worker project](#/learn/dynamics-365-integrations/azure-functions/build-http-function). Add [TrainingQueueSender.cs](./content/labs/crm-functions/TrainingQueueSender.cs) alongside its other files if you downloaded an earlier version.

```training-code
TrainingQueueSender.cs
```

The namespace guard accepts the public-Azure **host only**, not a URL, a SAS connection string, or an arbitrary endpoint. National-cloud endpoints would require a separately reviewed example. The synthetic body and fixed queue are intentional restrictions, not a general sender API.

This is a one-shot command, so the client/sender are disposed when the operation finishes. A long-running service should reuse appropriate SDK clients instead of recreating them for every message.

## Where the command runs

`Program.cs` checks for the exact send mode **before** starting the Functions host. The send mode uses a non-interactive `DefaultAzureCredential` chain for an approved local developer identity. The normal deployed Function uses its separately configured managed identity.

Download the latest [Program.cs](./content/labs/crm-functions/Program.cs), [SampleChecks.cs](./content/labs/crm-functions/SampleChecks.cs), and [project file](./content/labs/crm-functions/CrmIntegrationTraining.csproj) with the helper. The project directly references `Azure.Messaging.ServiceBus`; do not use the retired `WindowsAzure.ServiceBus` or `Microsoft.Azure.ServiceBus` libraries for this example.

First build and run **offline** checks:

```powershell
dotnet build .\CrmIntegrationTraining.csproj
dotnet .\bin\Debug\net10.0\CrmIntegrationTraining.dll --self-test
```

Expected: **13 local checks**, with no Azure connection. Five of them inspect message metadata/body and reject a non-training operation ID; the other eight validate the synthetic JSON contract.

## Only after approved Azure setup

1. Create the dedicated `training-orders` queue and verify the namespace.
2. Sign in through a supported developer credential, for example an approved Azure CLI session.
3. Give **that developer identity** the required Data Sender role at the intended scope. Resource visibility alone is not enough.
4. Inspect the command, substitute only the approved host, and explicitly confirm the training send:

```powershell
dotnet .\bin\Debug\net10.0\CrmIntegrationTraining.dll --send-training-message <approved-name>.servicebus.windows.net TRAINING-SUB-1001-01 --confirm-training
```

The angle-bracket host is a placeholder, not a literal PowerShell argument. Replace it with the approved namespace before execution.

The command does **not** load `local.settings.json` to select its namespace. Its host argument and selected developer identity are explicit; the Function listener uses its own settings.

## What the result means

| Observation | Correct conclusion |
| --- | --- |
| Send awaits successfully | Service Bus accepted the message; no warehouse result is implied |
| Send throws | The caller must handle the error or uncertain outcome; do not print success |
| Validation consumer completes | Synthetic validation finished; still no warehouse operation |
| Same command sent twice | Duplicate broker sends are possible; behavior depends on entity deduplication and consumer delivery |
| Invalid operation ID or namespace | The sender throws before sending |

Never fire-and-forget `SendMessageAsync`. Await acceptance and retain the operation identity when deciding whether a retry represents the same work.

## Check your understanding

**Question:** Does `ContentType = application/json` make an incompatible body valid?

**Answer:** No. The receiver still parses and validates the agreed schema.

**Question:** Should an uncertain network retry create a new `MessageId`?

**Answer:** Not when it is the same business intent. Use the original operation identity and the destination's repeat/recovery design.

## References

- [.NET Service Bus queue quickstart](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dotnet-get-started-with-queues)
- [Send acceptance and settlement](https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-transfers-locks-settlement)
- [Duplicate detection](https://learn.microsoft.com/en-us/azure/service-bus-messaging/duplicate-detection)
