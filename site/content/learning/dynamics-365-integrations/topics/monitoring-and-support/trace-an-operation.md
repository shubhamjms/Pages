---
title: "Trace one CRM operation across its evidence"
summary: "Follow the business ID through capture, dispatch, processing, warehouse acceptance and source write-back without confusing it with a telemetry trace."
updated: "2026-12-23"
learningNotes:
  bestPractice: "Carry a stable business-operation ID across attempts and inspect both telemetry and the durable source/destination state."
  commonError: "Searching only one invocation or distributed trace and concluding that another retry or component never ran."
  remember: "Logs are evidence with sampling, ingestion and retention limits; durable business state is not replaced by a green dashboard."
---

## Several IDs describe the same journey

| Identifier | Meaning | Example use |
| --- | --- | --- |
| Business operation GUID | One intended submission across attempts | Find all retries and its final outcome |
| Business/source correlation | Related business context or captured platform correlation | Connect the source event to captured work |
| Distributed trace ID | A technical distributed execution trace | Follow instrumented request/dependency spans |
| Span/parent ID | A particular technical operation and its parent | Understand dependency timing |
| Function invocation ID | One host invocation | Diagnose one attempt |
| Service Bus `MessageId` | Broker message/delivery contract | Inspect the actual source queue message |
| Durable instance ID | One orchestration history | Inspect waits, activities and compensation |
| CloudEvent `source` + `id` | One published fact within a source scope | Detect replay/conflicting event identity |
| Stream partition + sequence | Position within the actual event stream | Diagnose lag/checkpoint/replay |

Do not put a GUID into `traceparent` and assume it becomes a valid distributed trace. Use supported instrumentation/propagation and preserve business identity separately.

## Start with the actual operation state

For the local capstone:

1. Read `/api/lab/operations/<operation-guid>`.
2. Read the corresponding training source order.
3. If acceptance is uncertain, inspect `/api/mock-warehouse/operations/<operation-guid>`.
4. Compare attempts, stored external ID, safe error category and current source operation.

The engine now logs named **`BusinessOperationId`**, **`Step`**, **`BusinessState`** and **`Attempt`** fields at useful state transitions. A scope also carries the source order/correlation where supported.

| Step | Evidence it supplies | Not proof of |
| --- | --- | --- |
| `OperationState` / Pending | A new operation was captured | Warehouse acceptance |
| `ProcessingStarted` | A processing attempt acquired the operation | Successful dependency work |
| `WarehouseResultStored` | Confirmed warehouse result was persisted | CRM write-back completed |
| `OperationState` / RetryPending | Attempt stopped recoverably with a category | External side effect was rolled back |
| `OperationState` / Completed or Rejected | The engine reached its explicit terminal outcome | Every other independent business process completed |

Reconciliation of an already captured operation does not generate a fake new Pending transition just to reset its apparent age.

## See the expected result without mistaking it for live evidence

![Original Azure-style training illustration of a synthetic Application Insights result showing the business operation, persisted warehouse result, Completed state and conditional CRM write-back.](../../images/training-operation-trace.svg)

*Original training illustration, not a live portal screenshot or an executed KQL result. The business GUID comes from the native fixture. The sequence illustrates named fields emitted by the engine; it does not prove that telemetry reached your workspace.*

| Label | What it shows | What you must verify in a sandbox |
| --- | --- | --- |
| **1 - Business operation** | The same submission GUID observed in the CRM operation column | Exported `BusinessOperationId`, attempts and related technical traces |
| Warehouse result row | `WarehouseResultStored` still has a Processing business state | The confirmed mock/destination ID was persisted before source write-back |
| **2 - Source outcome** | `learn_integrationstate` and `learn_externalorderid` after completion | Read the actual source row and confirm that it still owns this operation |

The image uses a short workspace-query excerpt. Use the [downloadable tracing and stale-work queries](#/learn/dynamics-365-integrations/monitoring-and-support/queries-alerts-and-runbook) only after configuring export and inspecting actual field names. The operation-state store remains authoritative for the lab; a drawn green row is not a verification result.

```integration-diagram
id: tracing-business-evidence
title: Technical attempts and business evidence must agree
caption: One business operation can span multiple traces and invocations. Confirm the persisted result rather than inferring it from a single successful request.
steps:
  - label: CRM submission intent
    detail: Has a stable business ID
    via: Capture and dispatch logs
  - label: Worker attempts
    detail: Have technical trace IDs
    via: Store destination result
  - label: Warehouse acceptance
    detail: Has an external identity
    via: Conditional CRM update
  - label: Final source state
    detail: Matches confirmed evidence
```

## Match the Azure surfaces

| Boundary | Where to investigate |
| --- | --- |
| Native Dataverse asynchronous delivery | System Jobs and relevant registration/context evidence |
| Plug-in/business validation | Approved plug-in trace configuration and sanitized trace records |
| Service Bus | Correct queue/subscription, active/DLQ evidence, delivery attempts and access errors |
| Function | Host invocation plus worker/dependency telemetry |
| Warehouse | Its own operation/outcome record |
| CRM result update | Actual training row, operation ID and status version |
| Durable workflow | Instance status/history **and** business reservation state |

Enable tracing deliberately and account for storage/cost. Do not leave broad sensitive plugin tracing enabled merely because one exercise needed evidence.

## Configure telemetry export deliberately

Current Functions guidance recommends OpenTelemetry for supported new and existing scenarios. Host and language worker telemetry are distinct pipelines; selecting an Application Insights resource is not proof that every custom field is exported.

A documented host configuration can include:

```json
{
  "version": "2.0",
  "telemetryMode": "OpenTelemetry"
}
```

That is a **minimal configuration fragment**, not the complete `host.json` for the capstone. Follow the current C# worker package/exporter guidance and retain your binding settings. Configure the approved `APPLICATIONINSIGHTS_CONNECTION_STRING` and supported worker export.

The sample's source logs useful fields, but the course does **not** install or activate an exporter against your workspace automatically. Verify the actual ingested field names before running the live queries.

Avoid adding both classic and OpenTelemetry pipelines indiscriminately and counting duplicate exports as duplicate business work. Configure resource/role names, logging levels, sampling, retention and access.

## Check what may be missing

- Sampling can remove a trace or request.
- Ingestion delay means a just-written record may not appear immediately.
- A daily cap or exporter/network failure can suppress telemetry.
- A search time range or resource scope can exclude the relevant attempt.
- Trace propagation can stop at an uninstrumented hop.
- A never-captured source intent may have no worker log at all.

Absence of a log entry is not proof that the warehouse did nothing. Use reconciliation and the actual operation records.

## References

- [Functions monitoring and export choices](https://learn.microsoft.com/en-us/azure/azure-functions/functions-monitoring)
- [Functions OpenTelemetry configuration](https://learn.microsoft.com/en-us/azure/azure-functions/opentelemetry-howto)
- [Application Insights overview](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview)
- [Dataverse logging and tracing](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing)
