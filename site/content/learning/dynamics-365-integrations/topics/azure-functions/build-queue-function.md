---
title: "Build a Service Bus-triggered C# function"
summary: "Configure identity-based consumption, validate synthetic messages, and settle or dead-letter explicitly."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Keep the validation consumer on a dedicated training queue and configure its identity prefix, receiver role, and settlement."
  commonError: "Binding validation-only code to a business queue, where completing a message could discard real unprocessed work."
  remember: "The Function host's binding connection is separate from the credential object used by your C# worker."
---

## Keep the training queue separate

This function **validates and completes synthetic training messages**. It does not submit warehouse orders. Bind it only to a newly created, approved training queue, never a production queue or subscription.

```integration-diagram
id: training-queue-validation
title: The training consumer has an explicit purpose
caption: A valid message completes after validation only. Invalid contract data is dead-lettered; transport failures are not swallowed.
steps:
  - label: Training producer
    detail: Sends the synthetic contract
    via: Targets training-orders
  - label: Service Bus trigger
    detail: Receives a locked message
    via: Invokes the C# function
  - label: Validator
    detail: Checks the training rules
    via: Completes or dead-letters
  - label: Queue outcome
    detail: Is not warehouse acceptance
```

## Configure the source and identity

| Setting or resource | Meaning |
| --- | --- |
| `TrainingQueue=training-orders` | `%TrainingQueue%` resolves the queue name from application configuration |
| `Connection="TrainingBus"` | The trigger looks up a connection **prefix**, not a namespace URL in the attribute |
| `TrainingBus__fullyQualifiedNamespace` | Namespace host such as `<training-namespace>.servicebus.windows.net`, without `https://` |
| Function managed identity | Deployed consumer identity; system-assigned is the simple training case |
| **Azure Service Bus Data Receiver** | Data-plane permission needed to receive; scope it appropriately |
| Producer access | Separate sender identity/rights; receiver permissions do not authorize sending |
| Host storage | Required host/runtime configuration, separate from the bus connection |

Identity-based configuration requires a supported binding extension. User-assigned identities need the extension's documented identity-selection settings; local development uses a supported developer identity, not the cloud identity endpoint. Keep secret connection strings out of examples and source control.

## Read the exact consumer

Download the complete project from the [HTTP build guide](#/learn/dynamics-365-integrations/azure-functions/build-http-function); this is one of its entry points.

```training-code
QueueValidationFunction.cs
```

`AutoCompleteMessages = false` makes the example's settlement explicit. For malformed or invalid business input, the code logs a category and dead-letters the message. It does not log the body.

SDK/transport failures are allowed to fail the invocation so the configured retry/redelivery mechanism can act. Do not catch every exception and complete the message anyway.

## Configure delivery behavior deliberately

| Concern | What to decide |
| --- | --- |
| Lock and lock renewal | Can processing complete safely before the lock is lost? |
| `maxConcurrentCalls` | How many operations can the destination tolerate? The sample starts at 1 for teaching, not as a platform recommendation |
| Prefetch | How many messages may be locally acquired before handling? High prefetch can increase lock-expiry risk |
| Delivery count / DLQ | When does repeatedly failing work need operator attention? |
| Sessions | Needed for ordered groups? Queue/subscription, trigger, and consumers must agree |
| Duplicate handling | Destination-supported idempotency or outcome lookup, not just broker duplicate detection |

For real order processing, replace the **purpose** of the training worker through a designed business implementation: map execution context, call the approved destination, persist the outcome, and settle only after the required work is safely handled. Do not rename `ValidatedOnly` to `WarehouseAccepted`.

## Observe the expected cases

- Valid synthetic body: validation log and completion; no warehouse call.
- Invalid JSON or non-training identifiers: explicit dead-letter reason.
- Missing receiver role: listener authorization failure, not a business rejection.
- Destination/transport outage in a future real implementation: bounded recovery, possible redelivery, and reconciliation.
- Crash after a successful external call but before completion: possible duplicate delivery; resolve the uncertain result with the original operation identity.

## References

- [Service Bus trigger](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus-trigger)
- [Binding connections and identity](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus)
- [Message locks and settlement](https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-transfers-locks-settlement)
