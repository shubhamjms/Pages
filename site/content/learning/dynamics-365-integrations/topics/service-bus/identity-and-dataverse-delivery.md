---
title: "Service Bus identity, Dataverse delivery, and Key Vault"
summary: "Configure the CRM sender and Function receiver independently and follow each credential and network boundary."
updated: "2026-12-23"
learningNotes:
  bestPractice: "Configure and test the native Dataverse producer and managed-identity Function receiver as separate callers."
  commonError: "Disabling SAS before replacing a SAS-dependent producer or assuming a VNet gives Dataverse SaaS a private network route."
  remember: "Key Vault protects a credential only through a supported resolver; it does not change the destination's access contract."
---

## One namespace, several distinct callers

There is no single "integration permission" that configures every hop. Identify who sends, who receives, who manages the resource, and who reads any necessary secret.

| Caller | Resource operation | Appropriate starting point |
| --- | --- | --- |
| Modern custom producer | Send to an approved queue/topic | Entra identity with **Azure Service Bus Data Sender**, scoped deliberately |
| Function trigger / consumer | Receive and settle | Its configured identity with **Azure Service Bus Data Receiver** |
| Resource administrator | Create/change broker resources | Required management-plane permissions; not automatically send/receive authorization |
| Native Dataverse Azure endpoint | Post execution context | The authentication/endpoint contract documented for that integration, including the SAS setup in the official walkthrough |
| App resolving a Key Vault reference | Read the referenced secret | Its selected vault identity with the needed secret data-plane rights and network access |

Prefer Entra-based access for modern Service Bus applications when supported. Do not assume that choosing managed identity in a Function also changes the native Dataverse producer's credentials.

```integration-diagram
id: bus-identity-boundaries
title: Native CRM delivery and a managed-identity consumer
caption: The native sender and Function consumer use separately configured access. No arrow means a Dataverse security role becomes an Azure role.
steps:
  - label: Dataverse async service
    detail: Uses its saved endpoint setup
    via: Sends execution context
  - label: Service Bus queue
    detail: Authorizes the producer
    via: Receiver presents identity
  - label: Function trigger host
    detail: Has receiver data-plane rights
    via: Invokes worker code
  - label: C# integration worker
    detail: Maps the received contract
```

## Configure the Function's identity-based connection

For the [training queue Function](#/learn/dynamics-365-integrations/azure-functions/build-queue-function), configure:

```text
TrainingQueue = training-orders
TrainingBus__fullyQualifiedNamespace = <approved-name>.servicebus.windows.net
```

These are application-setting names and values, not commands. `Connection = "TrainingBus"` in the trigger selects the prefix. `%TrainingQueue%` resolves the entity name.

1. Enable the Function app's intended managed identity.
2. Grant it the required receiver role on the approved scope.
3. Configure the prefix and queue name in the Function app's settings.
4. Verify the supported binding-extension version, host-storage requirements, and network route.
5. In local development, sign in with an approved developer identity and grant **that** identity only the required training access.

This lab uses the system-assigned identity in Azure and an approved developer identity locally. For user-assigned identity settings, follow the Microsoft connection guide below.

An exact-match `TrainingBus` connection-string setting can take precedence over prefix-based identity settings. Do not leave an old secret setting beside the new configuration and assume the app has switched to identity.

**Keep the callers separate:** the Function uses its selected identity; native Dataverse uses its approved sending setup. One does not configure the other.

**More detail:** [Microsoft Learn: Service Bus identity connections](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus), [Service Bus authorization](https://learn.microsoft.com/en-us/azure/service-bus-messaging/authenticate-application).

## Configure native Dataverse delivery separately

Use a **separate context queue**. The complete capstone uses `crm-capstone-context`; the smaller validator continues to use `training-orders`.

1. Create the Azure destination and its approved sender authorization.
2. In the Plug-in Registration Tool, register the supported service endpoint and select the intended queue/topic contract.
3. Configure a narrowly scoped asynchronous event step for the required message and table.
4. Verify delivery through Dataverse System Jobs and the broker.
5. Point a compatible consumer at that context queue and map the received data deliberately.

The [existing endpoint walkthrough](#/learn/plugin-registration-tool/service-endpoints) explains the registration dialogs. The Function validation sample accepts a custom `TrainingOrder`; it does **not** deserialize `RemoteExecutionContext` or create a warehouse document.

![Original Azure-style training illustration of the queue-scoped Dataverse Send policy and masked connection-string parts copied into the real PRT service-endpoint dialog.](../../images/training-servicebus-policy.svg)

*Original training illustration, not a live portal screenshot. The connection string is intentionally unusable and split across lines for explanation. The illustrated key is hidden, not an actual credential.*

| Label | Comes from | Goes to |
| --- | --- | --- |
| **1 - Send permission** | An approved policy on the **context queue** | Authorizes the native Dataverse post; it does not authorize receiving |
| **2 - Entity connection string** | Queue policy **Primary Connection String**, including `EntityPath` | PRT **Register New Service Endpoint**, followed by Queue and JSON choices |
| **3 - Caller boundary** | Dataverse's saved SAS setup versus the Function's managed identity | Two independent authorization configurations |

In the complete capstone, `CaptureNativeCrmMessage` uses `NativeContextQueue` and the `NativeBus` identity-based connection prefix. `ProcessCrmOperation` uses the **other queue**, selected by `DispatchQueue` and `DispatchBus`. The code sender separately uses `Lab__DispatchNamespace` and `Lab__DispatchQueue`.

Follow [the actual PRT endpoint dialog and capstone values](#/learn/dynamics-365-integrations/azure-service-endpoints), or open the [original queue registration reference](#/learn/plugin-registration-tool/endpoint-queue). If SAS is not approved, do not disable an organizational control to reproduce this route.

Native Dataverse context can omit attributes or be reduced by its documented **192 KB** payload behavior. Do not promise that a complete order with all lines always arrives. Check the context, version, truncation indicators, and permitted follow-up reads.

## Inspect what arrived before choosing the consumer

![Original Azure-style training illustration of Service Bus Explorer Peek showing the native Target and Attributes key/value arrays and the synthetic business operation GUID.](../../images/training-servicebus-peek.svg)

*Original training illustration, not a live portal screenshot or captured broker message. The displayed JSON is a valid **excerpt**, not the complete request accepted by the decoder.*

1. Open the approved **context queue**, not `training-orders` or the dispatch queue.
2. Use **Service Bus Explorer > Peek** for read-only inspection. Do not receive, complete, abandon or delete shared messages to get an image.
3. Identify native `MessageName`, table, `Stage`, `Mode`, and the `InputParameters` key/value array. Its `Target.Attributes` is another key/value array, not a flat order.
4. Inspect the complete context for required identities, `PreImage`, `PostImage`, and truncation indicators. These are deliberately omitted from the image's compact excerpt.
5. Match the shape with [the full downloadable native fixture and compiled decoder](#/learn/dynamics-365-integrations/webhooks/execution-context-walkthrough), then verify the Function binding and identity.

A running consumer can drain a queue before inspection, so an active count of zero does not prove that Dataverse failed to send. The drawn counts elsewhere in this course are not evidence of delivery. Use the actual System Job, broker/receiver evidence and persisted business state together.

## Where a SAS key and Key Vault fit

For a native endpoint configured with SAS, use the narrowly scoped required rights rather than a namespace management key by default. Keep the primary/secondary keys out of logs, source control, screenshots, and browser code. Plan rotation and verification for every registration using them.

**Disabling local/SAS authentication on the namespace can break a producer that still relies on SAS.** Do not toggle it merely because the Function consumer uses Entra ID. Either retain the approved native configuration or design and validate a supported replacement path.

The Function platform can resolve a Key Vault app-setting reference; a native PRT key field does not do that automatically. Use the [Key Vault guide](#/learn/dynamics-365-integrations/security-and-networking/key-vault-access) where a secret is required. Do not add a secret to a route that already supports direct identity.

## Network and access checks

| Symptom | Investigate at the correct hop |
| --- | --- |
| Native post fails | Endpoint address/contract, SAS or configured sender access, Dataverse job details, payload limits, destination reachability |
| Function listener cannot start | Host connection prefix, receiver identity/role, entity name, host storage, DNS/firewall |
| Resource visible in portal but sends fail | Management access versus data-plane rights, selected caller identity, network restrictions |
| Works locally only | Workstation identity/network differs from the deployed workload |
| Private broker inaccessible from CRM | Native SaaS connectivity is not established by placing a Function in a VNet |

A private endpoint on Service Bus does not automatically give Dataverse SaaS a route to it. Validate the specific service/tier and supported access architecture; do not make resources public as an unexplained troubleshooting shortcut.

## Check your understanding

**Question:** Does Data Receiver allow the sample CLI to send messages?

**Answer:** No. The sender needs its own send authorization.

**Question:** Can we paste `@Microsoft.KeyVault(...)` into a native endpoint key field and expect App Service resolution?

**Answer:** No. That syntax belongs to a different configuration mechanism.

## References

- [Entra authorization for Service Bus](https://learn.microsoft.com/en-us/azure/service-bus-messaging/authenticate-application)
- [Shared access signatures and preferred authorization](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-sas)
- [Function Service Bus connections](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus)
- [Native Dataverse Azure integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration)
- [Configure the Dataverse SAS endpoint](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/walkthrough-configure-azure-sas-integration)
