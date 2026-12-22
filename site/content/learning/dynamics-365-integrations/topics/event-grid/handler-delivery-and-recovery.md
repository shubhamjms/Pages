---
title: "Handle duplicate events and delivery failures"
summary: "Inspect the compiled CloudEvent receipt handler and plan non-retryable errors, dead-lettering and safe replay."
updated: "2026-12-22"
learningNotes:
  bestPractice: "Persist a receipt or durable handoff before acknowledging a fact, and define recovery for every error class in the selected delivery model."
  commonError: "Assuming all HTTP failures retry until fixed, or calling a deduplicated receipt exactly-once email or warehouse processing."
  remember: "The sample records an acceptance fact only. It never submits the original order again."
---

## What the compiled handler does

The `Patterns` app receives the documented training CloudEvent, validates the expected type/source/IDs and persists a receipt. Repeating the same event/data returns an explicit existing-receipt outcome. Reusing an event ID for different data is an error.

```capstone-code
Patterns/GridReceiptFunction.cs
```

The backing `TrainingPatternService.RecordEventAsync` uses the allowlisted source and GUID event ID for this narrow exercise. A general multi-source system must scope event identity by source too; event ID alone is not globally unique.

The atomic receipt is the **effect of this lab**. If you later send an email or call another system after writing the receipt, those actions are not automatically atomic with it. Design an inbox/outbox, destination-supported repetition, or reconciliation for the added effect.

## Verify offline before enabling a listener

```powershell
dotnet build .\Patterns\CrmCapstone.Patterns.csproj
dotnet .\Patterns\bin\Debug\net10.0\CrmCapstone.Patterns.dll --self-test
```

The **16 offline pattern checks** verify parsing, first/repeated receipt, conflicting identity and an unsupported type. They do not execute the Event Grid service, subscription handshake, host binding, delivery retry schedule, or dead-letter storage.

The settings example leaves `RecordTrainingGridEvent` disabled. For approved testing, enable only the intended trigger, set the training confirmation, configure the store and supported host storage, and create the actual subscription. Local webhook delivery from a cloud service requires an explicitly approved reachability design; the course does not create a public tunnel.

## Delivery is at least once, not ordered exactly once

```flow-explorer
id: grid-delivery-recovery-cases
title: The service's delivery decision depends on the error
expanded: true
cases:
  - label: Successful receipt acknowledgement
    steps:
      - { label: "1. Validate source contract", detail: The authenticated delivery contains the expected training event. }
      - { label: "2. Persist receipt", detail: A conditional store records the event or verifies its existing data. }
      - { label: "3. Return successfully", detail: The trigger completes only after durable receipt handling. }
    outcome: The acceptance fact was recorded; no email, stock change or new order was performed.
  - label: A temporary handler outage
    steps:
      - { label: "1. Delivery fails", detail: The endpoint cannot complete according to its contract. }
      - { label: "2. Apply service policy", detail: Retry eligibility and limits come from the chosen delivery model. }
      - { label: "3. Investigate exhaustion", detail: Dead-letter storage and alert ownership must already be configured. }
    outcome: A corrected endpoint is not proof that all earlier notifications were replayed.
  - label: A configuration or non-retryable response
    steps:
      - { label: "1. Identify error class", detail: Some access, oversized-body or bad-request responses are not retried. }
      - { label: "2. Preserve evidence", detail: Use supported dead-lettering and monitor its own access failures. }
      - { label: "3. Correct and recover", detail: Replay only after the actual source and handler contract is repaired. }
    outcome: Without a valid recovery destination, events may be dropped rather than retrying indefinitely.
```

The current Basic push-delivery guidance lists non-retryable response categories including **400/413/403 for Azure resource endpoints**, and **400/413/401/403 for webhooks**. Verify the live source for your exact endpoint/model. Do not assume namespace pull delivery or another service uses the same table.

A Function invocation exception can have a different HTTP/service failure shape from a custom HTTP receiver deliberately returning 400. Inspect the actual delivery diagnostics rather than inferring the wire status from a thrown C# exception.

## Configure limits and dead-letter access

For the documented Basic push model, both maximum attempts and event TTL can bound retrying; whichever expires first matters. Dead-lettering is an explicitly configured storage destination with its own supported identity/network requirements.

Dead-letter configuration can itself fail. A nonexistent or unreachable destination is not safe storage merely because the subscription contains its name.

Alert on failed/unmatched deliveries, dead-letter growth and destination access issues. A subscription filtered out every event can appear healthy while doing no business work.

## Controlled replay

1. Identify the source, event ID, event type/version, subscription, delivery error and intended consumer.
2. Correct schema, authentication, reachability or handler behavior without silently inventing missing data.
3. Check whether the receipt/effect already exists.
4. Preserve the same event identity when replay represents the same fact; an amendment/new fact needs its own identity.
5. Replay through an approved path and confirm the durable receipt plus any separately required downstream effect.
6. Record the recovery and retain evidence according to policy.

Do not bulk-publish a dead-letter container blindly. It can contain events from different versions or consumer responsibilities.

## References

- [Event Grid delivery and retry behavior](https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry)
- [Manage delivery and dead-lettering](https://learn.microsoft.com/en-us/azure/event-grid/manage-event-delivery)
- [Function Event Grid binding](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-event-grid)
- [CloudEvents schema](https://learn.microsoft.com/en-us/azure/event-grid/cloud-event-schema)
