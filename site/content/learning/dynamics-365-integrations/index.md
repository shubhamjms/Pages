**Start here for integrations with Dynamics 365 CRM / Customer Engagement (CE).** The main path focuses on **Sales, Customer Service, Field Service, and Microsoft Dataverse**: getting data into CRM, reacting to CRM events, calling external systems, and operating the connection reliably.

**Main CRM / CE path: Lessons 01-27. Optional ERP appendices: Lessons 28-33.** Finance and Operations, dual-write, and Business Central are not prerequisites for learning CRM integration.

[Start the CRM / CE path](#/learn/dynamics-365-integrations/integration-map) or [choose an approach for your scenario](#/learn/dynamics-365-integrations/choose-an-approach).

## What this course means by CRM / CE

The primary technical platform is **Dataverse online**, which supports the listed Customer Engagement apps. The core lessons do not assume that Dataverse and Finance/SCM share the same APIs, event catalogs, database, or security model. On-premises deployments need their own compatibility checks; do not copy an online design without verifying support.

**Northstar Device Services** is the fictional example throughout. Customer `C-104` places order `NS-1001` in Sales; an external warehouse processes it. The warehouse does not have to be a Dynamics ERP product.

## Choose your CRM integration scenario

| What you need | Start with | Learn here |
| --- | --- | --- |
| An external application reads or changes CRM records | Dataverse Web API or a supported SDK; apply identity and security roles | [05 - Identity](#/learn/dynamics-365-integrations/identity-and-access), [06 - APIs and SDKs](#/learn/dynamics-365-integrations/web-api-and-sdk) |
| A caller requests a CRM business operation | Custom API with an explicit request/result contract | [07 - Custom APIs and plug-ins](#/learn/dynamics-365-integrations/custom-apis-and-plugins) |
| Automation reacts to CRM row changes | Dataverse cloud-flow triggers, filtered to relevant changes | [08 - Flows and connectors](#/learn/dynamics-365-integrations/power-automate-and-connectors) |
| Automation reacts to a named CRM business event | Dataverse event catalog, a cataloged action, and the action-performed trigger | [07 - Business events](#/learn/dynamics-365-integrations/custom-apis-and-plugins#dataverse-business-events), [08 - Trigger choices](#/learn/dynamics-365-integrations/power-automate-and-connectors#choose-the-right-dataverse-trigger) |
| CRM sends execution context to an HTTP receiver | Registered webhook; choose synchronous or asynchronous execution deliberately | [09 - Webhooks](#/learn/dynamics-365-integrations/webhooks) |
| CRM work needs durable brokered delivery | Supported Azure service endpoint, Service Bus queue/topic, and a consumer | [10 - Service endpoints](#/learn/dynamics-365-integrations/azure-service-endpoints), [15 - Service Bus](#/learn/dynamics-365-integrations/service-bus) |
| A connection needs custom code or orchestration | Functions or Logic Apps; add APIM only when API governance is needed | [11 - Functions](#/learn/dynamics-365-integrations/azure-functions), [13 - Logic Apps](#/learn/dynamics-365-integrations/logic-apps), [14 - APIM](#/learn/dynamics-365-integrations/api-management) |
| Data must be loaded or synchronized in groups | Supported bulk operations, ETL, keys/upsert, change tracking, and checkpoints | [06 - Bulk API choices](#/learn/dynamics-365-integrations/web-api-and-sdk), [19 - Data movement](#/learn/dynamics-365-integrations/data-factory-and-dataflows), [24 - Reliability](#/learn/dynamics-365-integrations/reliability-and-synchronization) |
| CRM displays external data without an ordinary local copy | Virtual tables with a suitable provider and verified limitations | [21 - Virtual tables](#/learn/dynamics-365-integrations/virtual-tables) |
| CRM data supports reporting and data engineering | Supported Synapse Link or Link to Fabric arrangements | [22 - Analytics](#/learn/dynamics-365-integrations/synapse-link-and-fabric) |

These are different surfaces, not competing names for the same feature. **An API is not a queue; a connector is not an API host; analytics is not transactional write-back.** Dataverse business events also do not require F&O.

## Follow the main CRM / CE path

| Section | Lessons | Outcome |
| --- | --- | --- |
| Foundations | 01-04 | Explain direction, timing, patterns, identifiers, and contracts |
| Dataverse methods | 05-10 | Choose identity, APIs/SDKs, Custom APIs, events, flows, webhooks, or Azure endpoints |
| Azure processing | 11-14 | Give code, orchestration, and API governance distinct responsibilities |
| Messaging and hybrid access | 15-18 | Distinguish queues, event routing, streaming, and active listeners |
| Data and analytics | 19-22 | Choose copying, synchronization, virtualization, or analytical access |
| Production and worked architecture | 23-27 | Secure, recover, monitor, deploy, and follow an order end to end |

You can stop after [27 - Follow an order end to end](#/learn/dynamics-365-integrations/end-to-end-order) without studying an ERP product. Use **Contents** for direct access to any section; **Previous / Next** follows the published sequence.

### Start with the visual foundations

- [01 - Integration map](#/learn/dynamics-365-integrations/integration-map): the CRM boundary, optional Azure components, and a numbered order route.
- [02 - Integration patterns](#/learn/dynamics-365-integrations/integration-patterns): seven responsive paths with explained outcomes.
- [03 - Choose an approach](#/learn/dynamics-365-integrations/choose-an-approach): a decision tree and three worked choices.
- [04 - Data contracts](#/learn/dynamics-365-integrations/data-contracts): six labels alongside a valid JSON message.

Original illustrations have text descriptions and use the reader's expand/zoom controls. Flow diagrams stack on narrow screens; they are not live tenant connections.

### Follow the CRM-to-Azure screen walkthrough

The original Azure/CRM-style training screens below show **where each value comes from and what uses it next**. They are clearly marked illustrations, not live tenant captures. Actual Microsoft Learn PRT screenshots are reused unchanged beside the capstone-specific values.

| Follow the data | Open this section |
| --- | --- |
| CRM row, new operation ID, Pending state, and the selected event | [09 - Webhooks: source record](#/learn/dynamics-365-integrations/webhooks) |
| Queue Send policy, entity connection string, and the real PRT endpoint dialog | [10 - Azure service endpoints](#/learn/dynamics-365-integrations/azure-service-endpoints) |
| Real PRT menu and the HTTP Function URL/key split | [Function integration routes](#/learn/dynamics-365-integrations/azure-functions/crm-integration-options) |
| Actual PRT step/image controls and the exact native JSON | [Native payload walkthrough](#/learn/dynamics-365-integrations/webhooks/execution-context-walkthrough) |
| Context queue, dispatch queue, producer credentials, and read-only Peek | [Service Bus identity and delivery](#/learn/dynamics-365-integrations/service-bus/identity-and-dataverse-delivery) |
| Function bindings, environment variables, identity and CRM permissions | [Function deployment and operations](#/learn/dynamics-365-integrations/azure-functions/deployment-and-operations) |
| Confirmed warehouse result and conditional CRM write-back | [Trace one operation](#/learn/dynamics-365-integrations/monitoring-and-support/trace-an-operation) |

### Keep the first setup simple

Follow the lab values, a short reason, and the practical CRM steps. Screenshots are examples; sample contracts and safety checks still apply.

Use the [short hosting guide](#/learn/dynamics-365-integrations/azure-functions/triggers-bindings-hosting) and [deployment checklist](#/learn/dynamics-365-integrations/azure-functions/deployment-and-operations) to get started. For full plan comparisons, scaling, limits and pricing behavior, read [Microsoft Learn: hosting options](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale) and [Flex Consumption](https://learn.microsoft.com/en-us/azure/azure-functions/flex-consumption-plan). Nothing here deploys a resource automatically.

## Optional ERP appendices - after CRM / CE

| Separate section | Lessons | Scope |
| --- | --- | --- |
| **A. Finance and Operations integration patterns** | 28-30 | ERP-specific pattern selection, OData, X++ services, data packages/recurring jobs, and business/data events |
| **B. Connecting CE with F&O** | 31-32 | Dual-write synchronization versus the F&O virtual-table provider; prerequisites, coupling, and ownership |
| **C. Business Central** | 33 | Business Central APIs, AL extensions, webhooks, and its own Dataverse integration |

Start with [28 - Finance and Operations patterns](#/learn/dynamics-365-integrations/finance-integration-patterns). For a specific cross-product requirement, compare [31 - Dual-write](#/learn/dynamics-365-integrations/dual-write) with [32 - F&O virtual tables](#/learn/dynamics-365-integrations/finance-virtual-tables). Neither replaces the general CRM integration methods.

## Microsoft documentation reviewed

**Review date: 18 December 2026. Operational guidance refreshed 22 December 2026.** The integration overviews, selection guidance, prerequisites, and limits linked below informed this course. This is a scoped review of relevant guidance, not a claim that every Microsoft Learn article or sample has been exhaustively audited. Check the live source for your deployment, release, feature availability, and licensing.

### CRM / CE and Dataverse sources

- **API clients:** [Web API overview](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview) and [Python SDK overview](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/sdk-python/overview).
- **Volume and limits:** [Bulk operation messages](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/bulk-operations), [bulk performance guidance](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/optimize-performance-create-update), and [service protection limits](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits).
- **Events and outbound delivery:** [Dataverse business events](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/business-events), [action-performed trigger](https://learn.microsoft.com/en-us/power-automate/dataverse/action-trigger), [webhooks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks), and [Azure Service Bus integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration).
- **Synchronization and external data:** [Change tracking](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-change-tracking-synchronize-data-external-systems) and [virtual tables](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/virtual-entities/get-started-ve).
- **Analytics:** [Link Dataverse to Fabric](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-view-in-fabric).

### Azure implementation sources

- **Service Bus:** [Portal setup](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-quickstart-portal), [.NET sending](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dotnet-get-started-with-queues), [Entra authorization](https://learn.microsoft.com/en-us/azure/service-bus-messaging/authenticate-application), [settlement](https://learn.microsoft.com/en-us/azure/service-bus-messaging/message-transfers-locks-settlement), and [dead-letter queues](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues).
- **Logic Apps:** [Managed identity](https://learn.microsoft.com/en-us/azure/logic-apps/authenticate-with-managed-identity), [scope actions](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-control-flow-run-steps-group-scopes), and [error/retry handling](https://learn.microsoft.com/en-us/azure/logic-apps/error-exception-handling).
- **API Management:** [Caller token validation](https://learn.microsoft.com/en-us/azure/api-management/validate-azure-ad-token-policy), [backend managed identity](https://learn.microsoft.com/en-us/azure/api-management/authentication-managed-identity-policy), and [Key Vault named values](https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-properties).
- **Durable coordination:** [Isolated-worker APIs](https://learn.microsoft.com/en-us/azure/durable-task/durable-functions/durable-functions-dotnet-isolated-overview) and [replay constraints](https://learn.microsoft.com/en-us/azure/durable-task/common/durable-task-code-constraints).
- **Event routing and streaming:** [CloudEvents](https://learn.microsoft.com/en-us/azure/event-grid/cloud-event-schema), [Event Grid delivery/retry](https://learn.microsoft.com/en-us/azure/event-grid/delivery-and-retry), [SDK partition checkpoints](https://learn.microsoft.com/en-us/azure/event-hubs/event-processor-balance-partition-load), and [Function stream failure behavior](https://learn.microsoft.com/en-us/azure/azure-functions/functions-reliable-event-processing).
- **Operating the integration:** [Functions OpenTelemetry](https://learn.microsoft.com/en-us/azure/azure-functions/opentelemetry-howto) and [AppTraces workspace schema](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/apptraces).

### Separate ERP sources

- **F&O interfaces:** [Integration overview](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/integration-overview), [OData](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/odata), and [custom services](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/custom-services).
- **F&O batch exchange:** [Package REST API](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/data-management-api) and [recurring integrations](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/recurring-integrations).
- **F&O events:** [Business events](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/home-page) and [data events](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/data-events).
- **CE/F&O connection:** [Dual-write](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-overview) and [F&O virtual tables](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/power-platform/virtual-entities-overview).
- **Business Central:** [REST, OData, and SOAP comparison](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/webservices/web-services).

## Visuals, screenshots, and hands-on labs

**Visual foundations and detailed workshops are available.** All **33 lessons** include original scenario visuals or responsive labeled paths. The overview is a CRM-first course hub with scenario shortcuts and separate optional ERP sections.

There are now **35 focused technical pages** without changing the 33 main lesson positions:

| Component | Focused pages | Start here |
| --- | --- | --- |
| Azure Functions | 6 | [Types, hosting, routes, C# handlers, Dataverse and deployment](#/learn/dynamics-365-integrations/azure-functions/triggers-bindings-hosting) |
| Durable Functions | 3 | [Backend/replay setup](#/learn/dynamics-365-integrations/durable-functions/setup-replay-and-storage), [compiled reservation workflow](#/learn/dynamics-365-integrations/durable-functions/build-reservation-workflow), [review and compensation](#/learn/dynamics-365-integrations/durable-functions/review-timeouts-and-compensation) |
| Logic Apps | 3 | [Workflow setup, identity/Key Vault, scopes and failure tests](#/learn/dynamics-365-integrations/logic-apps/workflow-and-connector-setup) |
| API Management | 3 | [Caller/backend access, policies, named values and release checks](#/learn/dynamics-365-integrations/api-management/publish-and-secure-crm-api) |
| Service Bus | 4 | [Entities, permissions, C# sender, settlement and recovery](#/learn/dynamics-365-integrations/service-bus/namespace-queues-and-topics) |
| Event Grid | 2 | [Schema, subscription and access](#/learn/dynamics-365-integrations/event-grid/schemas-subscriptions-and-auth), [handler and recovery](#/learn/dynamics-365-integrations/event-grid/handler-delivery-and-recovery) |
| Event Hubs | 2 | [Partitions and access](#/learn/dynamics-365-integrations/event-hubs/partitions-consumer-groups-and-identity), [checkpoint/replay code](#/learn/dynamics-365-integrations/event-hubs/checkpointing-and-replay) |
| Key Vault | 1 | [Identity, data-plane roles, references, SDK access and networking](#/learn/dynamics-365-integrations/security-and-networking/key-vault-access) |
| CRM identity and API workshops | 4 | [Application user](#/learn/dynamics-365-integrations/identity-and-access/application-user-workshop), [queries](#/learn/dynamics-365-integrations/web-api-and-sdk/read-query-and-page), [guarded writes](#/learn/dynamics-365-integrations/web-api-and-sdk/create-update-and-associate), [keys and concurrency](#/learn/dynamics-365-integrations/web-api-and-sdk/keys-concurrency-and-bulk) |
| Native event payload | 1 | [Target, images, field changes and compiled decoder](#/learn/dynamics-365-integrations/webhooks/execution-context-walkthrough) |
| Working capstone | 3 | [Local recovery lab](#/learn/dynamics-365-integrations/end-to-end-order/local-capstone), [Dataverse sandbox](#/learn/dynamics-365-integrations/end-to-end-order/dataverse-sandbox-setup), [Azure adapter](#/learn/dynamics-365-integrations/end-to-end-order/azure-capstone-setup) |
| Failure and support | 3 | [Executable failure matrix](#/learn/dynamics-365-integrations/reliability-and-synchronization/failure-recovery-workshop), [trace one operation](#/learn/dynamics-365-integrations/monitoring-and-support/trace-an-operation), [KQL and runbook](#/learn/dynamics-365-integrations/monitoring-and-support/queries-alerts-and-runbook) |

**20 unchanged Microsoft Learn screenshots** illustrate Azure resources, Visual Studio, identity, Key Vault, orchestration, data movement, virtual tables and monitoring. The originals are preserved; labels are separate, and each figure links its source and unchanged image. Historical runtime or navigation values in published screenshots are explicitly labeled, not edited to impersonate current tenant captures.

**Eight original portal-style training illustrations** now connect the CRM source row, Service Bus queue, native sending policy, read-only message Peek, HTTP Function, two-queue bindings, identity boundaries and operation trace. **Four existing Microsoft Learn PRT screenshots** are reused from the registration course: menu, endpoint form, step form and image form. Their original example values remain unchanged; adjacent tables supply this capstone's values. Registration and visual mapping were checked against the referenced Microsoft guidance on **23 December 2026**. Drawn message counts, settings and log results are not live verification evidence.

The downloadable .NET 10 training project includes **13 offline checks**, HTTP/queue **validation-only** handlers, a read-only Dataverse identity check, and a secret-access check that never returns a secret value. A separate explicitly confirmed sender writes one synthetic training message; it is not run by the site or offline checks. The workflow control-flow example makes no external calls; the APIM XML is configuration to review and test in an approved sandbox, not evidence of a deployed gateway.

The [new capstone ZIP](./content/labs/crm-capstone/crm-capstone.zip) is a separate working implementation: a loopback local API, persistent CRM/warehouse mocks, conditional operation state, a native payload decoder, guarded Dataverse clients, and an opt-in Azure Function adapter. Local checks run without Azure; live sandbox setup remains explicitly gated. It is a bounded training lab, not a production warehouse dispatcher.

The bundle now also contains a separate **Patterns** app with compiled Durable/CloudEvent examples and an explicitly gated SDK stream reader, plus downloadable monitoring queries. The capstone runs **47 offline checks** and Patterns runs **16**. Those prove the stated local business/receipt/checkpoint policies, not Durable host replay, a cloud subscription, or KQL execution in your workspace.

Every lesson and detailed topic ends with highlighted **Best practice**, **Common error**, and **Learning checkpoint** guidance specific to that feature.

Future captures must distinguish documentation screenshots, original illustrations, and authorized environment captures. Documentation screenshots are not live views of your tenant.

## Prerequisites and safety

The starter content needs no subscription, license purchase, or tenant sign-in. Nothing on these pages runs against an environment automatically. Future labs need an approved sandbox; do not put production secrets or customer data into examples.
