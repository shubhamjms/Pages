---
title: "Deploy and operate the Function connection"
summary: "Publish the CRM lab, connect its queues, grant access, and check one training operation."
updated: "2026-12-23"
learningNotes:
  bestPractice: "Verify function discovery, target settings, host storage, identities, network paths, and recovery after deployment."
  commonError: "Publishing a DLL and assuming queues, vault access, Dataverse roles, and monitoring were created automatically."
  remember: "Execution timeouts, HTTP deadlines, message locks, and business completion targets are different clocks."
---

## Deployment is more than publishing the DLL

Build first, configure an approved sandbox, then verify one training operation. Nothing on this page provisions resources or changes your environment automatically.

```integration-diagram
id: function-release-route
title: A release promotes code and verifies its connections
caption: Publishing code does not create a queue, a Dataverse application user, a vault role, or a working network route.
steps:
  - label: Tested source
    detail: Produces a build artifact
    via: Targets an approved app
  - label: Azure configuration
    detail: Binds runtime and resources
    via: Applies identity and roles
  - label: Sandbox verification
    detail: Checks permitted scenarios
    via: Requires release approval
  - label: Operated integration
    detail: Has alerts and a runbook
```

## Configuration ownership

```screenshot-callouts
image: ../../images/learn-vs-functions-publish.png
title: Visual Studio Azure target
caption: Microsoft Learn's Function App creation dialog is a real Visual Studio publish screen. Resource names, region, memory and subscription are example values, not defaults to copy. Create provisions billable Azure resources; nothing here clicks it for you.
learnSource: https://learn.microsoft.com/en-us/azure/azure-functions/functions-create-your-first-function-visual-studio
labelsExpanded: true
railSide: right
callouts:
  - y: 195
    title: Function app name
    detail: Select the approved resource, not another environment.
  - y: 374
    title: Hosting plan
    detail: Plan choice changes scale, networking, and billing.
  - y: 545
    title: Instance memory
    detail: Size from workload needs; this is a sample value.
  - y: 668
    title: Application Insights
    detail: Configure telemetry and its separate access controls.
```

### Why the creation-screen settings matter

Use the approved subscription, training resource group and region. **Create can provision billable resources.**

| Setting | Lab starting point | Simple reason |
| --- | --- | --- |
| Hosting | Flex Consumption where supported | Suitable for occasional lab traffic; Premium is an option when warm capacity is needed |
| OS / runtime | Linux for Flex; .NET 10 isolated | Matches the downloaded project |
| Memory | Start at 2,048 MB on Flex | Measure before tuning |
| App name | Your unique training name | Use its real URL in registrations |
| Monitoring | Approved Application Insights resource | Collect the evidence used by the monitoring exercise |

**More detail:** [Microsoft Learn: hosting options](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale), [Flex settings and pricing behavior](https://learn.microsoft.com/en-us/azure/azure-functions/flex-consumption-plan).

## Why the runtime connection settings matter

This page uses the **complete capstone**. Its [exact settings](#/learn/dynamics-365-integrations/end-to-end-order/azure-capstone-setup) differ from the smaller validator's `TrainingBus` example.

| Setting | Configure | Purpose |
| --- | --- | --- |
| `AzureWebJobsStorage` | Approved host storage | Host and trigger operation; not a cloud emulator connection |
| `Lab__DataverseUrl` | Approved sandbox root | CRM reads and guarded writes |
| `Lab__OperationStorageUrl`, `Lab__OperationTable` | Pre-created operation Table | Shared retry/outcome state |
| `Lab__WarehouseUrl`, `Lab__WarehouseKey` | Protected mock app root and key | Call only the training destination |
| `APPLICATIONINSIGHTS_CONNECTION_STRING` | Intended telemetry resource | Route configured logs to the right place |

Keep HTTP authentication enabled. A code credential does not configure the host's queue connection.

**More detail:** [Microsoft Learn: Function settings](https://learn.microsoft.com/en-us/azure/azure-functions/functions-app-settings), [identity-based connections](https://learn.microsoft.com/en-us/azure/azure-functions/manage-connections?pivots=functions-auth-identity&tabs=bindings).

## Read the capstone's deployed settings visually

![Original Azure-style training illustration of the complete capstone Function list and the exact environment settings that connect native CRM context to a separate dispatch worker.](../../images/training-function-bindings.svg)

*Original training illustration, not a live portal screenshot or a full configuration export. It uses the capstone's compiled function and setting names. `sb-crm-training` is fictional; replace it with an approved namespace. Expand the image for full-size labels.*

Match these settings to the actual queues:

| Receiver / sender | Setting | Required match |
| --- | --- | --- |
| **1 - `CaptureNativeCrmMessage`** | `NativeContextQueue` | `crm-capstone-context`, also selected by PRT |
| Native host connection | `NativeBus__fullyQualifiedNamespace` | Approved namespace host, without scheme or queue path |
| **2 - `ProcessCrmOperation`** | `DispatchQueue` | `crm-capstone-dispatch` |
| Dispatch host connection | `DispatchBus__fullyQualifiedNamespace` | Namespace containing the dispatch queue |
| Code sender | `Lab__DispatchNamespace`, `Lab__DispatchQueue` | Same target as the dispatch receiver |
| `ReconcilePendingCrmOrders` | Compiled Timer | Recovery scan every five minutes |

Do not mix native context, dispatch envelopes and the small validator's synthetic messages. If selecting HTTP-only ingress, follow the capstone's unused-listener instructions.

### Follow the identity to each permission

![Original Azure-style training illustration separating Function managed identity, Service Bus sender and receiver roles, Table data access, and Dataverse application-user permissions.](../../images/training-function-identity.svg)

*Original training illustration of the capstone's default system-assigned identity, not proof that an identity or role exists. The related-access cards explain checks in different services; they are not one combined Azure portal blade.*

| Label | Lab access |
| --- | --- |
| **1 - Identity** | Enable the sample's system-assigned identity |
| **2 - Service Bus** | Context: Data Receiver. Dispatch: Data Sender and Data Receiver |
| Operation Table | Approved Table data access |
| **3 - Dataverse** | Application user with the required CRM role |
| Other dependencies | Verify host-storage access and any Key Vault resolver/network |

**Identity On is not a permission grant.** Contributor does not replace data roles or CRM privileges. Use the [application-user workshop](#/learn/dynamics-365-integrations/identity-and-access/application-user-workshop) and [Key Vault setup](#/learn/dynamics-365-integrations/security-and-networking/key-vault-access) for the actual steps.

**More detail:** [Microsoft Learn: managed identities](https://learn.microsoft.com/en-us/azure/app-service/overview-managed-identity).

## Safe release sequence

1. Build and run the offline checks.
2. Approve/create dedicated training resources; configure storage, identity, roles and network access.
3. Set the exact configuration, then publish with supported tooling.
4. Submit one `TRAINING-` operation; check capture, dispatch and the confirmed CRM result.
5. Test invalid input and repeated delivery using the [recovery workshop](#/learn/dynamics-365-integrations/reliability-and-synchronization/failure-recovery-workshop).

## Do not confuse these timeouts

Keep long work on the queue. Increasing a Function timeout does not extend every caller deadline or renew a message/business lease.

**More detail:** [Microsoft Learn: hosting limits and timeouts](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale).

## Monitoring that proves something useful

Follow the business-operation ID and final source state, not just a successful invocation. Do not log secrets or full payloads.

| Symptom | First checks |
| --- | --- |
| No functions/listener | Runtime, host storage, queue setting, receiver role and network |
| Repeated messages | Failure/lock-loss logs and stored operation outcome |
| Unresolved secret | Resolver identity, permission, URI and network |
| Green invocation but missing order | Actual operation and CRM result state |

**More detail:** [Microsoft Learn: Functions monitoring](https://learn.microsoft.com/en-us/azure/azure-functions/functions-monitoring), or follow [one lab operation](#/learn/dynamics-365-integrations/monitoring-and-support/trace-an-operation).

## References

- [Functions deployment technologies](https://learn.microsoft.com/en-us/azure/azure-functions/functions-deployment-technologies)
- [Functions app settings](https://learn.microsoft.com/en-us/azure/azure-functions/functions-app-settings)
- [Configure identity-based connections](https://learn.microsoft.com/en-us/azure/azure-functions/manage-connections?pivots=functions-auth-identity&tabs=bindings)
- [Functions networking](https://learn.microsoft.com/en-us/azure/azure-functions/functions-networking-options)
- [Functions monitoring](https://learn.microsoft.com/en-us/azure/azure-functions/functions-monitoring)
