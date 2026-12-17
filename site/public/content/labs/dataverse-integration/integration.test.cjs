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
