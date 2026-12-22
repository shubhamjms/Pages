---
title: "04 - Define the data contract"
summary: "Agree identifiers, field meaning, ownership, versions, and success before implementing a connection."
type: chapter
level: beginner
updated: "2026-12-18"
draft: false
learningNotes:
  bestPractice: "Define business keys, operation identity, correlation, types, ownership, and outcomes as part of the versioned contract."
  commonError: "Using an order number as the only deduplication key and accidentally suppressing a legitimate amendment."
  remember: "The same retry preserves the operation ID; a new business intent needs a new operation identity."
---

## What it is

A data contract is the agreement between producer and consumer. It defines what is sent, what the fields mean, which values are required, and how the receiver reports the result.

An API accepting JSON does not tell us whether `customerId` means a Dataverse GUID, an ERP account number, or a warehouse identifier.

The contract includes **field meaning, types, ownership, repetition, and outcomes**, not just a list of property names. Agree it before implementation so the producer and consumer interpret the same message the same way.

## How we use it

| Contract element | Northstar decision |
| --- | --- |
| Business identifier | Order `NS-1001`; customer `C-104` |
| Operation identifier | Unique submission ID reused when retrying that submission |
| Correlation identifier | Trace value carried across the complete journey |
| Version | Explicit contract version, separate from the order number |
| Data meaning | Quantity is a number; money includes currency; timestamps define a time zone |
| Ownership | Sales owns requested items; warehouse owns fulfillment status |
| Result | Accepted, completed, rejected, or awaiting retry are different states |

Map Dataverse lookups, choices, currencies, and nulls deliberately. A label shown in a form is not necessarily the value expected by an API. Decide whether an absent field means "unchanged" and whether an explicit null means "clear."

### Read the annotated order

![Six numbered labels identify schema version, business records, operation identity, correlation, types and units, and UTC time in the Northstar order message.](../images/order-contract-labels.svg)

*Original teaching illustration. The labels explain the valid JSON below; they are not extra fields to add to it. This is a fictional external warehouse contract, not a Dataverse table schema or a product screenshot.*

```json
{
  "schemaVersion": "1.0",
  "operationId": "SUB-NS1001-01",
  "correlationId": "TRACE-NS1001",
  "orderNumber": "NS-1001",
  "customerNumber": "C-104",
  "requestedAt": "2026-12-18T09:00:00Z",
  "lines": [
    {
      "productNumber": "LAP-14",
      "quantity": 2,
      "unitPrice": "850.00",
      "currency": "GBP"
    }
  ]
}
```

| Label | Fields in the example | Meaning and rule |
| --- | --- | --- |
| **1. Shape** | `schemaVersion` | `"1.0"` identifies the agreed contract shape, not the order revision or Dynamics version |
| **2. Business records** | `orderNumber`, `customerNumber`, `productNumber` | Stable business references; configure real key mappings rather than assuming these are Dataverse GUIDs |
| **3. Operation** | `operationId` | Identifies this submission; preserve it on retry and agree how the receiver handles repetition |
| **4. Journey** | `correlationId` | Helps trace related processing; it is not permission to process and not automatically an idempotency key |
| **5. Types and units** | `quantity`, `unitPrice`, `currency` | Quantity is a number; this example deliberately uses a decimal string for price; GBP identifies the currency |
| **6. Time** | `requestedAt` | A timestamp with `Z`, explicitly UTC; do not reinterpret it as an unspecified local time |

The price is a string **because this illustrative contract chooses that representation**. A real destination may require another decimal format. Validate the agreed schema and use appropriate decimal handling rather than guessing from the screen.

### Define ownership and results

| Decision | Northstar's rule |
| --- | --- |
| Requested items and quantities | Sales owns the request until an agreed amendment process changes it |
| Fulfillment status | The warehouse owns its fulfillment result |
| Accepted | The receiver has accepted work according to its contract; identify whether that is durable acceptance or completed business processing |
| Completed | The defined business operation finished, supported by a stored result |
| Rejected | Business validation failed; retain the reason for correction |
| Unconfirmed | A timeout or unusable response leaves the outcome uncertain; investigate or reconcile |

**Use an explicit contract** whenever systems exchange business meaning. **Avoid copying a UI label or sample JSON into production as an assumed schema.** A property named `operationId` does not itself implement deduplication; the destination must support the agreed behavior.

## Northstar example

The first submission of `NS-1001` and a later amendment must have different operation IDs. A network retry of the first submission keeps its original operation ID. Using only the order number as a deduplication key would incorrectly reject legitimate amendments.

Store cross-system identifiers where support staff and automated reconciliation can find them.

### Compare a retry with a new operation

| Situation | Order number | Operation ID | Why |
| --- | --- | --- | --- |
| Initial submission | `NS-1001` | `SUB-NS1001-01` | First request to submit this version of the order |
| Network retry of that submission | `NS-1001` | `SUB-NS1001-01` | Same intended business effect; use the destination's agreed repeat/outcome-check behavior |
| Approved amendment | `NS-1001` | `SUB-NS1001-02` | New business operation; reuse of the old key could suppress it incorrectly |

The readable IDs here are synthetic examples. Production identifiers need uniqueness appropriate to the producer and operation scope. Related operations can share a correlation value while retaining distinct operation IDs.

## Check your understanding

**Question:** Are a correlation ID and an idempotency key always the same?

**Answer:** No. Correlation groups related work for tracing. An idempotency key identifies the specific operation whose repeated execution must not repeat its business effect.

**Question:** Are `2` and `"2"` the same JSON type?

**Answer:** No. The first is a number; the second is a string. A receiver must validate the type promised by the contract, not silently coerce arbitrary input.

**Question:** The submission timed out. Should we create a new operation ID and try again?

**Answer:** Not blindly. The original operation may already have succeeded. Follow the destination's outcome-query or repeat contract using the original operation identity where supported.

**Question:** Should the warehouse overwrite Sales quantities when it reports shipment?

**Answer:** Not unless the contract explicitly defines that behavior. A warehouse fulfillment result and the original sales request have different ownership.

## References

- [Use alternate keys with Dataverse](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-alternate-key-reference-record)
- [Upsert records](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record)
