---
title: "01 - The CRM / CE integration map"
summary: "Start with Customer Engagement and Dataverse, identify the connection boundary, and keep ERP-specific tracks optional."
type: chapter
level: beginner
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Start from the CRM business requirement and the supported Dataverse interface; add an Azure component only when its job is clear."
  commonError: "Treating CRM, Finance and Operations, and Business Central as one product with interchangeable endpoints and permissions."
  remember: "Explain the source, destination, interface, identity, and meaning of success before drawing the architecture."
---

## What it is

An integration lets independently operated systems exchange information or request business work. The main subject here is **Dynamics 365 CRM / Customer Engagement (CE)**: Sales, Customer Service, and Field Service running on Microsoft Dataverse online.

| CRM / CE layer | Examples | Integration responsibility |
| --- | --- | --- |
| Customer Engagement apps | Sales, Customer Service, Field Service | Business records, processes, and user experiences |
| Dataverse | Tables, security, event framework, business operations | Web API, SDKs, Custom APIs, events, and supported external-data capabilities |
| Connection layer | API client, connector, flow, optional Azure components | Authentication, mapping, orchestration, delivery, and tracking |
| External system | Warehouse, partner API, another business application | Its own contract, permissions, and business outcome |

Finance and Operations and Business Central are different product families. Their APIs and security models are not interchangeable with Dataverse. They are covered in the [optional ERP appendices](./28-finance-integration-patterns.md), after the main CRM path.

### Read the product map

![CRM and Customer Engagement on Dataverse form the main learning path; a direct or optional Azure connection reaches external systems, with ERP-specific appendices at the end.](../images/product-integration-map.svg)

*Original teaching illustration, not a product screenshot. The numbered cards show responsibilities in the CRM connection; they do not mean every integration must use Azure. Use the image's expand control for a closer view.*

Read the labels this way:

1. **CRM / CE on Dataverse:** choose an inbound API/business operation or an outbound event mechanism. Dataverse business-event catalogs belong to this platform; they are not restricted to F&O.
2. **Connection layer:** connect directly where possible. Add a flow, Azure worker, orchestrator, or broker when its specific responsibility is needed.
3. **External system:** authenticate to its supported interface, honor its contract, and track its actual business result.

The small ERP boxes at the bottom are optional further study, not dependencies for the CRM scenario. Azure is optional; the system boundary is not.

## How we use it

Identify the exact application and deployment first. Next identify the source system, destination system, and direction of travel. Finally ask whether the integration exchanges records, business commands, events, documents, or analytical data.

Built-in SharePoint document management, Exchange server-side synchronization, and supported product-to-product integrations also belong on the map. A native feature can be preferable to building a custom replacement.

### Give each component one job

| Component | Plain-English responsibility | Do not assume |
| --- | --- | --- |
| Dynamics application | Owns business records and permitted business operations | Saving a record automatically updates every external system |
| Supported interface | The agreed door into or out of the product | All Dynamics products share the same door |
| API client, connector, or flow | Authenticates and invokes an operation | A connector hosts the destination API |
| Optional Azure processing | Transforms, orchestrates, or routes work where needed | Every integration needs a Function and a Logic App |
| Optional message broker | Retains accepted work for an independent consumer | A queued message proves the destination finished |
| External system | Applies its own contract and business rules | Its changes roll back with a Dataverse transaction |

**Use a direct connection** when a supported API or native feature meets the timing, security, and support requirements. **Avoid adding middleware just for the diagram.** Add a component only when you can state its responsibility.

## Northstar example

Northstar's Sales application stores customer engagement data in Dataverse. Its warehouse has a separate API. Creating an order in Sales does not automatically create a warehouse order. We must choose and configure that connection.

If Northstar later adopts an ERP product, investigate its own interfaces in the appendices. The CRM-to-warehouse scenario does not require Finance, Business Central, or dual-write.

### Trace the three arrows

![Northstar order NS-1001 travels from Sales and Dataverse through configured event delivery to Service Bus, then an Azure Function calls the warehouse API.](../images/northstar-order-route.svg)

*Original concept illustration. Nothing is deployed or called by this page. Authentication, registration, recovery, and reconciliation need their own configuration and are developed in later lessons.*

| Arrow | What moves | What success proves |
| --- | --- | --- |
| **1. Event delivery** | Configured Dataverse event data is delivered to the queue | The broker accepted a message, not that the warehouse created an order |
| **2. Receive and process** | The worker receives context and builds the warehouse request | Processing started; mapping and validation can still fail |
| **3. HTTPS business request** | The worker sends the warehouse's expected contract | Only the destination's documented result can confirm its business outcome |

The Function is the worker; Service Bus is the broker. The worker must interpret the actual event payload rather than assume it contains every order line. A complete production design also tracks missing or uncertain outcomes.

## Check your understanding

**Question:** Can we assume the Dataverse Web API exposes every Finance and Business Central operation?

**Answer:** No. Each product has its own supported surfaces. Some configured integrations expose selected ERP data through Dataverse, but that is not universal API equivalence.

**Question:** The queue accepted `NS-1001`. Can Sales show "Warehouse accepted" immediately?

**Answer:** No. It can show that submission is pending. Warehouse acceptance requires evidence from the warehouse operation.

**Question:** Must a simple supported customer lookup use the Azure route in the picture?

**Answer:** No. The picture illustrates one background-work requirement. A direct authorized API call may be sufficient for a lookup.

## References

- [Integrate Dataverse with external services](https://learn.microsoft.com/en-us/training/paths/integrate-dataverse-external-services/)
- [Dataverse Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview)
- [Dataverse business events](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/business-events)
