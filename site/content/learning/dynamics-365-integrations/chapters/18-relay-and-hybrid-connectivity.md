---
title: "18 - Relay and hybrid connectivity"
summary: "Distinguish a running relay listener, a data gateway, and a pipeline integration runtime."
type: chapter
level: intermediate
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Trace the actual runtime network path and match the connector, gateway, relay contract, or integration runtime to its purpose."
  commonError: "Expecting a relay to retain work for an offline listener or treating a gateway as a universal network tunnel."
  remember: "Reachability, source authorization, and durable outage buffering are different requirements."
---

## What it is

Hybrid integration connects cloud workloads with systems outside the public cloud. Azure Relay helps reach listening services through outbound connections, without treating the relay as a durable store.

Similar-looking connectivity components solve different problems.

| Component | Used for | Not the same as |
| --- | --- | --- |
| Azure Relay | Connecting to an active service through supported relay technologies | A queue that waits for an offline listener |
| On-premises data gateway | Giving supported Power Platform/Logic Apps connectors access to on-premises sources | A general network tunnel for every application |
| Self-hosted integration runtime | Running supported Data Factory data movement against reachable sources | A Power Automate connection |
| VPN / ExpressRoute | Providing network connectivity for a designed topology | Application authentication or a message broker |

## How we use it

```screenshot-callouts
image: ../images/learn-relay-namespace.png
title: Azure Relay namespace fields
caption: Microsoft Learn Relay creation screen. A namespace does not create or start a WCF relay listener or a Hybrid Connection. Those are separate supported contracts and setup steps.
learnSource: https://learn.microsoft.com/en-us/azure/azure-relay/relay-create-namespace-portal
labelsExpanded: true
railSide: right
callouts:
  - y: 276
    title: Resource group
    detail: Keep the resource in its approved lifecycle boundary.
  - y: 400
    title: Namespace name
    detail: A relay or hybrid connection still needs its own setup.
  - y: 456
    title: Location
    detail: Select the region required by the connectivity design.
```

Identify which application initiates the connection and which protocols it needs. Then check firewall rules, DNS, authentication, host availability, and the chosen service's support matrix.

For Dataverse's historical OneWay, TwoWay, and Rest relay endpoint contracts, use the matching supported listener contract. A WCF relay registration is not interchangeable with an Azure Relay Hybrid Connection.

The existing [Relay endpoint lesson](#/learn/plugin-registration-tool/endpoint-relay) explains those registration distinctions.

## Northstar example

### Ask where the call actually executes

| Choice | What must exist |
| --- | --- |
| WCF relay | Matching supported contract, authorized sender/listener, and an available listener process |
| Relay Hybrid Connection | Its own compatible client/listener setup; not a replacement name for a WCF relay |
| Data gateway | Supported connector configuration, gateway installation/cluster, reachable source and source credentials |
| Self-hosted integration runtime | Registered runtime host with the required data-source connectivity and permissions |
| Private network route | Correct routing, DNS, firewall and workload identity; it still does not provide a work queue |

Avoid confusing the identity administering a gateway with the identity used to query a data source. Test least-privilege access using the actual runtime path, not only an administrator's workstation.

Monitor listener/gateway/runtime health and use an approved high-availability design where required. If the on-premises destination can be offline, decide whether work needs a durable queue before attempting delivery.

```integration-diagram
id: gateway-route
title: One supported gateway route to on-premises data
caption: This example uses a configured custom connector and data gateway. It is not a WCF relay or a generic network tunnel; verify connector support.
steps:
  - label: Custom connector
    detail: Defines an approved API call
    via: Uses its gateway setup
  - label: Data gateway
    detail: Runs in the approved network
    via: Connects to the local API
  - label: On-premises API
    detail: Enforces its own permissions
```

The warehouse API remains on premises. Northstar evaluates supported connector/gateway access or another approved connectivity design. If orders must survive a warehouse outage, durable messaging is still needed; network reachability alone does not buffer work.

## Check your understanding

**Question:** Can a relay deliver later if no listener is available now?

**Answer:** Do not rely on that. A relay needs an available listener. Choose durable messaging when offline buffering is required.

## References

- [Azure Relay overview](https://learn.microsoft.com/en-us/azure/azure-relay/relay-what-is-it)
- [On-premises data gateway](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
- [Data Factory integration runtime](https://learn.microsoft.com/en-us/azure/data-factory/concepts-integration-runtime)
