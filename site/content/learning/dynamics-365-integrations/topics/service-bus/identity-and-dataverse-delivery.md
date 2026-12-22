---
title: "Service Bus identity, Dataverse delivery, and Key Vault"
summary: "Configure the CRM sender and Function receiver independently and follow each credential and network boundary."
updated: "2026-12-18"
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

For a user-assigned identity, current extension guidance uses settings such as `TrainingBus__credential = managedidentity` and `TrainingBus__clientId = <identity-client-id>` in the deployed app. Verify support for the specific host/binding version. Do not substitute an object ID or resource ID where a client ID is required, and do not force the cloud-only managed-identity endpoint in a workstation test.

An exact-match `TrainingBus` connection-string setting can take precedence over prefix-based identity settings. Do not leave an old secret setting beside the new configuration and assume the app has switched to identity.

## Configure native Dataverse delivery separately

Use a **separate context queue**, such as `crm-order-context`.

1. Create the Azure destination and its approved sender authorization.
2. In the Plug-in Registration Tool, register the supported service endpoint and select the intended queue/topic contract.
3. Configure a narrowly scoped asynchronous event step for the required message and table.
4. Verify delivery through Dataverse System Jobs and the broker.
5. Point a compatible consumer at that context queue and map the received data deliberately.

The [existing endpoint walkthrough](#/learn/plugin-registration-tool/service-endpoints) explains the registration dialogs. The Function validation sample accepts a custom `TrainingOrder`; it does **not** deserialize `RemoteExecutionContext` or create a warehouse document.

Native Dataverse context can omit attributes or be reduced by its documented **192 KB** payload behavior. Do not promise that a complete order with all lines always arrives. Check the context, version, truncation indicators, and permitted follow-up reads.

## Where a SAS key and Key Vault fit

For a native endpoint configured with SAS, use the narrowly scoped required rights rather than a namespace management key by default. Keep the primary/secondary keys out of logs, source control, screenshots, and browser code. Plan rotation and verification for every registration using them.

**Disabling local/SAS authentication on the namespace can break a producer that still relies on SAS.** Do not toggle it merely because the Function consumer uses Entra ID. Either retain the approved native configuration or design and validate a supported replacement path.

Key Vault storage does not automatically make a native registration understand a reference string:

| Mechanism | Who resolves it? | What it does not do |
| --- | --- | --- |
| Function app `@Microsoft.KeyVault(...)` setting | App Service/Functions platform | Does not configure Dataverse endpoint credentials |
| `SecretClient` in custom code | Your workload identity | Does not change Service Bus authorization |
| Saved native endpoint SAS settings | Native Dataverse integration | Does not automatically resolve an App Service Key Vault reference |
| Identity-based Function connection | Host extension and Entra | Does not need a Service Bus key when supported/configured correctly |

Use the [Key Vault guide](#/learn/dynamics-365-integrations/security-and-networking/key-vault-access) for secret-read roles, rotation, reference refresh, and private DNS. Do not add a vault secret to a route that can already authenticate without one.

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
