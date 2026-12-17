---
title: 21 - Dataverse APIs and external integration
summary: Read and page through Dataverse rows, identify the caller, choose a standard or custom operation, and verify a five-row export offline.
type: chapter
level: intermediate
updated: "2026-12-17"
draft: false
topics:
  - first-get-request
  - caller-identity
  - query-and-page
  - choose-an-operation
  - five-record-export
sequenceTopics: true
legacyAnchors:
  start-here-19: start-here
  step-1-agree-the-integration-direction-contract-and-simplest-architecture: step-1-agree-the-integration-direction-contract-and-simplest-architecture
  step-2-separate-authentication-application-users-and-data-authorization: step-2-separate-authentication-application-users-and-data-authorization
  step-3-read-actual-metadata-and-choose-supported-data-operations: step-3-read-actual-metadata-and-choose-supported-data-operations
  step-4-collect-all-pages-with-an-explicit-read-only-retry-budget: step-4-collect-all-pages-with-an-explicit-read-only-retry-budget
  step-5-project-minimal-data-and-require-stable-verified-receipts: step-5-project-minimal-data-and-require-stable-verified-receipts
  step-6-design-writes-conflicts-and-event-driven-extensions-separately: step-6-design-writes-conflicts-and-event-driven-extensions-separately
  step-7-run-offline-tests-then-verify-the-approved-real-connections: step-7-run-offline-tests-then-verify-the-approved-real-connections
  step-8-complete-the-eight-item-integration-evidence-pack: step-8-complete-the-eight-item-integration-evidence-pack
  official-references-for-this-part-19: official-references-for-this-part
---

```mermaid
---
config:
  htmlLabels: false
  flowchart: {nodeSpacing: 12, rankSpacing: 24, padding: 8}
---
flowchart TD
    accTitle: Authenticated integration and error handling
    SYSTEM["External system"] --> AUTH["Authentication"]
    AUTH --> API["Dataverse API"]
    API --> RESPONSE["Response"]
    RESPONSE --> SUCCESS["Success"]
    RESPONSE --> ERROR["Error handling"]
```

**Prerequisites:** Part 16 HTTP/JSON/authentication foundations, data modeling, and security. Exercises invoking the custom operation built earlier also need Part 20.

**Planned topics:**

- **Connection and data:** approved identities, least privilege, Web API/SDK queries, and minimal mappings.
- **Reliable movement:** complete paging, conditional writes, bounded retries, stable delivery identities, and explicit unknown outcomes.
- **Integration choices:** connectors before custom infrastructure; test failures, receipts, and recovery without exposing credentials.

## Start here

Integration moves information between systems whose **identities, contracts, failure modes, and transactions differ**. A successful sign-in, HTTP response, or flow run does not prove that the correct records reached the destination once.

| Read in order | What you'll learn |
|---|---|
| [Read one row with the Web API](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/first-get-request) | Read a labeled GET request and find the entity set name in Power Apps. |
| [Who is calling Dataverse?](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/caller-identity) | Compare a signed-in user, application user, and flow connection. |
| [Query and page through rows](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/query-and-page) | Select columns, filter rows, and follow `@odata.nextLink`. |
| [Standard operations or a Custom API?](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/choose-an-operation) | Tell a routine field edit from the **Resolve Request** business operation. |
| [Run the five-record export offline](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/five-record-export) | Download the lab and verify paging, retries, and receipts without Dataverse. |

The bounded learning exercise is a **one-way export of five unchanged synthetic requests to a small receipt service**. Read three pages containing 2 + 2 + 1 rows, project only source identity/version/reference, then reconcile five accepted receipts. Repeating the same manifest should produce five Duplicate receipts, not five additional entries.

This is not bidirectional synchronization, a current-state replica, a production outbox, or an exactly-once guarantee. The receiver records immutable delivery receipts, not a mutable "latest request" projection. A versioned receipt does not prove which version is newest.

Use local fixtures first. Real authentication/app-user changes, Dataverse reads/writes, outbound data transfer, connector activation, Azure resources and secret/monitoring configuration require explicit approval. The code below has **no default network connection or embedded credentials**.

## Step 1 - Agree the integration direction, contract, and simplest architecture

| Question | Learning decision |
|---|---|
| Direction/source of truth | Dataverse to receipt service; no write-back |
| Scope | Five approved synthetic request rows, stable during the exercise |
| Data minimization | Actual request GUID, opaque ETag/version, synthetic reference only |
| Expected reconciliation | Five distinct source GUIDs; five receipts; repeated manifest adds zero entries |
| Failure ownership | Named operator reviews incomplete/unknown work; no silent drop or automatic privilege change |
| Environment boundary | Explicitly approved source origin and destination endpoint, policies, licensing and retention |

Prefer the existing Dataverse connector/Power Automate for straightforward supported workflows. Use direct Web API or SDK code when the requirements justify control over query, paging, mapping, concurrency, or execution. A custom connector packages an approved external API; it does not remove that API's authentication, availability, billing, or data-policy requirements.

Before creating components, record the source environment, table/entity-set/column names, five fixture IDs, destination schema, permitted identities, expected counts, and allowed operations. A reference such as `LEARN-001` is a human label, **not the Dataverse row GUID or a safe uniqueness key**.

Freeze only the approved synthetic fixture arrangement for the test. Ordinary ordered paging is not snapshot isolation over a changing production table; do not lock or disable other users' work to manufacture a pass.

**Expected result:** a five-row, one-way, least-data integration agreement and a justified connector-versus-code decision.

**Microsoft Learn:** [Dataverse Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview); [SDK for .NET](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/overview); [Custom connectors](https://learn.microsoft.com/en-us/connectors/custom-connectors/); [Data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention).

## Step 2 - Separate authentication, application users, and data authorization

| Caller | What to verify | Do not assume |
|---|---|---|
| Interactive developer/client | Approved Entra app, delegated sign-in, MSAL configuration, correct resource/environment and user permissions | A copied token, password script, or successful login is a supported long-term connection |
| Unattended service | Approved application identity, supported credential mechanism and Dataverse application-user mapping/roles | A service principal automatically has access in every environment |
| Flow/connector | Actual connection identity, references, consent, policies and allowed operations | It runs as the person who last changed a request |
| Destination client | Its own approved identity/credential/audience | A Dataverse bearer token should be forwarded to the external receiver |

Use supported authentication libraries and approved configuration, not hand-built token/password workarounds. Let the library manage token acquisition/cache/expiry according to the selected flow. Do not retry a 401 forever, suppress MFA/tenant policy, or grant Administrator to make a connection work.

For unattended access, an administrator must review the application-user and least-privilege role arrangement. For this read-only source exercise, do not request Create/Update/Delete merely because later lessons discuss them. Row scope, column security, environment policy, request allocation, connector entitlements and hosting costs remain relevant.

Keep tokens, passwords, private keys and connection secrets out of source, URLs, export manifests, browser screenshots and logs. Prefer approved secret/certificate/identity storage and rotation; managed identity or federation is an option only where the actual host/Dataverse setup supports it. A `.gitignore` entry does not remove an already committed secret.

Keep the approved API root and receiver endpoint in trusted application configuration, not in message payloads. Validate destinations before attaching credentials, disable unexpected redirects, and never forward a bearer token to a paging URL on another origin. Missing setup/approval remains Blocked.

**Expected result:** a documented authentication/identity/permission plan with separate source/destination credentials and no unnecessary data privileges.

**Microsoft Learn:** [Dataverse OAuth](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/authenticate-oauth); [MSAL overview](https://learn.microsoft.com/en-us/entra/identity-platform/msal-overview); [Server-to-server authentication](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-web-applications-server-server-s2s-authentication); [Application users](https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users); [Key Vault concepts](https://learn.microsoft.com/en-us/azure/key-vault/general/basic-concepts).

## Step 3 - Read actual metadata and choose supported data operations

| Operation/concept | Supported approach | Important boundary |
|---|---|---|
| Create | POST to the actual entity set, or SDK Create | A lost response does not prove the row was not created |
| Read | GET with narrow selection/filter, or SDK Retrieve/RetrieveMultiple | One successful page is not necessarily the complete result |
| Update | Minimal PATCH or SDK UpdateRequest | For optimistic concurrency, use the actual observed ETag/RowVersion |
| Delete | Explicitly approved DELETE/SDK operation | Not included in this read-only lab; do not use deletion as casual rollback |
| Related rows | Documented navigation properties, lookup bindings, `$expand` or SDK queries | A display label or `_lookup_value` read property is not automatically a writable navigation property |
| Upsert | Supported primary/active alternate-key matching | Not a general duplicate-delivery or external-side-effect guarantee |

An illustrative first request is:

```http
GET [Organization URI]/api/data/v9.2/[ActualEntitySet]?$select=[PrimaryId],[ReferenceColumn]&$filter=[ApprovedSyntheticFixtureFilter]&$orderby=[PrimaryId] asc
Accept: application/json
OData-Version: 4.0
OData-MaxVersion: 4.0
Prefer: odata.maxpagesize=2
```

Replace the bracketed metadata/filter only after review; this is not an executable URL. Select the actual primary GUID and reference column and verify that the filter returns only the approved fixture. Do not guess entity-set pluralization, concatenate unescaped user input into OData, or retrieve all columns.

Use OData for supported selections/filters/ordering and small expansions. FetchXML is another supported query option for richer joins/aggregation; use its documented encoding and paging-cookie behavior, not an OData skip counter copied into a FetchXML query. SDK paging likewise needs MoreRecords/PagingCookie handling.

Batching reduces round trips, but a successful outer `$batch` response is not proof every item succeeded. Inspect each operation; a change set has different transaction semantics from an ordinary batch. Neither spans an external service transaction or bypasses service-protection limits. Keep the first lab sequential rather than introducing unnecessary parallel/batch complexity.

**Expected result:** a verified minimal query and operation map, with writes/deletes/related-data operations understood but not accidentally executed.

**Microsoft Learn:** [OData query options](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/overview); [FetchXML](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/fetchxml/overview); [Web API table operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-operations-web-api); [Related-row associations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/associate-disassociate-entities-using-web-api); [Batch/change sets](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/execute-batch-operations-using-web-api).

## Step 4 - Collect all pages with an explicit read-only retry budget

For this fixed exercise, require **exactly five rows within at most three pages**. Do not use `$skip`, or combine `$top` with `Prefer: odata.maxpagesize`. Follow the server's `@odata.nextLink` unchanged, preserving its encoded skip token and the same page-size preference.

Save this first block as the beginning of `integration.cjs`; append Step 5 before importing it:

```javascript integration.cjs part-1
function absoluteUrl(value) {
  if (typeof value !== "string" || value === "" || /[\u0000-\u0020\u007f]/.test(value)) {
    throw new Error("READ_URL_INVALID");
  }
  try {
    return new URL(value);
  } catch (error) {
    if (error instanceof TypeError) throw new Error("READ_URL_INVALID");
    throw error;
  }
}

function checkPageUrl(value, root, entityPath) {
  const url = absoluteUrl(value);
  if (url.protocol !== "https:" || url.origin !== root.origin ||
      url.username || url.password || url.hash ||
      !url.pathname.startsWith(root.pathname) || url.pathname === root.pathname ||
      (entityPath && url.pathname !== entityPath)) {
    throw new Error("READ_URL_OUTSIDE_APPROVED_ENTITY");
  }
  return url.pathname;
}

function retryDelay(value, now = Date.now()) {
  if (typeof value !== "string") throw new Error("READ_RETRY_AFTER_MISSING");
  const header = value.trim();
  let milliseconds;
  if (/^[0-9]+$/.test(header)) {
    milliseconds = Number(header) * 1000;
  } else {
    const time = Date.parse(header);
    if (!Number.isFinite(time) || new Date(time).toUTCString() !== header) {
      throw new Error("READ_RETRY_AFTER_INVALID");
    }
    milliseconds = Math.max(0, time - now);
  }
  if (!Number.isSafeInteger(milliseconds) || milliseconds < 0 || milliseconds > 5000) {
    throw new Error("READ_RETRY_BUDGET_EXCEEDED");
  }
  return milliseconds;
}

async function requestPage(url, sendGet, sleep) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const reply = await sendGet(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "OData-Version": "4.0",
        "OData-MaxVersion": "4.0",
        Prefer: "odata.maxpagesize=2"
      },
      redirect: "error",
      signal: AbortSignal.timeout(10000)
    });
    if (!reply || !Number.isInteger(reply.status) || reply.status < 100 || reply.status > 599) {
      throw new Error("READ_REPLY_INVALID");
    }
    if (reply.status === 200) return reply.body;
    if (reply.status !== 429 && reply.status !== 503) {
      throw new Error("READ_HTTP_" + reply.status);
    }
    if (attempt === 2) throw new Error("READ_RETRIES_EXHAUSTED");
    await sleep(retryDelay(reply.retryAfter));
  }
}

async function readBoundedPages(apiRoot, firstUrl, sendGet, sleep) {
  if (typeof sendGet !== "function" || typeof sleep !== "function") {
    throw new TypeError("Supply the approved read transport and wait function.");
  }
  const root = absoluteUrl(apiRoot);
  if (root.protocol !== "https:" || root.username || root.password || root.search ||
      root.hash || root.pathname !== "/api/data/v9.2/") {
    throw new Error("READ_API_ROOT_INVALID");
  }
  const entityPath = checkPageUrl(firstUrl, root);
  const seen = new Set();
  const rows = [];
  let next = firstUrl;
  for (let pageNumber = 0; pageNumber < 3; pageNumber++) {
    checkPageUrl(next, root, entityPath);
    if (seen.has(next)) throw new Error("READ_PAGING_LOOP");
    seen.add(next);
    const page = await requestPage(next, sendGet, sleep);
    if (!page || typeof page !== "object" || Array.isArray(page) || !Array.isArray(page.value)) {
      throw new Error("READ_PAGE_INVALID");
    }
    if (rows.length + page.value.length > 5) throw new Error("READ_ROW_BUDGET_EXCEEDED");
    rows.push(...page.value);
    if (!Object.hasOwn(page, "@odata.nextLink")) {
      if (rows.length !== 5) throw new Error("READ_COUNT_MISMATCH");
      return rows;
    }
    if (typeof page["@odata.nextLink"] !== "string" || page["@odata.nextLink"] === "") {
      throw new Error("READ_NEXT_LINK_INVALID");
    }
    next = page["@odata.nextLink"];
  }
  throw new Error("READ_PAGE_BUDGET_EXCEEDED");
}
```

`sendGet(url, options)` is an **injected transport contract**, not an authentication implementation. The real approved adapter must honor the method/headers/redirect policy/deadline, obtain a token through the selected library for the approved source only, perform the GET, and return `{ status, retryAfter, body }` with parsed JSON on 200. It must not log tokens or raw paging URLs. The local test supplies fixtures instead of using fetch/network.

Use a correctly URL-encoded initial query. Raw whitespace/control characters are rejected before transport rather than silently stripped by the URL parser; server continuation links are validated but never repaired, decoded, re-encoded, or appended to.

The five-second maximum wait, three attempts per page, three pages, and five rows are **learning limits**, not Dataverse limits. Dataverse documents delta-seconds Retry-After on 429; this helper also accepts a canonical HTTP-date. A missing/invalid/too-long hint stops the job for review/deferred scheduling; it is never shortened to send early.

Only GET responses 429/503 are retried by this narrow policy. Authentication/authorization/validation errors and transport exceptions are not blindly retried. A production policy may add reviewed transient cases, bounded jitter, cancellation, overall deadlines and payload limits. Check SDK/connector built-in retry behavior first; stacked retry layers can multiply traffic.

The maximum is nine transport attempts and six retry waits of up to five seconds each across the three pages. Transport deadlines do not by themselves bound every authentication/library/worker activity. Any page/count/loop/error aborts the collection; do not export a partial result as a completed five-row batch.

**Expected result:** complete bounded collection, unchanged approved paging links, and measured retry/error behavior without token forwarding or silent truncation.

**Microsoft Learn:** [OData paging and nextLink](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/page-results); [Service protection and Retry-After](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Retry design boundaries](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry).

## Step 5 - Project minimal data and require stable, verified receipts

For this fixture, the outgoing contract contains:

| Field | Meaning |
|---|---|
| sourceSystem | Stable, approved identifier for this one source environment; never reuse it for another environment |
| sourceId | Canonical Dataverse row GUID, not the reference label |
| sourceVersion | Exact observed `@odata.etag`; opaque, not a sortable sequence |
| reference | Approved synthetic `LEARN-001`-style label |
| deliveryId | Stable SHA-256 identity of source environment + row GUID + observed version |

Append this block to the **same** `integration.cjs`:

```javascript integration.cjs part-2
const { createHash } = require("node:crypto");

function makeDelivery(sourceSystem, sourceId, sourceVersion, reference) {
  if (typeof sourceSystem !== "string" || !/^[a-z0-9-]{1,64}$/.test(sourceSystem)) {
    throw new Error("MAP_SOURCE_INVALID");
  }
  if (typeof sourceId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(sourceId) ||
      sourceId.toLowerCase() === "00000000-0000-0000-0000-000000000000") {
    throw new Error("MAP_ID_INVALID");
  }
  if (typeof sourceVersion !== "string" || !/^W\/"[0-9]+"$/.test(sourceVersion)) {
    throw new Error("MAP_VERSION_INVALID");
  }
  if (typeof reference !== "string" || !/^LEARN-[0-9]{3}$/.test(reference)) {
    throw new Error("MAP_REFERENCE_INVALID");
  }
  const payload = {
    sourceSystem,
    sourceId: sourceId.toLowerCase(),
    sourceVersion,
    reference
  };
  const deliveryId = createHash("sha256")
    .update(JSON.stringify([payload.sourceSystem, payload.sourceId, payload.sourceVersion]))
    .digest("hex");
  return { deliveryId, payload };
}

function prepareDeliveries(rows, sourceSystem, idColumn, referenceColumn) {
  if (!Array.isArray(rows) || rows.length !== 5 ||
      typeof idColumn !== "string" || !/^[a-z][a-z0-9_]*$/.test(idColumn) ||
      typeof referenceColumn !== "string" || !/^[a-z][a-z0-9_]*$/.test(referenceColumn) ||
      idColumn === referenceColumn) {
    throw new Error("MAP_CONTRACT_INVALID");
  }
  const deliveries = rows.map((row) => {
    if (!row || typeof row !== "object" || Array.isArray(row)) throw new Error("MAP_ROW_INVALID");
    return makeDelivery(sourceSystem, row[idColumn], row["@odata.etag"], row[referenceColumn]);
  });
  if (new Set(deliveries.map((item) => item.payload.sourceId)).size !== 5) {
    throw new Error("MAP_DUPLICATE_SOURCE_ID");
  }
  return deliveries;
}

async function deliverAll(deliveries, sendDelivery) {
  if (!Array.isArray(deliveries) || deliveries.length !== 5 || typeof sendDelivery !== "function") {
    throw new Error("DELIVERY_BATCH_INVALID");
  }
  const validated = deliveries.map((item) => {
    if (!item || typeof item !== "object" || !item.payload ||
        Object.keys(item).length !== 2 || Object.keys(item.payload).length !== 4) {
      throw new Error("DELIVERY_SHAPE_INVALID");
    }
    const value = item.payload;
    const expected = makeDelivery(value.sourceSystem, value.sourceId, value.sourceVersion, value.reference);
    if (item.deliveryId !== expected.deliveryId) throw new Error("DELIVERY_ID_MISMATCH");
    return expected;
  });
  if (new Set(validated.map((item) => item.payload.sourceSystem)).size !== 1 ||
      new Set(validated.map((item) => item.payload.sourceId)).size !== 5) {
    throw new Error("DELIVERY_SCOPE_INVALID");
  }
  const receipts = [];
  for (const item of validated) {
    const receipt = await sendDelivery(item, { signal: AbortSignal.timeout(10000) });
    if (!receipt || receipt.deliveryId !== item.deliveryId ||
        (receipt.outcome !== "Accepted" && receipt.outcome !== "Duplicate")) {
      throw new Error("DELIVERY_RECEIPT_INVALID");
    }
    receipts.push(receipt);
  }
  return receipts;
}

module.exports = { retryDelay, readBoundedPages, prepareDeliveries, deliverAll };
```

Map the actual logical columns, not display/formatted labels. Missing/secured/unexpected fields must fail validation rather than become blank/default successful records. All five rows are mapped and checked before any outbound delivery. The receiver must enforce its own input/identity checks too.

Before a real send, compare the **exact source GUID set and projected values** with the independently approved fixture inventory. Five well-formed rows can still be the wrong five rows; these helpers do not prove the query's business scope or authorization.

Persist the reviewed, protected export manifest **before the first real send**, keeping the original payload, source version and delivery ID together. It contains data, not secrets, and still needs access/retention controls. Production persistence, crash recovery and manifest integrity are separate requirements; these array helpers do not implement a durable outbox.

`sendDelivery(item, options)` must use the separately approved receiver endpoint/identity, honor its deadline and reject failed HTTP/transport outcomes. It returns an acknowledgment only after the receiver's contract is satisfied. This module does not automatically retry a POST. Verify the receipt ID and permitted outcome, not only a 2xx or a human message.

The receiver contract must atomically record the unique delivery ID **with** its receipt/effect: same ID + same payload means Duplicate; same ID + different payload is a conflict, not an overwrite. An in-memory Set/Map or "check then insert" race is not durable duplicate prevention. After a response is lost, the producer's state is Unknown until reconciled; resubmit/query the **original** manifest with the same IDs only under the receiver's reviewed recovery contract.

An ETag change produces a different delivery identity, not proof the new receipt should overwrite an older one. Dataverse explicitly warns against inferring version ordering from ETag values. A mutable destination projection needs a separate ordering/conflict policy.

**Expected result:** five minimal, distinct deliveries with stable source/version identity and verified receipts, without fabricated values, unprotected manifests, or exactly-once claims.

**Microsoft Learn:** [Opaque ETags and conditional operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api); [Alternate-key identity](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity); [Upsert scope/behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record); [Broker duplicate-detection boundaries](https://learn.microsoft.com/en-us/azure/service-bus-messaging/duplicate-detection).

## Step 6 - Design writes, conflicts, and event-driven extensions separately

For an approved write extension, distinguish:

- **Optimistic concurrency:** PATCH with the actual observed `If-Match` ETag, or SDK RowVersion/IfRowVersionMatches. A 412/conflict needs refresh/review, not an automatic overwrite.
- **Existence guards:** `If-Match: *` can prevent an unintended create, but is not a comparison with a particular observed version. `If-None-Match: *` has different create-only semantics.
- **Business operations:** use Part 20's reviewed Resolve action when that operation's policy is needed; do not scatter direct stage updates across integrations.
- **Alternate keys/upsert:** verify the actual unique fields, non-null values, active key and standard-versus-elastic table behavior. Upsert does not make downstream emails or repeated event handling exactly-once.
- **Unknown write outcome:** timeout/connection loss does not prove "nothing happened." Inspect permitted state/correlation/receiver evidence before retrying.

| Extension | Appropriate reason to consider it | Additional work |
|---|---|---|
| Custom connector | Reuse an approved external API through Power Platform | Authentication, schemas, policies, connection identity and limits |
| Webhook | Deliver a Dataverse event to a reviewed handler | Endpoint authentication, bounded work, retries, data minimization and error handling |
| Azure Service Bus | Buffer/decouple event processing and handle scale | Message identity, receive/complete behavior, durable dedupe, dead-lettering and monitoring |
| Azure Functions/worker | Host justified custom integration logic | Supported trigger/identity/configuration, timeouts, deployment, cost and operations |

Treat queue/event redelivery as possible. Broker duplicate-detection windows are not the same as committing a destination effect exactly once forever. Keep slow/unreliable downstream work out of synchronous save paths when the requirement permits asynchronous processing; external calls do not join a Dataverse database transaction.

These are design choices, not instructions to provision every service. Do not add a webhook, Function, queue, app registration, key, custom connector, write-back or bidirectional flow without its separate requirement and approval.

**Expected result:** an explicit concurrency/recovery policy and justified future integration architecture, without expanding this read-only source lab into unapproved writes/infrastructure.

**Microsoft Learn:** [Conditional write semantics](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api); [Webhooks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks); [Dataverse/Azure integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration); [Function Service Bus trigger behavior](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus-trigger); [Custom connectors](https://learn.microsoft.com/en-us/connectors/custom-connectors/).

## Step 7 - Run offline tests, then verify the approved real connections

Download both files from the [offline lab](#/learn/dynamics-365-crm/dataverse-apis-and-external-integration/five-record-export), or combine Steps 4-5 into `integration.cjs` and save the block below as `integration.test.cjs` beside it. Run `node --test integration.test.cjs`. No extra test package, token, tenant, DNS lookup or server is needed.

```javascript integration.test.cjs
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { retryDelay, readBoundedPages, prepareDeliveries, deliverAll } = require("./integration.cjs");

const root = "https://learning.example.invalid/api/data/v9.2/";
const first = root + "fixture_requests?$select=fixtureid,reference";
const second = first + "&$skiptoken=%252Fpage2";
const third = first + "&$skiptoken=%252Fpage3";
const rows = Array.from({ length: 5 }, (_, index) => ({
  fixtureid: "00000000-0000-0000-0000-" + String(index + 1).padStart(12, "0"),
  reference: "LEARN-" + String(index + 1).padStart(3, "0"),
  "@odata.etag": 'W/"' + String(100 + index) + '"'
}));
const pages = new Map([
  [first, { value: rows.slice(0, 2), "@odata.nextLink": second }],
  [second, { value: rows.slice(2, 4), "@odata.nextLink": third }],
  [third, { value: rows.slice(4) }]
]);
const unexpectedWait = async () => { throw new Error("Unexpected retry in this fixture."); };

function fixturePage(url, options) {
  assert.equal(options.method, "GET");
  assert.equal(options.headers.Prefer, "odata.maxpagesize=2");
  assert.ok(pages.has(url), "Continuation URLs must match the fixture exactly.");
  return { status: 200, body: pages.get(url) };
}

function makeReceiver() {
  const ledger = new Map();
  const receive = async (item) => {
    const serialized = JSON.stringify(item.payload);
    if (ledger.has(item.deliveryId)) {
      assert.equal(ledger.get(item.deliveryId), serialized);
      return { deliveryId: item.deliveryId, outcome: "Duplicate" };
    }
    ledger.set(item.deliveryId, serialized);
    return { deliveryId: item.deliveryId, outcome: "Accepted" };
  };
  return { ledger, receive };
}

test("five-fixture export and repeat receipts", async () => {
  const reads = [];
  const collected = await readBoundedPages(root, first, async (url, options) => {
    reads.push(url);
    return fixturePage(url, options);
  }, unexpectedWait);
  assert.deepEqual(reads, [first, second, third]);
  const deliveries = prepareDeliveries(collected, "learning-sandbox", "fixtureid", "reference");
  const { ledger, receive } = makeReceiver();
  const accepted = await deliverAll(deliveries, receive);
  const repeated = await deliverAll(deliveries, receive);
  assert.deepEqual(accepted.map((item) => item.outcome), Array(5).fill("Accepted"));
  assert.deepEqual(repeated.map((item) => item.outcome), Array(5).fill("Duplicate"));
  assert.equal(ledger.size, 5);
});

test("429 and 503 honor Retry-After before a successful page read", async () => {
  const reads = [];
  const waits = [];
  const collected = await readBoundedPages(root, first, async (url, options) => {
    reads.push(url);
    if (reads.length === 1) return { status: 429, retryAfter: "2" };
    if (reads.length === 2) return { status: 503, retryAfter: "1" };
    return fixturePage(url, options);
  }, async (milliseconds) => { waits.push(milliseconds); });
  assert.deepEqual(waits, [2000, 1000]);
  assert.deepEqual(reads, [first, first, first, second, third]);
  assert.deepEqual(collected, rows);
});

test("retry budget stops repeated throttling and rejects an overlong hint", async () => {
  let attempts = 0;
  const waits = [];
  await assert.rejects(readBoundedPages(root, first, async () => {
    attempts++;
    return { status: 429, retryAfter: "2" };
  }, async (milliseconds) => { waits.push(milliseconds); }), /READ_RETRIES_EXHAUSTED/);
  assert.equal(attempts, 3);
  assert.deepEqual(waits, [2000, 2000]);
  await assert.rejects(readBoundedPages(root, first,
    async () => ({ status: 429, retryAfter: "6" }), unexpectedWait), /READ_RETRY_BUDGET_EXCEEDED/);
  assert.equal(retryDelay("2", 0), 2000);
});

test("403 stops the read without a retry", async () => {
  let attempts = 0;
  await assert.rejects(readBoundedPages(root, first, async () => {
    attempts++;
    return { status: 403 };
  }, unexpectedWait), /READ_HTTP_403/);
  assert.equal(attempts, 1);
});

test("unapproved continuation stops the read before dispatch", async () => {
  const reads = [];
  await assert.rejects(readBoundedPages(root, first, async (url) => {
    reads.push(url);
    return { status: 200, body: {
      value: rows.slice(0, 2),
      "@odata.nextLink": "https://other.example.invalid/api/data/v9.2/fixture_requests"
    } };
  }, unexpectedWait), /READ_URL_OUTSIDE_APPROVED_ENTITY/);
  assert.deepEqual(reads, [first]);
});

test("reconcile a lost response using the original manifest", async () => {
  const deliveries = prepareDeliveries(rows, "learning-sandbox", "fixtureid", "reference");
  const { ledger, receive } = makeReceiver();
  await assert.rejects(deliverAll(deliveries, async (item) => {
    const receipt = await receive(item);
    if (ledger.size === 3) throw new Error("SIMULATED_RESPONSE_LOST");
    return receipt;
  }), /SIMULATED_RESPONSE_LOST/);
  assert.equal(ledger.size, 3);
  const reconciled = await deliverAll(deliveries, receive);
  assert.deepEqual(reconciled.map((item) => item.outcome),
    ["Duplicate", "Duplicate", "Duplicate", "Accepted", "Accepted"]);
  assert.deepEqual(reconciled.map((item) => item.deliveryId), deliveries.map((item) => item.deliveryId));
  assert.equal(ledger.size, 5);
});

test("an invalid receipt stops subsequent sends", async () => {
  const deliveries = prepareDeliveries(rows, "learning-sandbox", "fixtureid", "reference");
  let sends = 0;
  await assert.rejects(deliverAll(deliveries, async () => {
    sends++;
    return { deliveryId: "not-the-requested-delivery", outcome: "Accepted" };
  }), /DELIVERY_RECEIPT_INVALID/);
  assert.equal(sends, 1);
});
```

Expect seven passing tests. The normal case calls GET three times and receives five Accepted, then five Duplicate receipts with five ledger entries. All URLs, columns, versions, and source aliases are local fixture values, not deployable metadata. The Map is deliberately an **in-memory test double**, not production persistence or proof of atomic receiver behavior.

Use these checks to extend the suite or record evidence from an approved run:

| Case | Expected evidence |
|---|---|
| 401/403 or other non-retryable response | One attempt, explicit failure, no export |
| 429/503 with valid permitted Retry-After | Honor the delay; at most three attempts for that page |
| Repeated throttling/long or malformed hint | Stop at the stated attempt/wait budget; never shorten the server wait |
| Timeout/network rejection or malformed page | Explicit failure, no completed partial batch |
| Cross-origin/path/credential/fragment nextLink, relative link or paging loop | Reject before dispatching that next request |
| More than three pages, more/fewer than five rows, duplicate source GUID | Explicit budget/count/mapping failure |
| Missing/wrong-type ID/reference/ETag, changed environment identity | Reject or produce a correctly different delivery identity; no guessed fallback |
| Same ID/version but changed payload | Receiver conflict, not a silent duplicate success |
| Invalid receipt ID/outcome or downstream failure | Stop; already committed receipts may need reconciliation |
| Lost response after receiver commit | Unknown producer outcome, same-manifest recovery, no new delivery key |

For live tests, first verify consent/roles/environment/endpoint/policies and the restricted source query. Keep token acquisition and a single permitted read separate from "all five rows exported." Then run the five-row manifest, denied/expired credential tests, paging, repeated delivery and a controlled downstream failure only with approval.

Verify actual receiver entries/receipts and fields against the exact approved source GUIDs, versions and references, not just HTTP status or callback counts. Test the real durable receiver with duplicate/concurrent delivery and crash/restart before claiming recovery. Distinguish accepted = 5, repeated = 5, distinct entries = 5, added-on-repeat = 0. Account for all failed/unknown items and compare expected/actual data before declaring completion.

**Expected result:** reproducible local normal/negative cases plus separately approved identity/paging/receipt/failure/recovery evidence from the actual systems.

**Microsoft Learn:** [Authentication requirements](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/authenticate-oauth); [Paging rules](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/page-results); [Throttling/retry behavior](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Retry/recovery design](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry).

## Step 8 - Complete the eight-item integration evidence pack

1. Direction, source of truth, fixture inventory, permitted data/operations, expected counts and owners.
2. Source/destination authentication, application users/connections, scopes/roles/policies, secret storage and rotation ownership.
3. Actual table/entity-set/column/query mappings, GUID/version/reference semantics, and minimal request/response contracts.
4. Paging completeness/ordering limits, exact nextLink behavior, measured attempts/delays/deadlines, and no partial-success reporting.
5. Protected original manifest, environment-scoped delivery identities, receiver atomicity/dedupe contract and unknown-outcome recovery.
6. Local test commands/results plus actual permitted/denied/expired credential, paging, repeated/concurrent delivery and downstream-failure evidence.
7. Sanitized correlation/status/count/timing diagnostics, reconciliation, alert/dead-letter/escalation rules and outstanding issues.
8. Approved activation/rollback/retention/performance plan, remaining owners/gaps, and Ready or Blocked status.

Log event/correlation identifiers, safe status/reason codes, counts, attempts and durations. Do not dump authorization headers, secrets, full paging URLs/skip tokens, arbitrary payloads, or real personal data. Manifests, receipt stores and profiler/log exports are data assets even if they contain no password.

Stop/rollback the intended job or integration components through the approved process. Disabling a job does not undo already accepted receiver entries; deleting Dataverse rows or resetting delivery IDs is not a safe generic repair. Review partial/unknown work and actual state before any replay or compensating operation.

Local success means **locally verified only** until real identities, policies, data scopes, durable receipts and recovery are tested. Full ALM/operational release gates remain in Stage 4. No real environment, Azure resource, credential, outbound integration or record operation has been changed by authoring this lesson.

**Expected result:** an auditable, accurately scoped integration record with count-based reconciliation and explicit deployment/recovery gaps.

**Microsoft Learn:** [Service protection/monitoring concerns](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits); [Application identity management](https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users); [Secret-storage concepts](https://learn.microsoft.com/en-us/azure/key-vault/general/basic-concepts); [Data-policy boundary](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention).

## Official references for this part

- [Dataverse Web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview)
- [SDK for .NET](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/org-service/overview)
- [OAuth authentication](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/authenticate-oauth)
- [MSAL](https://learn.microsoft.com/en-us/entra/identity-platform/msal-overview)
- [Server-to-server authentication](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/build-web-applications-server-server-s2s-authentication)
- [Application users](https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users)
- [Key Vault concepts](https://learn.microsoft.com/en-us/azure/key-vault/general/basic-concepts)
- [OData query options](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/overview)
- [FetchXML](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/fetchxml/overview)
- [Web API table operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-operations-web-api)
- [Related-row operations](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/associate-disassociate-entities-using-web-api)
- [Paging and nextLink](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/query/page-results)
- [Batch/change sets](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/execute-batch-operations-using-web-api)
- [Service protection and Retry-After](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
- [Retry design](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry)
- [ETags and conditional writes](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/perform-conditional-operations-using-web-api)
- [Alternate keys](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity)
- [Upsert](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record)
- [Broker duplicate detection](https://learn.microsoft.com/en-us/azure/service-bus-messaging/duplicate-detection)
- [Custom connectors](https://learn.microsoft.com/en-us/connectors/custom-connectors/)
- [Webhooks](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks)
- [Dataverse/Azure integration](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/azure-integration)
- [Function Service Bus triggers](https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-service-bus-trigger)
- [Data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)

**Practice goal:** build/test the five-row one-way receipt export locally; only with explicit approval connect the real source/receiver, reconcile normal/repeated/failed/unknown outcomes and complete the eight evidence items.

**Readiness check:** distinguish authentication from authorization, complete all pages, enforce actual budgets, preserve version/identity, and verify receiver state without duplicate effects or secret exposure. Do not claim a cached Map, an HTTP success, upsert, or a retry loop proves durable synchronization or exactly-once processing.
