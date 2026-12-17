---
title: Run the five-record export offline
summary: Read three synthetic pages, send a minimal manifest to a fake receiver, and reconcile normal, repeated, and failed deliveries.
updated: "2026-12-17"
---

## What this lab does

**Direction: Dataverse → receipt service. No write-back.** The offline exercise uses in-memory fixtures for both sides. Read five synthetic requests, keep only the approved identity, version, and reference, then check the receiver's receipts. This verifies the lesson's logic without a tenant, server, or credentials.

```mermaid
---
config:
  htmlLabels: false
---
flowchart TD
    accTitle: The five-row export and its receipt checks
    accDescr: Read all three pages before sending anything. Project five rows into a manifest with stable delivery IDs. Send to the fake receiver and reconcile each receipt. A repeat of the same manifest uses the same IDs.
    READ["1. Collect 2 + 2 + 1 rows"] --> MAP["2. Validate and map five rows<br/>Environment, GUID, ETag, reference"]
    MAP --> SEND["3. Send the manifest<br/>Stable delivery ID for each row"]
    SEND --> VERIFY["4. Reconcile receipts<br/>Accepted or Duplicate"]
    VERIFY -->|Lost response| UNKNOWN["Outcome unknown<br/>Reconcile using the same delivery ID"]
```

## Run it locally

Save [integration.cjs](./content/labs/dataverse-integration/integration.cjs) and [integration.test.cjs](./content/labs/dataverse-integration/integration.test.cjs) next to each other. Use Node.js 22 or later. No npm install is required. In that folder, run:

```powershell
node --test .\integration.test.cjs
```

| Test | What should be verified |
|---|---|
| **First run and repeat** | Three GET callbacks collect all pages. The first send returns five `Accepted` receipts. Repeating the same manifest returns five `Duplicate` receipts; the ledger still contains five entries. |
| **429 or 503 while reading** | A valid `Retry-After` is honored within the lab budget. If the hint is missing, invalid, or longer than five seconds, stop instead of sending early. The cap is three attempts per page. |
| **Denied or unsafe read** | A 403 is not retried. A continuation link outside the approved origin is rejected before use. In either case, don't treat the partial read as a completed export. |
| **Response lost after a simulated receipt** | Stop the first send. Reconcile the original manifest with the same IDs. The receiver can recognize the original effect rather than creating it twice. |
| **Receipt ID does not match** | Stop sending rather than counting a receipt for the wrong delivery. |

## Understand what the receipts prove

The **delivery ID** represents the source environment, row GUID, and exact observed ETag. The display reference is not the identity. Reuse the original manifest after an uncertain send; do not generate a fresh ID because a response was lost. A receipt means the receiver accepted that delivery or recognized the same one already. It does not prove which version is newest.

**The fixture is not production recovery.** Its in-memory ledger vanishes when the process exits. It doesn't prove durable receipt storage, concurrency, or exactly-once delivery. Before any separately approved live run, verify the exact five source IDs, both identities, destination and data policy, and what the receiver actually persisted.

**Read the code in order:** [Collect pages and handle retries](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration#step-4-collect-all-pages-with-an-explicit-read-only-retry-budget) · [Map data and validate receipts](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration#step-5-project-minimal-data-and-require-stable-verified-receipts) · [Local versus live test evidence](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration#step-7-run-offline-tests-then-verify-the-approved-real-connections).
