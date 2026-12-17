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
