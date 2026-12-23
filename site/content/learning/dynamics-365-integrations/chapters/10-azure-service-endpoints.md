---
title: "10 - Registered Azure service endpoints"
summary: "Separate the Dataverse endpoint registration, event step, Azure destination, and listener."
type: chapter
level: intermediate
updated: "2026-12-23"
draft: false
learningNotes:
  bestPractice: "Verify the resource, registration, filtered asynchronous step, producer access, and consumer using real delivery evidence."
  commonError: "Treating a saved endpoint registration as a complete integration or ignoring native payload truncation."
  remember: "The Dataverse context limit is separate from the selected broker tier's message-size limit."
---

## What it is

A Dataverse Azure service endpoint describes an external destination and its integration contract. A registered processing step decides which Dataverse operation triggers a notification.

For native Azure Service Bus integration, Dataverse posts execution-context data through its asynchronous processing infrastructure. Creating an endpoint registration does not create the Azure resource or start a consumer.

## How we use it

| Component | Responsibility |
| --- | --- |
| Azure destination | Queue, topic, or another specifically supported endpoint contract |
| Endpoint registration | Destination address, contract, format, and supported authorization settings |
| Event-processing step | Message, table, stage, filtering, and execution configuration |
| Dataverse asynchronous service | Performs the native asynchronous post and exposes job status |
| Consumer | Parses the context, applies business mapping, processes work, and records results |

Use a queue or topic when durable brokered messaging fits. Relay contracts need a listening service and must not be treated as offline storage.

Do not register an arbitrary HTTPS API as a queue, or assume Event Grid and every modern Azure service are native endpoint contracts. Some architectures need a webhook or intermediary publisher.

### Respect the native context payload limit

The Dataverse Azure integration documentation describes a **192 KB** HTTP-payload threshold. Dataverse can remove context properties such as input parameters and record images to reduce the size; a delivered message can indicate truncation with `MessageMaxSizeExceeded`. If the reduced payload is still too large, delivery fails.

This is a Dataverse integration limit, not simply the selected Service Bus tier's message-size limit. Keep context small, inspect truncation indicators, and retrieve required data through an authorized follow-up operation when the contract needs it.

The [Plug-in Registration Tool course](#/learn/plugin-registration-tool) provides the dialog-by-dialog reference. The selected original screen below is reused from that course and paired with the complete capstone's queue and contract values.

### Get the producer settings from the Azure queue

![Original Azure-style training illustration showing the Send-only Dataverse policy, masked entity connection string, and EntityPath for crm-capstone-context.](../images/training-servicebus-policy.svg)

*Original training illustration, not a live Azure portal screenshot. No working key is included. This view explains the native SAS producer; it is not the Function's managed-identity connection.*

1. In the approved namespace, open **Queues > crm-capstone-context > Shared access policies**.
2. Use an approved queue-scoped policy with **Send**, not a namespace management key.
3. Copy **Primary Connection String**, including `EntityPath=crm-capstone-context`. A namespace-only string does not identify this queue.
4. In PRT, choose **Register New Service Endpoint**, paste that entity string, and continue to the contract screen.

The native SAS route requires an approved SAS-enabled configuration. If organizational policy disallows it, choose and validate another supported route; do not bypass the policy to reproduce the picture.

### Reuse the real PRT endpoint screen

```screenshot-callouts
image: ../../plugin-registration-tool/images/prt-endpoint-registration.png
title: Actual PRT endpoint dialog
caption: Unchanged Microsoft Learn screen reused from the Plug-in Registration Tool course. Its queue is myqueue, not our capstone queue. The labels identify real controls; use the values in the table below. The published SAS key is masked.
learnSource: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration
labelsExpanded: true
callouts:
  - y: 131
    title: Namespace address
    detail: Filled from the approved entity connection string.
  - y: 159
    title: Designation Queue
    detail: Register the queue, not the Function app or its URL.
  - y: 186
    title: Queue name
    detail: Our complete capstone uses crm-capstone-context.
  - y: 213
    title: JSON format
    detail: The native capstone decoder expects JSON, not XML or binary.
  - y: 239
    title: Producer authorization
    detail: SASKey here is separate from the Function receiver identity.
  - y: 448
    title: Save, then add a step
    detail: A saved endpoint alone does not subscribe to a CRM event.
```

### Why the endpoint contract choices matter

Use these values for this decoder:

| Setting | Lab value | Simple reason |
| --- | --- | --- |
| Namespace Address | From the approved entity connection string | Identifies the broker destination |
| Designation Type | **Queue** | Matches the queue-triggered consumer |
| Queue Name / `EntityPath` | `crm-capstone-context` | Must match `NativeContextQueue` |
| Message Format | **JSON** | This decoder does not read XML or .NET Binary |
| Authorization Type | **SASKey**, approved Send policy | Authorizes the native Dataverse producer |
| User Information Sent | **None**, unless approved otherwise | Avoid requesting unnecessary caller information |
| Event step | `salesorder` Update, PostOperation, asynchronous | Matches the sample's stage 40 / mode 1 checks |
| Image aliases | `PreImage`, `PostImage` | Compare selected before/after values |
| Function listener | `CaptureNativeCrmMessage`, `NativeBus` | Receives the queue; do not register the app as another destination |

**More detail:** [Microsoft Learn: native Azure integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration), [SAS endpoint registration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration).

Use the [PRT queue field reference](#/learn/plugin-registration-tool/endpoint-queue) for each field. Then follow [the real step/image screens and native JSON](#/learn/dynamics-365-integrations/webhooks/execution-context-walkthrough) and [the Function bindings](#/learn/dynamics-365-integrations/azure-functions/deployment-and-operations). **Do not register the Service Bus-triggered Function as a second endpoint.**

## Northstar example

```integration-diagram
id: registered-endpoint-route
title: Native asynchronous endpoint delivery
caption: The endpoint registration, Azure resource, event step, and consumer are separate. A saved registration alone does not complete the integration.
steps:
  - label: Dataverse async service
    detail: Processes a configured step
    via: Posts execution context
  - label: Service Bus queue
    detail: Retains accepted messages
    via: Consumer receives a lock
  - label: Integration worker
    detail: Parses and maps the context
    via: Calls the destination
  - label: External business API
    detail: Reports its own outcome
```

A filtered order event posts to the configured queue. A Function consumes the execution context and builds the warehouse contract. The original context and the warehouse document are different payloads.

## Check your understanding

**Question:** If the endpoint is saved successfully, is the integration complete?

**Answer:** No. Verify the step, Azure permissions, actual delivery, consumer behavior, and final business outcome.

## References

- [Dataverse Azure integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration)
- [Configure Azure SAS integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration)
