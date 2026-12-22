---
title: "Deploy and operate the Function connection"
summary: "Make configuration, identity, host storage, networking, monitoring, and recovery part of the implementation."
updated: "2026-12-18"
learningNotes:
  bestPractice: "Verify function discovery, target settings, host storage, identities, network paths, and recovery after deployment."
  commonError: "Publishing a DLL and assuming queues, vault access, Dataverse roles, and monitoring were created automatically."
  remember: "Execution timeouts, HTTP deadlines, message locks, and business completion targets are different clocks."
---

## Deployment is more than publishing the DLL

Build first, then verify the target plan/runtime, infrastructure, configuration, and permissions. This page is an implementation checklist; it does not provision or deploy anything automatically.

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

| Setting or resource | Who consumes it | What to verify |
| --- | --- | --- |
| Runtime/stack and plan | Azure platform | Supported OS, .NET target, worker model, scaling/deployment support |
| `host.json` | Functions host | Extension settings, concurrency, logging and trigger behavior |
| `AzureWebJobsStorage` | Host and relevant extensions | Required data-plane permissions, network access, durability and plan-specific requirements |
| `TrainingBus__fullyQualifiedNamespace` | Service Bus host extension | Namespace, identity and receiver rights |
| `DataverseUrl` | Worker code | Approved environment root and its application-user authorization |
| `KeyVaultUri`, `PartnerSecretName` | Worker SecretClient example | Correct vault/name, identity, secret-read permission and network |
| `APPLICATIONINSIGHTS_CONNECTION_STRING` | Configured telemetry integration | Correct resource, collection configuration, access and retention |
| Function keys / Entra inbound controls | HTTP entry boundary | Supported caller authentication, authorization, rotation, and public/private exposure |

Code's managed-identity selection and the host binding's connection settings are related but separate configurations. Do not assume changing `DefaultAzureCredential` changes a Service Bus trigger connection.

## Safe release sequence

1. Build the project and run the offline validation checks.
2. Create an approved Function app on a supported plan/runtime.
3. Create **dedicated training** resources before starting this sample's listener.
4. Configure identity, target data-plane roles, and the Dataverse environment access.
5. Configure host storage and network/DNS requirements.
6. Set non-secret configuration and approved secret references/SDK access.
7. Publish using current supported Functions tooling or a controlled pipeline.
8. Verify function discovery, HTTP behavior, queue handling, and read-only access checks.
9. Exercise permission failure, invalid input, redelivery, and missing configuration.
10. Configure alerts, retention, ownership, and a safe stop/replay procedure before real business work.

## Do not confuse these timeouts

- HTTP caller deadline and gateway limits.
- Function execution timeout for the selected hosting plan.
- External HTTP-client timeout.
- Message lock duration and renewal.
- Business completion target.

A larger function timeout does not make a caller wait forever, keep a message lock forever, or make side effects exactly once.

## Monitoring that proves something useful

Log a correlation/operation identifier, stage, attempt, duration, and safe error category. The training sample avoids payload and secret logging. Real systems need business status as well as technical delivery evidence.

| Symptom | First checks |
| --- | --- |
| No functions discovered | Build output, supported worker/SDK versions, extension metadata, target runtime |
| Listener fails to start | Host storage, namespace/queue setting, host-binding identity, receiver role, network |
| Repeated messages | Exceptions, lock expiry, settlement failure, or expected redelivery |
| Queue backlog grows | Destination throughput, consumer concurrency, failures, scaling and throttling |
| Secret reference remains literal | Reference syntax, selected reference identity, role, DNS/network, and resolution status |
| Healthy executions but missing orders | Business outcome tracking and reconciliation, not merely invocation counts |

## References

- [Functions deployment technologies](https://learn.microsoft.com/en-us/azure/azure-functions/functions-deployment-technologies)
- [Functions app settings](https://learn.microsoft.com/en-us/azure/azure-functions/functions-app-settings)
- [Functions networking](https://learn.microsoft.com/en-us/azure/azure-functions/functions-networking-options)
- [Functions monitoring](https://learn.microsoft.com/en-us/azure/azure-functions/functions-monitoring)
