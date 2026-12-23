import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { runInNewContext } from "node:vm";
import matter from "gray-matter";
import YAML from "yaml";
import { transformWithOxc } from "vite";
import sanitizeHtml from "sanitize-html";
import { unzipSync, strFromU8 } from "fflate";
import { renderAppTypeExplorer, renderFieldSettings, renderFlowExplorer, renderIntegrationDiagram, renderLearningNotes, renderScreenshotCallouts } from "./generate-content.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const generated = fs.readFileSync(path.join(root, "src", "generated", "content-index.ts"), "utf8");
const match = generated.match(/^export const contentIndex = ([\s\S]*) satisfies ContentIndex;\s*$/m);
assert(match, "Run content generation before these tests.");
const index = JSON.parse(match[1]);
const guide = index.guides.find((item) => item.slug === "dynamics-365-crm");
assert(guide);
const chapters = guide.parts.flatMap((part) => part.chapters);
const chapterFor = (slug) => {
  const chapter = chapters.find((item) => item.slug === slug);
  assert(chapter, `Missing chapter: ${slug}`);
  return chapter;
};
const record = (chapter) => JSON.parse(fs.readFileSync(path.join(root, "public", "content", "records", `${chapter.recordFile}.json`), "utf8"));

test("Integrations publishes 33 ordered lessons with a CRM-first core and optional ERP sections", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  assert.equal(course.route, "#/learn/dynamics-365-integrations");
  assert.equal(course.presentation, "guide");
  assert.equal(course.contents, "main");
  assert.equal(course.featured, true);
  assert.equal(course.chapterCount, 33);
  assert.equal(course.partCount, 9);
  assert.deepEqual(course.parts.map(({ chapters }) => chapters.length), [4, 6, 4, 4, 4, 5, 3, 2, 1]);
  const lessons = course.parts.flatMap(({ chapters }) => chapters);
  assert.deepEqual(lessons.map(({ order }) => order), Array.from({ length: 33 }, (_, i) => i + 1));
  assert.equal(new Set(lessons.map(({ route }) => route)).size, 33);
  assert(course.introductionHtml.includes("Visual foundations and detailed workshops are available."));
  assert(course.introductionHtml.includes("Visuals, screenshots, and hands-on labs"));
  assert(!course.introductionHtml.includes("Screenshots and deeper labs come next"));
  assert(course.introductionHtml.includes("not live views of your tenant"));
});

test("Integrations lessons have explanations, worked examples, answers, sources, and complete navigation", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  const lessons = course.parts.flatMap(({ chapters }) => chapters);
  for (const [i, lesson] of lessons.entries()) {
    const page = record(lesson);
    assert.equal(page.title, `${String(i + 1).padStart(2, "0")} - ${page.title.split(" - ").slice(1).join(" - ")}`);
    assert.equal(page.position, i + 1);
    assert.equal(page.chapterCount, 33);
    assert.equal(page.guideTitle, course.title);
    const prior = lessons[i - 1];
    assert.equal(page.previous?.route ?? null, (prior?.sequenceTopics ? prior.topics.at(-1) : prior)?.route ?? null);
    assert.equal(page.next?.route ?? null, (lesson.sequenceTopics ? lesson.topics[0] : lessons[i + 1])?.route ?? null);
    assert.deepEqual(page.headings, lesson.headings);
    assert.deepEqual(page.headings.filter(({ level }) => level === 2).map(({ id }) => id), [
      "what-it-is", "how-we-use-it", "northstar-example", "check-your-understanding", "references",
    ]);
    assert.equal(new Set(page.headings.map(({ id }) => id)).size, page.headings.length);
    for (const { id } of page.headings) assert(page.html.includes(`id="${id}"`), lesson.slug);
    assert(page.html.includes("<strong>Question:</strong>"), lesson.slug);
    assert(page.html.includes("<strong>Answer:</strong>"), lesson.slug);
    assert(page.html.includes('href="https://learn.microsoft.com/'), lesson.slug);
    if (i >= 4) assert(page.html.includes('class="integration-diagram"'), `${lesson.slug} needs a labeled scenario image.`);
  }
});

test("Integrations keeps product-specific interfaces and Azure responsibilities on dedicated pages", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  const lessons = new Map(course.parts.flatMap(({ chapters }) => chapters).map((chapter) => [chapter.slug, record(chapter)]));
  const coverage = {
    "integration-map": ["Dataverse", "Finance", "Business Central"],
    "web-api-and-sdk": ["OData", "ServiceClient", "read-only"],
    "custom-apis-and-plugins": ["Custom API", "transaction"],
    "power-automate-and-connectors": ["custom connector", "connection reference"],
    "webhooks": ["HTTP POST", "not a queue"],
    "azure-service-endpoints": ["asynchronous", "endpoint registration"],
    "azure-functions": ["Trigger", "Hosting plan", "Container Apps"],
    "durable-functions": ["Orchestrator", "Activity", "replay"],
    "logic-apps": ["Standard", "Consumption"],
    "api-management": ["Token validation", "backend authentication"],
    "service-bus": ["PeekLock", "dead-letter", "Sessions"],
    "event-grid": ["publisher", "subscription"],
    "event-hubs": ["Partition", "Consumer group", "checkpoint"],
    "relay-and-hybrid-connectivity": ["On-premises data gateway", "Self-hosted integration runtime"],
    "data-factory-and-dataflows": ["Power Query", "Reconciliation"],
    "storage-and-integration-state": ["Blob Storage", "ADLS Gen2", "Azure SQL", "Cosmos DB", "Queue Storage"],
    "virtual-tables": ["provider", "limitations"],
    "synapse-link-and-fabric": ["OneLake", "write-back"],
    "finance-and-scm-apis": ["OData", "X++", "Data Management"],
    "finance-events-and-dual-write": ["Business events", "Data events", "Dual-write"],
    "finance-integration-patterns": ["separate Finance and Operations track", "legal entity", "Recurring integrations"],
    "dual-write": ["synchronous", "ownership", "initial synchronization", "not a generic message bus"],
    "finance-virtual-tables": ["S2S", "user", "CRUD", "data remains in F&amp;O"],
    "business-central": ["AL", "OAuth", "Webhooks"],
    "security-and-networking": ["Key Vault", "Managed identity", "private endpoint"],
    "reliability-and-synchronization": ["idempotency", "outbox", "checkpoint"],
    "monitoring-and-support": ["Application Insights", "Log Analytics", "Reconciliation"],
    "deployment-and-cost": ["Connection references", "licensing"],
    "end-to-end-order": ["NS-1001", "operation ID", "reconcile"],
  };
  for (const [slug, terms] of Object.entries(coverage)) {
    assert(lessons.has(slug), slug);
    for (const term of terms) assert(lessons.get(slug).html.includes(term), `${slug}: ${term}`);
  }
});

test("Integrations completes CRM production before separate F&O and cross-product appendices", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  assert(course.title.includes("CRM / CE"));
  const core = course.parts.slice(0, 6).flatMap(({ chapters }) => chapters);
  assert.equal(core.length, 27);
  assert.equal(core.at(-1).slug, "end-to-end-order");
  assert.equal(course.parts[5].key, "production");
  assert(course.parts.slice(0, 6).every(({ title }) => title.includes("CRM / CE")));
  assert.deepEqual(course.parts.slice(6).map(({ key }) => key), ["finance-operations", "ce-finance", "business-central"]);
  assert(course.parts.slice(6).every(({ title }) => title.startsWith("Optional ")));
  const appendix = course.parts.slice(6).flatMap(({ chapters }) => chapters);
  assert.deepEqual(appendix.map(({ slug }) => slug), [
    "finance-integration-patterns", "finance-and-scm-apis", "finance-events-and-dual-write",
    "dual-write", "finance-virtual-tables", "business-central",
  ]);
  assert.equal(record(core.at(-1)).next.route, core.at(-1).topics[0].route);
  assert.equal(record(core.at(-1).topics.at(-1)).next.route, appendix[0].route);
  assert.equal(record(appendix[0]).previous.route, core.at(-1).topics.at(-1).route);
  const lessons = [...core, ...appendix];
  for (const slug of [
    "security-and-networking", "reliability-and-synchronization", "monitoring-and-support",
    "deployment-and-cost", "end-to-end-order", "finance-and-scm-apis",
    "finance-events-and-dual-write", "business-central",
  ]) {
    assert.equal(lessons.find((lesson) => lesson.slug === slug)?.route, `${course.route}/${slug}`);
  }
  assert(record(appendix[2]).html.includes(`href="${course.route}/dual-write"`));
});

test("Integrations CRM scenario links and dated Microsoft documentation review have valid destinations", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  const pages = new Map(course.parts.flatMap(({ chapters }) => chapters)
    .flatMap((chapter) => [chapter, ...(chapter.topics ?? [])]).map((chapter) => [chapter.route, record(chapter)]));
  const html = course.introductionHtml;
  assert(html.includes("Main CRM / CE path: Lessons 01-27."));
  assert(html.includes("Optional ERP appendices: Lessons 28-33."));
  assert(html.includes("Review date: 18 December 2026."));
  assert(html.includes("scoped review"));
  assert(html.includes("not prerequisites"));
  for (const [, destination] of html.matchAll(/href="(#\/learn\/[^"]+)"/g)) {
    const split = destination.indexOf("#", 1);
    const route = split < 0 ? destination : destination.slice(0, split);
    const page = pages.get(route);
    assert(page, destination);
    if (split >= 0) {
      const anchor = decodeURIComponent(destination.slice(split + 1));
      assert(page.headings.some(({ id }) => id === anchor), destination);
    }
  }
  const references = [...html.matchAll(/href="(https:\/\/learn\.microsoft\.com\/[^"]+)"/g)].map(([, url]) => url);
  assert(new Set(references).size >= 20);
  for (const suffix of [
    "/webapi/overview", "/sdk-python/overview", "/bulk-operations", "/api-limits", "/business-events",
    "/dataverse/action-trigger", "/data-management-api", "/recurring-integrations",
    "/dual-write-overview", "/virtual-entities-overview",
  ]) assert(references.some((url) => url.endsWith(suffix)), suffix);
  const api = pages.get(`${course.route}/web-api-and-sdk`).html;
  for (const term of ["Python SDK", "CreateMultiple", "UpsertMultiple", "elastic tables only", "Retry-After"]) assert(api.includes(term), term);
  const businessEvents = pages.get(`${course.route}/custom-apis-and-plugins`).html;
  assert(businessEvents.includes('id="dataverse-business-events"'));
  assert(businessEvents.includes("catalogs and categories"));
  assert(pages.get(`${course.route}/azure-service-endpoints`).html.includes("192 KB"));
});

test("Integrations labels original visuals and resolves chapter and deep-dive references", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  const lessons = course.parts.flatMap(({ chapters }) => chapters);
  const pages = [course.introductionHtml, ...lessons.flatMap((lesson) =>
    [lesson, ...(lesson.topics ?? [])]).map((lesson) => record(lesson).html)];
  const routes = new Set(index.guides.flatMap((item) => [item.route, ...item.parts.flatMap(({ chapters }) =>
    chapters.flatMap((chapter) => [chapter.route, ...(chapter.topics ?? []).map(({ route }) => route)]))]));
  for (const [i, html] of pages.entries()) {
    assert(!html.includes('class="mermaid"'), "Foundations use original images and responsive HTML paths.");
    if (html.includes('class="screenshot-callouts"')) {
      assert(html.includes("Microsoft Learn source"));
      assert(html.includes("Original screenshot"));
      assert(html.includes("CC BY 4.0"));
    }
    for (const [, href] of html.matchAll(/href="(#\/learn\/[^"#]+)"/g)) assert(routes.has(href), href);
  }
});

test("Integrations sequences 35 focused guides without changing core lesson positions", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  const lessons = course.parts.flatMap(({ chapters }) => chapters);
  const expected = new Map([
    ["azure-functions", 6], ["logic-apps", 3], ["api-management", 3],
    ["service-bus", 4], ["security-and-networking", 1],
    ["identity-and-access", 1], ["web-api-and-sdk", 3],
    ["webhooks", 1], ["end-to-end-order", 3],
    ["durable-functions", 3], ["event-grid", 2], ["event-hubs", 2],
    ["reliability-and-synchronization", 1], ["monitoring-and-support", 2],
  ]);
  assert.equal(lessons.reduce((sum, lesson) => sum + (lesson.topics?.length ?? 0), 0), 35);
  for (const [slug, count] of expected) {
    const parent = lessons.find((lesson) => lesson.slug === slug);
    assert(parent, slug);
    assert.equal(parent.topics.length, count, slug);
    assert.equal(parent.sequenceTopics, true);
    assert.equal(record(parent).next.route, parent.topics[0].route);
    parent.topics.forEach((topic, i, topics) => {
      const page = record(topic);
      assert.equal(page.position, parent.order);
      assert.equal(page.chapterCount, 33);
      assert.equal(page.parentChapter.route, parent.route);
      assert.equal(page.previous?.route ?? null, topics[i - 1]?.route ?? null);
      assert.equal(page.next?.route ?? null, (topics[i + 1] ?? lessons[parent.order])?.route ?? null);
      assert(page.html.includes('class="integration-diagram"') || page.html.includes('class="flow-explorer"'), topic.route);
      assert(page.html.includes('href="https://learn.microsoft.com/'));
    });
  }
});

test("Integrations hub registers every icon used by its architecture and scenario shortcuts", () => {
  const app = fs.readFileSync(path.join(root, "src", "app.ts"), "utf8");
  const registry = /const icons = \{([\s\S]*?)\};/.exec(app)?.[1];
  assert(registry);
  const hub = app.slice(app.indexOf("function renderIntegrationHub("), app.indexOf("function renderGuide("));
  const used = [...hub.matchAll(/data-lucide="([a-z0-9-]+)"/g)].map(([, name]) => name);
  assert(used.length >= 8);
  for (const name of used) {
    const symbol = name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("");
    assert(new RegExp(`\\b${symbol}\\b`).test(registry), `${name} is missing from the icon registry.`);
  }
});

test("Integrations in-page navigation follows every lesson and topic at both ends of the content", async () => {
  const app = fs.readFileSync(path.join(root, "src", "app.ts"), "utf8");
  const source = ["escapeHtml", "chapterNavigation"].map((name) => {
    const declaration = new RegExp(`^function ${name}\\([\\s\\S]*?^\\}`, "m").exec(app);
    assert(declaration, name);
    return declaration[0];
  }).join("\n");
  const sandbox = {};
  const transformed = await transformWithOxc(source, "navigation.ts");
  runInNewContext(transformed.code, sandbox, { timeout: 1000 });
  const render = sandbox.chapterNavigation;
  assert.equal(typeof render, "function");
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  const pages = course.parts.flatMap(({ chapters }) => chapters)
    .flatMap((chapter) => [chapter, ...(chapter.topics ?? [])]).map(record);
  assert.equal(pages.length, 68);
  for (const page of pages) {
    for (const placement of ["start", "end"]) {
      const html = render(page, false, placement);
      assert(html.includes('class="chapter-navigation chapter-navigation--in-page"'));
      assert(html.includes(`aria-label="Page navigation at ${placement}"`));
      assert(!html.includes('href="#"'));
      if (page.next) {
        assert(html.includes(`href="${page.next.route}" rel="next"`), page.route);
        assert(html.includes(`title="${sandbox.escapeHtml(page.next.title)}"`), page.route);
        assert(html.includes(`aria-label="Next page: ${sandbox.escapeHtml(page.next.title)}"`), page.route);
      } else {
        assert(html.includes(`href="${course.route}"`));
        assert(html.includes("Course overview"));
      }
      if (page.previous) {
        assert(html.includes(`href="${page.previous.route}" rel="prev"`), page.route);
        assert(html.includes(`aria-label="Previous page: ${sandbox.escapeHtml(page.previous.title)}"`), page.route);
      } else if (page.parentChapter) {
        assert(html.includes(`href="${page.parentChapter.route}"`), page.route);
        assert(html.includes("Lesson overview"));
      }
    }
  }
  const first = pages[0];
  const escaped = render({ ...first, next: { ...first.next, title: '<script>Next & "quoted"</script>' } }, false, "start");
  assert(escaped.includes("&lt;script&gt;Next &amp; &quot;quoted&quot;&lt;/script&gt;"));
  const legacy = render(first);
  assert(legacy.includes('aria-label="Chapter navigation"'));
  assert(!legacy.includes("chapter-navigation--in-page"));
  assert(!legacy.includes("Next page"));
});

test("Integrations resource and IDE screenshots preserve originals and state historical values honestly", () => {
  const base = path.join(root, "content", "learning", "dynamics-365-integrations");
  const metadata = JSON.parse(fs.readFileSync(path.join(base, "images", "crm-workshop-screenshot-sources.json"), "utf8"));
  assert.equal(metadata.screenshots.length, 14);
  const images = new Map(metadata.screenshots.map((item) => [item.file, item]));
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  const pages = course.parts.flatMap(({ chapters }) => chapters).flatMap((chapter) => [chapter, ...(chapter.topics ?? [])]);
  const used = new Set();
  for (const page of pages) {
    const html = record(page).html;
    for (const [, image] of html.matchAll(/href="\.\/content\/learning\/dynamics-365-integrations\/images\/([^"]+\.png)"/g)) {
      if (!images.has(image)) continue;
      used.add(image);
      const item = images.get(image);
      const original = fs.readFileSync(path.join(base, "images", image));
      assert.equal(original.readUInt32BE(16), item.width, image);
      assert.equal(original.readUInt32BE(20), item.height, image);
      assert.equal(createHash("sha256").update(original).digest("hex"), item.sha256, image);
      assert.equal(new URL(item.source).hostname, "learn.microsoft.com");
      assert.equal(new URL(item.originalImage).hostname, "learn.microsoft.com");
      assert(html.includes(item.source), image);
      assert(original.equals(fs.readFileSync(path.join(root, "public", "content", "learning",
        course.slug, "images", image))), image);
    }
  }
  assert.deepEqual([...used].sort(), [...images.keys()].sort());
  const functions = pages.find(({ route }) => route.endsWith("/azure-functions/build-http-function"));
  const html = record(functions).html;
  assert(html.includes("<strong>.NET 6</strong>"));
  assert(html.includes("historical screenshot values"));
  assert(html.includes("<strong>.NET 10 isolated</strong>"));
  assert(html.includes("Function"));
  const secretGuide = pages.find(({ route }) => route.endsWith("/security-and-networking/key-vault-access"));
  assert(record(secretGuide).html.includes("value hidden"));
});

test("Integrations appends feature-specific best practice, common error, and learning checkpoints to all 68 pages", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  const pages = course.parts.flatMap(({ chapters }) => chapters).flatMap((chapter) => [chapter, ...(chapter.topics ?? [])]);
  assert.equal(pages.length, 68);
  const notes = new Set();
  for (const page of pages) {
    const html = record(page).html;
    const block = html.match(/<aside class="learning-notes"[\s\S]*?<\/aside>/)?.[0];
    assert(block, page.route);
    assert.equal((block.match(/role="note"/g) ?? []).length, 3, page.route);
    for (const kind of ["best", "error", "remember"]) assert(block.includes(`learning-notes__item--${kind}`));
    assert(block.includes("Best practice") && block.includes("Common error") && block.includes("Learning checkpoint"));
    assert(html.trimEnd().endsWith("</aside>"), "Learning notes belong at the bottom of the published content.");
    assert(!notes.has(block), `Generic duplicate notes: ${page.route}`);
    notes.add(block);
  }
  const data = {
    bestPractice: "<script>Use the approved sandbox and identity.</script>",
    commonError: "Do not treat a broker acknowledgement as a business result.",
    remember: "Check the exact source and destination contract."
  };
  const rendered = renderLearningNotes(data, "notes.md");
  assert(rendered.html.includes("&lt;script&gt;"));
  assert(!rendered.html.includes("<script>"));
  assert.throws(() => renderLearningNotes({}, "notes.md"), /learningNotes/);
  assert.throws(() => renderLearningNotes({ ...data, bestPractice: "short" }, "notes.md"), /20-420/);
});

test("Integrations packages the actual capstone code and only allowlisted training files", () => {
  const output = path.join(root, "public", "content", "labs", "crm-capstone");
  const zip = unzipSync(fs.readFileSync(path.join(output, "crm-capstone.zip")));
  assert(Object.keys(zip).length >= 30);
  for (const [entry, bytes] of Object.entries(zip)) {
    assert(entry.startsWith("crm-capstone/"), entry);
    const relative = entry.slice("crm-capstone/".length);
    assert(!/(?:^|\/)(?:bin|obj|data)(?:\/|$)|(^|\/)local\.settings\.json$|\.db(?:$|-)/i.test(relative), entry);
    const original = fs.readFileSync(path.join(root, "labs", "crm-capstone", relative));
    assert(Buffer.from(bytes).equals(original), relative);
    assert(original.equals(fs.readFileSync(path.join(output, relative))), relative);
  }
  const core = strFromU8(zip["crm-capstone/Core/IntegrationService.cs"]);
  assert(core.includes("TryReplaceAsync") && core.includes("LeaseUntil"));
  assert(core.includes("Request is null"));
  assert(core.includes("RetryPending"));
  const warehouse = strFromU8(zip["crm-capstone/Core/WarehouseServices.cs"]);
  assert(warehouse.includes("IdempotencyConflict"));
  const transport = strFromU8(zip["crm-capstone/Core/DataverseTransport.cs"]);
  assert(transport.includes("UntrustedDataverseLink"));
  assert(transport.includes("If-Match"));
  const local = strFromU8(zip["crm-capstone/LocalHost/Program.cs"]);
  assert(local.includes("listen.IsLoopback"));
  assert(local.includes("app.MapOpenApi()"));
  assert(local.includes("app.UseExceptionHandler()"));
  const sandbox = JSON.parse(strFromU8(zip["crm-capstone/Functions/local.settings.example.json"]));
  assert.equal(sandbox.Values.Lab__AllowWrites, "false");
  assert(sandbox.Values.Lab__SandboxConfirmation.startsWith("REPLACE_"));
});

test("Integrations advanced patterns compile from the bundle with cloud execution disabled by default", () => {
  const directory = path.join(root, "labs", "crm-capstone", "Patterns");
  const settings = JSON.parse(fs.readFileSync(path.join(directory, "local.settings.example.json"), "utf8"));
  assert(settings.Values.PatternLab__Confirmation.startsWith("REPLACE_"));
  const disabled = Object.entries(settings.Values).filter(([name]) => name.endsWith(".Disabled"));
  assert.equal(disabled.length, 5);
  assert(disabled.every(([, value]) => value === "true"));
  const program = fs.readFileSync(path.join(directory, "Program.cs"), "utf8");
  assert(program.indexOf('args is ["--self-test"]') < program.indexOf("FunctionsApplication.CreateBuilder"));
  assert(program.includes('"--read-training-stream", "--confirm-training"'));
  assert(program.includes('PatternLab:Store"] != "AzureTable"'));
  const orchestratorSource = fs.readFileSync(path.join(directory, "ReservationFunctions.cs"), "utf8");
  const orchestrator = orchestratorSource.slice(orchestratorSource.indexOf('[Function("TrainingReservationWorkflow")]'),
    orchestratorSource.indexOf('[Function("ReserveTrainingStock")]'));
  for (const required of [
    "context.CurrentUtcDateTime", "context.CreateTimer", "WaitForExternalEvent<TrainingReview>",
    'CallActivityAsync<ReservationResult>("ReleaseTrainingStock"', "timerCancellation.Cancel()", "CreateReplaySafeLogger",
  ]) assert(orchestrator.includes(required), required);
  for (const forbidden of ["DateTime.UtcNow", "Guid.NewGuid()", "HttpClient", "Task.Delay(", "GetSecretAsync"]) {
    assert(!orchestrator.includes(forbidden), forbidden);
  }
  const receipt = fs.readFileSync(path.join(directory, "GridReceiptFunction.cs"), "utf8");
  assert(receipt.includes("[EventGridTrigger] CloudEvent"));
  assert(receipt.includes("TrainingPatternService.EventSource"));
  const fixture = JSON.parse(fs.readFileSync(path.join(root, "labs", "crm-capstone",
    "Fixtures", "training-cloudevent.json"), "utf8"));
  assert.equal(fixture.specversion, "1.0");
  assert.equal(fixture.type, "Northstar.Training.OrderAccepted.v1");
  assert.equal(fixture.source, "/northstar/training-warehouse");
  assert(fixture.data.orderName.startsWith("TRAINING-"));
  const reader = fs.readFileSync(path.join(directory, "StreamCheckpointGate.cs"), "utf8");
  assert(reader.indexOf("await persist()") < reader.indexOf("await checkpoint()"));
  assert(reader.includes("_blocked.TryAdd(partition"));
  assert(reader.includes("failure.TrySetException"));
  assert(reader.includes("await processor.StopProcessingAsync"));
});

test("Integrations monitoring fixture matches the published KQL data and expected stale result", () => {
  const base = path.join(root, "labs", "crm-capstone");
  const fixture = JSON.parse(fs.readFileSync(path.join(base, "Fixtures", "synthetic-state-history.json"), "utf8"));
  const query = fs.readFileSync(path.join(base, "Monitoring", "synthetic-state-exercise.kql"), "utf8");
  const input = [...query.matchAll(/datetime\(([^)]+)\), dynamic\((\{[^\n]+\})\)/g)].map(([, time, json]) => {
    const data = JSON.parse(json);
    return { time, operation: data.BusinessOperationId, state: data.BusinessState, step: data.Step, attempt: data.Attempt };
  });
  assert.deepEqual(input, fixture.rows);
  assert(query.includes(`AsOf=datetime(${fixture.asOf})`));
  assert(query.includes(`ObservedAge > ${fixture.staleAfterMinutes}m`));
  const operations = new Map();
  for (const row of input.filter(({ step }) => ["OperationState", "ProcessingStarted"].includes(step))) {
    const existing = operations.get(row.operation);
    const time = Date.parse(row.time);
    if (!existing) operations.set(row.operation, { ...row, first: time, last: time });
    else {
      existing.first = Math.min(existing.first, time);
      if (time > existing.last) Object.assign(existing, row, { last: time });
    }
  }
  const stale = [...operations.values()].filter((row) =>
    ["Pending", "Processing", "RetryPending"].includes(row.state)
    && Date.parse(fixture.asOf) - row.first > fixture.staleAfterMinutes * 60_000);
  assert.deepEqual(stale.map(({ operation }) => operation), fixture.expectedStaleOperations);
  assert.equal((Date.parse(fixture.asOf) - stale[0].first) / 60_000, 50);
  const live = fs.readFileSync(path.join(base, "Monitoring", "trace-operation.kql"), "utf8");
  assert(live.includes("AppTraces") && live.includes("AppRequests") && live.includes("AppDependencies"));
  assert(live.includes("TraceId in (relatedTraceIds)"));
  assert(live.includes('Properties["BusinessOperationId"]'));
  const stateQuery = fs.readFileSync(path.join(base, "Monitoring", "stale-business-work.kql"), "utf8");
  assert(stateQuery.includes("arg_max(TimeGenerated, *)"));
  assert(stateQuery.includes("FirstObserved=min(TimeGenerated)"));
  assert(stateQuery.includes("ago(24h)"));
  const documentation = fs.readFileSync(path.join(root, "content", "learning", "dynamics-365-integrations",
    "topics", "monitoring-and-support", "queries-alerts-and-runbook.md"), "utf8");
  assert(documentation.includes("do not run the Kusto engine"));
});

test("Integrations component screenshots preserve the documented originals and correctly placed visible labels", () => {
  const base = path.join(root, "content", "learning", "dynamics-365-integrations");
  const provenance = JSON.parse(fs.readFileSync(path.join(base, "images", "azure-component-screenshot-sources.json"), "utf8"));
  assert.equal(provenance.retrieved, "2026-12-18");
  assert.equal(provenance.screenshots.length, 6);
  const sources = new Map(provenance.screenshots.map((image) => [image.file, image]));
  const used = new Set();
  for (const parent of ["service-bus", "logic-apps", "api-management"]) {
    const directory = path.join(base, "topics", parent);
    for (const name of fs.readdirSync(directory).filter((file) => file.endsWith(".md"))) {
      const source = fs.readFileSync(path.join(directory, name), "utf8");
      for (const [, body] of source.matchAll(/```screenshot-callouts\r?\n([\s\S]*?)```/g)) {
        const data = YAML.parse(body);
        const filename = path.basename(data.image);
        const metadata = sources.get(filename);
        assert(metadata, filename);
        assert.equal(data.labelsExpanded, true);
        assert.equal(data.learnSource, metadata.source);
        assert(new URL(metadata.source).hostname === "learn.microsoft.com");
        assert(new URL(metadata.originalImage).hostname === "learn.microsoft.com");
        const original = fs.readFileSync(path.resolve(directory, data.image));
        assert.equal(original.readUInt32BE(16), metadata.width);
        assert.equal(original.readUInt32BE(20), metadata.height);
        assert.equal(createHash("sha256").update(original).digest("hex"), metadata.sha256);
        const published = fs.readFileSync(path.join(root, "public", "content", "learning",
          "dynamics-365-integrations", "images", filename));
        assert(original.equals(published), filename);
        const callouts = renderScreenshotCallouts(data, original, name);
        assert(callouts.svg.includes("<image "));
        assert(!callouts.svg.includes("<script"));
        used.add(filename);
      }
    }
  }
  assert.deepEqual([...used].sort(), [...sources.keys()].sort());
  const scope = fs.readFileSync(path.join(base, "topics", "logic-apps", "scopes-retries-and-observability.md"), "utf8");
  assert(scope.includes("Delay, not fulfillment"));
  assert(scope.includes("do not implement real validation"));
});

test("Integrations Logic Apps examples preserve failed outcomes and distinguish host references from HTTP identity", () => {
  const base = path.join(root, "content", "learning", "dynamics-365-integrations", "topics", "logic-apps");
  const jsonBlocks = (file) => [...fs.readFileSync(path.join(base, file), "utf8")
    .matchAll(/```json\r?\n([\s\S]*?)```/g)].map(([, body]) => JSON.parse(body));
  const [exercise] = jsonBlocks("scopes-retries-and-observability.md");
  assert.equal(exercise.kind, "Stateful");
  assert.equal(exercise.definition.triggers.Training_request.type, "Request");
  const actions = exercise.definition.actions;
  assert.equal(actions.Try.actions.Parse_training_request.type, "ParseJson");
  assert.deepEqual(actions.Try.actions.Parse_training_request.inputs.schema.required, ["simulateFailure"]);
  assert.equal(actions.Try.actions.Parse_training_request.inputs.schema.properties.simulateFailure.type, "boolean");
  assert.equal(actions.Try.actions.Choose_training_case.actions.Simulate_failure.inputs.content, "not-json");
  assert.deepEqual(actions.Catch.runAfter, { Try: ["Failed", "TimedOut"] });
  assert.deepEqual(actions.Finally.runAfter.Catch, ["Succeeded", "Failed", "Skipped", "TimedOut"]);
  assert(actions.Evaluate_training_outcome.expression.includes("actions('Try')"));
  assert(actions.Evaluate_training_outcome.expression.includes("actions('Finally')"));
  assert.equal(actions.Evaluate_training_outcome.else.actions.Finish_training_failure.inputs.runStatus, "Failed");
  const allowed = new Set(["Scope", "ParseJson", "If", "Compose", "Terminate"]);
  const inspect = (siblings) => {
    for (const action of Object.values(siblings)) {
      assert(allowed.has(action.type), `The no-external-call exercise contains ${action.type}.`);
      for (const predecessor of Object.keys(action.runAfter ?? {})) {
        assert(Object.hasOwn(siblings, predecessor), predecessor);
      }
      if (action.actions) inspect(action.actions);
      if (action.else?.actions) inspect(action.else.actions);
    }
  };
  inspect(actions);
  const [http] = jsonBlocks("managed-identity-and-key-vault.md");
  assert.equal(http.Validate_training_order.inputs.authentication.type, "ManagedServiceIdentity");
  assert.equal(http.Validate_training_order.inputs.authentication.audience, "@appsetting('TrainingFunctionAudience')");
  assert.equal(http.Validate_training_order.inputs.headers["x-functions-key"], "@appsetting('TrainingFunctionKey')");
  assert.equal(http.Validate_training_order.inputs.retryPolicy.type, "none");
  assert.deepEqual(http.Validate_training_order.runtimeConfiguration.secureData.properties, ["inputs", "outputs"]);
});

test("Integrations APIM policy validates the caller before replacing credentials and keeps the Function key protected", () => {
  const base = path.join(root, "content", "learning", "dynamics-365-integrations", "topics", "api-management");
  const source = fs.readFileSync(path.join(base, "publish-and-secure-crm-api.md"), "utf8");
  const policy = /```xml\r?\n([\s\S]*?)```/.exec(source)?.[1];
  assert(policy);
  assert(policy.indexOf("<validate-azure-ad-token") < policy.indexOf("<authentication-managed-identity"));
  assert(policy.includes('failed-validation-httpcode="401"'));
  assert(policy.includes('<claim name="roles" match="any">'));
  assert(policy.includes('<set-header name="x-functions-key" exists-action="override">'));
  assert(policy.includes('ignore-error="false"'));
  assert(policy.includes('copy-unmatched-params="false"'));
  assert(!policy.includes("<retry") && !policy.includes("<return-response"));
  const names = new Set([...policy.matchAll(/\{\{([a-z-]+)\}\}/g)].map(([, name]) => name));
  assert.deepEqual([...names].sort(), [
    "tenant-id", "partner-client-id", "partner-api-audience", "function-base-url",
    "function-api-audience", "training-function-key",
  ].sort());
  const vault = fs.readFileSync(path.join(base, "named-values-and-key-vault.md"), "utf8");
  for (const term of ["four hours", "versionless", "workspaces", "Key Vault Secrets User", "system-assigned identity"]) {
    assert(vault.includes(term), term);
  }
});

test("Integrations diagram images have escaped labels, bounded geometry, and published SVGs", () => {
  const data = {
    id: "test-scenario", title: "<script>title</script>", caption: "Original test diagram",
    steps: [
      { label: "Function", detail: "Requests a resource token", via: "Calls the target" },
      { label: "Resource", detail: "Checks its own access rules" },
    ],
  };
  const figure = renderIntegrationDiagram(data, "test.md");
  assert.equal(figure.width, 480);
  assert(figure.height <= 970);
  assert(figure.svg.includes("&lt;script&gt;"));
  assert(!figure.svg.includes("<script>"));
  assert(figure.svg.includes('<desc id="test-scenario-description">'));
  assert.throws(() => renderIntegrationDiagram({ ...data, steps: [] }, "test.md"), /two to five/);
  assert.throws(() => renderIntegrationDiagram({ ...data, steps: [
    { ...data.steps[0], label: "A label that is far too long for the picture" }, data.steps[1],
  ] }, "test.md"), /labels up to 24/);
  assert.throws(() => renderIntegrationDiagram({ ...data, steps: [
    data.steps[0], { ...data.steps[1], via: "Unexpected final arrow" },
  ] }, "test.md"), /no connector after/);
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  for (const chapter of course.parts.flatMap(({ chapters }) => chapters)) {
    for (const page of [chapter, ...(chapter.topics ?? [])].map(record)) {
      if (!page.html.includes('class="integration-diagram"')) continue;
      assert(page.html.includes("Original scenario illustration, not a portal screenshot."));
      for (const [, relative] of page.html.matchAll(/src="\.\/content\/([^"]+\/integration-[^"]+\.svg)"/g)) {
        const svg = fs.readFileSync(path.join(root, "public", "content", relative), "utf8");
        const height = Number(/height="(\d+)"/.exec(svg)[1]);
        assert(height <= 970);
        assert(svg.includes('font-size="26"'));
        assert(!svg.includes("<foreignObject"));
      }
    }
  }
});

test("Integrations downloadable C# training files match their source and expose no success-shaped warehouse result", () => {
  const source = path.join(root, "labs", "crm-functions");
  const published = path.join(root, "public", "content", "labs", "crm-functions");
  const files = [
    "CrmIntegrationTraining.csproj", "Program.cs", "OrderValidator.cs", "TrainingSettings.cs",
    "Responses.cs", "ValidateOrderFunction.cs", "QueueValidationFunction.cs",
    "DataverseIdentityFunction.cs", "KeyVaultAccessFunction.cs", "SampleChecks.cs",
    "TrainingQueueSender.cs",
    "host.json", "local.settings.example.json",
  ];
  for (const file of files) assert.equal(fs.readFileSync(path.join(published, file), "utf8"),
    fs.readFileSync(path.join(source, file), "utf8"), file);
  const http = fs.readFileSync(path.join(source, "ValidateOrderFunction.cs"), "utf8");
  assert(http.includes('outcome = "ValidatedOnly"'));
  assert(http.includes("warehouseCalled = false"));
  const vault = fs.readFileSync(path.join(source, "KeyVaultAccessFunction.cs"), "utf8");
  assert(vault.includes("secretValueReturned = false"));
  assert(!vault.includes(".Value"));
  const settings = JSON.parse(fs.readFileSync(path.join(source, "local.settings.example.json"), "utf8"));
  assert.equal(settings.Values.DOTNET_ENVIRONMENT, "Development");
  assert.equal(settings.Values.TrainingQueue, "training-orders");
  assert(settings.Values.TrainingBus__fullyQualifiedNamespace.startsWith("REPLACE_WITH_"));
  const program = fs.readFileSync(path.join(source, "Program.cs"), "utf8");
  assert(program.includes('"--send-training-message", var namespaceHost, var operationId, "--confirm-training"'));
  const sender = fs.readFileSync(path.join(source, "TrainingQueueSender.cs"), "utf8");
  assert(sender.includes('QueueName = "training-orders"'));
  assert(sender.includes("MessageId = operationId"));
  assert(sender.includes("await sender.SendMessageAsync"));
  assert(sender.includes('@"\\ATRAINING-'));
});

test("Integrations original foundation illustrations are accessible, local, and copied unchanged", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  const lessons = course.parts[0].chapters;
  const assets = [
    ["integration-map", "product-integration-map.svg"],
    ["integration-map", "northstar-order-route.svg"],
    ["choose-an-approach", "integration-decision-tree.svg"],
    ["data-contracts", "order-contract-labels.svg"],
  ];
  for (const [slug, filename] of assets) {
    const sourcePath = path.join(root, "content", "learning", course.slug, "images", filename);
    const publishedPath = path.join(root, "public", "content", "learning", course.slug, "images", filename);
    const svg = fs.readFileSync(sourcePath, "utf8");
    const page = record(lessons.find((lesson) => lesson.slug === slug));
    const dimensions = /width="(\d+)" height="(\d+)" viewBox="0 0 (\d+) (\d+)"/.exec(svg);
    assert(dimensions, filename);
    assert.equal(Number(dimensions[1]), 480);
    assert(Number(dimensions[2]) <= 970, "Keep labels readable within the image viewer's mobile height limit.");
    assert.equal(dimensions[1], dimensions[3]);
    assert.equal(dimensions[2], dimensions[4]);
    assert(svg.includes('role="img" aria-labelledby="'));
    const labelledBy = /aria-labelledby="([^"]+)"/.exec(svg)[1].split(" ");
    for (const id of labelledBy) assert(svg.includes(`id="${id}"`), `${filename}: ${id}`);
    assert.match(svg, /<title[^>]*>[^<]+<\/title>/);
    assert.match(svg, /<desc[^>]*>[^<]+<\/desc>/);
    for (const [, size] of svg.matchAll(/font-size="(\d+)"/g)) assert(Number(size) >= 26, filename);
    assert(!/<script|<foreignObject|\son[a-z]+=|(?:href|src)="https?:/i.test(svg), filename);
    assert(page.html.includes(`./content/learning/${course.slug}/images/${filename}`), filename);
    const image = [...page.html.matchAll(/<img [^>]+>/g)].find(([tag]) => tag.includes(filename))?.[0];
    assert(image && /alt="[^"]{40,}"/.test(image), `${filename}: descriptive alternative text`);
    assert.equal(createHash("sha256").update(fs.readFileSync(publishedPath)).digest("hex"),
      createHash("sha256").update(fs.readFileSync(sourcePath)).digest("hex"), filename);
  }
});

test("Integrations keeps practical lab choices and links platform details to Microsoft Learn", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  const pages = new Map(course.parts.flatMap(({ chapters }) => chapters).flatMap((chapter) =>
    [chapter, ...(chapter.topics ?? [])]).map((page) => [page.route.slice(course.route.length + 1), record(page)]));
  const coverage = {
    "azure-functions/triggers-bindings-hosting": ["HTTP", "Service Bus", "Timer", "Flex Consumption",
      "Premium", "Linux", ".NET 10"],
    "azure-functions/deployment-and-operations": ["Application Insights", "NativeBus", "DispatchBus",
      "Lab__DataverseUrl", "Contributor"],
    "azure-functions/build-http-function": ["isolated", "HTTP trigger", "Function authorization",
      "emulator", "ValidatedOnly"],
    "azure-functions/build-queue-function": ["maxConcurrentCalls=1", "prefetchCount=0",
      "globally serial", "functionTimeout"],
    "azure-functions/crm-integration-options": ["CaptureCrmContext", "WebhookKey", "x-functions-key",
      "both ingress choices"],
    "service-bus/namespace-queues-and-topics": ["Basic", "Standard", "Premium", "Sessions", "Duplicate detection",
      "30 minutes", "Max delivery count", "Lock duration", "Auto-delete on idle"],
    "service-bus/identity-and-dataverse-delivery": ["managed identity", "Receiver", "Sender",
      "TrainingBus__fullyQualifiedNamespace", "Key Vault", "Peek"],
    "azure-service-endpoints": ["Designation Type", "JSON", ".NET Binary", "SASKey", "192 KB",
      "CaptureNativeCrmMessage"],
    "webhooks/execution-context-walkthrough": ["PostOperation", "Asynchronous", "PreImage", "PostImage",
      "Filtering attribute", "salesorder", "TRAINING-"],
    "security-and-networking/key-vault-access": ["within 24 hours", "SecretClient",
      "Secrets User", "UnresolvedSecretReference"],
    "end-to-end-order/azure-capstone-setup": ["Safety switches and sample limits", "Lab__AllowWrites=false",
      "Two-minute operation lease", "Five business attempts", "100-record", "unused"],
  };
  for (const [route, terms] of Object.entries(coverage)) {
    const page = pages.get(route);
    assert(page, route);
    assert(page.html.includes("<strong>More detail:</strong>"), route);
    assert.match(page.html, /href="https:\/\/learn\.microsoft\.com\//, route);
    for (const term of terms) assert(page.html.toLowerCase().includes(term.toLowerCase()), `${route}: ${term}`);
  }
  const hosting = pages.get("azure-functions/triggers-bindings-hosting").html;
  assert(hosting.includes("https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale"));
  assert(hosting.includes("https://learn.microsoft.com/en-us/azure/azure-functions/flex-consumption-plan"));
  assert(course.introductionHtml.includes("Keep the first setup simple"));
  assert(course.introductionHtml.includes("short reason"));
});

test("Integrations keeps the main Azure setup guides within concise prose budgets", () => {
  const base = path.join(root, "content", "learning", "dynamics-365-integrations", "topics");
  const budgets = [
    ["azure-functions", "triggers-bindings-hosting.md", 600],
    ["azure-functions", "deployment-and-operations.md", 800],
    ["service-bus", "namespace-queues-and-topics.md", 800],
  ];
  for (const [directory, filename, limit] of budgets) {
    const body = matter(fs.readFileSync(path.join(base, directory, filename), "utf8")).content;
    const prose = body.replace(/```[\s\S]*?```/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
    const words = (prose.match(/[A-Za-z0-9_]+(?:['-][A-Za-z0-9_]+)*/g) ?? []).length;
    assert(words <= limit, `${filename}: ${words} prose words exceeds ${limit}; link detailed platform guidance instead.`);
  }
});

test("Integrations brief setup preserves actual host values, guards and bounded capstone policies", () => {
  const base = path.join(root, "content", "learning", "dynamics-365-integrations", "topics");
  const queueGuide = fs.readFileSync(path.join(base, "azure-functions", "build-queue-function.md"), "utf8");
  for (const directory of [path.join(root, "labs", "crm-functions"),
    path.join(root, "labs", "crm-capstone", "Functions")]) {
    const host = JSON.parse(fs.readFileSync(path.join(directory, "host.json"), "utf8"));
    assert.equal(host.extensions.serviceBus.maxConcurrentCalls, 1);
    assert.equal(host.extensions.serviceBus.prefetchCount, 0);
    assert.equal(host.logging.logLevel.default, "Information");
    assert(!Object.hasOwn(host, "functionTimeout"));
    assert.notEqual(host.concurrency?.dynamicConcurrencyEnabled, true);
  }
  assert(queueGuide.includes("maxConcurrentCalls=1") && queueGuide.includes("prefetchCount=0"));
  assert(queueGuide.includes("inherits the plan default"));
  const validation = fs.readFileSync(path.join(root, "labs", "crm-functions", "QueueValidationFunction.cs"), "utf8");
  assert(validation.includes("AutoCompleteMessages = false"));
  assert(queueGuide.includes("AutoCompleteMessages = false"));
  const lab = path.join(root, "labs", "crm-capstone");
  const settings = JSON.parse(fs.readFileSync(path.join(lab, "Functions", "local.settings.example.json"), "utf8")).Values;
  assert.equal(settings.Lab__AllowWrites, "false");
  assert.equal(settings.Lab__Mode, "Sandbox");
  assert(settings.Lab__SandboxConfirmation.startsWith("REPLACE"));
  const capstone = fs.readFileSync(path.join(base, "end-to-end-order", "azure-capstone-setup.md"), "utf8");
  const program = fs.readFileSync(path.join(lab, "Functions", "Program.cs"), "utf8");
  assert(program.includes("settings.ConfirmSandbox(writes: true)"));
  assert.equal((program.match(/TimeSpan\.FromSeconds\(15\)/g) ?? []).length, 2);
  assert(capstone.includes("15-second dependency HTTP timeouts"));
  assert(capstone.includes("false intentionally refuses startup"));
  const engine = fs.readFileSync(path.join(lab, "Core", "IntegrationService.cs"), "utf8");
  assert(engine.includes("now.AddMinutes(2)"));
  assert(engine.includes("Attempts >= 5"));
  assert(capstone.includes("Two-minute operation lease") && capstone.includes("Five business attempts"));
  const transport = fs.readFileSync(path.join(lab, "Core", "DataverseTransport.cs"), "utf8");
  const rules = fs.readFileSync(path.join(lab, "Core", "LabSettings.cs"), "utf8");
  assert(transport.includes("rows.Count > 100"));
  assert(rules.includes("order.Lines.Count is < 1 or > 5"));
  assert(capstone.includes("100-record") && capstone.includes("at most five order lines"));
  for (const [name, filename] of [["CaptureNativeCrmMessage", "QueueFunctions.cs"],
    ["CaptureCrmContext", "HttpFunctions.cs"]]) {
    const code = fs.readFileSync(path.join(lab, "Functions", filename), "utf8");
    assert(code.includes(`[Function("${name}")]`), name);
    assert(capstone.includes(`AzureWebJobs.${name}.Disabled=true`), name);
  }
  assert(capstone.includes("not an authorization boundary"));
  const vault = fs.readFileSync(path.join(base, "security-and-networking", "key-vault-access.md"), "utf8");
  assert(rules.includes('"UnresolvedSecretReference"'));
  assert(vault.includes("UnresolvedSecretReference"));
});

test("Integrations portal-style illustrations use capstone contracts without pretending to be live captures", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  const pages = new Map(course.parts.flatMap(({ chapters }) => chapters).flatMap((chapter) =>
    [chapter, ...(chapter.topics ?? [])]).map((page) => [page.route.slice(course.route.length + 1), record(page)]));
  const base = path.join(root, "content", "learning", course.slug, "images");
  const assets = new Map([
    ["training-crm-source.svg", ["webhooks"]],
    ["training-servicebus-queue.svg", ["service-bus", "service-bus/namespace-queues-and-topics"]],
    ["training-servicebus-policy.svg", ["azure-service-endpoints", "service-bus/identity-and-dataverse-delivery"]],
    ["training-servicebus-peek.svg", ["service-bus/identity-and-dataverse-delivery"]],
    ["training-function-http.svg", ["azure-functions/crm-integration-options", "end-to-end-order/azure-capstone-setup"]],
    ["training-function-bindings.svg", ["azure-functions", "azure-functions/deployment-and-operations",
      "end-to-end-order/azure-capstone-setup"]],
    ["training-function-identity.svg", ["azure-functions/deployment-and-operations"]],
    ["training-operation-trace.svg", ["monitoring-and-support/trace-an-operation"]],
  ]);
  const sources = new Map();
  for (const [filename, destinations] of assets) {
    const bytes = fs.readFileSync(path.join(base, filename));
    const svg = bytes.toString("utf8");
    sources.set(filename, svg);
    const dimensions = /width="(\d+)" height="(\d+)" viewBox="0 0 (\d+) (\d+)"/.exec(svg);
    assert(dimensions, filename);
    assert.equal(Number(dimensions[1]), 960);
    assert(Number(dimensions[2]) <= 1400);
    assert.equal(dimensions[1], dimensions[3]);
    assert.equal(dimensions[2], dimensions[4]);
    assert(svg.includes('role="img" aria-labelledby="title desc"'), filename);
    assert.match(svg, /<title id="title">[^<]{30,}<\/title>/);
    assert.match(svg, /<desc id="desc">[^<]{80,}<\/desc>/);
    assert.match(svg, /<text[^>]*>TRAINING ILLUSTRATION<\/text>/);
    assert.match(svg, /Not a live (?:CRM form|portal screenshot)/);
    assert(!/<script|<foreignObject|\son[a-z]+=|(?:href|src)="https?:/i.test(svg), filename);
    assert(bytes.equals(fs.readFileSync(path.join(root, "public", "content", "learning",
      course.slug, "images", filename))), filename);
    for (const destination of destinations) {
      const page = pages.get(destination);
      assert(page, destination);
      const image = [...page.html.matchAll(/<img [^>]+>/g)].find(([tag]) => tag.includes(filename))?.[0];
      assert(image && /alt="[^"]{40,}"/.test(image), `${destination}: ${filename}`);
      assert.match(page.html, /not a live|not a deployed Function/i);
    }
  }
  const lab = path.join(root, "labs", "crm-capstone");
  const settings = JSON.parse(fs.readFileSync(path.join(lab, "Functions", "local.settings.example.json"), "utf8")).Values;
  const bindings = sources.get("training-function-bindings.svg");
  for (const key of ["NativeContextQueue", "NativeBus__fullyQualifiedNamespace", "DispatchQueue",
    "DispatchBus__fullyQualifiedNamespace", "Lab__DispatchNamespace", "Lab__DispatchQueue"]) {
    assert(Object.hasOwn(settings, key), key);
    assert(bindings.includes(key), key);
  }
  assert.equal(settings.DispatchQueue, settings.Lab__DispatchQueue);
  assert(bindings.includes(settings.NativeContextQueue));
  assert(bindings.includes(settings.DispatchQueue));
  const functions = fs.readFileSync(path.join(lab, "Functions", "QueueFunctions.cs"), "utf8");
  for (const name of ["CaptureNativeCrmMessage", "ProcessCrmOperation", "ReconcilePendingCrmOrders"]) {
    assert(functions.includes(`[Function("${name}")]`), name);
    assert(bindings.includes(name), name);
  }
  const http = fs.readFileSync(path.join(lab, "Functions", "HttpFunctions.cs"), "utf8");
  assert(http.includes('[Function("CaptureCrmContext")]'));
  assert(http.includes('Route = "capstone/context"'));
  assert(sources.get("training-function-http.svg").includes("POST /api/capstone/context"));
  const fixture = JSON.parse(fs.readFileSync(path.join(lab, "Fixtures", "salesorder-update.json"), "utf8"));
  const peek = sources.get("training-servicebus-peek.svg");
  const code = /<g id="native-context-excerpt"[^>]*>([\s\S]*?)<\/g>/.exec(peek);
  assert(code);
  const excerpt = JSON.parse([...code[1].matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(([, text]) => text).join("\n"));
  for (const key of ["MessageName", "PrimaryEntityName", "Stage", "Mode"]) assert.equal(excerpt[key], fixture[key]);
  assert.deepEqual(excerpt.InputParameters[0].value.Attributes, fixture.InputParameters[0].value.Attributes);
  assert(!Object.hasOwn(excerpt, "PreEntityImages"), "The figure must state that this is an excerpt.");
  assert(peek.includes("Not a complete receiver request"));
  const operation = fixture.InputParameters[0].value.Attributes[0].value;
  assert(sources.get("training-crm-source.svg").includes(operation));
  assert(sources.get("training-operation-trace.svg").includes(operation));
  assert(sources.get("training-servicebus-policy.svg").includes("EntityPath=crm-capstone-context"));
  assert(sources.get("training-function-identity.svg").includes("Azure Service Bus Data Receiver"));
  assert(course.introductionHtml.includes("Eight original portal-style training illustrations"));
});

test("Integrations reuses unchanged PRT screens with explicit capstone-specific field guidance", () => {
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  const pages = course.parts.flatMap(({ chapters }) => chapters).flatMap((chapter) => [chapter, ...(chapter.topics ?? [])]);
  const expected = [
    ["prt-endpoint-registration.png", "azure-service-endpoints", "crm-capstone-context"],
    ["prt-webhook-menu.png", "azure-functions/crm-integration-options", "Register New Azure Function"],
    ["prt-step-dialog.png", "webhooks/execution-context-walkthrough", "salesorder"],
    ["prt-image-dialog.png", "webhooks/execution-context-walkthrough", "one shared alias"],
  ];
  for (const [filename, destination, guidance] of expected) {
    const metadata = pages.find(({ route }) => route === `${course.route}/${destination}`);
    assert(metadata, destination);
    const html = record(metadata).html;
    const figure = [...html.matchAll(/<figure class="screenshot-callouts">[\s\S]*?<\/figure>/g)]
      .find(([block]) => block.includes(`/plugin-registration-tool/images/${filename}`))?.[0];
    assert(figure, filename);
    assert(figure.includes("Unchanged Microsoft Learn"), filename);
    assert(figure.includes("Microsoft Learn source") && figure.includes("Original screenshot"), filename);
    assert(html.includes(guidance), `${destination}: ${guidance}`);
    const original = fs.readFileSync(path.join(root, "content", "learning", "plugin-registration-tool", "images", filename));
    assert(original.equals(fs.readFileSync(path.join(root, "public", "content", "learning",
      "plugin-registration-tool", "images", filename))), filename);
    const image = /<img[^>]+src="([^"]+\.svg)"/.exec(figure);
    assert(image, filename);
    const svg = fs.readFileSync(path.join(root, "public", ...image[1].slice(2).split("/")), "utf8");
    assert(svg.includes(`data:image/png;base64,${original.toString("base64")}`), filename);
  }
  const payload = record(pages.find(({ route }) =>
    route === `${course.route}/webhooks/execution-context-walkthrough`)).html;
  assert(payload.includes('#/learn/plugin-registration-tool/register-a-step'));
  assert(payload.includes('#/learn/plugin-registration-tool/register-an-image'));
  assert(payload.includes("PreImage") && payload.includes("PostImage"));
  assert(course.introductionHtml.includes("Four existing Microsoft Learn PRT screenshots"));
});

test("Integrations pattern and decision paths stay numbered, expanded, and fully explained", () => {
  const sourceFor = (filename) => matter(fs.readFileSync(path.join(root, "content", "learning",
    "dynamics-365-integrations", "chapters", filename), "utf8")).content;
  const patterns = sourceFor("02-integration-patterns.md");
  const decisions = sourceFor("03-choose-an-approach.md");
  const blocks = (source) => [...source.matchAll(/```flow-explorer\r?\n([\s\S]*?)```/g)].map(([, body]) => YAML.parse(body));
  const patternCases = blocks(patterns).flatMap(({ cases }) => cases);
  assert.deepEqual(patternCases.map(({ label }) => label.split(" - ")[0]), [
    "Request-response", "Queue", "Event", "Batch", "Synchronization", "Virtualization", "Analytics",
  ]);
  assert.equal(blocks(decisions).flatMap(({ cases }) => cases).length, 3);
  for (const block of [...blocks(patterns), ...blocks(decisions)]) {
    assert.equal(block.expanded, true);
    for (const item of block.cases) {
      assert.equal(item.steps.length, 3);
      item.steps.forEach((step, i) => {
        assert.deepEqual(Object.keys(step).sort(), ["detail", "label"], "Quote commas inside YAML flow mappings.");
        assert(step.label.startsWith(`${i + 1}. `));
      });
      assert(item.outcome.length > 40);
    }
  }
  const course = index.guides.find(({ slug }) => slug === "dynamics-365-integrations");
  assert(course);
  for (const lesson of course.parts[0].chapters) {
    const html = record(lesson).html;
    const questions = (html.match(/<strong>Question:<\/strong>/g) ?? []).length;
    assert(questions >= 3, lesson.slug);
    assert.equal(questions, (html.match(/<strong>Answer:<\/strong>/g) ?? []).length, lesson.slug);
  }
  assert(patterns.includes("When to use and when to avoid"));
  assert(decisions.includes("one requirement at a time"));
  assert(decisions.includes("Pattern first, product second."));
});

test("Integrations annotated order is valid JSON and separates operation, correlation, types, and outcomes", () => {
  const source = fs.readFileSync(path.join(root, "content", "learning", "dynamics-365-integrations",
    "chapters", "04-data-contracts.md"), "utf8");
  const example = /```json\r?\n([\s\S]*?)```/.exec(source);
  assert(example);
  assert.deepEqual(JSON.parse(example[1]), {
    schemaVersion: "1.0",
    operationId: "SUB-NS1001-01",
    correlationId: "TRACE-NS1001",
    orderNumber: "NS-1001",
    customerNumber: "C-104",
    requestedAt: "2026-12-18T09:00:00Z",
    lines: [{ productNumber: "LAP-14", quantity: 2, unitPrice: "850.00", currency: "GBP" }],
  });
  const labels = fs.readFileSync(path.join(root, "content", "learning", "dynamics-365-integrations",
    "images", "order-contract-labels.svg"), "utf8");
  for (const value of ["1.0", "NS-1001", "C-104", "SUB-NS1001-01", "TRACE-NS1001", "850.00", "GBP", "2026-12-18T09:00:00Z"]) {
    assert(labels.includes(value), value);
  }
  for (let i = 1; i <= 6; i += 1) assert(source.includes(`**${i}. `), `Missing annotation ${i}`);
  assert(source.includes("not a Dataverse table schema"));
  assert(source.includes("SUB-NS1001-02"));
  assert(source.includes("does not itself implement deduplication"));
  assert(source.includes("Unconfirmed"));
});

test("Dynamics starts with an overview and groups 30 separate part pages into four stages", () => {
  assert.equal(guide.presentation, "roadmap");
  assert.equal(guide.route, "#/learn/dynamics-365-crm");
  assert.equal(guide.chapterCount, 30);
  assert.deepEqual(guide.parts.map((part) => part.chapters.length), [7, 8, 8, 7]);
  assert.equal(new Set(chapters.map((chapter) => chapter.route)).size, 30);
  assert(!guide.introductionHtml.includes("Q01 answer:"));
  assert(!guide.introductionHtml.includes("step-1-understand-what-crm-means"));
});

test("Dynamics renumbers every lesson, outline, and diagram box while retaining old bookmarks", () => {
  const mainDiagram = guide.introductionHtml.split("</pre>")[0];
  const diagramLabels = [...mainDiagram.matchAll(/\b\w+\["(\d{2}) - /g)].map(([, number]) => Number(number));
  const outlineHeadings = guide.headings.filter(({ level, text }) => level === 3 && /^\d{2} - /.test(text));
  const expectedNumbers = Array.from({ length: 30 }, (_, i) => i + 1);
  assert.deepEqual(diagramLabels, expectedNumbers);
  assert.deepEqual(outlineHeadings.map(({ text }) => parseInt(text, 10)), expectedNumbers);
  assert.deepEqual(chapters.map(({ order }) => order), expectedNumbers);
  for (const [i, chapter] of chapters.entries()) {
    const heading = outlineHeadings[i];
    assert.equal(chapter.title, heading.text);
    assert.equal(record(chapter).position, i + 1);
    assert.equal(guide.anchorRoutes[heading.id], chapter.route);
    if (i >= 15 && chapter.slug !== "custom-workflow-activities") {
      const oldNumber = chapter.order - (chapter.order <= 18 ? 1 : 2);
      assert.equal(guide.anchorRoutes[`${oldNumber}-${chapter.slug}`], chapter.route);
      assert.equal(guide.anchorRoutes[`start-here-${oldNumber}`], `${chapter.route}#start-here`);
    }
  }
  assert.match(mainDiagram, /Q --&gt; CW/);
  assert.match(mainDiagram, /J --&gt; CWA --&gt; R/);
});

test("Dynamics places classic workflows in Stage 2 and custom activities just after plug-ins", () => {
  const classic = chapterFor("classic-workflows");
  const activity = chapterFor("custom-workflow-activities");
  const plugins = chapterFor("plug-ins-and-server-side-logic");
  assert.equal(classic.partKey, "stage-2");
  assert.equal(classic.order, 15);
  assert.equal(activity.partKey, "stage-3");
  assert.equal(activity.order, 19);
  assert.equal(record(plugins.topics.at(-1)).next.route, activity.route);
  assert.equal(record(activity.topics.at(-1)).next.route, chapterFor("custom-apis-and-business-operations").route);
  const classicPage = record(classic);
  assert(classicPage.html.includes("As an on-demand process") && classicPage.html.includes("System Job"));
  const activityPage = record(activity);
  const buildTopic = activity.topics.find(({ slug }) => slug === "build-the-activity");
  assert(record(buildTopic).html.includes("BuildFollowUpNote : CodeActivity"));
  assert(activityPage.html.includes("Do <strong>not</strong> create a Create or Update message step."));
  assert(classicPage.html.includes(`href="${activity.route}"`));
  assert(activityPage.html.includes(`href="${classic.route}"`));
});

test("course metadata and each lesson retain the same real, unique heading destinations", () => {
  for (const chapter of chapters) {
    const page = record(chapter);
    assert.deepEqual(chapter.headings, page.headings);
    assert.equal(new Set(page.headings.map((heading) => heading.id)).size, page.headings.length);
    const steps = page.headings.filter((heading) => /^Step [1-8] - /.test(heading.text));
    if (["types-of-apps", "accounts-and-environments", "what-is-dataverse", "data-components", "application-components", "client-side-customization", "plug-ins-and-server-side-logic"].includes(chapter.slug)) assert.equal(steps.length, 0);
    else assert.deepEqual(steps.map((heading) => Number(heading.text.match(/^Step (\d)/)[1])), [1, 2, 3, 4, 5, 6, 7, 8]);
    for (const heading of page.headings) assert(page.html.includes(`id="${heading.id}"`));
  }
});

test("every legacy part/section destination resolves to an existing lesson and heading", () => {
  const pages = new Map(chapters.flatMap((chapter) => [chapter, ...(chapter.topics ?? [])]).map((chapter) => [chapter.route, record(chapter)]));
  for (const destination of Object.values(guide.anchorRoutes)) {
    const split = destination.indexOf("#", 1);
    const route = split < 0 ? destination : destination.slice(0, split);
    const page = pages.get(route);
    assert(page, destination);
    if (split >= 0) assert(page.headings.some((heading) => heading.id === decodeURIComponent(destination.slice(split + 1))), destination);
  }
  assert.equal(guide.anchorRoutes["01-what-is-crm"], chapters[0].route);
  assert.equal(guide.anchorRoutes["step-1-understand-what-crm-means"], `${chapters[0].route}#step-1-understand-what-crm-means`);
});

test("configured historical numbering aliases continue to the correct part pages", () => {
  const config = YAML.parse(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "guide.yml"), "utf8"));
  for (const [alias, target] of Object.entries(config.anchorAliases)) {
    if (guide.anchorRoutes[target]) assert.equal(guide.anchorRoutes[alias], guide.anchorRoutes[target]);
    else assert(guide.introductionHtml.includes(`id="${alias}"`));
  }
});

test("current optional/checkpoint headings are not shadowed by migrated lesson bookmarks", () => {
  for (const heading of guide.headings) {
    if (heading.level === 3 && /^\d{2}\s*-\s+/.test(heading.text)) continue;
    assert.equal(guide.anchorRoutes[heading.id], undefined, heading.id);
  }
});

test("Part 01 retains its complete example, guided practice, answers and next-part link", () => {
  const page = record(chapters[0]);
  assert(page.html.includes("Northstar Device Services"));
  assert(page.html.includes("Casey spoke with Alex Taylor at Contoso Ltd about SR-001."));
  assert.equal((page.html.match(/<strong>Try it:<\/strong>/g) ?? []).length, 7);
  assert.equal((page.html.match(/<strong>Q0[1-8] answer:<\/strong>/g) ?? []).length, 8);
  assert(page.html.includes(`href="${chapters[1].route}"`));
});

test("the first CRM topic stays short and uses an accessible original-data illustration", () => {
  const filename = path.join(root, "content", "learning", guide.slug, "chapters", "01-what-is-crm.md");
  const lesson = matter(fs.readFileSync(filename, "utf8")).content;
  const topic = lesson.slice(lesson.indexOf("## Step 1 - "), lesson.indexOf("## Step 2 - "));
  const prose = topic.replace(/```[\s\S]*?```/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  const words = prose.replace(/[^a-zA-Z0-9'-]+/g, " ").trim().split(/\s+/).length;
  assert(words <= 180, "Keep this introductory explanation brief.");
  assert(topic.includes("CRM means Customer Relationship Management"));
  assert(topic.includes("Day 2 at 11:00"));
  assert.equal((topic.match(/```mermaid\n/g) ?? []).length, 1);
  assert.match(topic, /!\[Fictional CRM note: [^\]]+\]\(\.\.\/images\/crm-shared-memory\.svg\)/);
  const sourceImage = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", "crm-shared-memory.svg"), "utf8");
  const copiedImage = fs.readFileSync(path.join(root, "public", "content", "learning", guide.slug, "images", "crm-shared-memory.svg"), "utf8");
  assert.equal(copiedImage, sourceImage);
  assert.match(sourceImage, /role="img" aria-labelledby="crm-picture-title crm-picture-description"/);
  assert(sourceImage.includes("<title") && sourceImage.includes("<desc"));
  assert(sourceImage.includes("10 laptops + setup help") && sourceImage.includes("Day 2, 11:00"));
  const page = record(chapters[0]);
  assert(page.html.includes('src="./content/learning/dynamics-365-crm/images/crm-shared-memory.svg"'));
  assert(page.html.includes('alt="Fictional CRM note:'));
});

test("Part 01 stays concise and its visual examples retain correct story data", () => {
  const filename = path.join(root, "content", "learning", guide.slug, "chapters", "01-what-is-crm.md");
  const lesson = matter(fs.readFileSync(filename, "utf8")).content;
  const prose = lesson.replace(/```[\s\S]*?```/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  const words = prose.replace(/[^a-zA-Z0-9'-]+/g, " ").trim().split(/\s+/).length;
  assert(words <= 1800, "Keep the beginner lesson short and example-led.");
  assert.equal((lesson.match(/```mermaid\n/g) ?? []).length, 5);
  assert.equal((lesson.match(/!\[/g) ?? []).length, 3);
  for (const name of ["crm-shared-memory.svg", "crm-people-and-work.svg", "crm-call-vs-request.svg"]) {
    const image = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", name), "utf8");
    const copied = fs.readFileSync(path.join(root, "public", "content", "learning", guide.slug, "images", name), "utf8");
    assert.equal(copied, image);
    assert(image.includes('role="img" aria-labelledby='));
    assert(image.includes("<title") && image.includes("<desc"));
    assert(record(chapters[0]).html.includes(`images/${name}"`));
  }
  const rows = lesson.split("\n").filter((line) => /^\| Day [1-5] - /.test(line));
  assert.equal(rows.length, 5);
  assert.deepEqual(rows.map((line) => line.split("|")[2].trim()), ["Morgan", "Morgan", "Morgan", "Jordan", "Casey"]);
  assert(lesson.includes("| Owner | Casey |"));
  assert(lesson.includes("| Business state | In progress |"));
  assert(lesson.includes("| Resolution | Not yet confirmed |"));
});

test("Part 02 is concise and reuses the supplied icons in self-contained visual examples", () => {
  const lesson = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "02-dynamics-365-and-power-platform.md"), "utf8")).content;
  const prose = lesson.replace(/```[\s\S]*?```/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  assert(prose.replace(/[^a-zA-Z0-9'-]+/g, " ").trim().split(/\s+/).length <= 1100);
  assert.equal((lesson.match(/```mermaid\n/g) ?? []).length, 5);
  assert.equal((lesson.match(/!\[/g) ?? []).length, 2);
  assert.equal(lesson.split("\n").filter((line) => /^\| [1-7] \|/.test(line)).length, 7);
  const embeddedCounts = [];
  const sourceNames = new Set();
  for (const name of ["part02-platform-map.svg", "part02-request-flow.svg"]) {
    const svg = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", name), "utf8");
    const copied = fs.readFileSync(path.join(root, "public", "content", "learning", guide.slug, "images", name), "utf8");
    assert.equal(copied, svg);
    assert(Buffer.byteLength(svg) < 256 * 1024);
    assert(svg.includes('role="img" aria-labelledby=') && svg.includes("<title") && svg.includes("<desc"));
    const embedded = [...svg.matchAll(/<image\b[^>]*data-source="([^"]+)"[^>]*data-source-sha256="([^"]+)"[^>]*href="data:image\/png;base64,([^"]+)"/g)];
    embeddedCounts.push(embedded.length);
    for (const [, originalName, expectedHash, base64] of embedded) {
      const original = fs.readFileSync(path.join(root, "content", "images-icons", originalName));
      assert.equal(createHash("sha256").update(original).digest("hex"), expectedHash);
      const png = Buffer.from(base64, "base64");
      assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
      assert.equal(png.readUInt32BE(16), 128);
      assert.equal(png.readUInt32BE(20), 128);
      sourceNames.add(originalName);
    }
    assert(record(chapters[1]).html.includes(`images/${name}"`));
  }
  assert.deepEqual(embeddedCounts, [6, 4]);
  assert.equal(sourceNames.size, 6);
  const story = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", "part02-request-flow.svg"), "utf8");
  assert(story.includes("Owner: Casey") && story.includes("State: In progress"));
  assert(story.includes("Reporting data") && story.includes("Separate access") && story.includes("is not a resolution."));
});

const explorerFixture = () => ({
  options: ["model-driven", "canvas", "power-pages"].map((id) => ({
    id, image: `${id}.svg`, alt: `Concept ${id}`, summary: `Short ${id} explanation`,
    source: "https://learn.microsoft.com/en-us/power-apps/powerapps-overview",
    width: 1200, height: 700,
  })),
});

test("the app comparison renders native labeled choices and escapes authored text", () => {
  const data = explorerFixture();
  data.options[1].alt = 'A "<concept>" & example';
  data.options[1].summary = "A <brief> explanation & no live app";
  const copied = [];
  const html = renderAppTypeExplorer(data, "fixture.md", (image) => {
    copied.push(image);
    return `./content/${image}`;
  });
  assert.deepEqual(copied, ["model-driven.svg", "canvas.svg", "power-pages.svg"]);
  assert.equal((html.match(/type="radio"/g) ?? []).length, 3);
  assert.equal((html.match(/name="app-type-choice"/g) ?? []).length, 3);
  assert.equal((html.match(/\schecked>/g) ?? []).length, 1);
  assert.equal((html.match(/\shidden="hidden">/g) ?? []).length, 2);
  assert(html.includes('aria-controls="experience-canvas-panel"'));
  assert(html.includes('for="experience-canvas"'));
  assert(html.includes('aria-labelledby="experience-canvas-label"'));
  assert(html.includes("A &quot;&lt;concept&gt;&quot; &amp; example"));
  assert(html.includes("A &lt;brief&gt; explanation &amp; no live app"));
  assert(html.includes('role="status" aria-live="polite"'));
  assert(html.includes("Used with permission from Microsoft."));
  assert(html.includes('href="https://creativecommons.org/licenses/by/4.0/"'));
  assert(html.includes('width="1200" height="700"'));
});

for (const [name, invalid] of [
  ["missing data", null],
  ["missing options", {}],
  ["too few options", { options: explorerFixture().options.slice(1) }],
  ["wrong order", { options: [...explorerFixture().options].reverse() }],
  ["duplicate type", { options: [explorerFixture().options[0], explorerFixture().options[0], explorerFixture().options[2]] }],
]) {
  test(`app comparison rejects ${name} instead of publishing a broken activity`, () => {
    assert.throws(() => renderAppTypeExplorer(invalid, "fixture.md", () => "unused"), /fixture\.md: app-types/);
  });
}
for (const field of ["image", "alt", "summary", "source"]) {
  test(`app comparison requires a meaningful ${field}`, () => {
    const invalid = explorerFixture();
    invalid.options[1][field] = " ";
    assert.throws(() => renderAppTypeExplorer(invalid, "fixture.md", () => "unused"), /must be a non-empty string/);
  });
}
for (const source of ["http://learn.microsoft.com/test", "https://example.com/test", "javascript:alert(1)", "https://user:password@learn.microsoft.com/test"]) {
  test(`app comparison rejects an unsuitable screenshot source: ${source.split(":")[0]}`, () => {
    const invalid = explorerFixture();
    invalid.options[1].source = source;
    assert.throws(() => renderAppTypeExplorer(invalid, "fixture.md", () => "unused"), /Microsoft Learn HTTPS page/);
  });
}
for (const [field, value] of [["width", 0], ["height", -1], ["width", 1.5], ["height", "700"]]) {
  test(`app comparison requires a positive integer ${field}`, () => {
    const invalid = explorerFixture();
    invalid.options[1][field] = value;
    assert.throws(() => renderAppTypeExplorer(invalid, "fixture.md", () => "unused"), /positive integer/);
  });
}
test("app comparison propagates image-resolution errors", () => {
  assert.throws(() => renderAppTypeExplorer(explorerFixture(), "fixture.md", () => { throw new Error("Missing image"); }), /Missing image/);
});

test("Part 03 publishes a concise interactive comparison with attributed, unmodified Microsoft Learn screenshots", () => {
  const lesson = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "03-types-of-apps.md"), "utf8")).content;
  assert.equal((lesson.match(/```mermaid\n/g) ?? []).length, 5);
  const block = lesson.match(/```app-types\n([\s\S]*?)\n```/);
  assert(block);
  const data = YAML.parse(block[1]);
  const prose = lesson.replace(/```[\s\S]*?```/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") + data.options.map((choice) => `${choice.alt} ${choice.summary}`).join(" ");
  assert(prose.replace(/[^a-zA-Z0-9'-]+/g, " ").trim().split(/\s+/).length <= 1200);
  const page = record(chapters[2]);
  const inputs = page.html.match(/<input\b[^>]*>/g) ?? [];
  const panels = (page.html.match(/<section\b[^>]*>/g) ?? []).filter((tag) => tag.includes('class="app-type-explorer__panel"'));
  assert.equal(inputs.length, 3);
  assert.equal(inputs.filter((tag) => /\schecked(?:[=\s>])/.test(tag)).length, 1);
  assert.equal(panels.length, 3);
  assert.equal(panels.filter((tag) => /\shidden(?:[=\s>])/.test(tag)).length, 2);
  assert(page.html.includes('aria-controls="experience-canvas-panel"'));
  assert(page.html.includes('for="experience-power-pages"'));
  assert(page.html.includes('aria-live="polite"'));
  const ids = [...page.html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  const credits = JSON.parse(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", "part03-mslearn-sources.json"), "utf8"));
  assert.equal(credits.length, 3);
  for (const credit of credits) {
    const bytes = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", credit.file));
    const copied = fs.readFileSync(path.join(root, "public", "content", "learning", guide.slug, "images", credit.file));
    assert.deepEqual(copied, bytes);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), credit.sha256);
    assert.equal(bytes.readUInt32BE(16), credit.width);
    assert.equal(bytes.readUInt32BE(20), credit.height);
    const choice = data.options.find((option) => option.id === credit.id);
    assert.equal(choice.source, credit.source);
    assert.equal(choice.width, credit.width);
    assert.equal(choice.height, credit.height);
    assert.equal(credit.license, "CC BY 4.0");
    assert(page.html.includes(`images/${credit.file}"`));
    assert(page.html.includes(`href="${credit.source}"`));
  }
  assert(page.html.includes("Used with permission from Microsoft."));
  assert(page.html.includes("Unmodified image."));
  assert(page.html.includes("Sample data/UI may differ"));
  assert(lesson.includes("https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview"));
});

test("Part 03 explains first, illustrates one story, then answers questions before its references", () => {
  const lesson = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "03-types-of-apps.md"), "utf8")).content;
  const page = record(chapters[2]);
  assert.deepEqual(page.headings.filter((heading) => heading.level === 2).map((heading) => heading.text), [
    "Start here",
    "Example - one customer request",
    "Questions and answers",
    "Official references for this part",
  ]);
  const explanationAt = lesson.indexOf("## Start here\n");
  const exampleAt = lesson.indexOf("## Example - one customer request\n");
  const questionsAt = lesson.indexOf("## Questions and answers\n");
  const referencesAt = lesson.indexOf("## Official references for this part\n");
  assert(explanationAt >= 0 && explanationAt < exampleAt && exampleAt < questionsAt && questionsAt < referencesAt);
  const explanation = lesson.slice(0, exampleAt);
  assert(!explanation.includes("```"), "Teach the basics before showing any diagram or UI example.");
  assert(explanation.includes("**System-led UI.**") && explanation.includes("**Custom UI.**") && explanation.includes("**A website.**"));
  assert(!/Casey|Alex|Contoso|SR-001/.test(explanation), "Keep the worked story out of the explanations.");
  assert(!lesson.includes("**Lesson path:**") && !lesson.includes("**Prerequisites:**"));
  assert(!/^#{2,4} Step \d/m.test(lesson));
  assert.equal((explanation.match(/^> \*\*UI control:\*\*/gm) ?? []).length, 3);
  assert(explanation.includes("A **form** shows one record. A **view** lists several records."));
  const example = lesson.slice(exampleAt, questionsAt);
  assert.equal((example.match(/```mermaid\n/g) ?? []).length, 5);
  assert.equal((example.match(/```app-types\n/g) ?? []).length, 1);
  for (const name of ["Alex", "Contoso", "Northstar", "Casey", "SR-001"]) assert(example.includes(name));
  assert(example.includes("Microsoft's sample data") && example.includes("**In progress**"));
  const questions = lesson.slice(questionsAt, referencesAt);
  const answered = [...questions.matchAll(/^#### ([^\n]+\?)\n\n([^\n]+)$/gm)];
  assert.equal(answered.length, 10);
  assert.equal(new Set(answered.map((question) => question[1])).size, 10);
  assert(questions.includes("### Quick check\n") && questions.includes("Casey's request list"));
  assert(questions.includes("**Ready to continue:**"));
  assert(!questions.includes("**Answer:**") && !questions.includes("six-field"));
  assert(!lesson.slice(0, referencesAt).includes("**Microsoft Learn:**"));
  assert.equal((lesson.slice(referencesAt).match(/^\*\*Microsoft Learn:\*\*/gm) ?? []).length, 8);
  const diagrams = [...lesson.matchAll(/```mermaid\n---\n([\s\S]*?)\n---\n/g)];
  assert.equal(diagrams.length, 5);
  for (const diagram of diagrams) {
    const config = YAML.parse(diagram[1]).config;
    assert.equal(config.theme, "neutral");
    assert.equal(config.themeVariables.primaryColor, "#f4f5f4");
  }
});

test("Part 03 keeps its original numbered bookmarks mapped to clear topic headings", () => {
  const aliases = {
    "step-1-start-with-the-person-and-the-task": "choose-by-the-job",
    "step-2-understand-model-driven-apps": "model-driven-apps",
    "step-3-understand-canvas-apps": "canvas-apps",
    "step-4-understand-power-pages-websites": "power-pages-websites",
    "step-5-compare-the-three-approaches": "compare-the-interfaces",
    "step-6-follow-one-customer-request-through-different-experiences": "follow-one-customer-request",
    "step-7-choose-the-simplest-experience-and-avoid-mistakes": "questions-and-answers",
    "step-8-complete-the-app-type-decision-exercise": "quick-check",
  };
  for (const [old, heading] of Object.entries(aliases)) {
    assert.equal(guide.anchorRoutes[old], `${chapters[2].route}#${heading}`);
    assert(chapters[2].headings.some((item) => item.id === heading));
  }
});

test("Part 04 explains identity and workspaces before one example, answers and final references", () => {
  const lesson = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "04-accounts-and-environments.md"), "utf8")).content.replace(/\r\n/g, "\n");
  const page = record(chapters[3]);
  assert.deepEqual(page.headings.filter((heading) => heading.level === 2).map((heading) => heading.text), [
    "Start here", "Example - find the right workspace", "Questions and answers", "Official references for this part",
  ]);
  const exampleAt = lesson.indexOf("## Example - find the right workspace\n");
  const questionsAt = lesson.indexOf("## Questions and answers\n");
  const referencesAt = lesson.indexOf("## Official references for this part\n");
  assert(exampleAt > 0 && exampleAt < questionsAt && questionsAt < referencesAt);
  const explanation = lesson.slice(0, exampleAt);
  assert(!explanation.includes("```") && !/Northstar|Contoso|LEARN-01/.test(explanation));
  assert(!/^#{2,4} Step \d/m.test(lesson) && !lesson.includes("**Planned topics:**"));
  assert.deepEqual(page.headings.filter((heading) => heading.level === 3).slice(0, 4).map((heading) => heading.id), [
    "your-sign-in-account", "tenant", "environment", "the-app",
  ]);
  assert(!page.headings.some((heading) => heading.id === "app"), "Do not collide with the application root ID.");
  for (const text of ["customer business", "zero or one Dataverse database", "signing in", "Environment Maker", "15 November 2026", "15 December 2026", "15 January 2027", "premium use rights"]) {
    assert(explanation.includes(text), text);
  }
  const example = lesson.slice(exampleAt, questionsAt);
  const readiness = example.slice(example.indexOf("| Check | Fictional worked answer |")).split("\n").filter((line) => /^\| [^|]+ \| [^|]+ \|$/.test(line));
  assert.equal(readiness.length, 9, "Keep eight observations plus their header.");
  assert(example.includes("worked example, not your completed access check"));
  assert(example.includes("not a real environment ID or URL"));
  assert(example.includes("Reading alone does not complete the environment-dependent check."));
  assert(example.includes("record **Blocked**, the unresolved issue and its responsible owner"));
  assert(example.includes("authentication codes, recovery codes, tokens or session cookies"));
  assert(example.includes("Microsoft's sample names"));
  const questions = lesson.slice(questionsAt, referencesAt);
  assert.equal([...questions.matchAll(/^#### ([^\n]+\?)\n\n([^\n]+)$/gm)].length, 10);
  assert(!lesson.slice(0, referencesAt).includes("**Microsoft Learn:**"));
  assert.equal((lesson.slice(referencesAt).match(/^\*\*Microsoft Learn:\*\*/gm) ?? []).length, 8);
  const prose = lesson.replace(/```[\s\S]*?```/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  assert(prose.replace(/[^a-zA-Z0-9'-]+/g, " ").trim().split(/\s+/).length <= 1500);
  const diagrams = [...example.matchAll(/```mermaid\n---\n([\s\S]*?)\n---\n/g)];
  assert.equal(diagrams.length, 3);
  for (const diagram of diagrams) {
    const config = YAML.parse(diagram[1]).config;
    assert.equal(config.theme, "neutral");
    assert.equal(config.themeVariables.primaryColor, "#f4f5f4");
  }
});

test("Part 04 keeps all eight former numbered bookmarks as topic destinations", () => {
  const aliases = {
    "step-1-separate-account-tenant-environment-and-customer-record": "your-sign-in-account",
    "step-2-confirm-the-approved-learning-arrangement": "check-the-approved-workspace",
    "step-3-understand-environment-purposes-and-current-setup-limits": "environment-purposes",
    "step-4-sign-in-safely-with-the-correct-identity": "check-the-approved-workspace",
    "step-5-select-and-verify-the-environment": "recognize-the-environment-selector",
    "step-6-verify-dataverse-and-the-required-application": "the-app",
    "step-7-separate-licensing-from-permissions-and-troubleshoot-safely": "access-is-more-than-signing-in",
    "step-8-produce-the-environment-readiness-record": "record-what-is-ready",
  };
  for (const [old, heading] of Object.entries(aliases)) {
    assert.equal(guide.anchorRoutes[old], `${chapters[3].route}#${heading}`);
    assert(chapters[3].headings.some((item) => item.id === heading));
  }
});

test("Part 04 attributes its unmodified Microsoft environment-selector screenshot", () => {
  const credits = JSON.parse(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", "part04-mslearn-sources.json"), "utf8"));
  assert.equal(credits.length, 1);
  const credit = credits[0];
  const source = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", credit.file));
  const copied = fs.readFileSync(path.join(root, "public", "content", "learning", guide.slug, "images", credit.file));
  assert.deepEqual(source, copied);
  assert.equal(source.length, credit.bytes);
  assert.equal(createHash("sha256").update(source).digest("hex"), credit.sha256);
  assert.equal(source.readUInt32BE(16), credit.width);
  assert.equal(source.readUInt32BE(20), credit.height);
  assert.equal(credit.license, "CC BY 4.0");
  const html = record(chapters[3]).html;
  assert(html.includes(`images/${credit.file}"`));
  assert(html.includes(`href="${credit.source}"`));
  assert(html.includes(`href="${credit.licenseUrl}"`));
  assert(html.includes("Used with permission from Microsoft.") && html.includes("Unmodified image."));
});

test("Part 05 teaches Dataverse concepts before one consistent worked example and answered questions", () => {
  const lesson = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "05-what-is-dataverse.md"), "utf8")).content.replace(/\r\n/g, "\n");
  const page = record(chapters[4]);
  assert.deepEqual(page.headings.filter((heading) => heading.level === 2).map((heading) => heading.text), [
    "Start here", "Example - one customer and two requests", "Questions and answers", "Official references for this part",
  ]);
  const exampleAt = lesson.indexOf("## Example - one customer and two requests\n");
  const questionsAt = lesson.indexOf("## Questions and answers\n");
  const referencesAt = lesson.indexOf("## Official references for this part\n");
  assert(exampleAt > 0 && exampleAt < questionsAt && questionsAt < referencesAt);
  const explanation = lesson.slice(0, exampleAt);
  assert(!explanation.includes("```") && !/Northstar|Contoso|SR-001/.test(explanation));
  assert(!/^#{2,4} Step \d/m.test(lesson) && !lesson.includes("**Planned topics:**"));
  for (const id of ["dataverse", "tables", "columns-and-records", "relationships", "data-and-metadata", "access-rules-and-auditing", "dataverse-and-the-surrounding-components"]) {
    assert(page.headings.some((heading) => heading.id === id));
  }
  assert(explanation.includes("record's identity, not its name alone"));
  assert(explanation.includes("complete audit history is not automatic"));
  assert(explanation.includes("does not automatically remove it"));
  assert(explanation.includes("not a general backup of customer records"));
  const example = lesson.slice(exampleAt, questionsAt);
  const requests = example.split("\n").filter((line) => /^\| SR-00[12] \|/.test(line));
  assert.equal(requests.length, 2);
  assert(requests.every((line) => line.split("|").length === 7 && line.includes("| CUST-01 |")));
  assert(requests[0].includes("| In progress |"));
  assert(example.includes("Casey owns **SR-001**") && example.includes("not real GUIDs"));
  const classifications = example.slice(example.indexOf("| Item | Answer | Why |")).split("\n\n")[0].split("\n").slice(2);
  assert.equal(classifications.length, 6);
  assert.deepEqual(classifications.map((line) => line.split("|")[2].trim()), ["Data", "Data", "Data", "Metadata", "Metadata", "Metadata"]);
  const questions = lesson.slice(questionsAt, referencesAt);
  assert.equal([...questions.matchAll(/^#### ([^\n]+\?)\n\n([^\n]+)$/gm)].length, 10);
  const quickCheck = questions.slice(questions.indexOf("### Quick check\n"));
  assert.equal((quickCheck.match(/^- /gm) ?? []).length, 4);
  assert(quickCheck.includes("does not resolve missing Part 04 environment access"));
  assert(!lesson.slice(0, referencesAt).includes("**Microsoft Learn:**"));
  assert.equal((lesson.slice(referencesAt).match(/^\*\*Microsoft Learn:\*\*/gm) ?? []).length, 8);
  const prose = lesson.replace(/```[\s\S]*?```/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  assert(prose.replace(/[^a-zA-Z0-9'-]+/g, " ").trim().split(/\s+/).length <= 1500);
  const diagrams = [...example.matchAll(/```mermaid\n---\n([\s\S]*?)\n---\n/g)];
  assert.equal(diagrams.length, 4);
  for (const diagram of diagrams) {
    const config = YAML.parse(diagram[1]).config;
    assert.equal(config.theme, "neutral");
    assert.equal(config.themeVariables.primaryColor, "#f4f5f4");
  }
});

test("Part 05 retains former numbered bookmarks as conceptual topic links", () => {
  const aliases = {
    "step-1-understand-the-problem-dataverse-helps-solve": "dataverse",
    "step-2-recognize-the-basic-building-blocks": "tables",
    "step-3-separate-business-data-from-metadata": "data-and-metadata",
    "step-4-follow-related-records-rather-than-repeated-names": "one-customer-two-requests",
    "step-5-understand-security-logic-and-auditing": "access-rules-and-auditing",
    "step-6-distinguish-dataverse-from-the-components-around-it": "dataverse-and-the-surrounding-components",
    "step-7-correct-common-beginner-assumptions": "questions-and-answers",
    "step-8-complete-the-dataverse-understanding-exercise": "quick-check",
  };
  for (const [old, heading] of Object.entries(aliases)) {
    assert.equal(guide.anchorRoutes[old], `${chapters[4].route}#${heading}`);
    assert(chapters[4].headings.some((item) => item.id === heading));
  }
});

test("Part 05 uses a credited, unchanged Microsoft Dataverse designer screenshot", () => {
  const credits = JSON.parse(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", "part05-mslearn-sources.json"), "utf8"));
  assert.equal(credits.length, 1);
  const credit = credits[0];
  const source = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", credit.file));
  const copied = fs.readFileSync(path.join(root, "public", "content", "learning", guide.slug, "images", credit.file));
  assert.deepEqual(source, copied);
  assert.equal(source.length, credit.bytes);
  assert.equal(createHash("sha256").update(source).digest("hex"), credit.sha256);
  assert.equal(source.readUInt32BE(16), credit.width);
  assert.equal(source.readUInt32BE(20), credit.height);
  assert.equal(credit.license, "CC BY 4.0");
  const html = record(chapters[4]).html;
  assert(html.includes(`images/${credit.file}"`) && html.includes(`href="${credit.source}"`));
  assert(html.includes(`href="${credit.licenseUrl}"`));
  assert(html.includes("Used with permission from Microsoft.") && html.includes("Unmodified image."));
  assert(html.includes("housekeeping samples, not our Contoso data"));
});

test("Part 06 explains column and identity concepts before its worked data design", () => {
  const lesson = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "06-data-components.md"), "utf8")).content.replace(/\r\n/g, "\n");
  const page = record(chapters[5]);
  assert.deepEqual(page.headings.filter((heading) => heading.level === 2).map((heading) => heading.text), [
    "Start here", "Example - design the request data", "Questions and answers", "Official references for this part",
  ]);
  const exampleAt = lesson.indexOf("## Example - design the request data\n");
  const questionsAt = lesson.indexOf("## Questions and answers\n");
  const referencesAt = lesson.indexOf("## Official references for this part\n");
  assert(exampleAt > 0 && exampleAt < questionsAt && questionsAt < referencesAt);
  const explanation = lesson.slice(0, exampleAt);
  assert(!explanation.includes("```") && !/Northstar|Contoso|Alex Taylor|SR-001/.test(explanation));
  assert(!/^#{2,4} Step \d/m.test(lesson) && !lesson.includes("**Planned topics:**"));
  for (const id of ["table-column-record-and-value", "column-types", "choice-and-choices", "lookup-columns", "relationships", "names-and-record-ids"]) {
    assert(page.headings.some((heading) => heading.id === id));
  }
  for (const phrase of ["Choice selects one", "Choices allows several", "lookup references a related record", "not necessarily unique", "do not guess an API name", "not automatically enforce every rule"]) {
    assert(explanation.includes(phrase), phrase);
  }
  const example = lesson.slice(exampleAt, questionsAt);
  const dictionary = example.slice(example.indexOf("| Column | Type | Proposed value | Check |")).split("\n\n")[0].split("\n").slice(2);
  assert.equal(dictionary.length, 6);
  assert(dictionary.every((line) => line.split("|").length === 6));
  assert.deepEqual(dictionary.map((line) => line.split("|")[2].trim()), [
    "Text", "Whole number", "Choice", "Lookup to Account", "Date and time: User local", "Yes/No",
  ]);
  assert(example.includes("**In progress**") && example.includes("not real GUIDs"));
  assert(example.includes("**1:N**") && example.includes("**N:1**"));
  assert(example.includes('REQUEST1 --- WARRANTY') && example.includes('REQUEST2["SR-002"] --- WARRANTY'));
  assert(example.includes("11:00 UTC becomes 16:30 at UTC+05:30"));
  const shifted = new Date(Date.UTC(2026, 11, 3, 11) + 330 * 60_000).toISOString().slice(11, 16);
  assert.equal(shifted, "16:30");
  const problems = example.slice(example.indexOf("| Candidate | Problem | Better check |")).split("\n\n")[0].split("\n").slice(2);
  assert.equal(problems.length, 5);
  const questions = lesson.slice(questionsAt, referencesAt);
  assert.equal([...questions.matchAll(/^#### ([^\n]+\?)\n\n([^\n]+)$/gm)].length, 11);
  assert.equal((questions.slice(questions.indexOf("### Quick check\n")).match(/^- /gm) ?? []).length, 4);
  assert(questions.includes("no column-type changes, cascading changes, data deletion or security changes"));
  assert(!lesson.slice(0, referencesAt).includes("**Microsoft Learn:**"));
  assert.equal((lesson.slice(referencesAt).match(/^\*\*Microsoft Learn:\*\*/gm) ?? []).length, 8);
  const prose = lesson.replace(/```[\s\S]*?```/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  assert(prose.replace(/[^a-zA-Z0-9'-]+/g, " ").trim().split(/\s+/).length <= 1700);
  const diagrams = [...example.matchAll(/```mermaid\n---\n([\s\S]*?)\n---\n/g)];
  assert.equal(diagrams.length, 4);
  for (const diagram of diagrams) {
    const config = YAML.parse(diagram[1]).config;
    assert.equal(config.theme, "neutral");
    assert.equal(config.themeVariables.primaryColor, "#f4f5f4");
  }
});

test("Part 06 retains all former numbered bookmarks as topic destinations", () => {
  const aliases = {
    "step-1-turn-the-business-story-into-kinds-of-information": "separate-the-kinds-of-information",
    "step-2-separate-table-column-record-and-value": "table-column-record-and-value",
    "step-3-choose-a-data-type-that-matches-the-meaning": "column-types",
    "step-4-distinguish-choices-from-lookups": "choice-and-choices",
    "step-5-read-relationships-from-both-sides": "relationships",
    "step-6-separate-readable-names-from-technical-identity": "names-and-record-ids",
    "step-7-check-candidate-data-and-avoid-unsafe-assumptions": "check-candidate-values",
    "step-8-complete-the-data-component-worksheet": "quick-check",
  };
  for (const [old, heading] of Object.entries(aliases)) {
    assert.equal(guide.anchorRoutes[old], `${chapters[5].route}#${heading}`);
    assert(chapters[5].headings.some((item) => item.id === heading));
  }
});

test("Part 06 attributes its unchanged Microsoft column-properties screenshot", () => {
  const credits = JSON.parse(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", "part06-mslearn-sources.json"), "utf8"));
  assert.equal(credits.length, 1);
  const credit = credits[0];
  const source = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", credit.file));
  const copied = fs.readFileSync(path.join(root, "public", "content", "learning", guide.slug, "images", credit.file));
  assert.deepEqual(source, copied);
  assert.equal(source.length, credit.bytes);
  assert.equal(createHash("sha256").update(source).digest("hex"), credit.sha256);
  assert.equal(source.readUInt32BE(16), credit.width);
  assert.equal(source.readUInt32BE(20), credit.height);
  assert.equal(credit.license, "CC BY 4.0");
  const html = record(chapters[5]).html;
  assert(html.includes(`images/${credit.file}"`) && html.includes(`href="${credit.source}"`));
  assert(html.includes(`href="${credit.licenseUrl}"`));
  assert(html.includes("Used with permission from Microsoft.") && html.includes("Unmodified images"));
  assert(html.includes("Multi Select Choice") && html.includes("not our proposed column"));
});

const fieldTypeIds = ["text", "multiline-text", "whole-number", "decimal", "currency", "date-time", "yes-no", "file", "choice", "choices", "lookup", "customer"];
function fieldSettingsFixture() {
  return {
    images: {
      common: { image: "example.png", alt: "Shared example", caption: "Shared panel; Text shown.", source: "https://learn.microsoft.com/en-us/example", width: 400, height: 600 },
      advanced: { image: "advanced.png", alt: "Shared advanced example", caption: "Shared classic Text properties.", source: "https://learn.microsoft.com/en-us/example", width: 500, height: 400 },
    },
    fields: fieldTypeIds.map((id) => ({
      id, image: "common", advancedImage: "advanced", settings: ["Check the type", "Check the format", "Check the requirement"],
      advanced: ["Check supported controls", "Check prerequisites"], limits: ["Check the configured range", "Check client constraints"],
      references: [{ label: "Settings guide", url: "https://learn.microsoft.com/en-us/example#settings" }],
    })),
  };
}

test("field settings render twelve references with two previews and escaped text", () => {
  const data = fieldSettingsFixture();
  data.fields[0].settings[0] = '<script>alert("x")</script>';
  data.fields[0].references[0].label = "<unsafe>";
  data.fields[0].advanced[0] = "<unsafe-advanced>";
  data.fields[0].limits[0] = "<unsafe-limit>";
  data.images.common.alt = '" onerror="bad';
  const copied = [];
  const html = renderFieldSettings(data, "fixture.md", (image) => { copied.push(image); return `./images/${image}`; });
  assert.equal((html.match(/class="field-settings__item"/g) ?? []).length, 12);
  assert.equal((html.match(/<img /g) ?? []).length, 24);
  assert.deepEqual(copied, ["example.png", "advanced.png"], "Resolve each reused image only once.");
  assert(html.includes("&lt;script&gt;") && html.includes("&lt;unsafe&gt;"));
  assert(!html.includes("<script>") && !html.includes('onerror="bad'));
  assert(html.includes("&lt;unsafe-advanced&gt;") && html.includes("&lt;unsafe-limit&gt;"));
  assert(html.includes('width="400" height="600"'));
  assert(html.includes("Shared panel; Text shown.") && html.includes("Used with permission from Microsoft."));
  assert(!/<input|<button/.test(html), "The reference itself must not create data-entry controls.");
});

for (const [name, change] of [
  ["missing catalog", (data) => { delete data.images; }],
  ["missing type", (data) => { data.fields.pop(); }],
  ["wrong order", (data) => { data.fields.reverse(); }],
  ["duplicate type", (data) => { data.fields[1].id = "text"; }],
  ["missing settings", (data) => { data.fields[0].settings = []; }],
  ["blank setting", (data) => { data.fields[0].settings[0] = " "; }],
  ["missing advanced notes", (data) => { delete data.fields[0].advanced; }],
  ["missing limits", (data) => { data.fields[0].limits = []; }],
  ["blank limit", (data) => { data.fields[0].limits[0] = " "; }],
  ["missing advanced image", (data) => { delete data.fields[0].advancedImage; }],
  ["unknown advanced image", (data) => { data.fields[0].advancedImage = "missing"; }],
  ["duplicate preview image", (data) => { data.fields[0].advancedImage = "common"; }],
  ["missing references", (data) => { data.fields[0].references = []; }],
  ["unsafe reference", (data) => { data.fields[0].references[0].url = "javascript:alert(1)"; }],
  ["untrusted image source", (data) => { data.images.common.source = "https://example.com/image"; }],
  ["remote image", (data) => { data.images.common.image = "https://example.com/image.png"; }],
  ["bad dimensions", (data) => { data.images.common.width = 0; }],
  ["missing caption", (data) => { data.images.common.caption = " "; }],
  ["unknown image", (data) => { data.fields[0].image = "missing"; }],
  ["unused image", (data) => { data.images.extra = { ...data.images.common }; }],
]) {
  test(`field settings reject ${name}`, () => {
    const data = fieldSettingsFixture();
    change(data);
    assert.throws(() => renderFieldSettings(data, "fixture.md", () => "unused"), /field-settings/);
  });
}

test("field settings propagate missing-image failures", () => {
  assert.throws(() => renderFieldSettings(fieldSettingsFixture(), "fixture.md", () => { throw new Error("Missing image"); }), /Missing image/);
});

test("Part 06 publishes twelve complete settings/advanced/limit references with labelled previews", () => {
  const lesson = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "06-data-components.md"), "utf8")).content.replace(/\r\n/g, "\n");
  const blocks = [...lesson.matchAll(/```field-settings\n([\s\S]*?)\n```/g)];
  assert.equal(blocks.length, 1);
  const data = YAML.parse(blocks[0][1]);
  assert.deepEqual(data.fields.map((field) => field.id), fieldTypeIds);
  for (const field of data.fields) {
    assert.equal(field.settings.length, 3);
    assert.equal(field.advanced.length, 2);
    assert.equal(field.limits.length, 2);
    assert.notEqual(data.images[field.image].image, data.images[field.advancedImage].image);
    assert(field.settings.every((setting) => setting.length <= 110), "Keep individual setting notes short.");
    assert([...field.advanced, ...field.limits].every((note) => note.length <= 160), "Keep advanced and limit notes concise.");
    assert(field.references.length >= 1);
    for (const reference of field.references) assert.equal(new URL(reference.url).hostname, "learn.microsoft.com");
  }
  assert(data.images.common.caption.includes("Shared") && data.images.common.caption.includes("Text"));
  assert(data.images.choice.caption.includes("Shared") && data.images.choice.caption.includes("multiple"));
  assert(data.images.advanced.caption.includes("Shared") && data.images.advanced.caption.includes("100"));
  assert(data.fields.find((field) => field.id === "choices").settings.some((setting) => setting.includes("does not support a default")));
  assert(data.fields.find((field) => field.id === "file").settings.some((setting) => setting.includes("app upload limits")));
  const html = record(chapters[5]).html;
  assert.equal((html.match(/class="field-settings__item"/g) ?? []).length, 12);
  assert.equal((html.match(/class="field-settings__image"/g) ?? []).length, 24);
  assert.equal((html.match(/class="field-settings__advanced"/g) ?? []).length, 12);
  assert.equal((html.match(/class="field-settings__limits"/g) ?? []).length, 12);
  for (const field of data.fields) assert(html.includes(`id="field-settings-${field.id}"`));
  assert(html.includes("Shared panels show common controls"));
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  const referenceWords = data.fields.flatMap((field) => [...field.settings, ...field.advanced, ...field.limits, ...field.references.map((reference) => reference.label)]).join(" ").split(/\s+/).length;
  assert(referenceWords <= 1500, "Keep the expanded reference notes compact.");
  assert(!chapters[5].headings.some((heading) => heading.id.startsWith("field-settings-")), "Keep the shared Contents compact.");
  const referenceText = sanitizeHtml(renderFieldSettings(data, "fixture.md", (image) => image), { allowedTags: [], allowedAttributes: {} });
  const readingWords = (lesson + "\n" + referenceText).replace(/```[\s\S]*?```/g, " ").replace(/[^\p{L}\p{N}'-]+/gu, " ").trim().split(/\s+/).filter(Boolean).length;
  assert.equal(record(chapters[5]).readingTime, Math.max(1, Math.ceil(readingWords / 220)), "Count the visible reference notes in reading time.");
});

test("Customer is distinct from the example's Account-only lookup and limits are explicit", () => {
  const lesson = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "06-data-components.md"), "utf8")).content;
  const data = YAML.parse(lesson.match(/```field-settings\r?\n([\s\S]*?)\r?\n```/)[1]);
  const byId = Object.fromEntries(data.fields.map((field) => [field.id, field]));
  assert(lesson.includes("### Customer columns") && lesson.includes("one **Account or Contact**, not both"));
  assert(lesson.includes("This worksheet's customer lookup targets **Account**"));
  assert(byId.customer.limits.some((limit) => limit.includes("fixed target types")));
  assert(byId.customer.advanced.some((note) => note.includes("Account") && note.includes("Contact")));
  const expectedLimits = {
    text: ["4,000"], "multiline-text": ["1,048,576"], "whole-number": ["-2,147,483,648", "2,147,483,647"],
    decimal: ["-100,000,000,000", "100,000,000,000", "10 decimal"], currency: ["922,337,203,685,477", "0-4"],
    file: ["10,485,760 KB", "10 GB", "128 MB"], choices: ["150", "No default"],
    customer: ["Account", "Contact", "not both"],
  };
  for (const [id, values] of Object.entries(expectedLimits)) {
    for (const value of values) assert(byId[id].limits.join(" ").includes(value), `${id}: ${value}`);
  }
  assert(lesson.includes("configured ranges, clients and controls can impose lower limits"));
});

test("field-settings provenance covers every unchanged screenshot and authored dimensions", () => {
  const lesson = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "06-data-components.md"), "utf8")).content;
  const data = YAML.parse(lesson.match(/```field-settings\r?\n([\s\S]*?)\r?\n```/)[1]);
  const credits = JSON.parse(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", "part06-field-settings-sources.json"), "utf8"));
  assert.deepEqual(credits.map((credit) => credit.id).sort(), Object.keys(data.images).sort());
  for (const credit of credits) {
    const source = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", credit.file));
    const copied = fs.readFileSync(path.join(root, "public", "content", "learning", guide.slug, "images", credit.file));
    const image = data.images[credit.id];
    assert.deepEqual(source, copied);
    assert.equal(source.length, credit.bytes);
    assert.equal(createHash("sha256").update(source).digest("hex"), credit.sha256);
    assert.equal(source.readUInt32BE(16), image.width);
    assert.equal(source.readUInt32BE(20), image.height);
    assert.equal(image.width, credit.width);
    assert.equal(image.height, credit.height);
    assert.equal(image.source, credit.source);
    assert.equal(path.basename(image.image), credit.file);
    assert.equal(credit.license, "CC BY 4.0");
    assert(credit.usage.length > 0);
  }
});

test("Part 07 lists coverage and all twelve topics first, with Tables at the start", () => {
  const chapter = chapters[6];
  assert.equal(chapter.slug, "application-components");
  const lesson = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "07-application-components.md"), "utf8")).content.replace(/\r\n/g, "\n");
  const page = record(chapter);
  assert.deepEqual(page.headings.filter(({ level }) => level === 2).map(({ id }) => id), [
    "start-here", "example-follow-one-request", "covered-in-later-parts", "questions-and-answers", "official-references-for-this-part",
  ]);
  const [, start, example, later, questions, references] = lesson.split(/^## .+$/m);
  const expected = ["tables", "columns", "records-and-relationships", "navigation", "views", "forms", "related-records", "timeline", "commands", "charts", "dashboards", "connections"];
  assert(page.headings.some(({ id }) => id === "what-youll-cover"));
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), expected);
  assert(start.includes("| Component | What the lesson answers | Open lesson |"));
  const lessonRows = [...start.matchAll(/^\| \*\*([^*]+)\*\* \| [^|\n]+ \| \[(Open [^\]]+)\]\((#[^)]+)\) \|$/gm)];
  assert.deepEqual(lessonRows.map(([, title]) => title), chapter.topics.map(({ title }) => title));
  assert.deepEqual(lessonRows.map(([, , label]) => label), chapter.topics.map(({ slug, title }) => `Open ${slug === "tables" ? "Tables" : title}`));
  assert.deepEqual(lessonRows.map(([, , , route]) => route), chapter.topics.map(({ route }) => route));
  for (const [, , label, route] of lessonRows) assert(page.html.includes(`<a href="${route}">${label}</a>`));
  const diagrams = [...example.matchAll(/```mermaid\n---\n([\s\S]*?)\n---\n([\s\S]*?)\n```/g)];
  assert.equal(diagrams.length, 1);
  for (const [, config, diagram] of diagrams) {
    assert.equal(YAML.parse(config).config.theme, "neutral");
    assert.match(diagram, /accTitle:[^\n]+\n\s+accDescr:/);
  }
  const log = example.split("### Observation log")[1];
  assert.equal((log.match(/^\| (?!Check )[^|]+ \| [^|]+ \|$/gm) ?? []).length, 6);
  for (const phrase of ["Contoso Ltd", "Alex Taylor", "Day 5, 09:15", "Day 5, 11:00", "SR-001 is still In progress", "Missing core app or record access stays **Blocked**", "AutoSave can persist changes", "reopen it to verify what saved"]) {
    assert(example.includes(phrase), phrase);
  }
  assert(later.includes("No coding, registration or deployment is needed"));
  for (const component of ["Custom Process Action", "Plug-in", "Custom API", "PCF control", "Custom page"]) {
    assert(later.includes(`**${component}`), component);
  }
  for (const [component, slug] of [["Classic Dataverse workflow", "classic-workflows"], ["Custom Workflow Activity", "custom-workflow-activities"]]) {
    assert(page.html.includes(`<a href="${chapterFor(slug).route}">${component}</a>`), component);
  }
  assert(page.html.includes(`href="${chapter.route}#covered-in-later-parts"`));
  for (const linkedPart of guide.parts.slice(1, 3).flatMap(({ chapters }) => chapters)) {
    assert(page.html.includes(`href="${linkedPart.route}"`), linkedPart.title);
  }
  assert(guide.introductionHtml.includes("Twelve linked lessons start with Tables"));
  assert.equal([...questions.matchAll(/^#### .+\?\n\n[^\n]+$/gm)].length, 12);
  assert(questions.includes("Form visibility is presentation, not security."));
  assert.equal((references.match(/^\*\*Microsoft Learn:\*\*/gm) ?? []).length, 8);
  assert(!lesson.slice(0, lesson.indexOf("## Official references")).includes("**Microsoft Learn:**"));
});

test("Part 07 original bookmarks and previously published fragments resolve to real topics", () => {
  const parent = chapters[6];
  const aliases = {
    "step-1-recognize-the-application-components": "/navigation",
    "step-2-open-the-correct-app-and-find-the-relevant-page": "/navigation",
    "step-3-inspect-a-view-and-its-grid": "/views#find-the-request",
    "step-4-open-the-same-record-on-its-form": "/forms#open-the-same-record",
    "step-5-inspect-lookups-and-related-record-experiences": "/related-records#follow-the-related-records",
    "step-6-read-activities-notes-and-the-timeline": "/timeline#read-the-history",
    "step-7-understand-commands-ownership-and-status-before-acting": "/commands",
    "step-8-complete-the-application-component-observation-log": "#observation-log",
  };
  for (const [old, target] of Object.entries(aliases)) assert.equal(guide.anchorRoutes[old], `${parent.route}${target}`);
  assert.equal(Object.keys(parent.sectionRoutes).length, 24);
  for (const [anchor, target] of Object.entries(parent.sectionRoutes)) {
    assert(!parent.headings.some(({ id }) => id === anchor), anchor);
    const [path, topicSlug, destination] = /^(.+)\/([a-z-]+)(#.*)?$/.exec(target).slice(1);
    assert.equal(path, parent.route);
    const topic = parent.topics.find(({ slug }) => slug === topicSlug);
    assert(topic, target);
    if (destination) assert(topic.headings.some(({ id }) => destination === `#${id}`), target);
  }
});

test("all twelve topics teach both user and maker perspectives without adding numbered parts", () => {
  const parent = chapters[6];
  assert.equal(parent.topics.length, 12);
  const usedRoutes = new Set([parent.route, ...parent.topics.map(({ route }) => route)]);
  assert.equal(usedRoutes.size, 13);
  assert.equal(record(parent).next.route, chapters[7].route);
  parent.topics.forEach((topic, index, topics) => {
    const page = record(topic);
    assert.equal(page.position, 7);
    assert.equal(page.chapterCount, 30);
    assert.equal(page.route, `${parent.route}/${topic.slug}`);
    assert.deepEqual(page.parentChapter, { title: parent.title, route: parent.route });
    assert.deepEqual(topic.headings, page.headings);
    assert.equal(page.previous?.route ?? null, topics[index - 1]?.route ?? null);
    assert.equal(page.next?.route ?? null, topics[index + 1]?.route ?? null);
    assert.deepEqual(page.headings.filter(({ level }) => level === 2).map(({ id }) => id).sort(),
      ["what-it-is", "what-users-see", "what-makers-configure", "questions-and-answers", "references",
        ...(["views", "forms"].includes(topic.slug) ? [] : ["example"])].sort());
    assert.equal(page.headings.findLast(({ level }) => level === 2).id, "references");
    for (const { id } of page.headings) assert(page.html.includes(`id="${id}"`), id);
    assert(page.html.includes('href="https://make.powerapps.com"'));
    assert((page.html.match(/<img [^>]+part(?:06|07)-/g) ?? []).length >= 2, topic.slug);
    assert(page.headings.some(({ id }) => id === "worked-settings-example"), topic.slug);
    assert(page.hasMermaid, `${topic.slug} should have a diagram as well as documentation screenshots`);
  });
  assert(guide.parts[0].readingTime >= parent.readingTime + parent.topics.reduce((sum, topic) => sum + topic.readingTime, 0));
});

test("new Part 07 foundations explain table type, column settings, record links and connection identity", () => {
  const topics = new Map(chapters[6].topics.map((topic) => [topic.slug, record(topic)]));
  const tables = topics.get("tables").html;
  for (const type of ["Standard", "Activity", "Virtual", "Elastic"]) assert(tables.includes(`<strong>${type}</strong>`), type);
  assert(tables.includes("Phone Call is built in and is an Activity table"));
  assert(tables.includes("Set advanced properties") && tables.includes("part07-learn-table-type.png"));
  assert(topics.get("columns").html.includes('href="#/learn/dynamics-365-crm/data-components#recognize-column-properties"'));
  const records = topics.get("records-and-relationships").html;
  for (const term of ["row ID", "alternate key", "One-to-many", "Many-to-one", "Many-to-many", "cascading"]) assert(records.includes(term), term);
  const connections = topics.get("connections").html;
  for (const term of ["Connector", "Connection", "Connection reference", "effective identity", "does not run the flow or send anything"]) assert(connections.includes(term), term);
  const activities = topics.get("timeline");
  assert.equal(activities.title, "Activities and timeline");
  for (const term of ["Phone call", "Task", "Email or appointment", "Regarding: SR-001", "SR-001 remains In progress"]) assert(activities.html.includes(term), term);
});

test("Part 07 distinguishes type categories, named definitions and app availability", () => {
  const chapter = chapters[6];
  const source = (slug) => matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "topics", chapter.slug, `${slug}.md`), "utf8")).content.replace(/\r\n/g, "\n");
  function rowsUnder(lesson, title, nextHeading) {
    const section = lesson.split(`### ${title}\n`)[1].split(nextHeading)[0];
    return [...section.matchAll(/^\| \*\*([^*]+)\*\* \|/gm)].map(([, type]) => type);
  }
  const forms = source("forms");
  const views = source("views");
  assert.deepEqual(rowsUnder(forms, "Types of forms", "## What makers configure"), ["Main", "Quick Create", "Quick View", "Card"]);
  assert.deepEqual(rowsUnder(views, "Types of views", "### System views and their jobs"), ["Personal", "Public", "System"]);
  assert.deepEqual(rowsUnder(views, "System views and their jobs", "## What users see"), ["Quick Find", "Advanced Find", "Associated", "Lookup"]);
  assert.match(forms, /offers \*\*four types\*\*\.[^\n]+shows \*\*nine existing forms\*\*:[^\n]+not a limit/);
  assert.match(forms, /includes \*\*three forms\*\*:[^\n]+does not give the running app three Main forms/);
  assert(forms.indexOf("### Common form properties") < forms.indexOf("### Form settings"));
  for (const term of ["**Security roles**", "**Form order**", "**Fallback forms**", "**Max width**", "**Events**"]) assert(forms.includes(term), term);
  assert.match(views, /shows \*\*six existing views\*\*:[^\n]+two Public and four System/);
  for (const term of ["**Sort by / Then sort by**", "**Edit filters**", "**Quick Find find columns**", "**Include in app / Default view**"]) assert(views.includes(term), term);
});

test("Part 07 Tables links to all four illustrated types and groups shared settings in one place", () => {
  const topic = chapters[6].topics.find(({ slug }) => slug === "tables");
  const page = record(topic);
  const lesson = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "topics", chapters[6].slug, "tables.md"), "utf8")).content.replace(/\r\n/g, "\n");
  const expected = [
    ["Standard", "list"], ["Activity", "timeline"], ["Virtual", "virtual-table"], ["Elastic", "table-type"],
  ];
  for (const [label, asset] of expected) {
    const anchor = `${label.toLowerCase()}-table`;
    assert(page.html.includes(`<a href="${topic.route}#${anchor}">See ${label}</a>`));
    const details = lesson.split(`#### ${label} table\n`)[1].split(/\n#{2,4} /)[0];
    assert(details.includes(`part07-learn-${asset}.png`), `${label} needs its own visual`);
    assert(details.includes("**Table metadata**"), `${label} needs its own metadata example`);
    assert.match(details, new RegExp(`Teaching diagram: ${label} settings[\\s\\S]+accTitle:[^\\n]+\\n\\s+accDescr:`));
  }
  for (const property of ["learn_ServiceRequest", "Display in Activity menus", "column mapping", "partitionid", "ttlinseconds"]) {
    assert(lesson.includes(property), property);
  }
  assert(lesson.includes("The two values above are set **on rows**, not in the Type picker."));
  for (const anchor of ["what-a-table-contains", "what-is-table-metadata", "find-a-table-in-your-solution", "common-table-properties-and-checkboxes"]) {
    assert(page.headings.some(({ id }) => id === anchor), anchor);
    assert(page.html.includes(`href="${topic.route}#${anchor}"`), anchor);
  }
  assert(lesson.includes("Metadata is the definition and settings of the table, not the rows."));
  assert(lesson.includes("included objects, not every table in the environment"));
  assert(lesson.includes("part07-learn-solution-table.png") && lesson.includes("part07-learn-edit-table.png"));
  const checkboxes = lesson.split("#### Checkbox reference\n")[1].split("\n## Example")[0];
  assert.equal((checkboxes.match(/^\| \*\*/gm) ?? []).length, 19);
  assert.match(checkboxes, /Track changes[^\n]+can't be turned off after enabling it/);
  assert.match(checkboxes, /Creating a new activity[^\n]+Does not turn this table into an Activity table/);
  assert.match(checkboxes, /Can have connections[^\n]+Not a connector, sign-in or flow connection reference/);
  assert.match(checkboxes, /Before enabling:[^\n]+some options are enable-only/);
});

test("Part 07 Forms and Views show where to recognize their own settings and previews", () => {
  const topic = (slug) => chapters[6].topics.find((item) => item.slug === slug);
  const forms = record(topic("forms")).html;
  for (const [label, anchor] of [["Main", "open-the-same-record"], ["Quick Create", "quick-create-example"],
    ["Quick View", "quick-view-example"], ["Card", "card-example"]]) {
    assert(forms.includes(`<a href="${topic("forms").route}#${anchor}">See ${label}</a>`), label);
  }
  assert.equal((forms.match(/<strong>Settings to recognize:<\/strong>/g) ?? []).length, 4);
  for (const example of ["Form metadata", "Support Request", "General Request", "New Request", "Account Summary", "Request Summary"]) {
    assert(forms.includes(example), example);
  }
  const views = record(topic("views")).html;
  for (const example of ["saved view definition", "part07-learn-personal-view.png", "part07-learn-view-designer.png", "part07-learn-views-list.png",
    "Casey", "Follow-ups", "Public: Open Requests", "System: Quick Find", "System: Advanced Find", "System: Associated", "System: Lookup"]) {
    assert(views.includes(example), example);
  }
});

const screenshotCalloutFigures = /<figure class="screenshot-callouts">\s*<img src="\.\/content\/(?<image>[^"]+)" alt="(?<alt>[^"]+)"[^>]*>\s*<figcaption>(?<credit>[\s\S]*?)<\/figcaption>\s*<\/figure>/g;

function assertLabeledLearnScreenshots(html, expected) {
  const figures = [...html.matchAll(screenshotCalloutFigures)].map(({ groups }) => groups)
    .filter(figure => /\/part(?:06|07)-(?:learn|settings)-/.test(figure.image));
  const byAsset = new Map(figures.map(figure => [
    /part(?:06|07)-(?:learn|settings)-(.+)-callouts-[0-9a-f]{12}\.svg$/.exec(figure.image)?.[1], figure,
  ]));
  assert.equal(figures.length, Object.keys(expected).length);
  assert.equal(byAsset.size, figures.length);
  for (const [asset, labels] of Object.entries(expected)) {
    const figure = byAsset.get(asset);
    assert(figure, `Missing labeled ${asset} screenshot`);
    const svg = fs.readFileSync(path.join(root, "public", "content", figure.image), "utf8");
    for (const label of labels) {
      assert(svg.includes(`>${label}</text>`), `Missing label on ${asset}: ${label}`);
      assert(figure.credit.includes(`<strong>${label}:</strong>`));
    }
    assert(figure.credit.includes('<summary>Read the labels</summary>'));
  }
}

test("Part 08 separates read-only inspection from authorized changes and preserves the eight steps", () => {
  const chapter = chapters.find(({ slug }) => slug === "solutions-and-customization-foundations");
  const page = record(chapter);
  const { html, headings } = page;
  assert.equal(page.previous?.route, chapters[6].route);
  assert.equal(page.next?.route, chapters[8].route);
  const steps = headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  for (const { id } of steps) assert.equal(guide.anchorRoutes[id], `${chapter.route}#${id}`);
  for (const index of [0, 2, 4, 5]) assert(html.includes(`href="${chapter.route}#${steps[index].id}"`));
  assert(html.includes("<strong>Read-only walkthrough</strong>") && html.includes("<strong>Approved hands-on practice</strong>"));
  assert(html.includes("mark creation <strong>Not run</strong>") && html.includes("mark it <strong>Blocked</strong>"));
  for (const concept of [
    "Multiple unmanaged solutions share one unmanaged layer",
    "<strong>Model-driven apps, forms, and site maps can merge</strong>",
    "<strong>Publish all customizations is environment-wide.</strong>",
    "Export includes the <strong>published</strong> version",
    "does not roll back the component changes",
  ]) assert(html.includes(concept), `Missing distinction: ${concept}`);
  assert(html.includes(`href="${chapters[8].route}"`));
  assert.equal(headings.findLast(({ level }) => level === 2).id, "official-references-for-this-part");
});

test("Part 08 pairs each solution screenshot with labels and preserves the original bytes", () => {
  const chapter = chapters.find(({ slug }) => slug === "solutions-and-customization-foundations");
  const { html, headings } = record(chapter);
  const directory = path.join("learning", guide.slug, "images");
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "content", directory, "part08-solution-captures.json"), "utf8"));
  const expected = [
    [1, "part08-maker-solution-list.png", ["Unmanaged filter", "Display name and Name", "Version and publisher"]],
    [3, "part08-maker-publisher.png", ["Display name", "Name", "Prefix", "Choice value prefix", "Name preview"]],
    [4, "part08-maker-solution-settings.png", ["Display name", "Name", "Publisher", "Version", "Description"]],
    [5, "part08-learn-selected-tables.png", ["Include table metadata", "Edit objects", "Include all objects"]],
    [7, "part08-learn-layer-properties.png", ["Updated and All", "Property and value", "Unmanaged layer", "System layer"]],
  ];
  assert.deepEqual(manifest.map(({ file }) => file), expected.map(([, file]) => file));
  assert.equal([...html.matchAll(screenshotCalloutFigures)].length, expected.length);
  const steps = headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  for (const [index, [step, file, labels]] of expected.entries()) {
    const nextSection = html.indexOf("<h2 ", html.indexOf(`id="${steps[step - 1].id}"`) + 1);
    const section = html.slice(html.indexOf(`id="${steps[step - 1].id}"`), nextSection);
    const [figure] = [...section.matchAll(screenshotCalloutFigures)].map(({ groups }) => groups);
    assert(figure, `Missing figure in step ${step}`);
    assert.match(figure.image, new RegExp(`/${file.replace(/\.png$/, "")}-callouts-[0-9a-f]{12}\\.svg$`));
    assert(figure.credit.includes(`href="./content/learning/${guide.slug}/images/${file}"`));
    assert(figure.credit.includes("<summary>Read the labels</summary>"));
    assert.deepEqual([...figure.credit.matchAll(/<li><strong>([^<]+):<\/strong>/g)].map(([, label]) => label), labels);
    const capture = manifest[index];
    const png = fs.readFileSync(path.join(root, "content", directory, file));
    assert.deepEqual(png, fs.readFileSync(path.join(root, "public", "content", directory, file)));
    assert.equal(png.length, capture.bytes);
    assert.equal(createHash("sha256").update(png).digest("hex"), capture.sha256);
    const svg = fs.readFileSync(path.join(root, "public", "content", figure.image), "utf8");
    const [, width, height, embedded] = /<image [^>]+width="(\d+)" height="(\d+)" href="data:image\/png;base64,([^"]+)"\/>/.exec(svg);
    assert.deepEqual([Number(width), Number(height)], [capture.width, capture.height]);
    assert.deepEqual(Buffer.from(embedded, "base64"), png);
    for (const label of labels) assert(svg.includes(`>${label}</text>`), `Missing ${label} on ${file}`);
    if (capture.origin === "training") {
      assert(figure.credit.includes("Power Apps training capture."));
      assert(!figure.credit.includes("CC BY 4.0"));
    } else {
      assert.equal(capture.license, "CC BY 4.0");
      assert(figure.credit.includes(`href="${capture.source}"`) && figure.credit.includes("CC BY 4.0"));
    }
  }
});

test("Part 08 shows a managed column change masked by the active unmanaged layer", () => {
  const chapter = chapters[7];
  const { html } = record(chapter);
  assert(html.includes(`href="${chapter.route}#which-value-takes-effect"`));
  const layers = html.split('id="step-7-understand-unmanaged-managed-and-layer-behavior"')[1].split('id="step-8-complete-the-solution-foundation-record"')[0];
  assert(layers.includes('id="which-value-takes-effect"') && layers.includes('id="read-the-layer-inspector"'));
  assert(layers.includes("part08-layer-stack.svg"));
  for (const [scenario, maximum] of [
    ["First managed release only", 100],
    ["Pending managed upgrade with no unmanaged override", 150],
    ["Pending managed upgrade with the active unmanaged override", 80],
  ]) {
    assert.match(layers, new RegExp(`<td>${scenario}<\\/td>\\s*<td[^>]*><strong>${maximum}<\\/strong><\\/td>`));
  }
  assert(layers.includes("<strong>Model-driven apps, forms, and site maps can merge</strong>"));
  assert(layers.includes("<strong>Updated</strong> lists properties changed in that layer"));
  assert(layers.includes("<strong>Unmanaged layer</strong>, marked <strong>Active</strong>"));
  assert.match(layers, /There is no managed layer in that table(?:’|&rsquo;|')s list/);
  assert(layers.includes("<strong>Do not select Remove active customizations</strong>"));
});

test("Part 09 preserves its lesson sequence and links to the model walkthrough", () => {
  const chapter = chapters[8];
  const { previous, next, html, headings } = record(chapter);
  assert.equal(chapter.slug, "dataverse-data-modeling");
  assert.equal(previous?.route, chapters[7].route);
  assert.equal(next?.route, chapters[9].route);
  const steps = headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  for (const { id } of steps) assert.equal(guide.anchorRoutes[id], `${chapter.route}#${id}`);
  assert.equal(guide.anchorRoutes["start-here-9"], `${chapter.route}#start-here`);
  for (const id of ["service-request-column-dictionary", "follow-two-requests-to-one-account", steps[4].id, "check-the-five-candidates"]) {
    assert(headings.some((heading) => heading.id === id));
    assert(html.includes(`href="${chapter.route}#${id}"`));
  }
  assert(html.includes(`href="${chapters[7].route}#step-8-complete-the-solution-foundation-record"`));
  assert(html.includes(`href="${chapters[9].route}#start-here"`));
});

test("Part 09 shows the proposed column settings and two lookups to one Account", () => {
  const { html } = record(chapters[8]);
  const [dictionary, relationships] = html
    .split('id="service-request-column-dictionary"')[1]
    .split('id="follow-two-requests-to-one-account"');
  assert(dictionary.includes("<strong>proposed Northstar settings</strong>"));
  assert(dictionary.includes('columns#column-types-and-formats"'));
  assert.match(dictionary, /<td>Request Title<\/td>\s*<td>Text \(primary name\)<\/td>\s*<td>Yes<\/td>\s*<td>Maximum <strong>100 characters<\/strong>/);
  assert.match(dictionary, /<td>Customer<\/td>\s*<td>Lookup → Account<\/td>\s*<td>Yes<\/td>/);
  assert.match(dictionary, /<td>Number of Devices<\/td>[\s\S]*?Minimum <strong>1<\/strong>, maximum <strong>1,000<\/strong>/);
  assert.match(dictionary, /<td>Follow-up Time<\/td>[\s\S]*?<strong>User Local<\/strong> behavior/);

  const figure = /<img [^>]*src="\.\/content\/(?<image>learning\/[^"]+\/part09-account-request-relationship\.svg)"[^>]*alt="[^"]*same Contoso Ltd Account row\."[^>]*>/.exec(relationships);
  assert(figure, "Relationship diagram has a descriptive text alternative");
  assert(relationships.includes("<strong>Read the diagram:</strong>"));
  assert(relationships.includes("These are two ways of reading the same relationship"));
  const svg = fs.readFileSync(path.join(root, "public", "content", figure.groups.image), "utf8");
  assert.equal((svg.match(/>Customer lookup<\/text>/g) ?? []).length, 2);
  assert.equal((svg.match(/>Contoso Ltd<\/text>/g) ?? []).length, 1);
  for (const label of ["SR-001", "SR-002", "Same Account row ID"]) assert(svg.includes(`>${label}</text>`));
});

test("Part 09 distinguishes request identity from pre-import holds and actual results", () => {
  const { html } = record(chapters[8]);
  assert(html.includes("<td>Dataverse row ID (primary key)</td>"));
  assert(html.includes("<td>Primary name (Request Title)</td>"));
  assert(html.includes("<td>Alternate key on External Request Number</td>"));
  assert(html.includes("<td>Duplicate-detection rule</td>"));
  const exercise = html.split('id="check-the-five-candidates"')[1].split('id="step-8-produce-the-eight-item-data-model-evidence-pack"')[0];
  assert.deepEqual(
    [...exercise.matchAll(/<tr>\s*<td>([A-E])<\/td>\s*<td><code>(SR-00[1-4])<\/code><\/td>(?:\s*<td>[^<]*<\/td>){3}\s*<td>([^<]+)<\/td>/g)]
      .map(([, candidate, reference, decision]) => [candidate, reference, decision]),
    [
      ["A", "SR-001", "Prepare for import"],
      ["B", "SR-002", "Prepare for import"],
      ["C", "SR-003", "Hold: missing required title"],
      ["D", "SR-004", "Hold: Customer lookup cannot be resolved"],
      ["E", "SR-001", "Hold: repeated external number in this batch"],
    ],
  );
  assert(exercise.includes("<strong>different request row IDs but the same Customer row ID</strong>"));
  assert(exercise.includes("two prepared, three held, <strong>import Not run</strong>"));
});

test("Part 09 demonstrates read-time calculation and a separately refreshed Account rollup", () => {
  const chapter = chapters[8];
  const { html, headings } = record(chapter);
  const columnReference = record(chapters[6].topics.find(({ slug }) => slug === "columns"));
  const step = html.split('id="step-6-choose-derived-values-and-datetime-behavior-deliberately"')[1]
    .split('id="step-7-validate-five-candidates-import-the-approved-subset-and-reconcile"')[0];
  const [intro, calculated, rollup] = step.split(/<h3 id="(?:calculated-estimated-minutes-on-one-request|rollup-count-open-requests-on-an-account)">/);
  for (const id of ["calculated-estimated-minutes-on-one-request", "rollup-count-open-requests-on-an-account"]) {
    assert(headings.some((heading) => heading.id === id));
    for (const page of [html, columnReference.html]) assert(page.includes(`href="${chapter.route}#${id}"`));
  }
  assert(intro.includes("Neither output was created in TEST ENV"));
  assert(intro.includes("When Dataverse retrieves the value; it doesn’t wait for a rollup job."));
  assert.match(intro, /<summary>Read the examples<\/summary>[\s\S]*?Estimated Work Minutes: 30[\s\S]*?Open Request Count: 2/);
  const image = /src="\.\/content\/([^"]+\/column-formats-request-calculated-and-rollup-[0-9a-f]{12}\.svg)"/.exec(intro);
  assert(image);
  const svg = fs.readFileSync(path.join(root, "public", "content", image[1]), "utf8");
  for (const value of ["Estimated Work Minutes: 30", "Open Request Count: 2"]) assert(svg.includes(value));
  assert(calculated.includes("<strong>Condition</strong>") && calculated.includes("<strong>Action</strong>"));
  assert.match(calculated, /<td>3 devices in a separate test<\/td>\s*<td[^>]*>90<\/td>/);
  assert.match(calculated, /<td>Device count unknown<\/td>\s*<td[^>]*>Blank<\/td>/);
  assert(rollup.includes("<strong>Status = Active</strong>") && rollup.includes("<strong>COUNT</strong>"));
  assert(rollup.includes("After a successful recalculation it should show <strong>1</strong>"));
  assert(rollup.includes("<strong>12 hours</strong>") && rollup.includes("<strong>one hour</strong>"));
  assert(rollup.includes("counts a direct <strong>1:N</strong> relationship"));
});

test("Part 10 keeps its eight build steps and publishes the scenarios as a child topic", () => {
  const chapter = chapters[9];
  assert.equal(chapter.slug, "model-driven-application-configuration");
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), ["scenarios"]);
  const [topic] = chapter.topics;
  const page = record(chapter);
  const scenarioPage = record(topic);
  assert.equal(page.previous?.route, chapters[8].route);
  assert.equal(page.next?.route, chapters[10].route);
  assert.equal(scenarioPage.position, 10);
  assert.equal(scenarioPage.chapterCount, 30);
  assert.deepEqual(scenarioPage.parentChapter, { title: chapter.title, route: chapter.route });
  const steps = page.headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  for (const { id } of steps) assert.equal(guide.anchorRoutes[id], `${chapter.route}#${id}`);
  assert.equal(guide.anchorRoutes["start-here-10"], `${chapter.route}#start-here`);
  assert(page.html.includes(`href="${topic.route}"`));
  assert(scenarioPage.html.includes(`href="${chapter.route}#start-here"`));
  const diagram = /<img [^>]*src="\.\/content\/([^"]+\/part10-model-driven-app-path\.svg)"[^>]*alt="[^"]*opens its Support Request Main form\."/.exec(page.html);
  assert(diagram);
  const svg = fs.readFileSync(path.join(root, "public", "content", diagram[1]), "utf8");
  for (const label of ["Requests", "Open Requests", "Support Request"]) assert(svg.includes(`>${label}</text>`));
  for (const image of [
    "part10-form-layout-check.svg",
    "part07-subgrid-settings-example.svg",
    "part10-view-vs-dashboard-counts.svg",
    "part10-dashboard-command-check.svg",
    "part10-runtime-test-loop.svg",
  ]) {
    assert(page.html.includes(`/images/${image}"`), image);
  }
  assert(page.html.includes("is a published model-driven training app"));
  assert(page.html.includes("Northstar fixture outcomes and ordinary-user access were <strong>Not run</strong>"));
});

test("Part 10 labels real maker and published app screenshots without altering the crops", () => {
  const chapter = chapters[9];
  const chapterHtml = record(chapter).html;
  const scenarioHtml = record(chapter.topics[0]).html;
  const figures = new Map(
    [...chapterHtml.matchAll(screenshotCalloutFigures), ...scenarioHtml.matchAll(screenshotCalloutFigures)]
      .filter(({ groups }) => groups.credit.includes("Power Apps training capture"))
      .map(({ groups }) => [groups.image, groups]),
  );
  const imageDir = path.join("learning", guide.slug, "images");
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part10-training-captures.json"), "utf8"));
  assert.equal(figures.size, 7);
  assert.equal(manifest.length, figures.size);
  assert.equal(manifest.filter(({ surface }) => surface === "published-app").length, 3);
  for (const { file, origin, width, height, bytes, sha256 } of manifest) {
    assert.equal(origin, "training");
    const [image, figure] = [...figures.entries()].find(([src]) => src.includes(`/${file.replace(".png", "-callouts-")}`)) ?? [];
    assert(figure, file);
    assert(!figure.credit.includes("CC BY 4.0"), file);
    assert(figure.credit.includes(`/images/${file}"`), file);
    assert(figure.credit.includes("<summary>Read the labels</summary>"), file);
    const png = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(png, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.equal(png.length, bytes);
    assert.equal(createHash("sha256").update(png).digest("hex"), sha256);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [width, height]);
    const svg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
    assert(svg.includes(`href="data:image/png;base64,${png.toString("base64")}"`), file);
  }
  assert(scenarioHtml.includes("/part10-runtime-view-picker-callouts-"));
  assert(!chapterHtml.includes("part10-maker-app-play-preview-real.png"));
});

test("Part 10 puts real, correctly attributed screenshots inside the selected scenarios", () => {
  const chapter = chapters[9];
  const { html, headings } = record(chapter.topics[0]);
  const scenarioHeadings = headings.filter(({ text }) => /^Scenario \d - /.test(text));
  const expected = new Map([
    [1, ["part10-runtime-requests", "Power Apps training capture"]],
    [2, ["part10-maker-form-inclusion", "Power Apps training capture"]],
    [3, ["part07-learn-quick-create", "Microsoft Learn source"]],
    [4, ["part07-learn-quick-view", "Microsoft Learn source"]],
    [5, ["part10-runtime-view-picker", "Power Apps training capture"]],
    [6, ["part07-learn-dashboard-designer", "Microsoft Learn source"]],
    [8, ["part07-learn-timeline", "Microsoft Learn source"]],
  ]);
  for (const [index, { id }] of scenarioHeadings.entries()) {
    const section = html.split(`<h2 id="${id}">`)[1].split("<h2 ")[0];
    const figures = [...section.matchAll(screenshotCalloutFigures)].map(({ groups }) => groups);
    const example = expected.get(index + 1);
    if (!example) {
      assert.equal(figures.length, 0, id);
      continue;
    }
    const [asset, credit] = example;
    assert.equal(figures.length, 1, id);
    assert.match(figures[0].image, new RegExp(`/${asset}-callouts-[0-9a-f]{12}\\.svg$`));
    assert(figures[0].credit.includes(credit), id);
    assert(figures[0].credit.includes("<summary>Read the labels</summary>"), id);
    if (credit === "Microsoft Learn source") assert(figures[0].credit.includes("CC BY 4.0"), id);
  }
});

test("Part 10 scenarios pair separate problems with answers, explanations, and checks", () => {
  const chapter = chapters[9];
  const topic = chapter.topics.find(({ slug }) => slug === "scenarios");
  const { html, headings } = record(topic);
  const scenarios = headings.filter(({ text }) => /^Scenario \d - /.test(text));
  assert.deepEqual(scenarios.map(({ text }) => Number(text.match(/^Scenario (\d)/)[1])), [1, 2, 3, 4, 5, 6, 7, 8]);
  for (const { id } of scenarios) {
    const start = html.indexOf(`<h2 id="${id}">`);
    assert.notEqual(start, -1, id);
    const end = html.indexOf("<h2 ", start + 1);
    const section = html.slice(start, end === -1 ? undefined : end);
    for (const label of ["Problem", "Answer", "Why", "Verify"]) {
      assert(section.includes(`<strong>${label}:</strong>`), `${id}: ${label}`);
    }
  }
  assert(html.includes("expected, not observed in a running Northstar app"));
  assert(html.includes('/images/part10-scenario-map.svg"'));
  assert(html.includes("<strong>In progress = 1</strong>, <strong>New = 1</strong>"));
  assert(html.includes("completed call at <strong>09:15</strong>, request <strong>In progress</strong>, and follow-up <strong>11:00</strong>"));
  for (const [, route] of [...record(chapter).html.matchAll(/href="([^"]+\/scenarios#[^"]+)"/g), ...html.matchAll(/href="([^"]+\/scenarios#[^"]+)"/g)]) {
    assert(scenarios.some(({ id }) => route === `${topic.route}#${id}`), route);
  }
});

test("Part 11 sequences seven security guides without moving the eight workshop bookmarks", () => {
  const chapter = chapterFor("security-and-administration");
  assert.equal(chapter.sequenceTopics, true);
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), [
    "security-layers", "role-types", "table-privileges", "access-levels", "teams-and-sharing", "column-security-profiles", "scenarios",
  ]);
  const overview = record(chapter);
  assert(overview.html.includes("<strong>Privilege = what you can do. Access level = how far that grant reaches.</strong>"));
  const steps = overview.headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  for (const { id } of steps) assert.equal(guide.anchorRoutes[id], `${chapter.route}#${id}`);
  assert.equal(guide.anchorRoutes["start-here-11"], `${chapter.route}#start-here`);
  const sequence = [chapter, ...chapter.topics, chapterFor("business-rules-and-validation")];
  for (const [i, page] of sequence.slice(0, -1).entries()) {
    const following = record(sequence[i + 1]);
    assert.equal(record(page).next.route, following.route);
    assert.equal(following.previous?.route ?? following.parentChapter?.route, page.route);
  }
  for (const topic of chapter.topics) {
    assert(overview.html.includes(`href="${topic.route}"`));
    assert(guide.introductionHtml.includes(`href="${topic.route}"`));
    for (const [, route, anchor] of record(topic).html.matchAll(/href="(#\/learn\/dynamics-365-crm\/security-and-administration(?:\/[^"#]+)?)(?:#([^"]+))?"/g)) {
      const target = sequence.find((page) => page.route === route);
      assert(target, route);
      if (anchor) assert(target.headings.some(({ id }) => id === anchor), `${route}#${anchor}`);
    }
  }
});

test("Part 11 distinguishes privileges, depth, cumulative grants, and column permissions", () => {
  const [layers, roles, privileges, levels, teams, columns, scenarios] = chapterFor("security-and-administration").topics.map(record);
  const tableLabels = (html) => [...html.matchAll(/<td><strong>([^<]+)<\/strong><\/td>/g)].map(([, label]) => label);
  assert.deepEqual(tableLabels(privileges.html), ["Create", "Read", "Write", "Delete", "Append", "Append To", "Assign", "Share"]);
  assert(privileges.html.includes("Append on both tables"));
  assert.match(privileges.html, /NOTE\["Note: the row you attach&lt;br\/&gt;Needs Append"\] --&gt;\|Attach note to request\| REQUEST\["Request: the receiving row&lt;br\/&gt;Needs Append To"\]/);
  assert(privileges.html.includes("part11-role-grid-example.svg"));
  const imagePath = path.join("learning", guide.slug, "images", "part11-role-grid-example.svg");
  const example = fs.readFileSync(path.join(root, "content", imagePath));
  assert.deepEqual(example, fs.readFileSync(path.join(root, "public", "content", imagePath)));
  for (const label of ["1. TABLE", "2. PRIVILEGE", "3. ACCESS LEVEL", "Service Request", "Read", "Business Unit"]) {
    assert(example.toString("utf8").includes(`>${label}</text>`), label);
  }
  const levelMatrix = [...levels.html.matchAll(/<tr>\s*<td><strong>([^<]+)<\/strong><\/td>\s*((?:<td>(?:Yes|No)<\/td>\s*){5})<\/tr>/g)]
    .map(([, label, cells]) => [label, ...cells.matchAll(/<td>(Yes|No)<\/td>/g)].map((value) => typeof value === "string" ? value : value[1]));
  assert.deepEqual(levelMatrix, [
    ["None", "No", "No", "No", "No", "No"],
    ["User", "Yes", "No", "No", "No", "No"],
    ["Business Unit", "Yes", "Yes", "No", "No", "No"],
    ["Parent: Child Business Units", "Yes", "Yes", "Yes", "Yes", "No"],
    ["Organization", "Yes", "Yes", "Yes", "Yes", "Yes"],
  ]);
  const sampleRows = [...levels.html.matchAll(/<th>(SR-\d+):[^<]+<\/th>/g)].map(([, row]) => row);
  const caseRows = [...levels.html.matchAll(/<strong>Rows reached<\/strong><span>([^<]+)<\/span>/g)]
    .map(([, text]) => text.match(/SR-\d+/g) ?? []);
  assert.equal((levels.html.match(/flow-explorer__case--expanded/g) ?? []).length, 5);
  assert.deepEqual(caseRows, levelMatrix.map(([, ...decisions]) => sampleRows.filter((_, i) => decisions[i] === "Yes")));
  assert.match(levels.html, /ROOT\["Northstar[^"\n]+"\] --&gt; SUPPORT[\s\S]+ROOT --&gt; FINANCE[\s\S]+SUPPORT --&gt; EAST[\s\S]+SUPPORT --&gt; WEST/);
  assert(levels.html.includes("Owning Business Unit"));
  assert(layers.html.includes("A column profile cannot open an app or grant access to a row."));
  assert(roles.html.includes("Does not grant general access to Dataverse data"));
  assert(teams.html.includes("A narrow role does not remove a wider role, share, or inherited grant."));
  assert.deepEqual(tableLabels(columns.html), ["Read", "Read unmasked", "Update", "Create"]);
  assert(columns.html.includes("a known, nonblank synthetic review value"));
  assert(columns.html.includes("does not cancel a grant from another"));

  const cases = scenarios.headings.filter(({ text }) => /^Scenario \d - /.test(text));
  assert.equal(cases.length, 7);
  for (const { id } of cases) {
    const section = scenarios.html.split(`<h2 id="${id}">`)[1].split("<h2 ")[0];
    for (const label of ["Problem", "Answer", "Verify"]) assert(section.includes(`<strong>${label}:</strong>`), `${id}: ${label}`);
  }
  const readVsWrite = scenarios.html.split('<h2 id="scenario-2-read-is-wider-than-write">')[1].split("<h2 ")[0];
  assert.match(readVsWrite, /OWN\["SR-101 in East&lt;br\/&gt;Owner: Casey"\][\s\S]+PEER\["SR-102 in East&lt;br\/&gt;Owner: Jordan"\]/);
  assert.match(readVsWrite, /OWN --&gt; EDIT\["Read: Yes&lt;br\/&gt;Write: Yes"\][\s\S]+PEER --&gt; READ\["Read: Yes&lt;br\/&gt;Write: No"\]/);
  assert(scenarios.html.includes("<strong>expected results</strong>, not live tests"));
});

test("Part 11 compares direct user and team assignments with the same Basic Read privilege", () => {
  const topic = chapterFor("security-and-administration").topics.find(({ slug }) => slug === "role-types");
  const { html, headings } = record(topic);
  assert(html.includes("not two separate role types"));
  assert(html.includes("<strong>User (Basic)</strong> on a privilege is an access level, not an assignment."));
  assert(html.includes("<strong>cannot be assigned a security role</strong>"));
  assert.match(html, /ROLE --&gt;\|Assign to User\| USER[\s\S]+ROLE --&gt;\|Assign to Team\| TEAM[\s\S]+TEAM --&gt;\|Casey is a member\| GRANTS/);
  const assignments = headings.findIndex(({ id }) => id === "check-direct-roles-and-roles-from-teams");
  assert(assignments >= 0 && assignments < headings.findIndex(({ id }) => id === "pick-a-built-in-role-for-the-job"));
  for (const result of [
    "she can read her own SR-101.",
    "she can read the team’s SR-103, but this role doesn’t grant Read on her SR-101.",
    "she can read <strong>both</strong> SR-101 and SR-103.",
  ]) {
    assert(html.includes(result), result);
  }
});

test("Part 11 embeds five unchanged Microsoft Learn references and keeps callout labels visible", () => {
  const figures = chapterFor("security-and-administration").topics.map(record)
    .flatMap(({ html }) => [...html.matchAll(screenshotCalloutFigures)])
    .filter(({ groups }) => groups.image.includes("/part11-learn-"));
  const imageDir = path.join("learning", guide.slug, "images");
  const { screenshots, attribution } = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part11-mslearn-sources.json"), "utf8"));
  const expected = [
    ["Team privileges only", "Direct User and Team"],
    ["Common parent", "Sibling units", "Role with a unit"],
    ["Advanced options", "Enable column security"],
    ["Read", "Read unmasked", "Update", "Create"],
    ["Choose the user", "Find what granted access"],
  ];
  assert.equal(figures.length, expected.length);
  assert.equal(screenshots.length, expected.length);
  for (const [i, { file, sha256, width, height }] of screenshots.entries()) {
    const { image, credit } = figures[i].groups;
    assert(credit.includes(`/images/${file}"`) && credit.includes(attribution), file);
    assert(!credit.includes("<details"), file);
    for (const label of expected[i]) assert(credit.includes(`<strong>${label}:</strong>`), label);
    const original = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.equal(createHash("sha256").update(original).digest("hex"), sha256, file);
    assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height], file);
    const svg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
    assert(svg.includes(`href="data:image/png;base64,${original.toString("base64")}"`), file);
  }
});

test("Part 11 labels actual roles, privileges, Read levels, and column security controls", () => {
  const chapter = chapterFor("security-and-administration");
  const imageDir = path.join("learning", guide.slug, "images");
  const captures = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part11-training-captures.json"), "utf8"));
  const expected = [
    ["role-types", "part11-training-role-list.png", ["Role name", "App Opener", "Approvals User"]],
    ["table-privileges", "part11-training-table-privileges.png",
      ["Permission Settings", "No Access preset", "Create and Assign", "Read and Share", "Write and Append", "Delete and Append To"]],
    ["access-levels", "part11-training-read-levels.png", ["Read and Write", "User", "Parent Child Business Unit", "Organization", "Business Unit", "None"]],
    ["column-security-profiles", "part11-training-column-checkbox.png",
      ["General settings", "Enable column security", "Masking rule"]],
    ["column-security-profiles", "part11-training-profile-users.png",
      ["Add Users", "Profile name", "Permissions and members"]],
    ["column-security-profiles", "part11-training-profile-teams.png",
      ["Current team assignments", "Add Teams"]],
    ["table-privileges", "part11-training-role-editor-tables.png",
      ["Three role tabs", "Show all tables", "Table and logical name", "Custom Tables group", "Ownership and preset"]],
    ["table-privileges", "part11-training-role-editor-misc.png",
      ["Miscellaneous privileges", "Display name and key", "Activate Business Rules"]],
    ["table-privileges", "part11-training-role-editor-privacy.png",
      ["Privacy privileges", "Display name and key", "Export to Excel"]],
  ];
  assert.deepEqual(captures.map(({ file }) => file), expected.map(([, file]) => file));
  for (const [i, { file, width, height, sha256 }] of captures.entries()) {
    const [slug, , labels] = expected[i];
    const { html } = record(chapter.topics.find((topic) => topic.slug === slug));
    const figure = [...html.matchAll(screenshotCalloutFigures)]
      .map(({ groups }) => groups).find(({ credit }) => credit.includes(`/images/${file}"`));
    assert(figure, file);
    assert(!figure.credit.includes("<details"), file);
    assert(figure.credit.includes("training"), file);
    for (const label of labels) assert(figure.credit.includes(`<strong>${label}:</strong>`), label);
    const original = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height], file);
    assert.equal(createHash("sha256").update(original).digest("hex"), sha256, file);
    assert(fs.readFileSync(path.join(root, "public", "content", figure.image), "utf8")
      .includes(`href="data:image/png;base64,${original.toString("base64")}"`), file);
  }
});

test("Part 11 distinguishes per-table row privileges from platform tasks and privacy privileges", () => {
  const chapter = chapterFor("security-and-administration");
  const privileges = chapter.topics.find(({ slug }) => slug === "table-privileges");
  const roles = chapter.topics.find(({ slug }) => slug === "role-types");
  const { html, headings } = record(privileges);
  assert(headings.some(({ id }) => id === "inspect-the-role-not-just-its-name"));
  assert(record(roles).html.includes(`href="${privileges.route}#find-the-three-areas-of-a-role"`));
  assert.match(html, /Record ownership<\/strong> describes who can own a row/);
  assert.match(html, /Activate Business Rules[\s\S]+not whether a user can edit a request/);
  assert.match(html, /Export to Excel[\s\S]+grant row Read/);
  assert.match(html, /<strong>Organization<\/strong> \(grant the task\) and <strong>None<\/strong> \(no grant from this role\)/);
});

test("Part 11 column security requires an eligible secured column, existing row access, and a matching grant", () => {
  const topic = chapterFor("security-and-administration").topics.find(({ slug }) => slug === "column-security-profiles");
  const { html } = record(topic);
  for (const phrase of [
    "primary name column had the same checkbox disabled",
    "<strong>The caller already has the table privilege and row access.</strong>",
    "<strong>Users &gt; Add Users</strong>",
    "<strong>Teams &gt; Add Teams</strong>",
    "adding a member without setting the column permission is not enough",
    "System Administrators bypass column security.",
    "The profile must not make that other row accessible.",
    "<strong>expected results</strong>, not changes made in the training environment",
  ]) {
    assert(html.toLowerCase().includes(phrase.toLowerCase()), phrase);
  }
});

test("Part 12 preserves its eight bookmarks and teaches separate form and table rules", () => {
  const chapter = chapters[11];
  assert.equal(chapter.slug, "business-rules-and-validation");
  const { html, headings } = record(chapter);
  const steps = headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  for (const { id } of steps) assert.equal(guide.anchorRoutes[id], `${chapter.route}#${id}`);
  assert.equal(guide.anchorRoutes["start-here-12"], `${chapter.route}#start-here`);
  const section = (step) => html.split(`<h2 id="${steps[step - 1].id}">`)[1].split("<h2 ")[0];
  const form = section(4);
  assert(form.includes("Resolution Summary Required - Form") && form.includes("actual Main form by name"));
  assert(form.includes("<strong>Set Business Required</strong>") && form.includes("Not Business Required (Optional)"));
  assert(form.includes("not what it contains") && !form.includes("<strong>Show Error Message</strong>"));
  assert(form.includes(`href="${chapter.route}#${steps[5].id}"`));
  const table = section(5);
  assert(table.includes("<strong>Entity</strong>") && table.includes("<strong>Request Stage equals Resolved</strong>"));
  assert(table.includes("<strong>Resolution Summary does not contain data</strong>") && table.includes("<strong>AND</strong>"));
  assert(table.includes("<strong>Show Error Message</strong>") && table.includes("Leave <strong>× No</strong> empty"));
  assert(section(6).includes("form rule first"));
  const testing = section(7);
  assert(testing.includes("The asterisk goes away. The text stays."));
  assert(testing.includes("verify the row is unchanged"));
  assert(testing.includes("Not tested") && testing.includes("text made of spaces"));
});

test("Part 12 compares the designer tools, seven actions, and evaluation timing", () => {
  const chapter = chapters[11];
  const { html, headings } = record(chapter);
  const ids = ["business-rule-designer-tools", "types-of-business-rule-actions", "when-business-rules-run-triggers"];
  for (const id of ids) {
    assert(headings.some((heading) => heading.id === id && heading.level === 3), id);
    assert(html.includes(`href="${chapter.route}#${id}"`), id);
  }
  const [tools, actions, timing] = ids.map((id) => html.split(`<h3 id="${id}">`)[1].split(/<h[23] /)[0]);
  for (const label of ["Components", "Condition", "✓ Yes", "× No", "Properties → Apply", "Business Rule (Text View)"]) {
    assert(tools.includes(`<strong>${label}</strong>`), label);
  }
  assert(html.includes(`href="${chapter.route}#b-set-the-name-scope-and-condition"`));
  const actionRows = [...actions.matchAll(/<tr>\s*<td><strong>([^<]+)<\/strong><\/td>([\s\S]*?)<\/tr>/g)];
  const serverActions = ["Set Field Value", "Set Default Value", "Show Error Message"];
  const formActions = ["Lock/Unlock", "Set Visibility", "Set Business Required", "Recommendation"];
  assert.deepEqual(actionRows.map(([, action]) => action), [...serverActions, ...formActions]);
  for (const [, action, row] of actionRows) {
    const scope = serverActions.includes(action) ? "Form; also server with <strong>Entity</strong> scope" : "Model-driven form only";
    assert(row.includes(`<td>${scope}</td>`), action);
  }
  assert(actions.includes("without replacing an existing value"));
  assert(actions.includes("only if the user accepts it"));
  assert(timing.includes("no Trigger tile or event dropdown"));
  assert(timing.includes("checks the current value"));
  for (const label of ["Form opens (form load)", "Relevant field changes (on the form)", "Row is saved (Dataverse server)"]) {
    assert(timing.includes(`>${label}</p>`), label);
  }
  assert(timing.includes("Create or update a request") && timing.includes("before you select Save"));
  assert(timing.includes("does not scan or fix existing rows in bulk"));
  assert.equal((timing.match(/flow-explorer__case--expanded/g) ?? []).length, 3);
});

test("Part 12 renders accessible diagrams and keeps the evaluation and save examples expanded", () => {
  const { html } = record(chapters[11]);
  const diagrams = [...html.matchAll(/<pre class="mermaid" aria-label="Diagram">([\s\S]*?)<\/pre>/g)].map(([, diagram]) => diagram);
  assert.equal(diagrams.length, 4);
  assert(diagrams.every((diagram) => diagram.includes("accTitle:") && diagram.includes("accDescr:")));
  assert.match(diagrams[0], /Q --&gt;\|Yes\| REQUIRED[\s\S]*Q --&gt;\|No\| OPTIONAL/);
  assert.match(diagrams[1], /SOL\[[^\n]+\] --&gt; TABLE\[[^\n]+\] --&gt; RULES\[/);
  assert.match(diagrams[2], /BOTH --&gt;\|Yes\| ERROR[\s\S]*BOTH --&gt;\|No\| PASS/);
  assert.match(diagrams[3], /V\["1\. Validate[^\n]+ --&gt; S\["2\. Save[^\n]+ --&gt; A\["3\. Activate[^\n]+ --&gt; T\["4\. Test/);
  assert.equal((html.match(/flow-explorer__case--expanded/g) ?? []).length, 5);
  assert(!html.includes("<details"));
});

test("Part 12 displays the unchanged Microsoft Learn screens with visible click labels", () => {
  const { html } = record(chapters[11]);
  const imageDir = path.join("learning", guide.slug, "images");
  const { source, attribution, screenshots } = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part12-mslearn-sources.json"), "utf8"));
  const figures = [...html.matchAll(screenshotCalloutFigures)];
  const labels = [
    ["New business rule", "Active-only filter", "Scope", "Referenced columns"],
    ["Scope menu", "Properties", "Field", "Operator"],
    ["Yes branch", "No branch"],
    ["Add a clause", "Choose the field"],
  ];
  assert.equal(figures.length, labels.length);
  assert.equal(screenshots.length, labels.length);
  assert(html.includes(`href="${source}"`));
  assert(html.includes("not a deployed Northstar app"));
  for (const [index, { file, sha256, width, height }] of screenshots.entries()) {
    const { image, credit } = figures[index].groups;
    assert(credit.includes(`/images/${file}"`) && credit.includes(attribution), file);
    assert(!credit.includes("<details"), file);
    for (const label of labels[index]) assert(credit.includes(`<strong>${label}:</strong>`), label);
    const original = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.equal(createHash("sha256").update(original).digest("hex"), sha256, file);
    assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height], file);
    const calloutSvg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
    assert(calloutSvg.includes(`href="data:image/png;base64,${original.toString("base64")}"`), file);
  }
});

test("Part 12 sequences a labeled action gallery and a limitations practice page", () => {
  const chapter = chapters[11];
  assert.equal(chapter.sequenceTopics, true);
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), ["action-gallery", "scenarios"]);
  const [gallery, scenarios] = chapter.topics;
  const sequence = [chapter, gallery, scenarios, chapters[12]];
  const records = sequence.map(record);
  for (let i = 0; i < sequence.length - 1; i++) {
    assert.equal(records[i].next.route, sequence[i + 1].route);
    assert.equal(records[i + 1].previous?.route ?? records[i + 1].parentChapter?.route, sequence[i].route);
  }
  for (const { route } of chapter.topics) {
    assert(records[0].html.includes(`href="${route}"`));
    assert(guide.introductionHtml.includes(`href="${route}"`));
  }

  const galleryPage = records[1];
  const imageDir = path.join("learning", guide.slug, "images");
  const examples = [
    ["set-field-value", "set-field-value", "Normal can become High"],
    ["set-default-value", "set-default-value", "High stays High"],
    ["show-error-message", "show-error-message", "the save stops"],
    ["lock-or-unlock-a-field", "lock-unlock", "read-only"],
    ["set-visibility", "set-visibility", "not the data"],
    ["set-business-required", "set-business-required", "Business Required"],
    ["recommendation", "recommendation", "if accepted"],
  ];
  assert(galleryPage.html.includes("<strong>labeled teaching illustrations</strong>, not live Power Apps captures"));
  assert.equal((galleryPage.html.match(/<img [^>]*part12-action-/g) ?? []).length, examples.length);
  for (const [heading, file, label] of examples) {
    const block = galleryPage.html.split(`<h2 id="${heading}">`)[1]?.split("<h2 ")[0];
    const asset = `part12-action-${file}.svg`;
    assert(block?.includes(`/images/${asset}`) && block.includes("<strong>Check:</strong>"), heading);
    const illustration = fs.readFileSync(path.join(root, "content", imageDir, asset), "utf8");
    assert.equal(illustration, fs.readFileSync(path.join(root, "public", "content", imageDir, asset), "utf8"));
    for (const text of ["<title ", "<desc ", "TEACHING ILLUSTRATION", "Apply", label]) assert(illustration.includes(text), asset);
  }

  const practicePage = records[2];
  const cases = practicePage.headings.filter(({ text }) => /^Scenario \d - /.test(text));
  const answers = [
    "Show Error Message",
    "Set Default Value",
    "Default choice",
    "scheduled Power Automate cloud flow",
    "synchronous Dataverse plug-in",
    "Dataverse column-level security",
    "multi-select Choices",
    "effective new stage",
  ];
  assert.deepEqual(cases.map(({ text }) => Number(text.match(/^Scenario (\d)/)[1])), [1, 2, 3, 4, 5, 6, 7, 8]);
  for (const [i, { id }] of cases.entries()) {
    const block = practicePage.html.split(`<h2 id="${id}">`)[1].split("<h2 ")[0];
    for (const label of ["Problem", "Answer", "Try it"]) assert(block.includes(`<strong>${label}:</strong>`), id);
    assert(block.includes(answers[i]), id);
  }
  assert.equal((practicePage.html.match(/flow-explorer__case--expanded/g) ?? []).length, 3);
  assert(!practicePage.html.includes("<details"));
  for (const page of [galleryPage, practicePage]) {
    for (const [, route, anchor] of page.html.matchAll(/href="(#\/learn\/dynamics-365-crm\/business-rules-and-validation(?:\/[\w-]+)?)(?:#([^"]+))?"/g)) {
      const destination = [chapter, ...chapter.topics].find((item) => item.route === route);
      assert(destination, route);
      if (anchor) assert(record(destination).headings.some(({ id }) => id === anchor), `${route}#${anchor}`);
    }
  }
});

test("Part 13 keeps its eight bookmarks and reads in order through five walkthroughs", () => {
  const chapter = chapters[12];
  assert.equal(chapter.slug, "business-process-flows");
  assert.equal(chapter.sequenceTopics, true);
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), [
    "add-a-business-process-flow", "designer-actions", "process-bar-commands",
    "replace-a-business-process-flow", "javascript-events",
  ]);
  const { html, headings } = record(chapter);
  const steps = headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  for (const { id } of steps) assert.equal(guide.anchorRoutes[id], `${chapter.route}#${id}`);
  assert.equal(guide.anchorRoutes["start-here-13"], `${chapter.route}#start-here`);
  assert.match(html, /ROUTE --&gt;\|No: Standard\| WORK[\s\S]*ROUTE --&gt;\|Yes: Specialist\| REVIEW[\s\S]*REVIEW --&gt; WORK/);
  const sequence = [chapter, ...chapter.topics, chapters[13]];
  const pages = sequence.map(record);
  for (let i = 0; i < sequence.length - 1; i++) {
    assert.equal(pages[i].next.route, sequence[i + 1].route);
    assert.equal(pages[i + 1].previous?.route ?? pages[i + 1].parentChapter?.route, sequence[i].route);
  }
  for (const topic of chapter.topics) {
    assert(html.includes(`href="${topic.route}"`));
    assert(guide.introductionHtml.includes(`href="${topic.route}"`));
  }
  const [, add, actions, runtime, replace, events] = pages;
  assert(add.html.includes("immediately preceding stage") && add.html.includes("Validate → Save → Activate"));
  assert(actions.html.includes("As a Business Process Flow action step") && actions.html.includes("When a row is selected"));
  assert(actions.html.includes("last-stage exit workflow isn’t a reliable completion trigger"));
  assert(runtime.html.includes("selected stage") && runtime.html.includes("doesn’t by itself change the active stage"));
  assert(replace.html.includes("does not migrate stage history") && replace.html.includes("losing unsaved data"));
  assert(events.html.includes("You don’t add these five event names in the form designer."));
  for (const page of [actions, replace, events]) {
    assert.equal((page.html.match(/flow-explorer__case--expanded/g) ?? []).length, 3);
    assert(!page.html.includes("<details"));
  }
});

test("Part 13 follows one request through five labeled stages and shows the Assessment gate", () => {
  const chapter = chapters[12];
  const { html, headings } = record(chapter);
  const anchor = "worked-example-follow-one-service-request";
  assert(headings.some(({ id, level }) => id === anchor && level === 2));
  for (const page of [html, guide.introductionHtml]) {
    assert(page.includes(`href="${chapter.route}#${anchor}"`));
  }
  const example = html.split(`<h2 id="${anchor}">`)[1].split("<h2 ")[0];
  const images = [...example.matchAll(/<img [^>]*src="[^"]*\/(part13-stage-[^"]+\.svg)"[^>]*alt="([^"]+)"/g)];
  const stages = [
    ["intake", "Request Title", "Next Stage"],
    ["assessment", "Assessment Summary", "Blank (required)"],
    ["specialist-review", "Specialist Review Note", "Specialist route only"],
    ["work", "Work Notes", "Both routes rejoin here"],
    ["resolution", "Resolution Summary", "Finish"],
  ];
  assert.deepEqual(images.map(([, image]) => image), stages.map(([name]) => `part13-stage-${name}.svg`));
  const imageDir = path.join("learning", guide.slug, "images");
  for (const [index, [name, field, label]] of stages.entries()) {
    const [, image, alt] = images[index];
    assert(alt.includes("SR-013") && alt.includes(field), name);
    const asset = fs.readFileSync(path.join(root, "content", imageDir, image), "utf8");
    assert.equal(asset, fs.readFileSync(path.join(root, "public", "content", imageDir, image), "utf8"));
    for (const text of ["SR-013", field, label, "ACTIVE STAGE", "TEACHING ILLUSTRATION", "<title ", "<desc "]) {
      assert(asset.includes(text), `${name}: ${text}`);
    }
  }
  assert.match(example, /COMPLETE --&gt;\|No\| BLOCKED[\s\S]*COMPLETE --&gt;\|Yes\| ROUTE/);
  assert.match(example, /ROUTE --&gt;\|Standard\| WORK[\s\S]*ROUTE --&gt;\|Specialist\| REVIEW[^\n]+ --&gt; WORK/);
  assert(example.includes("not captures from a live Northstar app"));
  assert(example.includes("<td>Finished</td>") && example.includes("<td>Still In Progress unless it is updated separately</td>"));
  assert(!example.includes("<details"));
});

test("Part 13 renders seven expanded screenshot figures with unmodified source images", () => {
  const chapter = chapters[12];
  const figures = [chapter, ...chapter.topics].map(record).flatMap(({ html }) => [...html.matchAll(screenshotCalloutFigures)]);
  const imageDir = path.join("learning", guide.slug, "images");
  const { screenshots, attribution } = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part13-mslearn-sources.json"), "utf8"));
  const expected = [
    ["part13-learn-runtime-bar.png", "Process bar"],
    ["part13-learn-add-data-step.png", "Stage Details"],
    ["part13-learn-branch-condition.png", "No path"],
    ["part13-learn-action-step.png", "Execute Process"],
    ["part13-learn-runtime-bar.png", "Next Stage"],
    ["part13-learn-action-step.png", "Order Process Flow"],
    ["part16-learn-execution-context.png", "Execution context"],
  ];
  assert.equal(figures.length, expected.length);
  assert.equal(screenshots.length, 4);
  for (const [index, [name, label]] of expected.entries()) {
    const { image, credit } = figures[index].groups;
    assert(credit.includes(`/images/${name}"`) && credit.includes(attribution), name);
    assert(credit.includes(`<strong>${label}:</strong>`) && !credit.includes("<details"), label);
    const original = fs.readFileSync(path.join(root, "content", imageDir, name));
    const source = screenshots.find(({ file }) => name === file);
    if (source) {
      assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, name)));
      assert.equal(createHash("sha256").update(original).digest("hex"), source.sha256, name);
      assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [source.width, source.height], name);
    }
    const svg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
    assert(svg.includes(`href="data:image/png;base64,${original.toString("base64")}"`), name);
  }
});

test("Part 13's read-only tracer registers five process hooks once and logs the right event data", () => {
  const source = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "topics",
    "business-process-flows", "javascript-events.md"), "utf8");
  const code = /```javascript\r?\n([\s\S]*?)\r?\n```/.exec(source)?.[1];
  assert(code);
  const log = [];
  const warnings = [];
  const sandbox = { window: {}, console: { info: (...args) => log.push(args), warn: (text) => warnings.push(text) } };
  runInNewContext(code, sandbox, { filename: "part13-bpf-event-trace.js" });
  const { register } = sandbox.NorthstarTraining.BpfEventTrace;
  const names = ["OnStageSelected", "OnPreStageChange", "OnStageChange", "OnPreProcessStatusChange", "OnProcessStatusChange"];
  const listeners = new Map(names.map((name) => [name, []]));
  let status = "active";
  const process = { getStatus: () => status };
  for (const event of names) {
    process[`add${event}`] = (handler) => listeners.get(event).push(handler);
    process[`remove${event}`] = (handler) => {
      listeners.set(event, listeners.get(event).filter((entry) => entry !== handler));
    };
  }
  const form = { data: { process } };
  const context = (args) => ({ getFormContext: () => form, getEventArgs: () => args });
  assert.throws(() => register(), /Pass execution context as first parameter/);
  register({ getFormContext: () => ({ data: { process: { ...process, removeOnStageSelected: undefined } } }) });
  assert.equal(warnings.length, 1);
  assert(names.every((name) => listeners.get(name).length === 0), "Unsupported forms must not register a partial set");
  register(context());
  register(context());
  for (const name of names) assert.equal(listeners.get(name).length, 1, name);
  for (const name of names.slice(0, 3)) {
    listeners.get(name)[0](context({ getStage: () => ({ getName: () => "Work" }), getDirection: () => "Next" }));
  }
  listeners.get("OnPreProcessStatusChange")[0](context());
  status = "finished";
  listeners.get("OnProcessStatusChange")[0](context());
  assert.deepEqual(log.map(([, name, data]) => [name, data.direction, data.eventStage, data.processStatus]), [
    ["OnStageSelected", "Next", "Work", "active"],
    ["OnPreStageChange", "Next", "Work", "active"],
    ["OnStageChange", "Next", "Work", "active"],
    ["OnPreProcessStatusChange", null, null, "active"],
    ["OnProcessStatusChange", null, null, "finished"],
  ]);
});

test("Part 14 keeps the approval lab bookmarks and sequences seven lessons", () => {
  const chapter = chapters[13];
  assert.equal(chapter.slug, "power-automate-cloud-flows");
  assert.equal(chapter.sequenceTopics, true);
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), [
    "cloud-flow-basics", "trigger-settings-and-scope", "flow-controls", "data-actions-and-expressions",
    "connectors-and-connections", "reliability-and-best-practices", "flow-configuration-playbook",
  ]);
  const { html, headings } = record(chapter);
  const steps = headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  for (const { id } of steps) assert.equal(guide.anchorRoutes[id], `${chapter.route}#${id}`);
  assert.equal(guide.anchorRoutes["start-here-14"], `${chapter.route}#start-here`);
  assert(html.includes("Create an approval") && html.includes("Wait for an approval"));
  const sequence = [chapter, ...chapter.topics, chapterFor("classic-workflows")];
  const pages = sequence.map(record);
  for (let i = 0; i < sequence.length - 1; i++) {
    assert.equal(pages[i].next.route, sequence[i + 1].route);
    assert.equal(pages[i + 1].previous?.route ?? pages[i + 1].parentChapter?.route, sequence[i].route);
  }
  for (const { route } of chapter.topics) {
    assert(html.includes(`href="${route}"`));
    assert(guide.introductionHtml.includes(`href="${route}"`));
  }
});

test("Part 14 distinguishes trigger filters, control scopes, connection identity, and retry safety", () => {
  const [basics, trigger, controls, data, connectors, reliability] = chapters[13].topics.map(record).map(({ html }) => html);
  const required = [
    [basics, ["Manually trigger a flow", "Preview for SR-014", "no email and no Dataverse update"]],
    [trigger, ["<strong>User</strong>", "<strong>Business Unit</strong>", "<strong>Parent: Child Business Unit</strong>",
      "<strong>Organization</strong>", "any listed column is present", "ns_approvalstate eq 100000001",
      "@not(empty(trim(coalesce(", "no run is created", "doesn’t switch Outlook or Teams identity", "Split On"]],
    [controls, ["Condition", "Switch", "Apply to each", "Do until", "Scope (Control)", "Parallel branch", "Terminate",
      "A scope is not a database transaction", "Never approve by default"]],
    [data, ["Get a row by ID", "List rows", "upsert", "Select", "Filter array", "Parse JSON", "explicit <code>null</code>",
      "checking one page doesn’t prove the job is complete", "does <strong>not</strong> turn an existing empty string"]],
    [connectors, ["Microsoft Dataverse", "Approvals", "Office 365 Outlook", "Microsoft Teams", "SharePoint",
      "Excel Online (Business)", "HTTP / custom connector", "connection reference", "environment variables", "Run-only users"]],
    [reliability, ["Has failed", "Has timed out", "A timeout isn’t proof that nothing happened",
      "Do not automatically send a second approval", "Flow limits and configuration"]],
  ];
  for (const [page, phrases] of required) {
    for (const phrase of phrases) assert(page.includes(phrase), phrase);
    assert(!page.includes("<details"));
  }
  for (const page of [trigger, reliability]) {
    assert.equal((page.match(/flow-explorer__case--expanded/g) ?? []).length, 3);
  }
  for (const page of [basics, controls, data, connectors]) {
    assert.match(page, /<pre class="mermaid" aria-label="Diagram">[\s\S]+accTitle:[\s\S]+accDescr:/);
  }
});

test("Part 14 shows where to enter AND and OR trigger conditions and how to test them", () => {
  const { html, headings } = record(chapters[13].topics[1]);
  assert(headings.some(({ id }) => id === "add-a-trigger-condition-in-settings"));
  assert(html.includes("Settings → Trigger conditions → + Add"));
  assert(html.includes("<code>@</code>") && html.includes("both must be true"));
  assert(html.includes("@not(empty(trim(coalesce("));
  assert(html.includes("@or(equals(triggerBody()?['ns_submissionchannel'], 'Portal'), equals(triggerBody()?['ns_submissionchannel'], 'Agent Desk'))"));
  for (const sample of ["spaces-only attempt ID", "Draft + valid attempt ID", "repeat of <code>SR-014-A1</code>"]) {
    assert(html.includes(sample), sample);
  }
  for (const label of ["Concurrency control", "Split On", "Secure Inputs / Secure Outputs", "Delay until", "Run as"]) {
    assert(html.includes(`<strong>${label}</strong>`), label);
  }
  assert(html.includes("no-side-effect diagnostic flow"));
});

test("Part 14's configuration playbook maps references and preserves failures after Finally", () => {
  const [, , , , connections, reliability, playbook] = chapters[13].topics;
  const { html, headings } = record(playbook);
  const sections = ["set-up-and-verify-connection-references", "wire-try-catch-and-finally",
    "catch-the-failure-you-actually-have", "test-the-wiring-without-sending-anything"];
  assert.deepEqual(headings.map(({ id }) => id), sections);
  assert(record(connections).html.includes(`href="${playbook.route}#${sections[0]}"`));
  assert(record(reliability).html.includes(`href="${playbook.route}#${sections[1]}"`));
  for (const label of ["target-environment connection", "Check dependent flows before changing a shared reference.",
    "normal business rejection", "not a guarantee on cancellation", "not-a-number", "not a recursive list",
    "Terminate → Failed"]) {
    assert(html.includes(label), label);
  }
  const catchRow = /<tr>\s*<td><strong>Catch<\/strong><\/td>([\s\S]*?)<\/tr>/.exec(html)?.[1];
  assert(catchRow?.includes("<td><strong>Try</strong></td>"));
  const statuses = "<strong>Is successful</strong>, <strong>Has failed</strong>, <strong>Has timed out</strong>, <strong>Is skipped</strong>";
  assert(catchRow.includes("<strong>Has failed</strong>, <strong>Has timed out</strong> only"));
  assert(!catchRow.includes("<strong>Is skipped</strong>"));
  for (const [card, dependency] of [["Finally", "Catch"], ["Check final status", "Finally"]]) {
    const row = new RegExp(`<tr>\\s*<td><strong>${card}<\\/strong>[^<]*<\\/td>([\\s\\S]*?)<\\/tr>`).exec(html)?.[1];
    assert(row?.includes(`<td><strong>${dependency}</strong></td>`) && row.includes(statuses), card);
  }
  assert(html.includes("and(equals(actions('Try')?['status'], 'Succeeded'), equals(actions('Finally')?['status'], 'Succeeded'))"));
  assert.match(html, /CATCH --&gt;\|Succeeded, failed, or timed out\| FINAL[\s\S]*SKIP --&gt;\|Skipped is enabled\| FINAL[\s\S]*CHECK --&gt;\|No\| FAIL/);
});

test("Part 14 shows Scope properties, control inputs, and separate environment bindings", () => {
  const chapter = chapters[13];
  const overview = record(chapter).html;
  const controls = chapter.topics.find(({ slug }) => slug === "flow-controls");
  const connections = chapter.topics.find(({ slug }) => slug === "connectors-and-connections");
  const playbook = chapter.topics.find(({ slug }) => slug === "flow-configuration-playbook");
  for (const [topic, anchor] of [
    [controls, "see-a-scope-and-its-properties"],
    [connections, "configure-and-deploy-a-connection-reference"],
    [playbook, "wire-try-catch-and-finally"],
  ]) {
    assert(record(topic).headings.some(({ id }) => id === anchor), anchor);
    assert(overview.includes(`href="${topic.route}#${anchor}"`), anchor);
  }
  const { html: controlHtml } = record(controls);
  assert(controlHtml.includes("A Scope has no service connection of its own."));
  for (const label of ["Display name", "Actions inside", "Settings → Run after", "Tracking", "Run history → Scope status"]) {
    assert(controlHtml.includes(`<strong>${label}</strong>`), label);
  }
  assert.equal((controlHtml.match(/flow-explorer__case--expanded/g) ?? []).length, 4);
  const { html: connectionHtml } = record(connections);
  for (const property of ["Display name", "Name", "Description", "Connector", "Connection"]) {
    assert(connectionHtml.includes(`<td><strong>${property}</strong></td>`), property);
  }
  assert.match(connectionHtml, /REF --&gt;\|DEV binding\| DEV[\s\S]*REF --&gt;\|TEST binding\| QA/);
});

test("Part 14 shows the approved reference screens with their labels expanded", () => {
  const figures = chapters[13].topics.map(record).flatMap(({ html }) => [...html.matchAll(screenshotCalloutFigures)]);
  const imageDir = path.join("learning", guide.slug, "images");
  const { screenshots, attribution } = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part14-mslearn-sources.json"), "utf8"));
  const labels = [
    ["Change type", "Scope", "Select columns", "Filter rows"],
    ["Settings tab", "Concurrency control", "Add a condition"],
    ["Scope header", "Add inside the Scope", "Actions in this Scope"],
    ["Parameters tab", "AND or OR group", "One comparison row", "New item"],
    ["Parameters and Settings", "Dynamic content"],
    ["Display name", "Name", "Description", "Connector", "Connection and Refresh", "Create"],
    ["Prior action or scope", "Timeout and skipped", "Has failed"],
    ["Settings on Catch", "Run after", "Try is the dependency", "Has timed out", "Has failed", "Tracked properties"],
  ];
  assert.equal(figures.length, labels.length);
  assert.equal(screenshots.length, labels.length);
  for (const [index, { file, sha256, width, height }] of screenshots.entries()) {
    const { image, credit } = figures[index].groups;
    assert(credit.includes(`/images/${file}"`) && credit.includes(attribution), file);
    assert(!credit.includes("<details"), file);
    for (const label of labels[index]) assert(credit.includes(`<strong>${label}:</strong>`), label);
    const original = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.equal(createHash("sha256").update(original).digest("hex"), sha256, file);
    assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height], file);
    const svg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
    assert(svg.includes(`href="data:image/png;base64,${original.toString("base64")}"`), file);
  }
});

test("Part 15 sequences six visual guides without adding numbered parts", () => {
  const chapter = chapterFor("classic-workflows");
  assert.equal(chapter.sequenceTopics, true);
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), [
    "workflow-types", "designer-settings", "workflow-steps",
    "background-workflow", "real-time-workflow", "troubleshooting-and-migration",
  ]);
  const sequence = [chapter, ...chapter.topics, chapterFor("programming-foundations")];
  const overview = record(chapter);
  assert.equal(overview.chapterCount, 30);
  for (const [i, page] of sequence.slice(0, -1).entries()) {
    assert.equal(record(page).next.route, sequence[i + 1].route);
    const following = record(sequence[i + 1]);
    assert.equal(following.previous?.route ?? following.parentChapter?.route, page.route);
  }
  for (const topic of chapter.topics) {
    for (const html of [overview.html, guide.introductionHtml]) {
      assert(html.includes(`href="${topic.route}"`), topic.slug);
    }
  }
});

test("Part 15 distinguishes launch paths, execution modes, scopes, and cancellation results", () => {
  const [types, settings, steps, background, realtime, troubleshooting] = chapterFor("classic-workflows").topics.map(record);
  const samples = [
    [types, ["Background workflow", "Real-time workflow", "As an on-demand process", "As a child process", "process template"]],
    [settings, ["Parent: Child Business Units", "Scope is not identity.", "After does not mean after commit."]],
    [steps, ["Conditional Branch", "Default Action", "Parallel Wait Branch", "Start Child Workflow", "Form Assistant"]],
    [background, ["Clear all automatic event checkboxes", "Does Not Contain Data", "Follow-up Note", "System Job"]],
    [realtime, ["Record is created → After", "Status: Canceled", "New row not saved", "Create-only workflow", "Intake Reference"]],
    [troubleshooting, ["Process Session", "Business Process Error", "does not prove that earlier work had no effect", "Account for queued work"]],
  ];
  for (const [{ html }, phrases] of samples) {
    for (const phrase of phrases) assert(html.includes(phrase), phrase);
    assert(!html.includes("<details"));
  }
  for (const { html } of [types, background]) {
    assert.equal((html.match(/flow-explorer__case--expanded/g) ?? []).length, 2);
  }
  for (const { html } of [steps, realtime, troubleshooting]) {
    assert.match(html, /<pre class="mermaid" aria-label="Diagram">[\s\S]+accTitle:[\s\S]+accDescr:/);
  }
});

test("Part 15 illustrates each real-time event and groups the Add Step choices", () => {
  const [, settings, steps] = chapterFor("classic-workflows").topics.map(record);
  const events = [
    ["Record is created", "Not available", "Fixed"],
    ["Record status changes", "Available", "Available"],
    ["Record is assigned", "Available", "Available"],
    ["Record fields change", "Available", "Available"],
    ["Record is deleted", "Fixed", "Not available"],
  ];
  assert(settings.headings.some(({ id }) => id === "before-and-after-are-not-background-settings"));
  for (const [event, before, after] of events) {
    assert(settings.html.includes(`<td><strong>${event}</strong></td>\n<td>${before}</td>\n<td>${after}</td>`), event);
  }
  assert.match(settings.html, /BEFORE\["Before&lt;br\/&gt;PreOperation"\] --&gt; CORE[\s\S]+CORE --&gt; AFTER\["After&lt;br\/&gt;PostOperation"\][\s\S]+AFTER --&gt;\|Operation succeeds\| COMMIT/);
  const panels = [
    [settings, "event-timing", ["Before", "After", ...events.map(([event]) => event)]],
    [steps, "branch-steps", ["Stage", "Check Condition", "Conditional Branch", "Default Action"]],
    [steps, "record-steps", ["Create Record", "Update Record", "Assign Record", "Change Status", "Send Email", "Perform Action"]],
    [steps, "control-steps", ["Start Child Workflow", "Wait Condition", "Parallel Wait Branch", "Stop Workflow", "Custom step"]],
  ];
  const images = path.join("learning", guide.slug, "images");
  for (const [page, name, labels] of panels) {
    const file = `part15-workflow-${name}.svg`;
    assert(new RegExp(`<img src="[^"]+/${file}" alt="[^"]+"`).test(page.html), file);
    const original = fs.readFileSync(path.join(root, "content", images, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", images, file)));
    const illustration = original.toString("utf8");
    for (const label of labels) assert(illustration.includes(`>${label}</text>`), label);
    assert(illustration.includes("TEACHING ILLUSTRATION"));
  }
  assert.match(steps.html, /<strong>Wait Condition<\/strong><\/td>\n<td>Background only\./);
  assert.match(steps.html, /<strong>Perform Action<\/strong><\/td>\n<td>Where offered/);
});

test("Part 15 renders seven unchanged designer screenshots with readable callouts", () => {
  const pages = chapterFor("classic-workflows").topics.map(record);
  const figures = pages.flatMap(({ html }) => [...html.matchAll(screenshotCalloutFigures)]);
  const imageDir = path.join("learning", guide.slug, "images");
  const { screenshots, attribution } = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part15-mslearn-sources.json"), "utf8"));
  const labels = [
    ["Category and Entity", "Run in the background"],
    ["Available to Run", "Scope", "Timing and event checkbox", "Record fields change", "Delete is Before only", "Execute as"],
    ["Add Step", "Check Condition", "Indented action"],
    ["Target field and token", "Look for and source field", "Default value"],
    ["Target and Set Properties"],
    ["Flow menu", "Run Workflow section"],
    ["Delete completed jobs"],
  ];
  assert.equal(figures.length, labels.length);
  assert.equal(screenshots.length, labels.length);
  for (const [i, { file, sha256, width, height }] of screenshots.entries()) {
    const { image, credit } = figures[i].groups;
    assert(credit.includes(`/images/${file}"`) && credit.includes(attribution), file);
    for (const label of labels[i]) assert(credit.includes(`<strong>${label}:</strong>`), label);
    const original = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.equal(createHash("sha256").update(original).digest("hex"), sha256, file);
    assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height], file);
    const svg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
    assert(svg.includes(`href="data:image/png;base64,${original.toString("base64")}"`), file);
  }
});

test("Part 19 sequences seven lessons before Custom APIs and preserves section links", () => {
  const chapter = chapterFor("custom-workflow-activities");
  assert.equal(chapter.sequenceTopics, true);
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), [
    "how-it-works", "plug-in-vs-workflow-activity", "input-and-output-parameters", "build-the-activity",
    "register-the-assembly", "use-it-in-a-workflow", "test-and-troubleshoot",
  ]);
  const overview = record(chapter);
  const sequence = [chapter, ...chapter.topics, chapterFor("custom-apis-and-business-operations")];
  for (const [i, page] of sequence.slice(0, -1).entries()) {
    const following = record(sequence[i + 1]);
    assert.equal(record(page).next.route, following.route);
    assert.equal(following.previous?.route ?? following.parentChapter?.route, page.route);
  }
  for (const topic of chapter.topics) {
    assert(overview.html.includes(`href="${topic.route}"`));
    assert(guide.introductionHtml.includes(`href="${topic.route}"`));
  }
  const pages = new Map(guide.parts.flatMap(({ chapters }) => chapters)
    .flatMap((page) => [page, ...(page.topics ?? [])]).map((page) => [page.route, page]));
  for (const page of [chapter, ...chapter.topics].map(record)) {
    for (const [, route, anchor] of page.html.matchAll(/href="(#\/learn\/dynamics-365-crm\/[^"#]+)(?:#([^"]+))?"/g)) {
      const target = pages.get(route);
      assert(target, route);
      if (anchor) assert(target.headings.some(({ id }) => id === anchor) || target.sectionRoutes?.[anchor], `${route}#${anchor}`);
    }
  }
});

test("Part 19 keeps the activity output separate from the guarded workflow write", () => {
  const [execution, , parameters, build, registration, usage, testing] = chapterFor("custom-workflow-activities").topics.map(record);
  for (const [page, terms] of [
    [execution, ["does not start the activity automatically", "Dataverse supplies the mapped input", "background job", "What if the parent is real-time?"]],
    [parameters, ["part19-workflow-arguments.svg", "InArgument&lt;string&gt;", "OutArgument&lt;string&gt;",
      "InOutArgument&lt;T&gt;", "RequiredArgument", "does not make the Dataverse column required",
      "ReferenceTarget", "AttributeTarget", "EntityReference", "OptionSetValue", "Money"]],
    [build, [".NET Framework 4.8", "System.Activities", "Microsoft.CrmSdk.Workflow", "[RequiredArgument]",
      "ResolutionSummary.Get(context)", "string.IsNullOrWhiteSpace(summary)", "FollowUpNote.Set(context", "Sign the assembly"]],
    [registration, ["Sandbox / Database", "Register Selected Plugins", "Do not register an SDK message step.",
      "WorkflowActivityGroupName", "Add existing → Other → Plug-in assembly"]],
    [usage, ["As an on-demand process", "Clear all automatic start events", "Does Not Contain Data",
      "Northstar → Build Follow-up Note", "preceding activity step", "Skip both steps", "Flow → Run Workflow"]],
    [testing, ["Process Session", "System Jobs", "Failed with the activity", "Same note.", "Returning an output does not save it."]],
  ]) {
    for (const term of terms) assert(page.html.includes(term), `${page.slug}: ${term}`);
    assert(!page.html.includes("<details"), page.slug);
  }
  assert.match(execution.html, /CLICK\["[^"]+"\] --&gt; JOB[\s\S]+JOB --&gt; CHECK[\s\S]+CHECK --&gt;\|Yes\| CODE[\s\S]+CODE --&gt;\|Returns note text\| WRITE/);
  assert.match(usage.html, /GUARD\{[^}]+} --&gt;\|Yes\| INPUT[\s\S]+INPUT --&gt; ACTIVITY[\s\S]+ACTIVITY --&gt;\|Returned text\| OUTPUT[\s\S]+GUARD --&gt;\|No\| SKIP/);
  assert.equal((testing.html.match(/flow-explorer__case--expanded/g) ?? []).length, 3);
});

test("Part 19 compares plug-in and workflow-activity triggers and shows when neither fits", () => {
  const page = chapterFor("custom-workflow-activities").topics.find(({ slug }) => slug === "plug-in-vs-workflow-activity");
  assert(page);
  assert(record(chapterFor("plug-ins-and-server-side-logic")).html.includes(`href="${page.route}"`));
  const { html, headings } = record(page);
  assert(headings.some(({ id }) => id === "where-each-one-has-an-advantage"));
  for (const text of [
    "Dataverse calls the code", "the workflow calls the code", "no SDK message step",
    "cannot reject the original save", "does not write to the row", "Power Automate cloud flow", "Custom API",
  ]) {
    assert(html.includes(text), text);
  }
  assert.equal((html.match(/flow-explorer__case--expanded/g) ?? []).length, 2);
  assert.match(html, /START --&gt;\|Yes\| BUILTIN[\s\S]+WHEN --&gt;\|A Dataverse operation\| PLUGIN[\s\S]+WHEN --&gt;\|An existing classic process step\| ACTIVITY/);
});

test("Part 19 embeds unchanged Visual Studio and CRM screenshots and a labeled parameter illustration", () => {
  const figures = chapterFor("custom-workflow-activities").topics.map(record)
    .flatMap(({ html }) => [...html.matchAll(screenshotCalloutFigures)]);
  const imageDir = path.join("learning", guide.slug, "images");
  const { screenshots, attribution } = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part19-mslearn-sources.json"), "utf8"));
  const expected = [
    ["Add Step", "1. Call the activity", "2. Update the record"],
    ["Search templates", "C# .NET Framework template", "Next"],
    ["Application tab", "Assembly name", "Framework and output type"],
    ["Browse for the package", "Verify the package", "Version and Install"],
    ["Signing tab", "Sign the assembly", "Strong-name key file"],
    ["Browse for the DLL", "Workflow Activity type", "Sandbox", "Database"],
    ["Select the activity type", "Name", "WorkflowActivityGroupName"],
    ["Add existing", "Other", "Plug-in assembly"],
    ["Group and step name"],
    ["Input value cell", "Look for and field"],
    ["Destination field", "Look for and output"],
    ["Save and Activate"],
    ["Flow menu", "Run Workflow section"],
  ];
  assert.equal(figures.length, expected.length);
  assert.equal(screenshots.length, expected.length);
  for (const [i, { file, sha256, width, height }] of screenshots.entries()) {
    const { image, credit } = figures[i].groups;
    assert(credit.includes(`/images/${file}"`) && credit.includes(attribution), file);
    assert(!credit.includes("<details"), file);
    for (const label of expected[i]) assert(credit.includes(`<strong>${label}:</strong>`), label);
    const original = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.equal(createHash("sha256").update(original).digest("hex"), sha256, file);
    assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height], file);
    const svg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
    assert(svg.includes(`href="data:image/png;base64,${original.toString("base64")}"`), file);
  }
  const diagram = "part19-workflow-arguments.svg";
  const source = fs.readFileSync(path.join(root, "content", imageDir, diagram), "utf8");
  assert.equal(fs.readFileSync(path.join(root, "public", "content", imageDir, diagram), "utf8"), source);
  for (const label of ["1. INPUT", "2. CODE ACTIVITY", "3. OUTPUT", "4. UPDATE RECORD"]) {
    assert(source.includes(`>${label}</text>`), label);
  }
});

test("Part 20 groups the reading path without changing navigation or workshop bookmarks", () => {
  const chapter = chapterFor("custom-apis-and-business-operations");
  const groups = [
    { title: "1. Start with the basics", topics: ["custom-api-vs-plug-in", "first-custom-api"] },
    { title: "2. Design Resolve Request", topics: ["api-components", "design-the-contract", "api-settings", "request-and-response-fields"] },
    { title: "3. Build, connect, and test", topics: ["implement-the-custom-api", "end-to-end-code", "create-the-api", "connect-the-handler", "call-the-api"] },
    { title: "4. Use it in integrations", topics: ["actions-for-integrations", "external-service-integration", "events-and-callbacks"] },
    { title: "5. Compare the alternatives", topics: ["custom-api-vs-custom-action", "workflow-plugin-or-custom-api"] },
  ];
  assert.equal(chapter.sequenceTopics, true);
  assert.deepEqual(chapter.topicGroups, groups);
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), groups.flatMap(({ topics }) => topics));
  assert.equal(chapterFor("dataverse-apis-and-external-integration").topicGroups, undefined);
  const overview = record(chapter);
  assert.deepEqual(overview.topicGroups, groups);
  const workshop = overview.headings.findIndex(({ id }) => id === "full-technical-workshop");
  assert(workshop > 0);
  const readingHeadings = overview.headings.slice(1, workshop);
  assert.deepEqual(readingHeadings.map(({ text }) => text), groups.map(({ title }) => title));
  assert.equal(overview.headings[workshop].level, 2);
  const steps = overview.headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  assert.deepEqual(overview.headings.slice(workshop + 1, workshop + 9), steps);
  assert(steps.every(({ level }) => level === 3));
  for (const { id } of steps) assert.equal(guide.anchorRoutes[id], `${chapter.route}#${id}`);
  assert.equal(guide.anchorRoutes["start-here-18"], `${chapter.route}#start-here`);
  const sequence = [chapter, ...chapter.topics, chapterFor("dataverse-apis-and-external-integration")];
  for (const [i, page] of sequence.slice(0, -1).entries()) {
    const following = record(sequence[i + 1]);
    assert.equal(record(page).next.route, following.route);
    assert.equal(following.previous?.route ?? following.parentChapter?.route, page.route);
  }
  const startHere = overview.html.split('<h2 id="full-technical-workshop">')[0];
  for (const [i, group] of groups.entries()) {
    const start = `<h3 id="${readingHeadings[i].id}">`;
    const end = readingHeadings[i + 1] ? `<h3 id="${readingHeadings[i + 1].id}">` : null;
    const section = startHere.split(start)[1]?.split(end ?? "\0")[0];
    assert(section, group.title);
    const topicRoutes = [...section.matchAll(/href="(#\/learn\/dynamics-365-crm\/[^"#]+)"/g)].map(([, route]) => route);
    assert.deepEqual(topicRoutes, group.topics.map((slug) => `${chapter.route}/${slug}`));
  }
  const roadmapOutline = [...guide.introductionHtml.matchAll(/href="(#\/learn\/dynamics-365-crm\/custom-apis-and-business-operations#[^"]+)"/g)]
    .map(([, route]) => route);
  assert.deepEqual(roadmapOutline, readingHeadings.map(({ id }) => `${chapter.route}#${id}`));
  const pages = new Map(guide.parts.flatMap(({ chapters }) => chapters)
    .flatMap((page) => [page, ...(page.topics ?? [])]).map((page) => [page.route, page]));
  for (const page of chapter.topics.map(record)) {
    for (const [, route, anchor] of page.html.matchAll(/href="(#\/learn\/dynamics-365-crm\/[^"#]+)(?:#([^"]+))?"/g)) {
      const target = pages.get(route);
      assert(target, route);
      if (anchor) assert(target.headings.some(({ id }) => id === anchor) || target.sectionRoutes?.[anchor], `${route}#${anchor}`);
    }
  }
});

test("Part 20 starts with a no-handler Global Action and shows the order for the full build", () => {
  const { "first-custom-api": first, "create-the-api": create } = Object.fromEntries(
    chapterFor("custom-apis-and-business-operations").topics.map((topic) => [topic.slug, record(topic)]),
  );
  assert.match(first.html, /POST \[Org URI\]\/api\/data\/v9\.2\/\[ApiUniqueName\]\s+Content-Type: application\/json\s+\{\}/);
  for (const term of ["<strong>Global</strong>", "Leave blank for this check only", "204 No Content", "does <strong>not</strong> prove"]) {
    assert(first.html.includes(term), term);
  }
  assert.match(first.html, /DESIGN\[[^\n]+--&gt; BUILD[\s\S]+BUILD --&gt; REGISTER[\s\S]+REGISTER --&gt; CREATE[\s\S]+CREATE --&gt; LINK[\s\S]+LINK --&gt; VERIFY/);
  assert(first.html.includes(`${create.route}#open-the-custom-api-designer`));
  assert.deepEqual(create.headings.slice(0, 2).map(({ id }) => id), ["register-the-tested-assembly-first", "open-the-custom-api-designer"]);
});

test("Part 20 distinguishes immediate responses, later completion, and unknown write outcomes", () => {
  const topic = chapterFor("custom-apis-and-business-operations").topics.find(({ slug }) => slug === "actions-for-integrations");
  const { html } = record(topic);
  assert.match(html, /RESOLVE --&gt; RESPONSE[\s\S]+ACCEPT --&gt; WORK[\s\S]+WORK --&gt; NOTIFY/);
  for (const term of [
    "Standard CRUD", "Custom API Function", "Custom API Action", "Plug-in on the standard event", "Custom Process Action",
    "runs in the caller", "<strong>accepted, not completed</strong>", "duplicate deliveries", "no webhook or completion notification",
    "InvalidPluginExecutionException", "Retry-After", "<strong>unknown outcome</strong>",
    "Never apply a read retry policy to a write", "matching <strong>state</strong>, not a delivery receipt",
  ]) {
    assert(html.includes(term), term);
  }
});

test("Part 20 explains the definition and member fields without mixing metadata with runtime access", () => {
  const { "api-components": components, "api-settings": fields, "request-and-response-fields": members } = Object.fromEntries(
    chapterFor("custom-apis-and-business-operations").topics.map((topic) => [topic.slug, record(topic)]),
  );
  assert.match(components.html, /API --&gt;\|Declares\| RESPONSE[\s\S]+TYPE --&gt;\|Populates OutputParameters\| RESULT/);
  const [fieldTable] = fields.html.match(/<table>[\s\S]+?<\/table>/) ?? [];
  assert(fieldTable);
  assert.deepEqual([...fieldTable.matchAll(/<td><strong>([^<]+)<\/strong> \(locked\)<\/td>/g)].map(([, name]) => name), [
    "Unique Name", "Binding Type", "Bound Entity Logical Name", "Is Function",
    "Enabled for Workflow", "Allowed Custom Processing Step Type",
  ]);
  for (const field of ["Owner", "Name", "Display Name", "Description", "Is Private", "Execute Privilege Name", "Plug-in Type"]) {
    assert(fieldTable.includes(`<td><strong>${field}</strong></td>`), field);
  }
  assert.match(fields.html, /<strong>Is Customizable<\/strong> is a <strong>managed property<\/strong>/);
  assert.match(members.html, /<strong>Is Optional<\/strong><\/td>\s*<td>Input only/);
  assert.match(members.html, /<strong>EntityCollection<\/strong> cannot specify a Logical Entity Name/);
  for (const type of ["Boolean", "DateTime", "Decimal", "Entity", "EntityCollection", "EntityReference", "Float",
    "Integer", "Money", "Picklist", "String", "StringArray", "Guid"]) {
    assert(members.html.includes(`<strong>${type}</strong>`), type);
  }
});

test("Part 20 separates the inbound command from the cataloged event and later delivery", () => {
  const { "external-service-integration": inbound, "events-and-callbacks": outbound } = Object.fromEntries(
    chapterFor("custom-apis-and-business-operations").topics.map((topic) => [topic.slug, record(topic)]),
  );
  assert.match(inbound.html, /READ --&gt; SEND[\s\S]+SEND --&gt; VERIFY/);
  assert.match(inbound.html, /<code>AlreadyResolved<\/code>, no second write/);
  assert.match(outbound.html, /CATEGORY --&gt; ASSIGN[\s\S]+ASSIGN --&gt; TRIGGER/);
  for (const term of ["<strong>Async Only</strong>", "<strong>Catalog Assignment</strong>", "When an action is performed",
    "<strong>event record (outbox)</strong>", "same Dataverse transaction", "<code>EventId</code> across attempts"]) {
    assert(outbound.html.includes(term), term);
  }
});

test("Part 20 shows Action or Function as independent of the target binding", () => {
  const { "design-the-contract": design, "api-settings": fields } = Object.fromEntries(
    chapterFor("custom-apis-and-business-operations").topics.map((topic) => [topic.slug, record(topic)]),
  );
  const examples = [
    ["Check API Connection", "No (Action)", "Global"],
    ["Is Support Open?", "Yes (Function)", "Global"],
    ["Resolve Request", "No (Action)", "Entity"],
    ["Get Resolution Readiness", "Yes (Function)", "Entity"],
    ["Count Assignable Requests", "Yes (Function)", "EntityCollection"],
  ];
  assert.deepEqual([...design.html.matchAll(/<td><strong>([^<]+)<\/strong><\/td>\s*<td><strong>((?:Yes|No) \((?:Action|Function)\))<\/strong><\/td>\s*<td><strong>(Global|Entity|EntityCollection)<\/strong><\/td>/g)]
    .map(([, example, kind, binding]) => [example, kind, binding]), examples);
  assert.match(design.html, /<strong>Global<\/strong> means <strong>unbound<\/strong>/);
  assert.match(design.html, /There is no implicit <code>Target<\/code> or selected-row list/);
  assert.match(design.html, /Declare at least one response property/);
  assert(fields.html.includes(`href="${design.route}#put-the-two-choices-together"`));
});

test("Part 20 explains the same bound Action contract across callers and distinguishes classic workflow support", () => {
  const { "design-the-contract": design, "create-the-api": create, "connect-the-handler": handler, "call-the-api": call,
    "workflow-plugin-or-custom-api": comparison } = Object.fromEntries(
    chapterFor("custom-apis-and-business-operations").topics.map((topic) => [topic.slug, record(topic)]),
  );
  for (const [page, terms] of [
    [design, ["EntityCollection", "implicit <code>Target</code>", "ResolutionSummary", "ExpectedRowVersion", "RequestId", "AlreadyResolved"]],
    [create, ["Register → Register New Custom API", "Is Optional", "Do not add <code>Target</code>", "RequestId", "Guid"]],
    [handler, ["MainOperation (30)", "Do <strong>not</strong> register an extra SDK message step", "InputParameters", "OutputParameters", "default output values"]],
    [call, ["Perform a bound action", "Row ID", "Microsoft.Dynamics.CRM.[ApiUniqueName]", "OrganizationRequest.Parameters",
      "Do not send another <code>Target</code>", "it is not the switch for this connector card"]],
    [comparison, ["Custom workflow activity", "Classic Custom Process Action", "Direct Update does not call this API automatically.",
      "Enabled for Workflow", "cannot be changed after save", "Perform Action", "StringArray"]],
  ]) {
    for (const term of terms) assert(page.html.includes(term), `${page.slug}: ${term}`);
    assert(!page.html.includes("<details"), page.slug);
  }
  assert.match(handler.html, /STATE --&gt;\|Resolved with matching summary\| REPEAT[\s\S]+STATE --&gt;\|In Progress\| UPDATE[\s\S]+UPDATE --&gt;\|Conflict or failure\| ERROR/);
  assert.equal((comparison.html.match(/flow-explorer__case--expanded/g) ?? []).length, 3);
});

test("Part 20 shows registration before association and reuses the tested JavaScript caller", () => {
  const chapter = chapterFor("custom-apis-and-business-operations");
  const find = (slug) => record(chapter.topics.find((topic) => topic.slug === slug));
  const create = find("create-the-api");
  const connect = find("connect-the-handler");
  const call = find("call-the-api");
  assert.match(create.html, /Register → Register New Assembly[\s\S]+Load Assembly[\s\S]+Register Selected Plugins[\s\S]+Register → Register New Custom API/);
  assert.match(connect.html, /Open the <strong>Resolve Request<\/strong> Custom API[\s\S]+Save if you changed the lookup\. Reopen the API/);
  assert(create.html.includes(`href="${connect.route}"`));
  assert(connect.html.includes(`href="${call.route}"`));
  for (const [page, file, labels] of [
    [create, "part17-learn-prt-register-assembly.png",
      ["Browse for the DLL", "Load Assembly", "Select the handler class", "Sandbox", "Database", "Register Selected Plugins"]],
    [call, "part07-learn-command-action.png", ["Action", "Library", "Function name", "Parameter 1"]],
  ]) {
    const figure = [...page.html.matchAll(screenshotCalloutFigures)].map(({ groups }) => groups)
      .find(({ credit }) => credit.includes(`/images/${file}"`));
    assert(figure, file);
    assert(figure.credit.includes("Microsoft Learn source") && !figure.credit.includes("<details"), file);
    for (const label of labels) assert(figure.credit.includes(`<strong>${label}:</strong>`), label);
  }
  assert.match(call.html, /SR-042/);
  for (const node of ["JS", "FLOW", "HTTP", "SDK"]) assert.match(call.html, new RegExp(`${node}\\[[^\\n]+--&gt; API`));
  assert.match(call.html, /API --&gt; HANDLER[\s\S]+HANDLER --&gt; RESULT/);
  const callSource = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "topics", chapter.slug, "call-the-api.md"), "utf8")
    .replaceAll("\r\n", "\n");
  const sendLine = callSource.match(/^```javascript\n(.+)\n```$/m)?.[1];
  assert(sendLine && part16Example("requestAction.js", "javascript-custom-action").includes(sendLine));
  assert(call.html.includes("<code>PrimaryControl</code>"));
  assert(call.html.includes("separate synthetic <strong>In Progress</strong> rows"));
});

test("Part 20 introduces the Custom API contract before comparing the two plug-in paths", () => {
  const intro = chapterFor("custom-apis-and-business-operations").topics[0];
  assert.equal(intro.slug, "custom-api-vs-plug-in");
  assert(record(chapterFor("plug-ins-and-server-side-logic")).html.includes(`href="${intro.route}"`));
  const { html } = record(intro);
  assert.equal((html.match(/flow-explorer__case--expanded/g) ?? []).length, 2);
  for (const text of [
    "Direct save - plug-in on Update", "Explicit call - Custom API",
    "Saving does not call that Custom API automatically.",
    "No separate SDK message step is needed for the main handler.",
    "Matching plug-in steps can run",
  ]) {
    assert(html.includes(text), text);
  }
  assert.match(html, /API --&gt; MAIN\[[^\n]+\][\s\S]*MAIN --&gt;\|If it issues Update\| UPDATE/);
});

test("Part 20 distinguishes a classic Custom Process Action from a Custom API exposed as an Action", () => {
  const chapter = chapterFor("custom-apis-and-business-operations");
  const topic = chapter.topics.find(({ slug }) => slug === "custom-api-vs-custom-action");
  const { html } = record(topic);
  for (const text of [
    "A Custom API is an Action when <strong>Is Function = No</strong>",
    "invoked with <code>POST</code>",
    "called with <code>GET</code> and should not change data",
    "Run the classic process", "Run the main plug-in",
    "does <strong>not</strong> make a Custom API a drop-in replacement",
  ]) {
    assert(html.includes(text), text);
  }
  assert.equal((html.match(/flow-explorer__case--expanded/g) ?? []).length, 2);
  for (const slug of ["design-the-contract", "workflow-plugin-or-custom-api"]) {
    const related = chapter.topics.find((page) => page.slug === slug);
    assert(record(related).html.includes(`href="${topic.route}"`));
  }
});

test("Part 20's implementation page explains the handler with excerpts from the actual lab code", () => {
  const chapter = chapterFor("custom-apis-and-business-operations");
  const topic = chapter.topics.find(({ slug }) => slug === "implement-the-custom-api");
  const page = record(topic);
  const doc = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "topics", chapter.slug, `${topic.slug}.md`), "utf8")
    .replaceAll("\r\n", "\n");
  const handler = fs.readFileSync(path.join(root, "public", "content", "labs", "resolve-request", "ResolveRequest.cs"), "utf8");
  const stripIndent = (text) => text.replace(/^[ \t]+/gm, "").trim();
  const excerpts = [...doc.matchAll(/^```csharp\n([\s\S]*?)^```$/gm)];
  assert.equal(excerpts.length, 4);
  for (const [, excerpt] of excerpts) assert(stripIndent(handler).includes(stripIndent(excerpt)), excerpt);
  assert(page.html.includes("ConcurrencyBehavior.IfRowVersionMatches"));
  assert(page.html.includes("Return <code>AlreadyResolved</code> without writing again"));
  assert(page.html.includes("Do <strong>not</strong> register an extra message step"));
  assert.match(page.html, /CHECK --&gt;\|In Progress\| WRITE[\s\S]+REPEAT --&gt; OUTPUT/);
});

test("Part 20 publishes the exact teaching snippets and separate offline runner files", () => {
  const chapter = chapterFor("custom-apis-and-business-operations");
  const lab = record(chapter.topics.find(({ slug }) => slug === "end-to-end-code"));
  const lesson = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "20-custom-apis-and-business-operations.md"), "utf8")
    .replaceAll("\r\n", "\n");
  const publishedLab = path.join(root, "public", "content", "labs", "resolve-request");
  const snippets = new Map([...lesson.matchAll(/^```csharp (\w+\.cs)\n([\s\S]*?)^```$/gm)].map(([, file, source]) => [file, source]));
  assert.deepEqual([...snippets.keys()], ["ResolutionInput.cs", "ResolveRequest.cs", "ResolveRequestCall.cs"]);
  for (const [file, source] of snippets) assert.equal(fs.readFileSync(path.join(publishedLab, file), "utf8"), source, file);
  for (const file of ["ResolveRequestLab.csproj", "Program.cs"]) {
    assert.deepEqual(fs.readFileSync(path.join(publishedLab, file)), fs.readFileSync(path.join(root, "labs", "resolve-request", file)), file);
  }
  for (const file of [...snippets.keys(), "ResolveRequestLab.csproj", "Program.cs"]) {
    assert(lab.html.includes(`href="./content/labs/resolve-request/${file}"`), file);
  }
  assert.match(snippets.get("ResolveRequest.cs"), /#if RESOLVE_REQUEST_OFFLINE_LAB[\s\S]+#else[\s\S]+REPLACE_API_UNIQUE_NAME[\s\S]+#endif/);
  assert(lab.html.includes("The fake does not model rollback."));
  assert(lab.html.includes("Do <strong>not</strong> register the console executable"));
});

test("Part 20 embeds nine unmodified Microsoft Learn screenshots with visible callouts", () => {
  const figures = chapterFor("custom-apis-and-business-operations").topics.map(record)
    .flatMap(({ html }) => [...html.matchAll(screenshotCalloutFigures)])
    .filter(({ groups }) => groups.image.includes("/part20-learn-"));
  const imageDir = path.join("learning", guide.slug, "images");
  const { screenshots, attribution } = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part20-mslearn-sources.json"), "utf8"));
  const labels = [
    ["Solution and unique name", "Assembly", "Plug-in type", "Binding type", "Register"],
    ["Unique Name", "Type", "Is Optional", "Add"],
    ["Unique Name", "Response type", "Add"],
    ["Plug-in Type lookup", "Registered class"],
    ["Table name", "Action Name", "Row ID", "Action-specific inputs"],
    ["Workflow trigger", "Add Step", "Action and Set Properties"],
    ["Unique Name", "Binding and table", "Is Function", "Is Private", "Enabled for Workflow",
      "Extension steps", "Execute Privilege Name", "Plug-in Type"],
    ["Custom API lookup", "Unique Name", "Type", "Is Optional"],
    ["Custom API lookup", "Unique Name", "Type", "Logical Entity Name"],
  ];
  assert.equal(figures.length, labels.length);
  assert.equal(screenshots.length, labels.length);
  for (const [i, { file, sha256, width, height }] of screenshots.entries()) {
    const figure = figures.find(({ groups }) => groups.credit.includes(`/images/${file}"`));
    assert(figure, file);
    const { image, credit } = figure.groups;
    assert(credit.includes(attribution), file);
    assert(!credit.includes("<details"), file);
    for (const label of labels[i]) assert(credit.includes(`<strong>${label}:</strong>`), label);
    const original = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.equal(createHash("sha256").update(original).digest("hex"), sha256, file);
    assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height], file);
    const svg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
    assert(svg.includes(`href="data:image/png;base64,${original.toString("base64")}"`), file);
  }
});

test("Part 20 shows actual blank forms beside exact practice values without publishing owner details", () => {
  const { "api-settings": fields, "request-and-response-fields": members } = Object.fromEntries(
    chapterFor("custom-apis-and-business-operations").topics.map((topic) => [topic.slug, record(topic)]),
  );
  const imageDir = path.join("learning", guide.slug, "images");
  const captures = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part20-training-captures.json"), "utf8"));
  const expected = [
    [fields, "part20-training-api-definition.png", ["Unique Name", "Binding Type", "Bound Entity Logical Name", "Is Function",
      "Is Private", "Enabled for Workflow", "Extra processing steps"]],
    [members, "part20-training-api-request.png", ["Custom API lookup", "Unique Name", "Name", "Display Name", "Description",
      "Type", "Logical Entity Name", "Is Optional"]],
  ];
  assert.deepEqual(captures.map(({ file }) => file), expected.map(([, file]) => file));
  for (const [i, { file, width, height, sha256 }] of captures.entries()) {
    const [page, , labels] = expected[i];
    const [first, ...references] = [...page.html.matchAll(screenshotCalloutFigures)].map(({ groups }) => groups);
    assert(first.credit.includes(`/images/${file}"`), file);
    assert(first.credit.includes("Actual blank form captured"), file);
    assert(first.credit.includes("The Owner row is not shown."), file);
    assert(!first.credit.includes("<details"), file);
    assert(references.every(({ image }) => image.includes("/part20-learn-")), file);
    for (const label of labels) assert(first.credit.includes(`<strong>${label}:</strong>`), label);
    const original = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.equal(createHash("sha256").update(original).digest("hex"), sha256, file);
    assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height], file);
  }
  for (const [key, settings] of [
    ["ResolutionSummary", "String / blank / No"],
    ["ExpectedRowVersion", "String / blank / No"],
    ["RequestId", "Guid / blank"],
    ["Outcome", "String / blank"],
  ]) {
    assert(members.html.includes(`<code>learn_ResolveRequest.${key}</code>`), key);
    assert(members.html.includes(`<strong>${settings}</strong>`), settings);
  }
});

test("Part 22 sequences the visual PCF guides and preserves the workshop bookmarks", () => {
  const chapter = chapterFor("pcf-components");
  assert.equal(chapter.sequenceTopics, true);
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), [
    "choose-a-component", "scaffold-the-project", "manifest-and-properties", "lifecycle-and-rendering",
    "test-the-card", "add-to-a-form",
  ]);
  const overview = record(chapter);
  const workshop = overview.headings.findIndex(({ id }) => id === "full-technical-workshop");
  const steps = overview.headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  assert.deepEqual(overview.headings.slice(workshop + 1, workshop + 9), steps);
  assert.equal(guide.anchorRoutes["start-here-20"], `${chapter.route}#start-here`);
  for (const { id } of steps) assert.equal(guide.anchorRoutes[id], `${chapter.route}#${id}`);
  const sequence = [chapter, ...chapter.topics, chapterFor("canvas-apps-and-custom-pages")].map(record);
  for (const [i, current] of sequence.slice(0, -1).entries()) {
    const next = sequence[i + 1];
    assert.equal(current.next.route, next.route);
    assert.equal(next.previous?.route ?? next.parentChapter?.route, current.route);
  }
  const routes = chapter.topics.map(({ route }) => route);
  for (const html of [overview.html, guide.introductionHtml]) {
    const links = [...html.matchAll(/href="(#\/learn\/dynamics-365-crm\/pcf-components\/[^"#]+)"/g)].map(([, route]) => route);
    assert.deepEqual(links, routes);
  }
});

test("Part 22 keeps all seven Microsoft Learn images unchanged and their labels visible", () => {
  const figures = chapterFor("pcf-components").topics.map(record)
    .flatMap(({ html }) => [...html.matchAll(screenshotCalloutFigures)].map(({ groups }) => groups));
  const imageDir = path.join("learning", guide.slug, "images");
  const { screenshots, attribution } = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part22-mslearn-sources.json"), "utf8"));
  const labels = [
    ["Custom slider", "Current value"],
    ["PCF project file", "Package manifest", "Build output", "Local test address"],
    ["Local browser", "Component preview", "Context Inputs", "Data Inputs"],
    ["Components pane", "Find a component", "Form preview"],
    ["Classic Controls tab", "Selected component", "Bound column", "Component inputs"],
    ["One tile per record", "Columns in a tile", "More records"],
    ["Value is bound", "Min", "Max", "Step"],
  ];
  assert.equal(figures.length, labels.length);
  assert.equal(screenshots.length, labels.length);
  for (const [i, { file, source, width, height, sha256 }] of screenshots.entries()) {
    const figure = figures.find(({ credit }) => credit.includes(`/images/${file}"`));
    assert(figure, file);
    assert(figure.credit.includes(attribution) && !figure.credit.includes("<details"), file);
    const topic = chapterFor("pcf-components").topics.map(record).find(({ html }) => html.includes(figure.image));
    assert(topic?.html.includes(`href="${source}"`), source);
    for (const label of labels[i]) assert(figure.credit.includes(`<strong>${label}:</strong>`), label);
    const original = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height], file);
    assert.equal(createHash("sha256").update(original).digest("hex"), sha256, file);
    const svg = fs.readFileSync(path.join(root, "public", "content", figure.image), "utf8");
    assert(svg.includes(`href="data:image/png;base64,${original.toString("base64")}"`), file);
  }
});

test("Part 22 explains generated settings and separates local PAC work from Dataverse writes", () => {
  const chapter = chapterFor("pcf-components");
  const find = (slug) => record(chapter.topics.find((topic) => topic.slug === slug));
  const { html } = find("scaffold-the-project");
  const commands = html.split('<h2 id="which-command-do-i-run-next">')[1];
  assert(commands);
  const [local, environment] = commands.split("<strong>For packaging or approved development work:</strong>");
  assert(environment);
  for (const command of ["pac pcf init", "npm.cmd run refreshTypes", "npm.cmd run build -- --buildMode production", "npm.cmd start"]) {
    assert(local.includes(`<code>${command}</code>`), command);
  }
  assert(!local.includes("pac pcf push") && !local.includes("pac auth create"));
  assert.match(environment, /<code>pac pcf push<\/code>[\s\S]+?<strong>Imports into Dataverse<\/strong>/);
  for (const option of ["--environment", "--publisher-prefix", "--solution-unique-name"]) {
    assert(environment.includes(`<code>${option}</code>`), option);
  }
  for (const term of ["pcfconfig.json", "./out/controls", "tsconfig_base.json", "typeRoots", "ProjectGuid", "package-lock.json"]) {
    assert(html.includes(term), term);
  }
  const manifest = find("manifest-and-properties");
  for (const term of ["<code>standard</code>", "<code>virtual</code>", "<code>0.0.1</code>", "<code>default-value</code>",
    "<code>required</code>", "not bound fields", "Stage mapping needs attention"]) {
    assert(manifest.html.includes(term), term);
  }
});

test("Part 22 downloads the exact workshop files and runs the PCF classifier example", () => {
  const chapter = chapterFor("pcf-components");
  const scaffold = record(chapter.topics.find(({ slug }) => slug === "scaffold-the-project"));
  const lesson = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "22-pcf-components.md"), "utf8")
    .replaceAll("\r\n", "\n");
  const artifacts = [
    ["ControlManifest.Input.xml", "xml ControlManifest.Input.xml"],
    ["index.ts", "typescript index.ts"],
    ["StageState.ts", "typescript StageState.ts"],
    ["css/RequestStageCard.css", "css RequestStageCard.css"],
    ["strings/RequestStageCard.1033.resx", "xml RequestStageCard.1033.resx"],
    ["tests/stage-state.test.cjs", "javascript stage-state.test.cjs"],
  ];
  const blocks = new Map([...lesson.matchAll(/^```([a-z]+ [\w.-]+)\n([\s\S]*?)^```$/gm)].map(([, info, source]) => [info, source]));
  const lab = path.join(root, "public", "content", "labs", "request-stage-card");
  for (const [file, info] of artifacts) {
    assert.equal(fs.readFileSync(path.join(lab, file), "utf8"), blocks.get(info), file);
    assert(scaffold.html.includes(`href="./content/labs/request-stage-card/${file}"`), file);
  }
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "fieldnotes-pcf-test-"));
  try {
    fs.mkdirSync(path.join(temp, "tests"));
    fs.copyFileSync(path.join(lab, "StageState.ts"), path.join(temp, "StageState.ts"));
    fs.copyFileSync(path.join(lab, "tests", "stage-state.test.cjs"), path.join(temp, "tests", "stage-state.test.cjs"));
    const env = { ...process.env };
    delete env.NODE_TEST_CONTEXT;
    const compile = spawnSync(process.execPath, [
      path.join(root, "node_modules", "typescript", "bin", "tsc"),
      "StageState.ts", "--target", "ES2020", "--module", "commonjs", "--outDir", ".local-tests",
    ], { cwd: temp, env, encoding: "utf8", timeout: 10000 });
    assert.equal(compile.status, 0, compile.stderr || compile.stdout || compile.error?.message);
    const result = spawnSync(process.execPath, ["--test", "--test-reporter=tap", path.join(temp, "tests", "stage-state.test.cjs")],
      { env, encoding: "utf8", timeout: 5000 });
    assert.equal(result.status, 0, result.stderr || result.stdout || result.error?.message);
    assert.match(result.stdout, /^ok 1 - configured stage classification/m);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});

test("Part 21 sequences five integration guides before PCF and preserves workshop bookmarks", () => {
  const chapter = chapterFor("dataverse-apis-and-external-integration");
  assert.equal(chapter.sequenceTopics, true);
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), [
    "first-get-request", "caller-identity", "query-and-page", "choose-an-operation", "five-record-export",
  ]);
  const overview = record(chapter);
  const steps = overview.headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  for (const { id } of steps) assert.equal(guide.anchorRoutes[id], `${chapter.route}#${id}`);
  const ordered = [chapter, ...chapter.topics, chapterFor("pcf-components")].map(record);
  for (const [i, page] of ordered.slice(0, -1).entries()) {
    const following = ordered[i + 1];
    assert.equal(page.next.route, following.route);
    assert.equal(following.previous?.route ?? following.parentChapter?.route, page.route);
  }
  const pages = new Map(guide.parts.flatMap(({ chapters }) => chapters)
    .flatMap((page) => [page, ...(page.topics ?? [])]).map((page) => [page.route, page]));
  for (const topic of chapter.topics) {
    assert(overview.html.includes(`href="${topic.route}"`));
    assert(guide.introductionHtml.includes(`href="${topic.route}"`));
    for (const [, route, anchor] of record(topic).html.matchAll(/href="(#\/learn\/dynamics-365-crm\/[^"#]+)(?:#([^"]+))?"/g)) {
      const target = pages.get(route);
      assert(target, route);
      if (anchor) assert(target.headings.some(({ id }) => id === anchor) || target.sectionRoutes?.[anchor], `${route}#${anchor}`);
    }
  }
});

test("Part 21 labels the first GET and distinguishes identity, paging, and write choices", () => {
  const [first, identity, paging, operations, lab] = chapterFor("dataverse-apis-and-external-integration").topics.map(record);
  for (const [page, values] of [
    [first, ["learning.example.invalid/api/data/v9.2/fixture_requests(", "$select=fixtureid,reference", "@odata.etag", "One JSON object, not a value array"]],
    [identity, ["signed-in user", "Dataverse application user", "Dataverse connection identity", "least-privilege security roles"]],
    [paging, ["$filter=startswith", "$orderby=fixtureid%20asc", "odata.maxpagesize=2", "@odata.nextLink", "Pass the original URL unchanged"]],
    [operations, ["If-Match: *", "full ETag", "Part 20", "does not automatically invoke Resolve Request"]],
    [lab, ["Stable delivery ID", "five <code>Accepted</code>", "five <code>Duplicate</code>", "in-memory ledger"]],
  ]) {
    for (const value of values) assert(page.html.includes(value), `${page.slug}: ${value}`);
  }
  assert.match(paging.html, /FIRST\["Page 1: 2 rows"\] --&gt;\|Next link unchanged\| SECOND\["Page 2: 2 rows"\]/);
  assert.equal((operations.html.match(/flow-explorer__case--expanded/g) ?? []).length, 2);

  const figures = [...first.html.matchAll(screenshotCalloutFigures)];
  const imageDir = path.join("learning", guide.slug, "images");
  const { screenshots, attribution } = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part21-mslearn-sources.json"), "utf8"));
  assert.equal(figures.length, 1);
  assert.equal(screenshots.length, 1);
  const [{ file, sha256, width, height }] = screenshots;
  const { image, credit } = figures[0].groups;
  assert(credit.includes(`/images/${file}"`) && credit.includes(attribution));
  assert(!credit.includes("<details"));
  for (const label of ["Table properties and Tools", "Copy set name", "Copy logical name"]) assert(credit.includes(`<strong>${label}:</strong>`));
  const original = fs.readFileSync(path.join(root, "content", imageDir, file));
  assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
  assert.equal(createHash("sha256").update(original).digest("hex"), sha256);
  assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height]);
  const svg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
  assert(svg.includes(`href="data:image/png;base64,${original.toString("base64")}"`));
});

test("Part 21 downloads the chapter code and runs its seven export checks without a tenant", () => {
  const chapter = chapterFor("dataverse-apis-and-external-integration");
  const lab = record(chapter.topics.find(({ slug }) => slug === "five-record-export"));
  const lesson = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", `21-${chapter.slug}.md`), "utf8")
    .replaceAll("\r\n", "\n");
  const blocks = new Map([...lesson.matchAll(/^```javascript (integration(?:\.test)?\.cjs(?: part-[12])?)\n([\s\S]*?)^```$/gm)]
    .map(([, info, source]) => [info, source]));
  assert.deepEqual([...blocks.keys()], ["integration.cjs part-1", "integration.cjs part-2", "integration.test.cjs"]);
  const publishedLab = path.join(root, "public", "content", "labs", "dataverse-integration");
  assert.equal(fs.readFileSync(path.join(publishedLab, "integration.cjs"), "utf8"),
    [blocks.get("integration.cjs part-1"), blocks.get("integration.cjs part-2")].join("\n"));
  assert.equal(fs.readFileSync(path.join(publishedLab, "integration.test.cjs"), "utf8"), blocks.get("integration.test.cjs"));
  for (const file of ["integration.cjs", "integration.test.cjs"]) {
    assert(lab.html.includes(`href="./content/labs/dataverse-integration/${file}"`), file);
  }
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  const result = spawnSync(process.execPath, ["--test", "--test-reporter=tap", "integration.test.cjs"], {
    cwd: publishedLab, env, encoding: "utf8", timeout: 15_000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  assert.match(result.stdout, /^# pass 7$/m);
});

test("Part 16 opens Stage 3 with a local lab and keeps its eight step bookmarks", () => {
  const chapter = guide.parts.find(({ key }) => key === "stage-3").chapters[0];
  assert.equal(chapter.slug, "programming-foundations");
  assert.equal(chapter.order, 16);
  const { html, headings } = record(chapter);
  const steps = headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  for (const { id } of steps) assert.equal(guide.anchorRoutes[id], `${chapter.route}#${id}`);
  assert.equal(guide.anchorRoutes["start-here-15"], `${chapter.route}#start-here`);
  assert(html.includes("<strong>No tenant sign-in or live data is needed.</strong>"));
  for (const id of ["trace-the-decision", "run-the-javascript-checks", "run-the-c-checks", "questions-and-answers"]) {
    assert(headings.some((heading) => heading.id === id), id);
  }
  for (const next of [chapterFor("client-side-customization"), chapterFor("plug-ins-and-server-side-logic"), chapterFor("pcf-components")]) {
    assert(html.includes(`href="${next.route}#start-here"`), next.slug);
  }
  assert.match(html, /<img [^>]+part15-request-routing\.svg"[^>]+alt="The request is validated first/);
  assert.match(html, /<td>Normal<\/td>\s*<td[^>]*>7\.99<\/td>\s*<td><code>Queue<\/code><\/td>/);
  assert.match(html, /<td>Normal<\/td>\s*<td[^>]*>8<\/td>\s*<td><code>Review<\/code><\/td>/);
});

test("Part 16 walks beginners through the same request, routing boundary, and test result", () => {
  const chapter = chapterFor("programming-foundations");
  const { html, headings } = record(chapter);
  for (const id of ["read-one-request", "follow-the-eight-hour-case", "read-one-test-before-running-it"]) {
    assert(headings.some((heading) => heading.id === id && heading.level === 3), id);
    assert(html.includes(`href="${chapter.route}#${id}"`), id);
  }
  const walkthrough = html.split('id="follow-the-eight-hour-case"')[1].split('id="write-the-javascript-function"')[0];
  assert(walkthrough.includes("<strong>Validate the input.</strong>"));
  assert(walkthrough.includes("The caller gets <code>Review</code>"));
  assert(walkthrough.includes("throws an hours error at step 1"));
  const testWalkthrough = html.split('id="read-one-test-before-running-it"')[1].split('id="run-the-javascript-checks"')[0];
  assert.match(testWalkthrough, /<td>Expected<\/td>\s*<td>[^<]+<code>Review<\/code>/);
  assert(testWalkthrough.includes("the actual answer would be <code>Queue</code>"));
});

test("Part 16's four JavaScript blocks form a runnable local lab", () => {
  const lesson = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "16-programming-foundations.md"), "utf8");
  const blocks = [...lesson.matchAll(/^```javascript foundations\.test\.cjs\r?\n([\s\S]*?)^```\r?$/gm)];
  assert.equal(blocks.length, 4);
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "pages-part15-"));
  const lab = path.join(directory, "foundations.test.cjs");
  try {
    fs.writeFileSync(lab, blocks.map(([, code]) => code).join("\n"));
    const env = { ...process.env };
    delete env.NODE_TEST_CONTEXT;
    const result = spawnSync(process.execPath, ["--test", "--test-reporter=tap", lab], {
      cwd: directory, env, encoding: "utf8", timeout: 10000,
    });
    assert.ifError(result.error);
    assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
    assert.match(result.stdout, /^# pass 3$/m);
    for (const name of ["Routing and validation", "Awaited local read", "Local JSON contract"]) {
      assert(result.stdout.includes(name), result.stdout);
    }
  } finally {
    fs.rmSync(lab, { force: true });
    fs.rmdirSync(directory);
  }
});

test("Part 16 connects the form reminder and Create-only plug-in to their Dynamics 365 labs", () => {
  const chapter = chapterFor("programming-foundations");
  const { html, headings } = record(chapter);
  for (const id of [
    "how-this-code-fits-dynamics-365",
    "javascript-web-resource-show-a-reminder-on-the-form",
    "c-plug-in-reject-an-invalid-create",
  ]) {
    assert(headings.some((heading) => heading.id === id), id);
  }
  assert(html.includes(`href="${chapter.route}#how-this-code-fits-dynamics-365"`));
  for (const [next, anchor] of [
    [chapterFor("client-side-customization").topics.find(({ slug }) => slug === "javascript-form"), "register-the-form-handlers"],
    [chapterFor("plug-ins-and-server-side-logic"), "target-and-images"],
  ]) {
    assert(record(next).headings.some(({ id }) => id === anchor), anchor);
    assert(html.includes(`href="${next.route}#${anchor}"`), anchor);
  }
  assert(html.includes("<strong>It does not block saving.</strong>"));
  assert(html.includes("<strong>does not run on Update</strong>"));
});

test("Part 16's JavaScript web resource warns and clears on a simulated form", () => {
  const lesson = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", "16-programming-foundations.md"), "utf8");
  const [, code] = lesson.match(/^```javascript request-form-reminder\.js\r?\n([\s\S]*?)^```\r?$/m) ?? [];
  assert(code, "Missing the web-resource code sample.");
  const sandbox = {};
  runInNewContext(code, sandbox, { timeout: 1000 });
  const { showReminder } = sandbox.Part15RequestForm;
  const values = { learn_requeststage: 100000002, learn_resolutionsummary: null };
  const messages = new Map([["other-rule", "Keep this warning"]]);
  const form = {
    getAttribute: (name) => Object.hasOwn(values, name) ? { getValue: () => values[name] } : null,
    ui: {
      clearFormNotification: (id) => messages.delete(id),
      setFormNotification: (text, level, id) => Boolean(messages.set(id, { text, level })),
    },
  };
  const context = { getFormContext: () => form };
  const warning = { text: "Add a resolution summary.", level: "WARNING" };
  for (const blank of [null, "", " \t "]) {
    values.learn_resolutionsummary = blank;
    showReminder(context);
    assert.deepEqual(messages.get("part15.resolution"), warning);
    assert.equal(values.learn_resolutionsummary, blank);
  }
  values.learn_resolutionsummary = "Replaced the Wi-Fi adapter.";
  showReminder(context);
  assert(!messages.has("part15.resolution"));
  values.learn_requeststage = 100000001;
  values.learn_resolutionsummary = null;
  showReminder(context);
  assert.deepEqual([...messages], [["other-rule", "Keep this warning"]]);

  values.learn_requeststage = 100000002;
  form.ui.setFormNotification = () => false;
  assert.throws(() => showReminder(context), /Could not show the resolution reminder/);
  delete values.learn_resolutionsummary;
  assert.throws(() => showReminder(context), /Add Request Stage and Resolution Summary/);
});

test("Part 17 teaches concepts, web resources, namespaces, and form events before the labs", () => {
  const chapter = chapterFor("client-side-customization");
  assert.equal(chapter.slug, "client-side-customization");
  assert.equal(chapter.sequenceTopics, true);
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), [
    "web-resources", "javascript-web-resources", "form-events", "javascript-form", "javascript-read", "javascript-write",
    "javascript-bpf", "javascript-custom-action",
  ]);
  const [topic, libraries, events, form, read, write, bpf, action] = chapter.topics;
  const page = record(chapter);
  const upload = record(topic);
  assert(!page.html.includes('class="language-javascript"'), "Runnable samples should be in the labs");
  assert(!upload.html.includes('class="language-javascript"'), "Only resource-type examples belong in the resource guide");
  assert(page.headings.some(({ id }) => id === "understand-reads-and-writes"));
  const sequence = [chapter, ...chapter.topics, chapterFor("plug-ins-and-server-side-logic")];
  assert.equal(record(chapter).previous.route, chapterFor("programming-foundations").route);
  for (const [position, item] of sequence.entries()) {
    if (item !== chapterFor("plug-ins-and-server-side-logic")) assert.equal(record(item).next.route, sequence[position + 1].route);
    if (position >= 2) assert.equal(record(item).previous.route, sequence[position - 1].route);
  }
  assert.equal(upload.previous, null, "The first topic uses the Part overview link");
  for (const item of chapter.topics) {
    const topicPage = record(item);
    assert.equal(topicPage.position, 17);
    assert.deepEqual(topicPage.parentChapter, { title: chapter.title, route: chapter.route });
  }
  assert(guide.introductionHtml.includes(`href="${topic.route}"`));
  assert(page.html.includes(`href="${topic.route}"`));
  const eventPage = record(events);
  assert(upload.html.includes(`href="${libraries.route}"`));
  assert(record(libraries).html.includes(`href="${events.route}"`));
  assert(record(form).html.includes(`href="${events.route}"`));
  const lastSection = eventPage.html.indexOf('<h2 id="continue-to-the-javascript-labs">');
  assert(lastSection > eventPage.html.indexOf('<h2 id="keep-save-decisions-and-async-work-separate">'));
  let prevPosition = lastSection;
  for (const lab of [form, read, write, bpf, action]) {
    assert(!page.html.includes(`href="${lab.route}"`), lab.slug);
    assert(!upload.html.includes(`href="${lab.route}"`), lab.slug);
    const position = eventPage.html.indexOf(`href="${lab.route}"`);
    assert(position > prevPosition, lab.slug);
    prevPosition = position;
  }
  assert(record(chapters[12]).html.includes(`href="${bpf.route}"`));
  assert(record(chapterFor("custom-apis-and-business-operations")).html.includes(`href="${action.route}"`));
  assert(record(bpf).html.includes(`href="${chapters[12].route}#step-4-configure-required-steps-and-one-justified-branch"`));
  assert(record(action).html.includes(`href="${chapterFor("custom-apis-and-business-operations").route}#step-2-write-the-exact-request-response-and-repeat-contract"`));
  assert(record(form).html.includes(`href="${topic.route}#upload-a-new-web-resource"`));
  assert(upload.headings.findIndex(({ id }) => id === "before-choosing-a-type") <
    upload.headings.findIndex(({ id }) => id === "choose-the-right-file-type"));
  assert(upload.html.includes("<strong>New → More → Web resource</strong>"));
  assert(upload.html.includes("<strong>Add existing → More → Web resource</strong>"));
  for (const ext of [".js", ".htm", ".html", ".css", ".png", ".jpg", ".gif", ".ico", ".svg", ".xml", ".xsl", ".xslt", ".resx"]) {
    assert(upload.html.includes(`<code>${ext}</code>`), ext);
  }
  assert.match(upload.html, /Silverlight \(XAP\).*legacy type/);
  for (const storedName of ["learn_/styles/requestHelp.css", "learn_/images/request.svg"]) {
    const relative = storedName.replace("learn_/", "../");
    assert(upload.html.includes(`<code>${storedName}</code>`));
    assert(upload.html.includes(`="${relative}"`), relative);
    assert.equal(new URL(relative, "https://example.invalid/WebResources/learn_/help/requestHelp.html").pathname, `/WebResources/${storedName}`);
  }

  const imageDir = path.join("learning", guide.slug, "images");
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part16-mslearn-sources.json"), "utf8"));
  assert.deepEqual(manifest.map(({ file }) => file), [
    "part16-learn-new-web-resource.png", "part16-learn-form-library.png", "part16-learn-execution-context.png",
  ]);
  const uploadFigures = [...upload.html.matchAll(screenshotCalloutFigures)];
  const eventFigures = [...eventPage.html.matchAll(screenshotCalloutFigures)];
  assert.equal(uploadFigures.length, 2);
  assert.equal(eventFigures.length, 1, "The Configure Event screenshot belongs on the registration page");
  const figures = [...uploadFigures, ...eventFigures];
  for (const [index, { file, source, licenseUrl, sha256, width, height }] of manifest.entries()) {
    const { image, credit } = figures[index].groups;
    assert(credit.includes(`/images/${file}"`), file);
    assert(credit.includes(`href="${source}"`), file);
    assert(credit.includes(`href="${licenseUrl}"`), file);
    assert(!/<(?:details|summary)\b/.test(credit), `${file}: screenshot labels should not be collapsed`);
    assert.match(credit, /<ul>\s*<li><strong>.+?<\/strong>[\s\S]+<\/ul>/, file);
    const png = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.equal(createHash("sha256").update(png).digest("hex"), sha256, file);
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [width, height], file);
    assert.deepEqual(png, fs.readFileSync(path.join(root, "public", "content", imageDir, file)), file);
    assert(fs.readFileSync(path.join(root, "public", "content", image), "utf8")
      .includes(`href="data:image/png;base64,${png.toString("base64")}"`), file);
  }
});

test("Part 17 shows every diagram case and outcome without disclosure controls", () => {
  const chapter = chapterFor("client-side-customization");
  const diagrams = [
    ["client-side-customization", [["client-layer", 3, "A browser handler alone cannot enforce"]]],
    ["web-resources", [["resource-path", 4, "look up a translated message by key"]]],
    ["javascript-web-resources", [["namespace-path", 5, "cannot call the private helper"]]],
    ["form-events", [
      ["handler-arguments", 4, "Do not call getFormContext() on PrimaryControl."],
      ["event-moments", 4, "setValue() by itself does not fire OnChange."],
    ]],
    ["javascript-form", [["reminder-path", 4, "A setup error is not a resolution warning."]]],
    ["javascript-read", [
      ["read-path", 4, "Contoso Training - draft"],
      ["snapshot-path", 2, "The request still belongs to Account A"],
    ]],
    ["javascript-write", [["write-path", 5, "No update is sent for an unsaved or dirty form."]]],
    ["javascript-bpf", [["bpf-stage-cases", 5, "This attempt does not save the form."]]],
    ["javascript-custom-action", [["resolve-action-path", 5, "No automatic retry or refresh-and-resubmit."]]],
  ];
  for (const [slug, expected] of diagrams) {
    const meta = [chapter, ...chapter.topics].find((item) => item.slug === slug);
    const { html } = record(meta);
    const blocks = [...html.matchAll(/<div class="flow-explorer" role="group" aria-labelledby="([^"]+)">([\s\S]*?)<\/div>/g)];
    assert.equal(blocks.length, expected.length, slug);
    for (const [index, [id, count, text]] of expected.entries()) {
      const [, titleId, block] = blocks[index];
      assert.equal(titleId, `flow-${id}-title`);
      assert(block.includes(`id="${titleId}"`), id);
      assert.doesNotMatch(block, /<(?:details|summary)\b|Choose a case to reveal its path/, id);
      const cases = [...block.matchAll(/<section class="flow-explorer__case flow-explorer__case--expanded" aria-labelledby="([^"]+)">\s*<p class="flow-explorer__case-label" id="\1">[^<]+<\/p>\s*<ol class="flow-explorer__path" role="list" aria-label="Flow steps">([\s\S]+?)<\/ol>\s*<p class="flow-explorer__outcome"><strong>Result:<\/strong> [^<]+<\/p>\s*<\/section>/g)];
      assert.equal(cases.length, count, id);
      for (const [position, [, labelId, path]] of cases.entries()) {
        assert.equal(labelId, `flow-${id}-case-${position + 1}`);
        const nodes = [...path.matchAll(/<li><strong>([^<]+)<\/strong><span>([^<]+)<\/span><\/li>/g)];
        assert(nodes.length >= 2 && nodes.length <= 4, id);
      }
      assert(block.includes(text), text);
    }
  }
});

test("flow explorer validates case structure and renders authored labels as text", () => {
  const steps = [{ label: "Start", detail: "<source>" }, { label: "Finish", detail: "See the result" }];
  const data = {
    id: "fixture",
    title: "Test & diagram",
    cases: [{ label: "A", steps, outcome: "first" }, { label: "B", steps, outcome: "second" }],
  };
  const { html, text } = renderFlowExplorer(data, "fixture.md");
  assert(html.includes("Test &amp; diagram"));
  assert(html.includes("&lt;source&gt;"));
  assert(text.includes("See the result"));
  const expanded = renderFlowExplorer({ ...data, expanded: true }, "fixture.md").html;
  assert.equal((expanded.match(/class="flow-explorer__case flow-explorer__case--expanded"/g) ?? []).length, 2);
  assert(expanded.includes('aria-labelledby="flow-fixture-case-2"'));
  assert(expanded.includes('id="flow-fixture-case-2">B</p>'));
  assert(!/<(?:details|summary)\b|Choose a case/.test(expanded));
  assert.throws(() => renderFlowExplorer({ ...data, expanded: "true" }, "fixture.md"), /flow-explorer.expanded/);
  assert.throws(() => renderFlowExplorer({ ...data, cases: [data.cases[0]] }, "fixture.md"), /requires two to five cases/);
  assert.throws(() => renderFlowExplorer({ ...data, cases: [data.cases[0], data.cases[0]] }, "fixture.md"), /duplicates the case/);
  assert.throws(() => renderFlowExplorer({ ...data, cases: [{ ...data.cases[0], steps: [] }, data.cases[1]] }, "fixture.md"), /requires two to four steps/);
});

test("Part 17 routes old step and exercise bookmarks to the relocated content", () => {
  const chapter = chapterFor("client-side-customization");
  const [, , , form, read, write] = chapter.topics;
  const destinations = [
    ["step-1-decide-whether-configuration-can-meet-the-requirement", chapter, "decide-when-client-side-code-fits"],
    ["step-2-prepare-the-actual-schema-form-solution-and-test-scope", chapter, "check-the-form-and-column-mapping"],
    ["step-3-understand-context-and-choose-the-right-event", chapter, "choose-an-event-or-command"],
    ["step-4-write-the-synchronous-nonblocking-reminder", form, "write-the-resolution-reminder"],
    ["step-5-register-only-the-intended-handlers-and-publish-deliberately", form, "register-the-form-handlers"],
    ["step-6-add-a-separate-read-only-account-snapshot-command", read, "read-the-account-selected-on-a-request"],
    ["step-7-wire-the-command-and-test-helper-form-and-identity-boundaries", read, "wire-and-test-the-snapshot-command"],
    ["step-8-complete-the-eight-item-client-customization-evidence-pack", write, "complete-the-eight-item-evidence-pack"],
  ];
  for (const [anchor, page, id] of destinations) {
    const route = `${page.route}#${id}`;
    assert.equal(guide.anchorRoutes[anchor], route);
    assert(record(page).headings.some(heading => heading.id === id), route);
    if (page !== chapter) assert.equal(chapter.sectionRoutes[anchor], route);
  }
  for (const anchor of ["first-javascript-web-resource", "test-the-reminder-in-the-running-app", "if-the-javascript-does-not-run"]) {
    assert.equal(chapter.sectionRoutes[anchor], `${form.route}#${anchor}`);
    assert(record(form).headings.some(({ id }) => id === anchor), anchor);
  }
});

function part16Example(filename, topic) {
  const lesson = path.join("topics", "client-side-customization", `${topic}.md`);
  const source = fs.readFileSync(path.join(root, "content", "learning", guide.slug, lesson), "utf8");
  const blocks = [...source.matchAll(/^```javascript ([\w.-]+)\r?\n([\s\S]*?)^```\r?$/gm)];
  const matches = blocks.filter(([, name]) => name === filename);
  assert.equal(matches.length, 1, filename);
  return matches[0][2];
}

test("Part 17 namespace patterns expose the intended form handler and preserve unrelated libraries", () => {
  const context = { getFormContext: () => ({ data: { entity: { getId: () => "synthetic-row-id" } } }) };
  const topic = "javascript-web-resources";
  const global = {};
  runInNewContext(part16Example("namespace-global.js", topic), global, { timeout: 1000 });
  assert.equal(global.northstarRequestOnLoad(context), "synthetic-row-id");

  const account = { onLoad: () => "unrelated" };
  const existingHandler = () => "existing";
  const window = { NorthstarTraining: { Account: account, ServiceRequest: { beforeSave: existingHandler } } };
  runInNewContext(part16Example("namespace-object.js", topic), { window }, { timeout: 1000 });
  assert.equal(window.NorthstarTrainingSimple.onLoad(context), "synthetic-row-id");
  runInNewContext(part16Example("namespace-shared.js", topic), { window }, { timeout: 1000 });
  assert.equal(window.NorthstarTraining.ServiceRequest.onLoad(context), "synthetic-row-id");
  assert.equal(window.NorthstarTraining.ServiceRequest.beforeSave, existingHandler);
  assert.equal(window.NorthstarTraining.Account, account);

  runInNewContext(part16Example("namespace-iife.js", topic), { window }, { timeout: 1000 });
  assert.deepEqual(Object.keys(window.NorthstarTraining.ServiceRequest), ["onLoad"]);
  assert.equal(window.NorthstarTraining.ServiceRequest.onLoad(context), "synthetic-row-id");
  assert.equal(window.NorthstarTraining.Account, account);
});

test("Part 17 form-event examples distinguish configured parameters from automatically passed context", () => {
  const messages = [];
  const scope = { window: {}, console: { info: (text) => messages.push(text) } };
  const topic = "form-events";
  runInNewContext(part16Example("formEventArguments.js", topic), scope, { timeout: 1000 });
  const diagnostic = scope.window.NorthstarTraining.Diagnostics.onLoad;
  const context = { getFormContext: () => ({ data: { entity: { getEntityName: () => "account" } } }) };
  assert.throws(() => diagnostic("Training form", true), /Enable Pass execution context/);
  diagnostic(context, "Training form", true);
  diagnostic(context, "Ignored quoted flag", "true");
  assert.deepEqual(messages, ["Training form: account"]);

  runInNewContext(part16Example("dynamicFormEvent.js", topic), scope, { timeout: 1000 });
  const register = scope.window.NorthstarTraining.AccountEvents.register;
  const otherHandler = () => {};
  const handlers = [otherHandler];
  const attribute = {
    addOnChange: (handler) => handlers.push(handler),
    removeOnChange: (handler) => {
      const index = handlers.indexOf(handler);
      if (index >= 0) handlers.splice(index, 1);
    },
  };
  const registeredContext = { getFormContext: () => ({ getAttribute: name => name === "name" ? attribute : null }) };
  register(registeredContext);
  register(registeredContext);
  assert.equal(handlers.length, 2);
  assert.equal(handlers[0], otherHandler);
  handlers[1]({ getEventSource: () => ({ getName: () => "name" }) });
  assert.deepEqual(messages, ["Training form: account", "Changed column: name"]);
  assert.throws(() => register({ getFormContext: () => ({ getAttribute: () => null }) }), /Add Account Name/);
});

test("Part 17's OnLoad example runs with one owned notification and needs no form columns", () => {
  const sandbox = { window: {} };
  runInNewContext(part16Example("clientHello.js", "javascript-form"), sandbox, { timeout: 1000 });
  const { onLoad } = sandbox.window.NorthstarTraining.FormHello;
  const messages = new Map([["other-rule", "Keep this warning"]]);
  const ui = {
    clearFormNotification: (id) => messages.delete(id),
    setFormNotification: (text, level, id) => Boolean(messages.set(id, { text, level })),
  };
  const context = { getFormContext: () => ({ ui }) };
  assert.throws(() => onLoad(), /Enable Pass execution context/);
  onLoad(context);
  onLoad(context);
  assert.deepEqual([...messages], [
    ["other-rule", "Keep this warning"],
    ["learning.client.hello", { text: "My JavaScript ran when this form opened.", level: "INFO" }],
  ]);
  ui.setFormNotification = () => false;
  assert.throws(() => onLoad(context), /learning message could not be displayed/);
});

test("Part 17's form reminder reacts to blank summary or changed stage without writing", () => {
  const diagnostics = [];
  const sandbox = { window: {}, console: { error: (text) => diagnostics.push(text) } };
  const source = part16Example("requestGuidance.js", "javascript-form");
  const unconfigured = { ...sandbox, window: {} };
  runInNewContext(source, unconfigured, { timeout: 1000 });
  const resolved = 900000001;
  runInNewContext(source
    .replace("REPLACE_REQUEST_STAGE_LOGICAL_NAME", "stage")
    .replace("REPLACE_RESOLUTION_SUMMARY_LOGICAL_NAME", "summary")
    .replace("const resolvedValue = null;", `const resolvedValue = ${resolved};`),
  sandbox, { timeout: 1000 });

  const values = { stage: resolved, summary: null };
  const messages = new Map([["other-rule", "Keep this warning"]]);
  const context = {
    getFormContext: () => ({
      getAttribute: (name) => Object.hasOwn(values, name) ? { getValue: () => values[name] } : null,
      ui: {
        clearFormNotification: (id) => messages.delete(id),
        setFormNotification: (text, level, id) => Boolean(messages.set(id, { text, level })),
      },
    }),
  };
  const id = "learning.request.resolution";
  const { refresh } = sandbox.window.NorthstarTraining.RequestGuidance;
  assert.throws(() => refresh(), /execution context as first parameter/);
  for (const summary of [null, "", " \t "]) {
    values.summary = summary;
    refresh(context);
    assert.equal(messages.get(id)?.level, "WARNING");
    assert.equal(messages.size, 2);
    assert.equal(values.summary, summary);
  }
  values.summary = "Replaced the Wi-Fi adapter.";
  refresh(context);
  assert(!messages.has(id));
  values.summary = null;
  refresh(context);
  assert.equal(messages.get(id)?.level, "WARNING");
  values.stage = resolved - 1;
  refresh(context);
  assert.deepEqual([...messages], [["other-rule", "Keep this warning"]]);

  values.stage = "Resolved";
  refresh(context);
  assert.equal(messages.get(id)?.level, "ERROR");
  assert.match(diagnostics.at(-1), /single Choice value/);
  delete values.summary;
  refresh(context);
  assert.equal(messages.get(id)?.level, "ERROR");
  assert.match(diagnostics.at(-1), /verify both form columns/);
  unconfigured.window.NorthstarTraining.RequestGuidance.refresh({
    ...context,
    getFormContext: () => ({ ...context.getFormContext(), getAttribute: () => ({ getValue: () => null }) }),
  });
  assert.match(diagnostics.at(-1), /Configure the numeric Resolved option/);
});

test("Part 17's Account command reads only the original selection and reports denied reads", async () => {
  const id = "e72be0d4-39ad-4764-b9f9-5dc182cff331";
  const reads = [];
  const dialogs = [];
  const diagnostics = [];
  let finishRead;
  let selected = null;
  let formAvailable = true;
  const sandbox = {
    window: {},
    console: { error: (...args) => diagnostics.push(args) },
    Xrm: {
      Navigation: { openAlertDialog: async ({ text }) => { dialogs.push(text); } },
      WebApi: {
        retrieveRecord: (...args) => {
          reads.push(args);
          return new Promise((resolve) => { finishRead = resolve; });
        },
      },
    },
  };
  runInNewContext(part16Example("accountSnapshot.js", "javascript-read").replace("REPLACE_CUSTOMER_LOOKUP_LOGICAL_NAME", "customer"),
    sandbox, { timeout: 1000 });
  const { show } = sandbox.window.NorthstarTraining.AccountSnapshot;
  const form = {
    getAttribute: (name) => {
      assert(formAvailable, "Command must not reread form context after awaiting.");
      assert.equal(name, "customer");
      return { getValue: () => selected };
    },
  };
  await show(form);
  assert.match(dialogs.at(-1), /No customer is selected/);
  selected = [{ entityType: "contact", id }];
  await show(form);
  assert.match(dialogs.at(-1), /supports Account selections only/);
  assert.equal(reads.length, 0);

  selected = [{ entityType: "account", id: `{${id}}` }];
  const pending = show(form);
  assert.deepEqual(reads, [["account", id, "?$select=name"]]);
  selected = [{ entityType: "account", id: "d430b74c-b42e-4d2c-97c1-68367a7d57ef" }];
  formAvailable = false;
  finishRead({ name: "Original Account" });
  await pending;
  assert(dialogs.at(-1).includes(id));
  assert.match(dialogs.at(-1), /Name: Original Account/);
  assert.equal(reads.length, 1);

  formAvailable = true;
  sandbox.Xrm.WebApi.retrieveRecord = async () => { throw { errorCode: 403, message: "Unshared details" }; };
  await show(form);
  assert.match(dialogs.at(-1), /account read failed/i);
  assert(!dialogs.at(-1).includes("Unshared details"));
  assert.deepEqual(diagnostics.at(-1), ["LEARN-ACCOUNT-READ-FAILED", 403]);
});

test("Part 17 gives read and write scenarios separate linked pages and code blocks", () => {
  const chapter = chapterFor("client-side-customization");
  const [, , events, , read, write] = chapter.topics;
  for (const [topic, sibling, apiNames] of [
    [read, write, ["getValue", "retrieveRecord", "retrieveMultipleRecords"]],
    [write, read, ["setValue", "createRecord", "updateRecord"]],
  ]) {
    const page = record(topic);
    assert.equal(page.position, 17);
    assert.deepEqual(page.parentChapter, { title: chapter.title, route: chapter.route });
    for (const html of [record(events).html, guide.introductionHtml]) {
      assert(html.includes(`href="${topic.route}"`), topic.slug);
    }
    assert(page.html.includes(`href="${sibling.route}"`));
    const code = /<code class="language-javascript">([\s\S]*?)<\/code>/.exec(page.html)?.[1];
    assert(code, "Expected runnable JavaScript on the lab page");
    for (const api of apiNames) assert(code.includes(`.${api}(`), api);
  }
});

test("Part 17 Read lab distinguishes form values, saved values, and an incomplete page", async () => {
  const id = "e72be0d4-39ad-4764-b9f9-5dc182cff331";
  const calls = [];
  const alerts = [];
  const errors = [];
  const xrm = {
    Navigation: { openAlertDialog: async ({ text }) => alerts.push(text) },
    WebApi: { online: {
      retrieveRecord: async (...args) => {
        calls.push(["one", ...args]);
        return { name: "Contoso Training" };
      },
      retrieveMultipleRecords: async (...args) => {
        calls.push(["page", ...args]);
        return { entities: [{ name: "Alpine Training" }, { name: "Contoso Training" }, {}], nextLink: "next-page" };
      },
    } },
  };
  const scope = { window: {}, Xrm: xrm, console: { error: (...args) => errors.push(args) } };
  runInNewContext(part16Example("accountReadLab.js", "javascript-read"), scope, { timeout: 1000 });
  const { showFormName, showSavedName, listActiveAccounts } = scope.window.NorthstarTraining.AccountRead;
  const form = {
    data: { entity: { getEntityName: () => "account", getId: () => `{${id}}` } },
    getAttribute: (name) => {
      assert.equal(name, "name");
      return { getValue: () => "Contoso Training - draft" };
    },
  };
  await showFormName(form);
  assert.equal(alerts.at(-1), "Name on the form: Contoso Training - draft");
  assert.equal(calls.length, 0);
  await showSavedName(form);
  assert.equal(alerts.at(-1), "Saved name for the Account opened when you clicked: Contoso Training");
  assert.deepEqual(calls, [["one", "account", id, "?$select=name"]]);
  form.data.entity.getId = () => "";
  await showSavedName(form);
  assert.match(alerts.at(-1), /No read was sent/);
  assert.equal(calls.length, 1);
  form.getAttribute = () => null;
  await showFormName(form);
  assert.match(alerts.at(-1), /not available on this form/);
  form.getAttribute = () => ({ getValue: () => null });
  await showFormName(form);
  assert.equal(alerts.at(-1), "Account Name is blank.");

  await listActiveAccounts();
  assert.deepEqual(calls.at(-1), [
    "page", "account", "?$select=name,accountid&$filter=statecode%20eq%200&$orderby=name%20asc,accountid%20asc", 3,
  ]);
  assert.equal(calls.length, 2, "The lab must not follow nextLink");
  assert.equal(alerts.at(-1), "Active Accounts on this page:\nAlpine Training\nContoso Training\n(name unavailable)\nMore results are available; only the first page is shown.");
  xrm.WebApi.online.retrieveMultipleRecords = async () => ({ entities: [] });
  await listActiveAccounts();
  assert.equal(alerts.at(-1), "No readable active Accounts were returned.");
  xrm.WebApi.online.retrieveMultipleRecords = async () => { throw { errorCode: 2147746611, message: "Private detail" }; };
  await listActiveAccounts();
  assert.match(alerts.at(-1), /^Dataverse could not return/);
  assert(!alerts.at(-1).includes("Private detail"));
  assert.deepEqual(errors, [["LEARN-ACCOUNT-READ", 2147746611]]);
});

test("Part 17 Write lab keeps drafts local and sends only a confirmed, scoped create or update", async () => {
  const id = "e72be0d4-39ad-4764-b9f9-5dc182cff331";
  const otherId = "d430b74c-b42e-4d2c-97c1-68367a7d57ef";
  const table = "learn_handoffpractice";
  const source = part16Example("handoffWriteLab.js", "javascript-write");
  const alerts = [];
  const prompts = [];
  const writes = [];
  const errors = [];
  let confirm = async () => ({ confirmed: false });
  const xrm = {
    Navigation: {
      openAlertDialog: async ({ text }) => alerts.push(text),
      openConfirmDialog: ({ text }) => { prompts.push(text); return confirm(); },
    },
    WebApi: { online: {
      createRecord: async (target, data) => {
        writes.push(["create", target, { ...data }]);
        return { id };
      },
      updateRecord: async (target, rowId, data) => {
        writes.push(["update", target, rowId, { ...data }]);
        return { id: rowId };
      },
    } },
  };
  const scope = { window: {}, Xrm: xrm, console: { error: (...args) => errors.push(args) } };
  runInNewContext(source, scope, { timeout: 1000 });
  await scope.window.NorthstarTraining.HandoffWrite.create();
  assert.match(alerts.at(-1), /Configure the practice table/);
  assert.equal(prompts.length, 0);

  runInNewContext(source
    .replace("REPLACE_PRACTICE_TABLE", table)
    .replace("REPLACE_TITLE_COLUMN", "learn_title")
    .replace("REPLACE_NOTE_COLUMN", "learn_practicenote"), scope, { timeout: 1000 });
  const { fillDraft, create, markReviewed } = scope.window.NorthstarTraining.HandoffWrite;
  let note = null;
  let rowId = `{${id}}`;
  let dirty = false;
  let tableName = table;
  const form = {
    data: { entity: { getEntityName: () => tableName, getId: () => rowId, getIsDirty: () => dirty } },
    getAttribute: (name) => {
      assert.equal(name, "learn_practicenote");
      return { getValue: () => note, setValue: (text) => { note = text; } };
    },
  };
  await fillDraft(form);
  assert.equal(note, "Draft handoff: verify the Wi-Fi adapter replacement.");
  note = "Existing-synthetic text.";
  await fillDraft(form);
  assert.equal(note, "Existing-synthetic text.");
  assert.equal(writes.length, 0);

  await create();
  assert.equal(prompts.length, 1);
  assert.equal(writes.length, 0, "Cancel must not send a request");
  confirm = async () => { throw { errorCode: 7 }; };
  await create();
  assert.match(alerts.at(-1), /No write was sent/);
  assert.equal(writes.length, 0);

  let answer;
  confirm = () => new Promise(resolve => { answer = resolve; });
  const first = create();
  const promptCount = prompts.length;
  await create();
  assert.match(alerts.at(-1), /already in progress/);
  assert.equal(prompts.length, promptCount);
  answer({ confirmed: true });
  await first;
  assert.deepEqual(writes, [["create", table, {
    learn_title: "TRAINING - Wi-Fi handoff", learn_practicenote: "Training handoff created for review.",
  }]]);
  assert(alerts.at(-1).includes(id));

  confirm = async () => ({ confirmed: true });
  dirty = true;
  await markReviewed(form);
  assert.match(alerts.at(-1), /no unsaved changes/);
  dirty = false;
  rowId = "";
  await markReviewed(form);
  assert.match(alerts.at(-1), /Nothing was sent/);
  tableName = "account";
  await markReviewed(form);
  assert.match(alerts.at(-1), /Open the Handoff Practice main form/);
  assert.equal(writes.length, 1);

  tableName = table;
  rowId = `{${id}}`;
  confirm = async () => {
    rowId = otherId;
    return { confirmed: true };
  };
  await markReviewed(form);
  assert(prompts.at(-1).includes(id));
  assert.deepEqual(writes.at(-1), ["update", table, id, { learn_practicenote: "Training handoff reviewed." }]);
  assert.equal(writes.length, 2);

  xrm.WebApi.online.updateRecord = async () => { throw { errorCode: 99, message: "Private detail" }; };
  await markReviewed(form);
  assert.match(alerts.at(-1), /write was not confirmed/);
  assert(!alerts.at(-1).includes("Private detail"));
  assert.deepEqual(errors, [["LEARN-HANDOFF-CONFIRM", 7], ["LEARN-HANDOFF-WRITE", 99]]);
});

test("Part 17 lab libraries coexist and expose exactly the handlers named in the maker instructions", () => {
  const scenarios = [
    ["javascript-form", "clientHello.js", "FormHello", ["onLoad"]],
    ["javascript-form", "requestGuidance.js", "RequestGuidance", ["refresh"]],
    ["javascript-read", "accountReadLab.js", "AccountRead", ["showFormName", "showSavedName", "listActiveAccounts"]],
    ["javascript-read", "accountSnapshot.js", "AccountSnapshot", ["show"]],
    ["javascript-write", "handoffWriteLab.js", "HandoffWrite", ["fillDraft", "create", "markReviewed"]],
    ["javascript-bpf", "requestBpf.js", "RequestBpf", ["register"]],
    ["javascript-custom-action", "requestAction.js", "RequestAction", ["resolve"]],
  ];
  const seededModule = { onLoad: () => {} };
  const namespace = { Diagnostics: seededModule };
  const scope = { window: { NorthstarTraining: namespace } };
  for (const [topic, file] of scenarios) {
    runInNewContext(part16Example(file, topic), scope, { timeout: 1000 });
  }
  assert.equal(scope.window.NorthstarTraining, namespace);
  assert.equal(namespace.Diagnostics, seededModule);
  assert.deepEqual(Object.keys(namespace), ["Diagnostics", ...scenarios.map(([, , module]) => module)]);
  for (const [topic, , module, handlers] of scenarios) {
    const { html } = record(chapterFor("client-side-customization").topics.find(({ slug }) => slug === topic));
    assert.deepEqual(Object.keys(namespace[module]), handlers, module);
    for (const handler of handlers) {
      assert.equal(typeof namespace[module][handler], "function");
      assert(html.includes(`<code>NorthstarTraining.${module}.${handler}</code>`), `${module}.${handler}`);
    }
  }
});

test("Part 17 runs all five standalone mock tests exactly as written in the labs", () => {
  const sources = [
    ["javascript-form", "requestGuidance"],
    ["javascript-read", "accountReadLab"],
    ["javascript-write", "handoffWriteLab"],
    ["javascript-bpf", "requestBpf"],
    ["javascript-custom-action", "requestAction"],
  ];
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "pages-part16-"));
  const files = sources.flatMap(([, name]) => [`${name}.js`, `${name}.test.cjs`]);
  const scripts = files.filter((file) => file.endsWith(".test.cjs"));
  try {
    for (const [topic, name] of sources) {
      for (const file of [`${name}.js`, `${name}.test.cjs`]) {
        fs.writeFileSync(path.join(directory, file), part16Example(file, topic));
      }
    }
    const env = { ...process.env };
    delete env.NODE_TEST_CONTEXT;
    const result = spawnSync(process.execPath, ["--test", "--test-reporter=tap", ...scripts], {
      cwd: directory, env, encoding: "utf8", timeout: 10000,
    });
    assert.ifError(result.error);
    assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
    assert.match(result.stdout, /^# pass 5$/m);
  } finally {
    for (const file of files) fs.rmSync(path.join(directory, file), { force: true });
    fs.rmdirSync(directory);
  }
});

test("Part 17 BPF guard scopes cancellation to forward moves from the review stage", () => {
  const processId = "0e09311f-0b23-4f0e-9ef7-41ac49d6e4d1";
  const reviewId = "16df1dcc-07fe-4fdc-bd7d-98eaaa2d41ad";
  const assessmentId = "59fc39dc-2a56-46c5-be37-24cea1213a86";
  const workId = "8d27cdce-0b57-476f-93f6-285332c56750";
  const source = part16Example("requestBpf.js", "javascript-bpf");
  const scope = { window: {} };
  const handlers = new Set([() => {}]);
  const messages = new Map([["another-message", "INFO"]]);
  let activeProcess = processId;
  let activeStage = assessmentId;
  let note = "";
  let attributeAvailable = true;
  const process = {
    addOnPreStageChange: fn => handlers.add(fn),
    removeOnPreStageChange: fn => handlers.delete(fn),
    getActiveProcess: () => activeProcess && { getId: () => `{${activeProcess.toUpperCase()}}` },
    getActiveStage: () => ({ getId: () => activeStage }),
  };
  const form = {
    data: { process },
    getAttribute: name => {
      assert.equal(name, "learn_reviewnote");
      return attributeAvailable ? { getValue: () => note } : null;
    },
    ui: {
      clearFormNotification: key => messages.delete(key),
      setFormNotification: (text, level, key) => Boolean(messages.set(key, level)),
    },
  };
  const message = "northstar.bpf.review-note";
  const context = { getFormContext: () => form };
  runInNewContext(source, scope, { timeout: 1000 });
  scope.window.NorthstarTraining.RequestBpf.register(context);
  assert.equal(handlers.size, 1, "Unconfigured scripts must not register");
  assert.equal(messages.get(message), "ERROR");
  runInNewContext(source
    .replace("REPLACE_BPF_DEFINITION_ID", processId)
    .replace("REPLACE_SPECIALIST_REVIEW_STAGE_ID", reviewId)
    .replace("REPLACE_REVIEW_NOTE_LOGICAL_NAME", "learn_reviewnote"), scope, { timeout: 1000 });
  const { register } = scope.window.NorthstarTraining.RequestBpf;
  register(context);
  register(context);
  assert.equal(handlers.size, 2, "One lab handler and the existing one");
  const handler = [...handlers].at(-1);
  function move(direction, destination) {
    let cancellations = 0;
    handler({
      ...context,
      getEventArgs: () => ({
        getDirection: () => direction,
        getStage: () => ({ getId: () => destination }),
        preventDefault: () => cancellations++,
      }),
    });
    return cancellations;
  }
  assert.equal(move("Next", workId), 0, "Do not replace the Standard branch");
  assert.equal(move("Next", reviewId), 0, "Entering review is not leaving it");
  activeStage = reviewId;
  note = " \t ";
  assert.equal(move("Next", workId), 1);
  assert.equal(messages.get(message), "WARNING");
  assert.equal(move("Previous", assessmentId), 0);
  assert(!messages.has(message));
  attributeAvailable = false;
  assert.equal(move("Next", workId), 1);
  assert.equal(messages.get(message), "ERROR");
  attributeAvailable = true;
  note = "Checked the adapter and reproduced the fault.";
  assert.equal(move("Next", workId), 0);
  assert(!messages.has(message));
  note = null;
  activeProcess = "332eda3a-d40a-4636-84e3-7ae4ee0663ac";
  assert.equal(move("Next", workId), 0, "Do not block a different process");
  activeProcess = null;
  assert.equal(move("Next", workId), 0, "No active process is not a match");
  assert.deepEqual([...messages], [["another-message", "INFO"]]);
});

test("Part 17 Resolve action uses a pinned bound request and never retries an unconfirmed outcome", async () => {
  const id = "e72be0d4-39ad-4764-b9f9-5dc182cff331";
  const otherId = "59fc39dc-2a56-46c5-be37-24cea1213a86";
  const table = "learn_servicerequest";
  const reads = [];
  const writes = [];
  const prompts = [];
  const alerts = [];
  const diagnostics = [];
  let currentId = id;
  let dirty = false;
  let confirmed = true;
  let switchRow = false;
  let snapshot = { learn_resolutionsummary: " Adapter checked. ", "@odata.etag": 'W/"9007199254740993"' };
  let reply = async () => ({ ok: true, json: async () => ({ RequestId: id.toUpperCase(), Outcome: "Resolved" }) });
  const scope = {
    window: {},
    console: { error: (...args) => diagnostics.push(args) },
    Xrm: {
      Navigation: {
        openConfirmDialog: async ({ text }) => {
          prompts.push(text);
          if (switchRow) currentId = otherId;
          return { confirmed };
        },
        openAlertDialog: async ({ text }) => alerts.push(text),
      },
      WebApi: { online: {
        retrieveRecord: async (...args) => { reads.push(args); return snapshot; },
        execute: async request => { writes.push(request); return reply(); },
      } },
    },
  };
  const form = { data: { entity: {
    getEntityName: () => table,
    getId: () => `{${currentId}}`,
    getIsDirty: () => dirty,
  } } };
  const source = part16Example("requestAction.js", "javascript-custom-action");
  runInNewContext(source, scope, { timeout: 1000 });
  await scope.window.NorthstarTraining.RequestAction.resolve(form);
  assert.equal(reads.length, 0, "Placeholder configurations are not executable");
  runInNewContext(source
    .replace("REPLACE_REQUEST_TABLE", table)
    .replace("REPLACE_RESOLVE_ACTION", "learn_ResolveRequest")
    .replace("REPLACE_SUMMARY_COLUMN", "learn_resolutionsummary"), scope, { timeout: 1000 });
  const { resolve } = scope.window.NorthstarTraining.RequestAction;
  dirty = true;
  await resolve(form);
  assert.match(alerts.at(-1), /without unsaved changes/);
  assert.equal(reads.length, 0);
  dirty = false;
  confirmed = false;
  await resolve(form);
  assert.equal(reads.length, 1);
  assert.equal(writes.length, 0, "Cancel stops the write but not the preceding read");
  assert.equal(prompts.length, 1);
  confirmed = true;
  const goodSnapshot = snapshot;
  snapshot = { ...goodSnapshot, "@odata.etag": 'W/"not-a-token"' };
  await resolve(form);
  assert.equal(prompts.length, 1);
  assert.equal(writes.length, 0);
  assert.match(alerts.at(-1), /compatible version is missing/);
  snapshot = goodSnapshot;
  switchRow = true;
  await resolve(form);
  assert.equal(currentId, otherId);
  assert.deepEqual(reads.at(-1), [table, id, "?$select=learn_resolutionsummary"]);
  const [request] = writes;
  assert.deepEqual({ ...request.entity }, { entityType: table, id });
  assert.equal(request.ExpectedRowVersion, "9007199254740993", "Do not convert the observed version to a number");
  assert.equal(request.ResolutionSummary, "Adapter checked.");
  assert(!Object.hasOwn(request, "Target"));
  const meta = request.getMetadata();
  assert.deepEqual(JSON.parse(JSON.stringify(meta)), {
    boundParameter: "entity", operationName: "learn_ResolveRequest", operationType: 0,
    parameterTypes: {
      entity: { typeName: "mscrm.learn_servicerequest", structuralProperty: 5 },
      ResolutionSummary: { typeName: "Edm.String", structuralProperty: 1 },
      ExpectedRowVersion: { typeName: "Edm.String", structuralProperty: 1 },
    },
  });
  assert.match(alerts.at(-1), /^Resolved\./);
  currentId = id;
  switchRow = false;
  reply = async () => ({ ok: true, json: async () => ({ RequestId: id, Outcome: "AlreadyResolved" }) });
  await resolve(form);
  assert.match(alerts.at(-1), /^Already resolved/);
  reply = async () => ({ ok: true, json: async () => ({ RequestId: otherId, Outcome: "Resolved" }) });
  await resolve(form);
  assert.match(alerts.at(-1), /unexpected result/);
  reply = async () => { throw { errorCode: 2147746611, message: "private details" }; };
  await resolve(form);
  assert.match(alerts.at(-1), /not confirmed/);
  assert(!alerts.at(-1).includes("private details"));
  assert.deepEqual(diagnostics.at(-1), ["NORTHSTAR-RESOLVE-EXECUTE", 2147746611]);
  assert.equal(writes.length, 4, "One action per confirmation, including failures");
});

test("Part 18 explains plug-ins, the pipeline, transactions, and images before the ordered practice topics", () => {
  const chapter = chapterFor("plug-ins-and-server-side-logic");
  assert.equal(chapter.slug, "plug-ins-and-server-side-logic");
  assert.equal(chapter.sequenceTopics, true);
  const overview = record(chapter);
  assert.equal(overview.hasMermaid, true);
  assert.deepEqual(overview.headings.map(({ id }) => id), [
    "start-here", "pipeline-stages", "what-is-a-transaction", "target-and-images",
    "continue-to-the-plug-in-guides", "official-references-for-this-part",
  ]);
  const html = overview.html;
  assert(html.includes('subgraph TX["Database transaction for this write"]') ||
    html.includes("subgraph TX[&quot;Database transaction for this write&quot;]"));
  const pipeline = html.slice(html.indexOf("subgraph TX"), html.indexOf("</pre>"));
  const afterCommit = pipeline.split(/\n\s+end\n/)[1];
  for (const stage of ["20 PreOperation", "30 MainOperation", "40 PostOperation (sync)"]) {
    assert(pipeline.split(/\n\s+end\n/)[0].includes(stage), stage);
  }
  assert.match(pipeline, /CORE\[(?:"|&quot;)30 MainOperation&lt;br\/&gt;Platform-managed/);
  assert.match(pipeline, /classDef platformManaged [^\n]+stroke-dasharray:6 4/);
  assert.match(pipeline, /class CORE platformManaged/);
  assert(html.includes("Dataverse still runs MainOperation, but developers cannot select it"));
  assert(afterCommit.includes("Commit") && afterCommit.includes("40 PostOperation (async)"));
  for (const [group, count] of [["plugin-transaction", 4], ["plugin-images", 4]]) {
    assert.equal((html.match(new RegExp(`aria-labelledby="flow-${group}-case-\\d+"`, "g")) ?? []).length, count);
  }
  assert(html.includes("PreValidation does not always mean outside a transaction."));
  assert(html.includes("A Post Image in a synchronous step is not proof of commit."));
  assert(html.includes("Null takes precedence over the old value."));
  assert.deepEqual(chapter.topics.map(({ slug }) => slug), [
    "entity-images", "plugin-project-setup", "write-your-first-plugin", "target-entity",
    "plugin-services", "plugin-constructors", "early-bound-and-late-bound", "plugin-registration", "resolution-lab",
    "plugin-scenarios",
  ]);
  const sequence = [chapter, ...chapter.topics, chapterFor("custom-workflow-activities")];
  for (const [position, item] of sequence.slice(0, -1).entries()) {
    assert.equal(record(item).next.route, sequence[position + 1].route);
    if (item !== chapter) {
      assert.deepEqual(record(item).parentChapter, { title: chapter.title, route: chapter.route });
      assert(html.includes(`href="${item.route}"`));
      assert(guide.introductionHtml.includes(`href="${item.route}"`));
    }
    assert(!/<details\b[^>]*class="flow-explorer__case"/.test(record(item).html),
      `${item.slug}: no collapsed diagram cases`);
  }
  const advanced = chapter.topics.find(({ slug }) => slug === "resolution-lab");
  const steps = record(advanced).headings.filter(({ text }) => /^Step [1-8] - /.test(text));
  assert.equal(steps.length, 8);
  for (const { id } of steps) {
    assert.equal(chapter.sectionRoutes[id], `${advanced.route}#${id}`);
    assert.equal(guide.anchorRoutes[id], `${advanced.route}#${id}`);
  }
  assert.equal(guide.anchorRoutes["start-here-17"], `${chapter.route}#start-here`);
});

test("Part 18 compares stage choices and failure timing visually before the practice questions", () => {
  const chapter = chapterFor("plug-ins-and-server-side-logic");
  const topic = chapter.topics.find(({ slug }) => slug === "plugin-scenarios");
  const { html, headings, hasMermaid } = record(topic);
  assert.equal(hasMermaid, true);
  assert.deepEqual(headings.slice(0, 3).map(({ id }) => id), [
    "how-to-answer-a-stage-question", "compare-the-stages-on-one-save", "the-two-stage-40-modes",
  ]);
  const [comparison, postOperation] = html.split('<h2 id="compare-the-stages-on-one-save">')[1]
    .split('<h2 id="the-two-stage-40-modes">');
  const diagram = /<pre class="mermaid" aria-label="Diagram">([\s\S]*?)<\/pre>/.exec(comparison)?.[1];
  assert(diagram);
  const [before, inTransaction] = diagram.split("subgraph TX");
  const [during, after] = inTransaction.split(/\n\s+end\n/);
  assert.match(before, /^flowchart LR$/m);
  assert.match(before, /CHECK\[.*10 PreValidation.*\] --&gt; EDIT/);
  assert.match(during, /EDIT\[.*20 PreOperation.*\] --&gt; WRITE\[.*30 MainOperation/);
  assert.match(during, /WRITE --&gt; TASK\[.*40 PostOperation \(sync\)/);
  assert.match(after, /TASK --&gt; COMMIT\[.*\][\s\S]*COMMIT -\. .*? \.-&gt; NOTIFY\[.*40 PostOperation \(async\)/);
  assert(after.includes("class WRITE platformManaged"));
  assert(comparison.includes("<th>When to use it</th>") && comparison.includes("<th>Simple example and why</th>"));
  const table = comparison.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1];
  assert(table);
  const rows = [...table.matchAll(/<tr>\s*<td><strong>([^<]+)<\/strong><\/td>/g)].map(([, stage]) => stage);
  assert.deepEqual(rows, [
    "10 · PreValidation (sync)", "20 · PreOperation (sync)", "30 · MainOperation",
    "40 · PostOperation (sync)", "40 · PostOperation (async)",
  ]);
  const modes = postOperation.split("<h2 ")[0];
  assert(!modes.includes("<details"), "Both outcomes should be visible without expanding anything");
  assert.match(modes, /flow-plugin-postoperation-modes-case-1[\s\S]*participating writes in that transaction roll back/);
  assert.match(modes, /flow-plugin-postoperation-modes-case-2[\s\S]*The saved request stays saved/);
});

test("Part 18 scenarios teach stage selection with worked answers and distinct failure outcomes", () => {
  const chapter = chapterFor("plug-ins-and-server-side-logic");
  const topic = chapter.topics.find(({ slug }) => slug === "plugin-scenarios");
  const advanced = chapter.topics.find(({ slug }) => slug === "resolution-lab");
  const page = record(topic);
  assert.equal(page.previous.route, advanced.route);
  assert.equal(page.next.route, chapterFor("custom-workflow-activities").route);
  assert(record(advanced).html.includes(`href="${topic.route}"`));
  const scenarios = page.headings.filter(({ text }) => /^Scenario \d - /.test(text));
  assert.deepEqual(scenarios.map(({ text }) => Number(text.match(/^Scenario (\d+)/)[1])), [1, 2, 3, 4, 5, 6, 7, 8]);
  for (const { id } of scenarios) {
    const section = page.html.split(`<h2 id="${id}">`)[1]?.split("<h2 ")[0];
    assert(section, id);
    let previousLabel = -1;
    for (const label of ["Question", "Answer", "Why", "Explain it simply", "Verify"]) {
      const position = section.indexOf(`<strong>${label}:</strong>`);
      assert(position > previousLabel, `${id}: ${label}`);
      previousLabel = position;
    }
  }
  const capstone = scenarios.at(-1).id;
  assert(page.html.includes(`href="${topic.route}#${capstone}"`));
  const section = page.html.split(`<h2 id="${capstone}">`)[1];
  assert.match(section, /PreOperation \(20\), synchronous[\s\S]*?PostOperation \(40\), synchronous[\s\S]*?After commit/);
  for (const [index, outcome] of [
    [1, "No delivery row is created."],
    [2, "The request is not resolved and there is nothing for the worker to send."],
    [3, "The request stays resolved. Delivery is pending or unconfirmed until verified."],
  ]) {
    const block = section.match(new RegExp(`<section[^>]*aria-labelledby="flow-plugin-capstone-outcomes-case-${index}">([\\s\\S]*?)</section>`));
    assert(block?.[1].includes(outcome), outcome);
  }
});

test("Part 18 dedicated guides distinguish image timing, Target shapes, service lifetime, and project setup", () => {
  const [images, setup, , target, services, constructors] = chapterFor("plug-ins-and-server-side-logic").topics.map(record);
  assert.equal(images.hasMermaid, true);
  const imageDiagrams = [...images.html.matchAll(/<pre class="mermaid" aria-label="Diagram">([\s\S]*?)<\/pre>/g)]
    .map(([, diagram]) => diagram);
  assert.equal(imageDiagrams.length, 1, "The overview remains a single horizontal pipeline diagram");
  const [pipeline] = imageDiagrams;
  assert.match(pipeline, /^flowchart LR$/m);
  assert.doesNotMatch(pipeline, /\["(?:Pre Image|Post Image)/, "The first diagram is the stage sequence only");
  assert.match(pipeline, /P10\[.*\] --&gt; P20\[.*\][\s\S]*P20 --&gt; P30\[.*\][\s\S]*P30 --&gt; P40\[/);
  assert.match(pipeline, /P40 --&gt; COMMIT\[.*\][\s\S]*COMMIT -\. .*? \.-&gt; ASYNC\[/);
  for (const text of [
    "10 PreValidation", "20 PreOperation", "40 PostOperation (sync)", "40 PostOperation (async)",
    "There is no Pre Image.", "There is no Post Image.", "both a Pre Image and a Post Image",
    'TryGetValue("Before", out Entity before)', 'TryGetValue("After", out Entity after)',
    "SubordinateId", "EmailId", "PreEntityImagesCollection", "PostEntityImagesCollection",
  ]) assert(images.html.includes(text), text);
  for (const text of ["Northstar.Plugins.sln", "Dataverse solution", ".NET Framework 4.8",
    "Microsoft.CrmSdk.CoreAssemblies", "Sign the assembly", "9.0.2.60", "Assembly version", "bin\\Release"]) {
    assert(setup.html.includes(text), text);
  }
  for (const text of ["InputParameters", "EntityReference", "KeyAttributes", "FormattedValues",
    "RowVersion", "RelatedEntities", "GetAttributeValue", "DateTime.MinValue", "explicitly supplied"]) {
    assert(target.html.includes(text), text);
  }
  for (const text of ["IPluginExecutionContext", "ITracingService", "IOrganizationServiceFactory",
    "CreateOrganizationService(context.UserId)", "context.InitiatingUserId", "local variables"]) {
    assert(services.html.includes(text), text);
  }
  assert(constructors.html.includes("constructor does not run once per message or per row"));
  assert(constructors.html.includes("string unsecure, string secure"));
  assert(constructors.html.includes("not included when the step is exported"));
  assert(constructors.html.includes("private readonly int threshold"));
});

test("Part 18 project setup shows the Visual Studio steps and a matching build diagram", () => {
  const chapter = chapterFor("plug-ins-and-server-side-logic");
  const setup = record(chapter.topics.find(({ slug }) => slug === "plugin-project-setup"));
  const firstPlugin = chapter.topics.find(({ slug }) => slug === "write-your-first-plugin");
  assert.equal(setup.hasMermaid, true);
  const { html, headings } = setup;
  const sections = headings.filter(({ level }) => level === 2);
  assert.deepEqual(sections.map(({ id }) => id), [
    "know-which-solution-you-are-setting-up",
    "step-1-create-the-local-class-library",
    "step-2-add-the-sdk-reference",
    "step-3-sign-and-build-the-right-output",
    "step-4-keep-versions-separate",
  ]);
  const diagram = /<pre class="mermaid" aria-label="Diagram">([\s\S]*?)<\/pre>/.exec(html)?.[1];
  assert(diagram);
  assert.match(diagram, /PROJECT\[[^\n]+\] --&gt; SDK\[/);
  assert.match(diagram, /SDK --&gt; SIGN\[/);
  assert.match(diagram, /SIGN --&gt; BUILD\[/);
  for (const [step, text] of [
    [1, ["File → New → Project", "Class Library (.NET Framework)", "Target framework"]],
    [2, ["Manage NuGet Packages", "Microsoft.CrmSdk.CoreAssemblies", "Installed"]],
    [3, ["Project Properties → Signing", "Sign the assembly", "Build → Build Solution", "Northstar.Plugins.dll"]],
  ]) {
    const section = html.split(`<h2 id="${sections[step].id}">`)[1].split("<h2 ")[0];
    for (const label of text) assert(section.includes(label), label);
    assert(section.includes("<strong>Check:</strong>"), `Step ${step} needs a way to verify it`);
  }
  assert(html.includes(`href="${firstPlugin.route}"`));
  assert.equal(setup.next.route, firstPlugin.route);
  assert(html.includes("Building locally does not register anything in Dataverse."));
});

test("Part 18 Visual Studio setup distinguishes both solution paths and labels the original screenshots", () => {
  const chapter = chapterFor("plug-ins-and-server-side-logic");
  const { html } = record(chapter.topics.find(({ slug }) => slug === "plugin-project-setup"));
  const fresh = html.split('<h3 id="a-start-a-new-solution">')[1].split("<h3 ")[0];
  const existing = html.split('<h3 id="b-add-to-an-existing-solution">')[1].split("<h2 ")[0];
  assert(html.includes("If no solution is open, Visual Studio creates a solution for the new project automatically."));
  assert(fresh.includes("<strong>Solution name</strong>"));
  assert(fresh.includes(".NET Framework 4.6.2") && fresh.includes("choose .NET Framework 4.8"));
  assert(existing.includes("<strong>Add → New Project</strong>"));
  assert(existing.includes("<strong>File → New → Project → Blank Solution</strong>"));
  assert(existing.includes("right-click the top <strong>Solution</strong> node, not a project beneath it"));

  const imageDir = path.join("learning", guide.slug, "images");
  const { screenshots } = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part17-visual-studio-sources.json"), "utf8"));
  const figures = [...html.matchAll(screenshotCalloutFigures)];
  assert.equal(figures.length, 5);
  assert.equal(screenshots.length, figures.length);
  const labels = [
    ["Select the C# template", "Solution name", "Target framework"],
    ["Solution node", "Project node"],
    ["Right-click the project", "Manage NuGet Packages"],
    ["Browse", "Search by package name", "Version and Install"],
    ["Signing tab", "Sign the assembly", "Strong-name key file"],
  ];
  for (const [index, { file, sha256, width, height }] of screenshots.entries()) {
    const { image, credit } = figures[index].groups;
    assert(credit.includes(`/images/${file}"`), file);
    assert(credit.includes("Used with permission from Microsoft.") && !credit.includes("<details"), file);
    for (const label of labels[index]) assert(credit.includes(`<strong>${label}:</strong>`), label);
    const original = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.equal(createHash("sha256").update(original).digest("hex"), sha256, file);
    assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height], file);
    assert(fs.readFileSync(path.join(root, "public", "content", image), "utf8")
      .includes(`href="data:image/png;base64,${original.toString("base64")}"`), file);
  }
});

test("Part 18 ends the image guide with a matching PRT definition and C# Pre Image read", () => {
  const chapter = chapterFor("plug-ins-and-server-side-logic");
  const images = record(chapter.topics.find(({ slug }) => slug === "entity-images"));
  const registration = record(chapter.topics.find(({ slug }) => slug === "plugin-registration"));
  const anchor = "define-and-read-a-pre-image-in-c";
  const start = images.html.indexOf(`<h2 id="${anchor}">`);
  assert(start > images.html.indexOf('<h2 id="multiple-images-and-aliases">'));
  const example = images.html.slice(start);
  assert(example.includes("<strong>Register New Image</strong>"));
  assert.match(example, /<td>Entity Alias<\/td>\s*<td><code>Before<\/code>/);
  assert.match(example, /<td>Message Property, if shown<\/td>\s*<td><code>Target<\/code>/);
  assert.match(example, /<td>Parameters<\/td>\s*<td>Select <strong>Resolution Summary<\/strong> only/);
  assert.match(example, /context\.PreEntityImages\.TryGetValue\("Before", out Entity before\)/);
  assert.match(example, /const string summaryColumn = "learn_resolutionsummary"/);
  assert.match(example, /previousSummary = before\.GetAttributeValue&lt;string&gt;\(summaryColumn\)/);
  assert(example.includes("A missing <strong>image</strong> is a setup error, not an empty column."));
  assert(registration.html.includes(`href="${images.route}#${anchor}"`));
});

test("Part 18 image tables distinguish supported PreValidation images and the two PostOperation modes", () => {
  const { html } = record(chapterFor("plug-ins-and-server-side-logic").topics.find(({ slug }) => slug === "entity-images"));
  const byStage = html.split('<h2 id="image-availability-by-stage">')[1]?.split("<h2 ")[0];
  assert(byStage?.includes("tutorial-update-plug-in#add-an-image"));
  assert.match(byStage, /PreValidation<\/td>[\s\S]*?<td><strong>Yes, for supported existing-row operations<\/strong><\/td>\s*<td><em>No<\/em><\/td>/);
  assert.match(byStage, /PostOperation \(sync\)<\/td>[\s\S]*?before commit/);
  assert.match(byStage, /PostOperation \(async\)<\/td>[\s\S]*?after the original commit/);
  assert(byStage.includes("A nested request can already be in one."));
  const byOperation = html.split('<h3 id="create-update-and-delete-at-a-glance">')[1]?.split("<h3 ")[0];
  assert(byOperation, "The guide must show a readable event-by-stage table");
  const body = byOperation.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1];
  assert(body, "The event table must render as HTML, not just an image");
  const rows = [...body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)]
    .map(([, row]) => [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(([, cell]) => cell));
  assert(rows.every((row) => row.slice(4, 6).every((cell) => /^(?:<strong>Yes<\/strong>|<em>No<\/em>)$/.test(cell))),
    "Availability cells keep explicit status text, marked for contrast styling");
  const stages = [
    ["PreValidation", "10", "Usually outside the initial transaction"],
    ["PreOperation", "20", "Inside, before the core write"],
    ["PostOperation (sync)", "40", "Inside, before commit"],
    ["PostOperation (async)", "40", "Outside, after the original commit"],
  ];
  assert.deepEqual(rows.map((row) => row.slice(0, 6).map((cell) => cell.replace(/<\/?(?:em|strong)>/g, ""))), [
    ...stages.map((stage, i) => ["Create", ...stage, "No", i >= 2 ? "Yes" : "No"]),
    ...stages.map((stage, i) => ["Update", ...stage, "Yes", i >= 2 ? "Yes" : "No"]),
    ...stages.map((stage) => ["Delete", ...stage, "Yes", "No"]),
  ]);
});

test("Part 18 explains why a one-column Update filter retains three submitted fields", () => {
  const chapter = chapterFor("plug-ins-and-server-side-logic");
  const images = record(chapter.topics.find(({ slug }) => slug === "entity-images"));
  const [comparison] = images.html.split('<h2 id="target-vs-pre-image-vs-post-image">')[1].split("<h2 ");
  assert(comparison.includes('context.InputParameters["Target"]'));
  assert(comparison.includes('context.PreEntityImages["Before"]'));
  assert(comparison.includes('context.PostEntityImages["After"]'));
  assert(comparison.includes("Register <strong>both</strong> if you need a before-and-after comparison there."));
  const exampleAnchor = "worked-example-three-fields-and-one-filtering-attribute";
  const [example] = images.html.split(`<h2 id="${exampleAnchor}">`)[1].split("<h2 ");
  assert(example.includes("The step runs because Priority is in the request. <code>Target</code> still carries all three submitted fields."));
  assert(example.includes("This Priority-filtered step does not run. Its images are not delivered"));
  assert(example.includes("Submitting <code>High</code> again can still trigger the step"));
  assert(example.includes("the clear wins. Use the old value from <code>Before</code> only when <code>Target</code> omits the key."));
  const body = example.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1];
  assert(body, "The worked example must render a data-source table");
  const rows = [...body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)]
    .map(([, row]) => [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)]
      .map(([, cell]) => sanitizeHtml(cell, { allowedTags: [], allowedAttributes: {} })));
  assert.deepEqual(rows, [
    ["Request Title", "Wi-Fi drops after sign-in", "Not selected", "Wi-Fi drops after sign-in"],
    ["Priority", "High", "Normal", "High"],
    ["Resolution Summary", "null (explicit clear)", "Adapter replaced.", "Selected, but cleared; the key may be absent."],
    ["Follow-up Time", "Not submitted", "Day 5, 11:00", "Not selected"],
  ]);
  for (const slug of ["target-entity", "plugin-registration"]) {
    const related = record(chapter.topics.find((topic) => topic.slug === slug));
    assert(related.html.includes(`href="${images.route}#${exampleAnchor}"`));
  }
});

test("Part 18 image diagrams put labeled callouts above and below the correct pipeline arrows", () => {
  const images = record(chapterFor("plug-ins-and-server-side-logic").topics.find(({ slug }) => slug === "entity-images"));
  const assets = path.join("learning", guide.slug, "images");
  const rects = (markup) => [...markup.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/g)]
    .map(([, x, y, width, height]) => ({ x: Number(x), y: Number(y), width: Number(width), height: Number(height) }));
  const group = (svg, id) => {
    const body = svg.match(new RegExp(`<g id="${id}"[^>]*>([\\s\\S]*?)</g>`))?.[1];
    assert(body, id);
    return body;
  };
  const connector = (markup) => {
    const arrow = /<path d="M(\d+) (\d+)V(\d+)"[^>]*marker-end="url\(#(?:pre|post)-arrow\)"/.exec(markup);
    assert(arrow, "Each callout has its own vertical arrow");
    return arrow.slice(1).map(Number);
  };
  for (const [event, preText, postText, validationText, beforeText, afterImages] of [
    ["create", "Not available on Create", "Selected values of the new row", "Neither image", "Neither image", ["Post Image only"]],
    ["update", "Selected values before stage 30", "Selected values after stage 30", "No image registered", "Pre Image", ["Pre Image", "Post Image"]],
    ["delete", "Selected values before deletion", "Not available on Delete", "Pre Image only", "Pre Image only", ["Pre Image only"]],
  ]) {
    const filename = `part17-image-timing-${event}.svg`;
    const section = images.html.split(`<h3 id="${event}">`)[1]?.split("<h3 ")[0];
    assert(section?.includes(`/images/${filename}"`), `${event} has its own diagram`);
    assert.match(section, /alt="[^"]*Pre Image above[^"]*Post Image below[^"]*"/);
    const svg = fs.readFileSync(path.join(root, "content", assets, filename), "utf8");
    assert.equal(fs.readFileSync(path.join(root, "public", "content", assets, filename), "utf8"), svg);
    const boxes = rects(group(svg, "pipeline"));
    assert.equal(boxes.length, 7);
    const [, validation, before, main, after, commit, asyncStage] = boxes;
    assert(boxes.every((box, i) => box.y === main.y && box.height === main.height &&
      (i === 0 || box.x > boxes[i - 1].x + boxes[i - 1].width)), "One left-to-right row");
    const linesIn = (box) => [...svg.matchAll(/<text x="([\d.]+)" y="(\d+)"[^>]*>([^<]+)<\/text>/g)]
      .filter(([, x, y]) => Number(x) === box.x + box.width / 2 && Number(y) > box.y && Number(y) < box.y + box.height)
      .map(([, , , text]) => text);
    assert.deepEqual(linesIn(validation), ["10 PreValidation", validationText]);
    assert.deepEqual(linesIn(before), ["20 PreOperation", beforeText]);
    assert.equal(linesIn(main)[0], "30 MainOperation");
    assert.deepEqual(linesIn(after), ["40 PostOperation", "Sync: before commit", ...afterImages]);
    assert.equal(linesIn(commit)[0], "Commit");
    assert.deepEqual(linesIn(asyncStage), ["40 PostOperation", "Async: after commit", ...afterImages]);
    if (event === "update") {
      assert(svg.includes(">Example step registrations</text>"));
      assert(section.includes("<strong>example registrations</strong>, not automatic behavior."));
      assert(section.includes("supported PreValidation step with a registered Pre Image"));
    }
    const pre = group(svg, "pre-image");
    const post = group(svg, "post-image");
    assert(pre.includes(">Pre Image</text>") && pre.includes(preText), event);
    assert(post.includes(">Post Image</text>") && post.includes(postText), event);
    const [upper] = rects(pre);
    const [lower] = rects(post);
    const [preX, preStart, preEnd] = connector(pre);
    const [postX, postStart, postEnd] = connector(post);
    const centerY = main.y + main.height / 2;
    assert(preX > before.x + before.width && preX < main.x && postX > main.x + main.width && postX < after.x);
    assert(upper.y + upper.height === preStart && preStart < main.y && Math.abs(centerY - preEnd) <= 4);
    assert(postStart === centerY && lower.y >= postEnd && lower.y - postEnd <= 4 && lower.y > main.y + main.height);
    assert.equal(preX, upper.x + upper.width / 2);
    assert.equal(postX, lower.x + lower.width / 2);
  }
});

test("Part 18 first sample and the PRT guide agree on the Create step and its image boundary", () => {
  const chapter = chapterFor("plug-ins-and-server-side-logic");
  const [, , first, , , , bound, registration, advanced] = chapter.topics.map(record);
  assert(first.html.includes("NormalizeRequestTitle : IPlugin"));
  assert(first.html.includes("WriteTrimmedTitle(target, TitleColumn)"));
  assert(first.html.includes(`href="${registration.route}#register-the-create-step"`));
  assert(bound.html.includes("GetAttributeValue&lt;string&gt;") && bound.html.includes("ToEntity&lt;Account&gt;"));
  assert(bound.html.includes("pac modelbuilder build"));
  assert(registration.html.includes("pac tool prt"));
  assert(registration.html.includes(`href="${advanced.route}#step-6-register-exact-steps-minimal-images-and-solution-components"`));
  assert(registration.html.includes("<strong>PreOperation / Synchronous</strong>"));
  assert(registration.html.includes("<strong>MainOperation (30)</strong> is not selectable for a standard Create or Update step."));
  assert(registration.html.includes("The basic Create example never needs a pre-image."));
  assert(registration.html.includes("<strong>Entity Alias</strong> to <code>Before</code>"));

  const imageDir = path.join("learning", guide.slug, "images");
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "content", imageDir, "part17-mslearn-sources.json"), "utf8"));
  const figures = [...registration.html.matchAll(screenshotCalloutFigures)];
  assert.deepEqual(manifest.map(({ file }) => file), [
    "part17-learn-prt-register-assembly.png", "part17-learn-prt-register-step.png",
  ]);
  assert.equal(figures.length, manifest.length);
  for (const [index, { file, source, licenseUrl, sha256, width, height }] of manifest.entries()) {
    const { image, credit } = figures[index].groups;
    assert(credit.includes(`href="${source}"`) && credit.includes(`href="${licenseUrl}"`));
    assert(credit.includes(`/images/${file}"`) && !credit.includes("<details"));
    assert(credit.includes(index === 0 ? "<strong>Load Assembly:</strong>" : "<strong>Filtering Attributes:</strong>"));
    const original = fs.readFileSync(path.join(root, "content", imageDir, file));
    assert.deepEqual(original, fs.readFileSync(path.join(root, "public", "content", imageDir, file)));
    assert.equal(createHash("sha256").update(original).digest("hex"), sha256);
    assert.deepEqual([original.readUInt32BE(16), original.readUInt32BE(20)], [width, height]);
    assert(fs.readFileSync(path.join(root, "public", "content", image), "utf8")
      .includes(`href="data:image/png;base64,${original.toString("base64")}"`));
  }
  assert(figures[1].groups.credit.includes("asynchronous PostOperation"));
});

test("Part 07 Forms teaches the record walkthrough and labels maker and user screenshots", () => {
  const { html } = record(chapters[6].topics.find(({ slug }) => slug === "forms"));
  const intro = html.split('<h3 id="types-of-forms">')[0];
  assert(intro.includes("A view helps you find records. A form lets you work with one."));
  assert(intro.includes('views#find-the-request">Open Requests view</a>') && intro.includes("SR-001"));
  const expected = {
    "forms-list": ["Four form types", "Form type and status"],
    "form-designer": ["Properties and Events", "Show image", "Max width"],
    "form-components": ["Tab layouts", "Section layouts", "Subgrid", "Quick View and Timeline"],
    "form-tab-layout": ["Label", "Name", "Layout columns"],
    subgrid: ["Parent record", "Students section", "View and commands", "Grid columns and rows"],
    "manage-forms": ["Included Main form", "Manage forms"],
    "form-roles": ["Security roles", "Form order", "Fallback forms"],
    "form-fallback": ["Keep one fallback", "Enable as fallback"],
    form: ["1. Tabs and 2. Related", "5. Form body"],
    "quick-create": ["Required field", "Save and Close or Cancel"],
    "quick-view": ["Lookup: Primary Contact", "Contact Quick Form"],
    card: ["Record name", "Summary fields"],
    "card-maker": ["Legacy Read Only Grid", "Card Form property"],
  };
  assertLabeledLearnScreenshots(html, expected);
  assert(html.includes("part07-quick-view-request.svg") && html.includes("not a live app screenshot"));
  assert(html.includes("A remembered selection can change what opens next."));
});

test("Part 07 Views labels maker and running-app controls and keeps the Open Requests example consistent", () => {
  const topic = chapters[6].topics.find(({ slug }) => slug === "views");
  const page = record(topic);
  const { html } = page;
  assertLabeledLearnScreenshots(html, {
    "view-selector": ["Current view", "Search views", "Personal view icon", "Default"],
    list: ["6. Command bar", "View, 5. Filter, 7. Search", "4. Column menu", "2. Select or 3. Open"],
    "personal-view": ["Name", "Description", "Save or Cancel"],
    "views-list": ["Add view", "Name, View type, Status", "System view examples"],
    "view-designer": ["Name", "Description", "Sort by / Then sort by", "Filter by", "Edit filters"],
    "view-filter-builder": ["Outer AND", "Column, operator, value", "Nested OR", "Add a row or group"],
    "view-default": ["View type column", "Set as default view", "Current default"],
  });
  for (const anchor of ["find-the-request", "types-of-views", "system-views-and-their-jobs", "save-a-personal-view", "what-opens-in-the-view-designer", "worked-settings-example"]) {
    assert(page.headings.some(({ id }) => id === anchor), `Missing ${anchor} heading`);
    assert(html.includes(`href="${topic.route}#${anchor}"`), `Missing ${anchor} jump link`);
  }
  assert(html.includes("part07-system-views.svg") && html.includes("modern Advanced Find"));
  const worked = html.split('<h3 id="worked-settings-example">')[1].split('<h2 id="questions-and-answers">')[0];
  assert.match(worked, /<strong>SR-001<\/strong> · Contoso Ltd · In progress<\/td>\s*<td><strong>Appears\.<\/strong>[^<]+<\/td>\s*<td><strong>Appears\.<\/strong>/);
  assert.match(worked, /closed request for Contoso<\/td>\s*<td><strong>Excluded by the view\.<\/strong>/);
  assert.match(worked, /open request for another account<\/td>\s*<td><strong>Appears\.<\/strong>[^<]+<\/td>\s*<td><strong>Excluded by the relationship\.<\/strong>/);
  assert(worked.includes("forms#subgrid-on-a-form") && worked.includes("A view filter is not a security rule."));
});

test("Part 07 Related records illustrates four experiences without changing the Dataverse example", () => {
  const topic = chapters[6].topics.find(({ slug }) => slug === "related-records");
  const page = record(topic);
  const { html } = page;
  assertLabeledLearnScreenshots(html, {
    "related-lookup": ["Target table", "Candidate records", "Search the lookup"],
    subgrid: ["Parent record", "Students section", "View and commands"],
    form: ["Related tab", "Menu entries", "Reservations"],
    "quick-view": ["Lookup: Primary Contact", "Contact Quick Form"],
    "related-designer": ["Related in the designer", "Search existing links", "New relationship"],
  });
  const intro = html.split('<h2 id="what-users-see">')[0];
  for (const anchor of ["lookup-and-row-selection", "quick-view-preview", "subgrid-inside-the-form", "related-menu"]) {
    assert(page.headings.some(({ id }) => id === anchor), `Missing ${anchor} heading`);
    assert(intro.includes(`href="${topic.route}#${anchor}"`), `Missing ${anchor} jump link`);
  }
  assert(html.includes("part07-quick-view-request.svg") && html.includes("not a live app screenshot"));
  assert(html.includes("forms#subgrid-on-a-form") && html.includes("forms#quick-view-example"));
  assert(html.includes("as a preview feature") && html.includes("Hiding an entry does not delete the relationship or protect the data."));
  const worked = html.split('<h3 id="follow-the-related-records">')[1].split('<h2 id="questions-and-answers">')[0];
  assert(worked.includes("<strong>SR-001</strong> (<em>In progress</em>) and <strong>SR-002</strong> (<em>New</em>)"));
  assert(worked.includes("A closed Contoso request might appear in the associated list if its view includes closed rows"));
});

test("Part 07 Activities and timeline labels user controls and keeps Regarding separate from status", () => {
  const topic = chapters[6].topics.find(({ slug }) => slug === "timeline");
  const { html, headings } = record(topic);
  assertLabeledLearnScreenshots(html, {
    timeline: ["Timeline controls", "Quick note entry", "Activity card", "Note card"],
    "timeline-filter": ["1. Filter button", "5. Clear filters", "4. Record type", "4. Activity type", "4. Activity status"],
    "timeline-note": ["Search timeline", "Note box and paperclip"],
    "timeline-settings": ["Records shown on page", "Activities", "Notes", "Posts"],
    "timeline-advanced": ["1. Quick entry record type", "2. Sort default", "Enable filter pane", "Enable search bar"],
  });
  const intro = html.split('<h2 id="what-users-see">')[0];
  for (const anchor of ["read-the-history", "regarding-and-participants", "notes-and-attachments", "timeline-settings"]) {
    assert(headings.some(({ id }) => id === anchor), `Missing ${anchor} heading`);
    assert(intro.includes(`href="${topic.route}#${anchor}"`), `Missing ${anchor} jump link`);
  }
  assert(html.includes("part07-timeline-regarding.svg") && html.includes("Course illustration, not a live form."));
  assert(html.includes("<strong>Regarding</strong> is a lookup") && html.includes("<strong>Participants</strong> are the people involved"));
  const worked = html.split('<h3 id="worked-settings-example">')[1].split('<h2 id="questions-and-answers">')[0];
  assert(worked.includes("<strong>SR-001 remains In progress</strong>") && worked.includes("<strong>11:00</strong>"));
  assert(worked.includes("Completing the call does not close the request."));
  assert(worked.includes("can hide a completed call") && worked.includes("A note can give context but is not a Task."));
});

test("Part 07 Commands labels the target, placement and action without changing SR-001", () => {
  const topic = chapters[6].topics.find(({ slug }) => slug === "commands");
  const { html, headings } = record(topic);
  assertLabeledLearnScreenshots(html, {
    "command-runtime": ["Form command bar", "Record header", "Students subgrid commands", "Selected row"],
    "command-main-grid": ["Main grid command bar", "Current view", "Record link", "Jump bar"],
    "command-entry": ["Accounts view menu", "Edit command bar"],
    "command-designer": ["Main grid", "Main form", "Subgrid view", "Associated view"],
    "command-action": ["Action type", "Library", "Function name", "Parameters"],
  });
  const intro = html.split('<h2 id="what-users-see">')[0];
  for (const anchor of ["form-and-grid-commands", "owner-status-and-status-reason", "open-the-command-designer"]) {
    assert(headings.some(({ id }) => id === anchor), `Missing ${anchor} heading`);
    assert(intro.includes(`href="${topic.route}#${anchor}"`), `Missing ${anchor} jump link`);
  }
  assert(html.includes("<strong>Status</strong> (<code>statecode</code>)"));
  assert(html.includes("<strong>Status Reason</strong> (<code>statuscode</code>)"));
  assert(html.includes("part07-command-record-state.svg") && html.includes("not a live form or a required schema"));
  assert(html.includes("Service Request → Subgrid view") && html.includes("related-records#related-menu"));
  assert(html.includes("A visibility rule is not authorization."));
  const worked = html.split('<h3 id="worked-settings-example">')[1].split('<h2 id="questions-and-answers">')[0];
  assert(worked.includes("<strong>Owner: Casey</strong> and <strong>In progress</strong>"));
  assert(worked.includes("due by <strong>11:00</strong>") && worked.includes("Casey does neither during this tour."));
  assert(worked.includes("some commands save the form before running"));
});

test("Part 07 Charts labels drill-down and separates the chart definition from the rows it counts", () => {
  const { html } = record(chapters[6].topics.find(({ slug }) => slug === "charts"));
  assertLabeledLearnScreenshots(html, {
    "chart-user": ["Source view", "Home and breadcrumb", "Legend", "Segment counts"],
    "chart-designer": ["Chart name", "View used for preview", "Series and aggregate", "Horizontal category"],
  });
  assert(html.includes('id="read-and-drill-down"') && html.includes('id="chart-designer"'));
  assert(html.includes("Each 1 means one matching row in that group."));
  assert(html.includes("It is not a permanent chart binding."));
  assert.match(html, /In progress<\/strong><\/td>\s*<td>SR-001[^<]+<\/td>\s*<td>1<\/td>/);
  assert.match(html, /New<\/strong><\/td>\s*<td>SR-002[^<]+<\/td>\s*<td>1<\/td>/);
  assert(html.includes("dashboards#configure-a-standard-dashboard"));
});

test("Part 07 Dashboards labels layout and tile settings and explains the sample count difference", () => {
  const { html } = record(chapters[6].topics.find(({ slug }) => slug === "dashboards"));
  assertLabeledLearnScreenshots(html, {
    "dashboard-user": ["Dashboard selector", "Charts and timeline", "Chart and lists", "List counts and paging"],
    "dashboard-layout": ["2-Column overview", "Other overview layouts", "Power BI embedded"],
    "dashboard-designer": ["Record Type", "View", "Chart", "Chart preview"],
  });
  assert(html.includes('id="read-a-dashboard"') && html.includes('id="configure-a-standard-dashboard"'));
  assert.match(html, /Chart tile: <strong>Open Requests<\/strong> view \+ <strong>Requests by State<\/strong> chart<\/td>\s*<td><strong>2<\/strong> open requests/);
  assert.match(html, /List tile: <strong>Follow-ups Due<\/strong> view[^<]+<strong>Day 5, 11:00<\/strong>[^<]+<\/td>\s*<td><strong>1<\/strong> row, <strong>SR-001<\/strong>/);
  assert(html.includes("charts#worked-settings-example"));
});

test("Part 07 Connections labels record roles, service connections, and solution references separately", () => {
  const { html } = record(chapters[6].topics.find(({ slug }) => slug === "connections"));
  assertLabeledLearnScreenshots(html, {
    "record-connection": ["New Connection form", "Name and As this Role", "Stakeholder", "New Connection Role"],
    "connector-picker": ["New connection", "Connector name", "Start setup"],
    "service-connection": ["Status column", "A connection instance", "Connection menu"],
    "connection-reference": ["Display name", "Name", "Connector", "Connection"],
  });
  for (const anchor of ["connect-two-records", "connector-and-service-connection", "connection-reference-in-a-solution"]) {
    assert(html.includes(`id="${anchor}"`) && html.includes(`connections#${anchor}"`), anchor);
  }
  assert(html.includes("It is not a security role.") && html.includes("without replacing that lookup"));
  assert.match(html, /<strong>Request Data<\/strong> reference → an approved connection for this environment\. Verify the action['’]s effective identity can read the row\./);
  assert(html.includes("the solution does not contain its credentials."));
});

test("Part 07 uses unnumbered captures on the seven lessons refreshed with clean labels", () => {
  const numberedSources = /\/part07-learn-(?:form|list|navigation-user|navigation-maker|timeline-filter|timeline-advanced)(?:-callouts-[0-9a-f]{12}\.svg|\.png)"/;
  for (const slug of ["columns", "records-and-relationships", "navigation", "commands", "charts", "dashboards", "connections"]) {
    const { html } = record(chapters[6].topics.find(topic => topic.slug === slug));
    assert.doesNotMatch(html, numberedSources, `${slug} should not use known pre-numbered captures`);
    const figures = [...html.matchAll(screenshotCalloutFigures)];
    assert(figures.length > 0, `Missing labeled figures in ${slug}`);
    for (const { groups: { credit } } of figures) {
      assert.doesNotMatch(credit, /<strong>\d+[.)]\s/, `${slug} should name callouts instead of numbering them`);
    }
  }
});

test("Part 07 Columns pairs the user field with the Dataverse column definition", () => {
  const { html } = record(chapters[6].topics.find(({ slug }) => slug === "columns"));
  assertLabeledLearnScreenshots(html, {
    "command-runtime": ["Credits field", "Teacher lookup", "Student grid columns"],
    "column-properties": ["Display name", "Technical name", "Data type", "Required", "Searchable", "Advanced options"],
    "column-rich-text": ["Data type", "Format", "Behavior"],
    "column-autonumber": ["Autonumber type", "Minimum digits", "Seed value", "Preview"],
    "column-duration": ["Typed duration", "Suggested durations"],
    datetime: ["Date and Time", "Advanced options"],
    choice: ["Multi Select Choice", "Choice list", "Required"],
  });
  assert(html.includes('href="#/learn/dynamics-365-crm/data-components#recognize-column-properties"'));
  assert(html.includes("not the same as adding the column to a Quick Find view"));
});

test("Part 07 Columns places unchanged maker portal captures next to the relevant formats", () => {
  const topic = chapters[6].topics.find(({ slug }) => slug === "columns");
  const { html, headings } = record(topic);
  const directory = path.join("learning", guide.slug, "images");
  const captures = JSON.parse(fs.readFileSync(path.join(root, "content", directory, "part07-maker-column-captures.json"), "utf8"));
  const expected = {
    "text-formats": { text: ["Schema name", "Maximum character count", "IME mode", "Enable column security"] },
    "numbers-and-formats": {
      whole: ["Size of number", "Minimum value", "Maximum value"],
      decimal: ["Minimum value", "Maximum value", "Decimal places"],
      currency: ["Minimum value", "Maximum value", "Precision source"],
    },
    "date-and-time": {
      date: ["Format", "Behavior", "Time zone adjustment"],
      "date-only": ["Date only format", "Advanced options", "Time zone independent"],
    },
    "yesno-and-choices": {
      "yes-no": ["Yes/No data type", "Labels and values", "Default choice"],
      choice: ["Choice data type", "Allow multiple selections", "Sync with global choice"],
    },
    "lookups-and-customer": {
      lookup: ["Lookup data type", "Required", "Related table"],
      customer: ["Customer data type", "Required", "No related table picker"],
    },
    "file-and-image": {
      file: ["File data type", "Maximum file size (KB)", "Column security"],
      image: ["Primary image", "Maximum image size (KB)", "Can store full images"],
    },
    "calculated-and-generated-values": {
      formula: ["Formula data type", "Formula editor", "Format"],
    },
  };
  const files = Object.values(expected).flatMap(group => Object.keys(group).map(type => `part07-maker-column-${type}.png`));
  assert.deepEqual(captures.map(({ file }) => file), files);
  const byFile = new Map(captures.map(capture => [capture.file, capture]));
  assert(headings.some(({ id }) => id === "maker-portal-property-panes"));
  assert(html.includes(`href="${topic.route}#maker-portal-property-panes"`));
  assert(html.includes("No columns were created."));
  for (const [anchor, group] of Object.entries(expected)) {
    const section = new RegExp(`<h4 id="${anchor}">[^<]+<\\/h4>([\\s\\S]+?)(?=<h[234]\\b)`).exec(html)?.[1];
    assert(section, `Missing ${anchor} heading`);
    const figures = [...section.matchAll(screenshotCalloutFigures)].map(({ groups }) => groups)
      .filter(({ image }) => /\/part07-maker-column-/.test(image));
    assert.equal(figures.length, Object.keys(group).length);
    for (const [[type, labels], figure] of Object.entries(group).map((entry, index) => [entry, figures[index]])) {
      const file = `part07-maker-column-${type}.png`;
      const capture = byFile.get(file);
      assert.match(figure.image, new RegExp(`/part07-maker-column-${type}-callouts-[0-9a-f]{12}\\.svg$`));
      assert(figure.credit.includes("Power Apps training capture.") && figure.credit.includes("Used with permission from Microsoft."));
      assert(!figure.credit.includes("Microsoft Learn") && !figure.credit.includes("CC BY 4.0"));
      assert(figure.credit.includes(`<a href="./content/learning/${guide.slug}/images/${file}"`));
      assert(figure.credit.includes("<summary>Read the labels</summary>"));
      assert.deepEqual([...figure.credit.matchAll(/<li><strong>([^<]+):<\/strong>/g)].map(([, label]) => label), labels);
      const bytes = fs.readFileSync(path.join(root, "content", directory, file));
      assert.equal(bytes.length, capture.bytes);
      assert.equal(createHash("sha256").update(bytes).digest("hex"), capture.sha256);
      assert.deepEqual(bytes, fs.readFileSync(path.join(root, "public", "content", directory, file)));
      const svg = fs.readFileSync(path.join(root, "public", "content", figure.image), "utf8");
      const embeddedImage = /<image [^>]+width="(\d+)" height="(\d+)" href="data:image\/png;base64,([^"]+)"\/>/.exec(svg);
      assert(embeddedImage, `No source image embedded for ${file}`);
      const [, width, height, imageData] = embeddedImage;
      assert.deepEqual([Number(width), Number(height)], [capture.width, capture.height]);
      assert.deepEqual(Buffer.from(imageData, "base64"), bytes, `${file} must be embedded unchanged`);
      for (const label of labels) assert(svg.includes(`>${label}</text>`), `Missing ${label} on ${file}`);
    }
  }
  assert.equal([...html.matchAll(screenshotCalloutFigures)].filter(({ groups }) => /\/part07-maker-column-/.test(groups.image)).length, files.length);
});

test("Part 07 Columns illustrates each format family with readable equivalent examples", () => {
  const topic = chapters[6].topics.find(({ slug }) => slug === "columns");
  const { html, headings } = record(topic);
  const expected = [
    ["text", "text-formats", ["Text", "Text Area", "Multiline Text", "Multiline Text Area", "Email", "Phone", "URL", "Ticker Symbol", "Rich Text"]],
    ["autonumber", "autonumber", ["String prefixed number", "Date prefixed number", "Custom"]],
    ["numbers", "numbers-and-formats", ["Whole Number", "Duration", "Timezone", "Language", "Decimal Number", "Floating Point Number", "Currency"]],
    ["dates", "date-and-time", ["Date and Time / User local", "Date and Time / Independent", "Date Only behavior", "Date Only / Independent", "Date Only / User local"]],
    ["choices", "yesno-and-choices", ["Yes/No", "Choice", "Choices"]],
    ["lookups", "lookups-and-customer", ["Lookup", "Customer type", "Owner", "Regarding", "PartyList", "Custom multi-table lookup"]],
    ["media", "file-and-image", ["File", "Image", "Primary image"]],
    ["derived", "calculated-and-generated-values", ["Simple", "Formula", "Calculated", "Rollup", "Prompt"]],
    ["technical", "system-columns-and-api-formats", ["Unique Identifier", "Status", "Status Reason", "Version Number / Time Stamp", "Locale", "JSON", "RichText metadata", "Internal Memo formats"]],
  ];
  assert.equal((html.match(/<figure class="screenshot-callouts column-formats">/g) ?? []).length, expected.length);
  for (const [id, anchor, labels] of expected) {
    assert(headings.some(({ id: heading }) => heading === anchor), `Missing ${anchor} heading`);
    assert(html.includes(`href="${topic.route}#${anchor}"`), `Missing link to ${anchor}`);
    const section = new RegExp(`<h4 id="${anchor}">[^<]+<\\/h4>([\\s\\S]+?)(?=<h[234]\\b)`).exec(html)?.[1];
    const figure = /<figure class="screenshot-callouts column-formats">\s*<img src="\.\/content\/([^"]+)"[^>]*>\s*<figcaption>([\s\S]+?)<\/figcaption>/.exec(section ?? "");
    assert(figure, `Missing ${anchor} illustration`);
    const [, image, caption] = figure;
    assert.match(image, new RegExp(`/column-formats-${id}-[0-9a-f]{12}\\.svg$`));
    assert(caption.includes("Course illustration, not a Power Apps screenshot."));
    assert(caption.includes("<summary>Read the examples</summary>"));
    const textExamples = [...caption.matchAll(/<li><strong>([^<]+):<\/strong>([\s\S]+?)<\/li>/g)];
    assert.deepEqual(textExamples.map(([, name]) => name), labels);
    assert(textExamples.every(([, , text]) => text.includes(" → ")), `Missing example value in ${anchor}`);
    const svg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
    assert(svg.includes('Course illustration &#183; not a Power Apps screenshot'));
    assert.equal((svg.match(/<use href="#arrow"/g) ?? []).length, labels.length);
    const description = /<desc[^>]*>([^<]+)<\/desc>/.exec(svg)?.[1];
    for (const label of labels) {
      assert(description?.includes(`${label}. `), `Missing ${label} in the image description`);
    }
  }
});

test("Part 07 Columns puts verified limits and precision inside every format section", () => {
  const { html } = record(chapters[6].topics.find(({ slug }) => slug === "columns"));
  const expected = {
    "text-formats": ["1–4,000 characters", "1–1,048,576 characters", "default to 100", "default: 150"],
    autonumber: ["Sequence padding starts at 1 digit", "1–6 characters", "Default starting sequence: 1,000"],
    "numbers-and-formats": ["Supported minimum", "Supported maximum", "0–100", "1 hour stores 60 minutes", "time-zone code", "locale identifier (LCID)"],
    "date-and-time": ["1753-01-01 at 00:00", "configurable minimum or maximum date", "User local", "Time zone independent", "Date Only"],
    "yesno-and-choices": ["One of 2 Boolean values", "0 or 1 option if optional", "0–150 selected options", "does not support a column default"],
    "lookups-and-customer": ["one target table", "Account or Contact", "Multiple participants", "One related row per populated value"],
    "file-and-image": ["32,768 KB", "131,072 KB", "10,485,760 KB", "128 MB", "1–30,720 KB", "10,240 KB", "144 × 144 pixels"],
    "calculated-and-generated-values": ["1,000 characters", "0–10 decimal places", "5 chained calculated columns", "50 per table", "200 per environment", "50,000 related rows", "5 prompt columns per table"],
    "system-columns-and-api-formats": ["One system-generated GUID per row", "Active and Inactive", "Do not apply a generic min/max"],
  };
  const tables = {};
  const text = markup => sanitizeHtml(markup, { allowedTags: [], allowedAttributes: {} }).replace(/\s+/g, " ").trim();
  for (const [anchor, values] of Object.entries(expected)) {
    const section = new RegExp(`<h4 id="${anchor}">[^<]+<\\/h4>([\\s\\S]+?)(?=<h[234]\\b)`).exec(html)?.[1];
    assert(section, `Missing ${anchor} heading`);
    const visual = section.indexOf('<figure class="screenshot-callouts column-formats">');
    assert(visual >= 0, `Missing illustration in ${anchor}`);
    const rangeTables = [...section.slice(0, visual).matchAll(/<table>([\s\S]+?)<\/table>/g)];
    assert(rangeTables.length > 0, `Place the limits beside the matching type in ${anchor}`);
    tables[anchor] = rangeTables.map(([, table]) => table);
    const limits = rangeTables.map(([, table]) => text(table)).join(" ");
    for (const value of values) assert(limits.includes(value), `Missing "${value}" in the ${anchor} limits`);
  }
  const numberRows = new Map([...tables["numbers-and-formats"][0].matchAll(/<tr>([\s\S]+?)<\/tr>/g)]
    .map(([, row]) => [...row.matchAll(/<td[^>]*>([\s\S]+?)<\/td>/g)].map(([, cell]) => text(cell)))
    .filter(cells => cells.length > 0).map(([name, ...values]) => [name, values]));
  for (const [name, minimum, maximum, precision] of [
    ["Whole Number (Normal)", "-2,147,483,648", "2,147,483,647", "0;"],
    ["Large integer (BigInt), where supported", "-9,223,372,036,854,775,808", "9,223,372,036,854,775,807", "0;"],
    ["Decimal Number", "-100,000,000,000", "100,000,000,000", "0–10."],
    ["Floating Point Number (Float)", "-100,000,000,000", "100,000,000,000", "0–5."],
    ["Currency", "-922,337,203,685,477", "922,337,203,685,477", "0–4 "],
  ]) {
    const row = numberRows.get(name);
    assert(row, `Missing range for ${name}`);
    assert.deepEqual(row.slice(0, 2), [minimum, maximum], `Wrong bounds for ${name}`);
    assert(row[2].startsWith(precision), `Wrong precision for ${name}`);
  }
});

test("Part 07 Relationships shows two independent rows pointing to the same Account", () => {
  const { html } = record(chapters[6].topics.find(({ slug }) => slug === "records-and-relationships"));
  assertLabeledLearnScreenshots(html, {
    "related-lookup": ["Current record", "Target table", "Candidate names", "Search text"],
    lookup: ["Current (Many)", "Related (One)", "Table picker"],
  });
  assert(html.includes("both point to the <strong>same Account row</strong>"));
  assert(html.includes("SR-002 has a different row ID"));
  assert(html.includes('related-records#follow-the-related-records">Related records</a>'));
});

test("Part 07 Navigation connects the Pages tree to the grid and record form", () => {
  const { html } = record(chapters[6].topics.find(({ slug }) => slug === "navigation"));
  assertLabeledLearnScreenshots(html, {
    "related-lookup": ["App name", "Navigation toggle", "Recent and Pinned", "Navigation group", "Courses page"],
    "command-entry": ["Navigation", "Accounts view", "Accounts form", "Move down", "Remove from navigation"],
  });
  assert(html.includes("Removes the menu link. It does not delete the Dataverse table."));
  assert(html.includes('views#find-the-request">Open Requests view</a>'));
  assert(html.includes('forms#open-the-same-record">Main form</a>'));
});

test("Part 07 Forms links component, formatting, and subgrid examples from the introduction", () => {
  const topic = chapters[6].topics.find(({ slug }) => slug === "forms");
  const { html } = record(topic);
  const sections = [
    ["form-components", "form-components", ["Header, tabs, sections, spacer", "Fields and input controls", "Subgrid and grid controls",
      "Quick View", "Form component control", "Timeline", "Display, embeds and media", "Specialized and custom controls"]],
    ["layout-and-formatting", "form-tab-layout", ["one to three columns", "up to four slots", "Form field width", "phone"]],
    ["subgrid-on-a-form", "subgrid", ["Show related records", "Default view", "Service Request (Customer)", "Open Requests", "another account should not appear"]],
  ];
  const intro = html.split('<h3 id="types-of-forms">')[0];
  for (const [anchor, asset, content] of sections) {
    assert(intro.includes(`href="${topic.route}#${anchor}"`), `Missing jump to ${anchor}`);
    const section = new RegExp(`<h3 id="${anchor}">[^<]+<\\/h3>([\\s\\S]+?)<h[23]\\b`).exec(html)?.[1];
    assert(section, `Missing ${anchor} section`);
    assert(section.includes(`part07-learn-${asset}-callouts-`), `Missing image in ${anchor}`);
    for (const term of content) assert(section.includes(term), `${anchor} is missing ${term}`);
  }
  const subgrid = html.split('<h3 id="subgrid-on-a-form">')[1].split('<h3 id="forms-included-in-the-app">')[0];
  assert(subgrid.includes("part07-subgrid-settings-example.svg") && subgrid.includes("not a live designer screenshot"));
  assert(subgrid.includes("a separate example from the Service Request exercise above"));
  const related = record(chapters[6].topics.find(({ slug }) => slug === "related-records")).html;
  assert(related.includes(`href="${topic.route}#subgrid-on-a-form"`), "Related records needs a link to the subgrid walkthrough");
});

test("Part 07 labels the Properties pane inside the table metadata section", () => {
  const html = record(chapters[6].topics.find(({ slug }) => slug === "tables")).html;
  const metadata = /<h3 id="what-is-table-metadata">[^<]+<\/h3>([\s\S]+?)<h[23]\b/.exec(html)?.[1];
  assert(metadata, "Missing table metadata section");
  const figures = [...metadata.matchAll(screenshotCalloutFigures)];
  assert.equal(figures.length, 1);
  const { image, alt, credit } = figures[0].groups;
  assert.match(image, /\/part07-learn-new-table-callouts-[0-9a-f]{12}\.svg$/);
  assert.equal(alt, "Table metadata in Properties with labeled callouts.");
  assert(credit.includes('<summary>Read the labels</summary>'));
  const titles = ["Properties / Primary column", "Display name", "Plural name", "Description", "Enable attachments", "Advanced options"];
  assert.deepEqual([...credit.matchAll(/<li><strong>([^<]+):<\/strong>/g)].map(([, title]) => title), titles);
  const svg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
  for (const title of titles) assert(svg.includes(`>${title}</text>`), `Missing label on the image: ${title}`);
});

test("Part 07 illustrates each More settings option in the linked checkbox reference", () => {
  const topic = chapters[6].topics.find(({ slug }) => slug === "tables");
  const { html } = record(topic);
  const metadata = /<h3 id="what-is-table-metadata">[^<]+<\/h3>([\s\S]+?)<h[23]\b/.exec(html)?.[1];
  assert(metadata?.includes(`<a href="${topic.route}#checkbox-reference">See the labeled checkbox guide</a>`));
  assert(metadata.includes("checkboxes under More settings are also table metadata"));
  const reference = /<h4 id="checkbox-reference">[^<]+<\/h4>([\s\S]+?)<h[2-4]\b/.exec(html)?.[1];
  assert(reference, "Missing checkbox reference");
  const files = [...reference.matchAll(/<img src="\.\/content\/([^"]+\/part07-checkbox-[^"]+\.svg)" alt="Teaching diagram: /g)]
    .map(([, image]) => image);
  assert.deepEqual(files.map(image => path.basename(image)), [
    "part07-checkbox-table-settings.svg",
    "part07-checkbox-row-settings.svg",
    "part07-checkbox-related-settings.svg",
  ]);
  const illustrated = files.flatMap(image => {
    const svg = fs.readFileSync(path.join(root, "public", "content", image), "utf8");
    const labels = [...svg.matchAll(/<text x="74" y="\d+" font-weight="700">(.+?)<\/text>/g)]
      .map(([, label]) => label.replace(/<[^>]+>/g, ""));
    assert.equal(labels.length, 6);
    assert.equal((svg.match(/<use href="#row"\/>/g) ?? []).length, labels.length);
    return labels;
  });
  const referenceLabels = [...reference.matchAll(/<td><strong>([^<]+)<\/strong>/g)]
    .map(([, label]) => label).filter(label => !label.startsWith("Enable attachments"));
  assert.equal(illustrated.length, 18);
  assert.deepEqual(illustrated.sort(), referenceLabels.sort());
  const standard = [...html.matchAll(screenshotCalloutFigures)].find(({ groups }) => groups.image.includes("part07-maker-standard-properties-callouts"));
  assert(standard, "Missing real Standard table settings capture");
  const standardSvg = fs.readFileSync(path.join(root, "public", "content", standard.groups.image), "utf8");
  for (const title of ["Duplicate detection / Audit", "Track changes / Quick Create", "Provide custom help", "Enable long term retention"]) {
    assert(standardSvg.includes(`>${title}</text>`), `Missing label on the Standard screenshot: ${title}`);
  }
});

test("Part 07 displays unchanged and credited Microsoft images for the app and maker tour", () => {
  const directory = path.join("learning", guide.slug, "images");
  const assets = (manifest) => JSON.parse(fs.readFileSync(path.join(root, "content", directory, manifest), "utf8"));
  const screenshots = [
    ...assets("part07-mslearn-sources.json"),
    ...assets("part06-field-settings-sources.json").filter(({ file }) =>
      ["part06-learn-column-properties.png", "part06-settings-lookup.png", "part06-settings-datetime.png", "part06-settings-choice.png"].includes(file)),
  ];
  const html = chapters[6].topics.map(record).map((page) => page.html).join("\n");
  const previews = [...html.matchAll(/<p>(<img [^\n]*part(?:06|07)-(?:learn|settings)-[^\n]*)<br\s*\/?>\n?<em>([^\n]+?)<\/em>\s*<\/p>/g)]
    .map(([, image, credit]) => ({ file: /images\/(part(?:06|07)-[^"]+)"/.exec(image)[1], image, credit }));
  for (const { groups: { image, credit } } of html.matchAll(screenshotCalloutFigures)) {
    const original = /images\/(part(?:06|07)-(?:learn|settings)-[^"]+\.png)"[^>]*>Original screenshot<\/a>/.exec(credit);
    if (original) previews.push({ file: original[1], svgPath: image, credit });
  }
  assert.equal(screenshots.length, 55);
  assert.deepEqual(new Set(previews.map(({ file }) => file)),
    new Set(screenshots.filter(screenshot => !screenshot.retiredFromPart07).map(({ file }) => file)));
  for (const screenshot of screenshots) {
    const bytes = fs.readFileSync(path.join(root, "content", directory, screenshot.file));
    assert.equal(bytes.length, screenshot.bytes);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), screenshot.sha256);
    assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [screenshot.width, screenshot.height]);
    assert.equal(screenshot.license, "CC BY 4.0");
    if (screenshot.retiredFromPart07) continue;
    assert.deepEqual(bytes, fs.readFileSync(path.join(root, "public", "content", directory, screenshot.file)));
    const matches = previews.filter(({ file }) => file === screenshot.file);
    assert(matches.length > 0, screenshot.file);
    for (const { image, svgPath, credit } of matches) {
      if (svgPath) {
        const svg = fs.readFileSync(path.join(root, "public", "content", svgPath), "utf8");
        const [, embedded] = /href="data:image\/png;base64,([^"]+)"/.exec(svg);
        assert.deepEqual(Buffer.from(embedded, "base64"), bytes, `${screenshot.file} must be embedded unchanged`);
      } else {
        assert.match(image, /alt="[^"]*Microsoft Learn [^"]+"/);
      }
      assert(credit.includes(screenshot.attribution) && credit.includes("<strong>"));
      assert(credit.includes(`href="${screenshot.source}"`) && credit.includes(`href="${screenshot.licenseUrl}"`));
    }
  }
});

test("Part 07 combines all six maker captures with callouts in a separate margin", () => {
  const directory = path.join("learning", guide.slug, "images");
  const captures = JSON.parse(fs.readFileSync(path.join(root, "content", directory, "part07-maker-captures.json"), "utf8"));
  const html = record(chapters[6].topics.find(({ slug }) => slug === "tables")).html;
  const previews = [...html.matchAll(screenshotCalloutFigures)]
    .map(({ groups }) => groups)
    .filter(({ image }) => /\/part07-maker-/.test(image));
  assert.deepEqual(captures.map(({ file }) => file), [
    "part07-maker-standard-properties.png", "part07-maker-standard-primary.png",
    "part07-maker-activity-properties.png", "part07-maker-virtual-properties.png",
    "part07-maker-elastic-properties.png", "part07-maker-elastic-columns.png",
  ]);
  assert.equal(previews.length, captures.length);
  for (const [index, capture] of captures.entries()) {
    const bytes = fs.readFileSync(path.join(root, "content", directory, capture.file));
    assert.deepEqual(bytes, fs.readFileSync(path.join(root, "public", "content", directory, capture.file)));
    assert.equal(bytes.length, capture.bytes);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), capture.sha256);
    assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [capture.width, capture.height]);
    const { image: figurePath, alt, credit } = previews[index];
    assert.match(figurePath, new RegExp(`${capture.file.replace(/\.png$/, "")}-callouts-[0-9a-f]{12}\\.svg$`));
    const svg = fs.readFileSync(path.join(root, "public", "content", figurePath), "utf8");
    const [, margin, width, height, imageData] = /<image x="(\d+)" y="0" width="(\d+)" height="(\d+)" href="data:image\/png;base64,([^"]+)"\/>/.exec(svg);
    assert.deepEqual(Buffer.from(imageData, "base64"), bytes, `${capture.file} must be embedded unchanged`);
    assert.deepEqual([Number(width), Number(height)], [capture.width, capture.height]);
    const title = /<title>([^<]+)<\/title>/.exec(svg)[1];
    const description = /<desc>([^<]+)<\/desc>/.exec(svg)[1];
    const arrowTargets = [...svg.matchAll(/<path d="M ([\d.]+) (\d+) l -[\d.]+ -[\d.]+ v [\d.]+ Z"/g)];
    const leaders = [...svg.matchAll(/<path d="M ([\d.]+) [\d.]+ L ([\d.]+) [\d.]+ L ([\d.]+) (\d+) H ([\d.]+)"/g)];
    const labels = [...credit.matchAll(/<li><strong>([^<]+):<\/strong>/g)];
    assert(labels.length >= 3);
    assert.equal(arrowTargets.length, labels.length);
    assert.equal(leaders.length, labels.length);
    for (const [i, [, x, y]] of arrowTargets.entries()) {
      const [, startX, bendX, targetX, targetY, endX] = leaders[i];
      assert([x, startX, bendX, targetX, endX].every(value => Number(value) > 0 && Number(value) < Number(margin)));
      assert.equal(y, targetY);
      assert(Number(y) > 0 && Number(y) < capture.height);
      assert(svg.includes(`>${labels[i][1]}</text>`));
      assert(description.includes(`${labels[i][1]}: `));
    }
    assert.equal(alt, `${title} with labeled callouts.`);
    assert(credit.includes(`<a href="./content/learning/${guide.slug}/images/${capture.file}"`));
    assert(credit.includes("<summary>Read the labels</summary>"));
    assert(credit.includes("Power Apps training capture.") && credit.includes("Used with permission from Microsoft."));
    assert(!credit.includes("CC BY"), "Training captures are not Microsoft Learn assets.");
  }
  assert(html.includes("P07 Lab Service Request") && html.includes("an empty Standard training table"));
  assert(html.includes("No external source was connected") && html.includes("P07 Lab Device Reading"));
});

test("screenshot callouts reject invalid placement and escape labels in the generated image", () => {
  const png = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", "part07-maker-standard-properties.png"));
  const data = { title: "<Settings>", callouts: [{ y: 146, title: "Type & scope", detail: '"Example" <script>' }] };
  const figure = renderScreenshotCallouts(data, png, "fixture.md");
  assert(figure.svg.includes("&lt;Settings&gt;") && figure.svg.includes("Type &amp; scope"));
  assert(figure.svg.includes("&lt;script&gt;") && !figure.svg.includes("<script>"));
  assert.throws(() => renderScreenshotCallouts(data, Buffer.from("Not a PNG"), "fixture.md"), /requires an original PNG/);
  assert.throws(() => renderScreenshotCallouts({ ...data, callouts: [{ ...data.callouts[0], y: png.readUInt32BE(20) }] }, png, "fixture.md"), /inside the image/);
  assert.throws(() => renderScreenshotCallouts({ ...data, callouts: [...data.callouts, { ...data.callouts[0], y: 100 }] }, png, "fixture.md"), /top-to-bottom/);
  assert.throws(() => renderScreenshotCallouts({ ...data, callouts: [{ y: 146, detail: "No label" }] }, png, "fixture.md"), /title must be a non-empty string/);
  assert.throws(() => renderScreenshotCallouts({ ...data, railSide: "above" }, png, "fixture.md"), /railSide must be left or right/);
});

test("screenshot callouts can fit a right-hand rail beside a short, unchanged screenshot", () => {
  const png = fs.readFileSync(path.join(root, "content", "learning", guide.slug, "images", "part07-learn-quick-view.png"));
  const targets = [100, 172, 212];
  const figure = renderScreenshotCallouts({
    title: "Short screenshot",
    railSide: "right",
    callouts: targets.map((y) => ({ y, title: "Settings", detail: "A two line description of the selected setting." })),
  }, png, "fixture.md");
  const [, top, width, height, imageData] = /<image x="0" y="(\d+)" width="(\d+)" height="(\d+)" href="data:image\/png;base64,([^"]+)"\/>/.exec(figure.svg);
  assert.deepEqual([Number(width), Number(height)], [584, 268]);
  assert(Number(top) > 0 && Number(top) + Number(height) < figure.height);
  assert.deepEqual(Buffer.from(imageData, "base64"), png);
  const leaders = [...figure.svg.matchAll(/<path d="M ([\d.]+) [\d.]+ L ([\d.]+) [\d.]+ L ([\d.]+) (\d+) H ([\d.]+)"/g)];
  const arrows = [...figure.svg.matchAll(/<path d="M ([\d.]+) (\d+) l ([\d.]+) -[\d.]+ v [\d.]+ Z"/g)];
  assert.equal(leaders.length, targets.length);
  assert.equal(arrows.length, targets.length);
  for (const [index, [, x, y, dx]] of arrows.entries()) {
    const [, startX, bendX, targetX, targetY, endX] = leaders[index];
    assert([x, startX, bendX, targetX, endX].every(value => Number(value) > Number(width) && Number(value) < figure.width));
    assert(Number(dx) > 0, "The tip of a right-rail arrow must point left");
    assert.equal(y, targetY);
    assert.equal(Number(y), Number(top) + targets[index]);
  }
});

test("lesson frontmatter uses string dates and keeps all 224 contextual reference notes", () => {
  let notes = 0;
  for (const chapter of chapters) {
    const filename = `${String(chapter.order).padStart(2, "0")}-${chapter.slug}.md`;
    const parsed = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "chapters", filename), "utf8"));
    assert.equal(typeof parsed.data.updated, "string");
    notes += (parsed.content.match(/^\*\*Microsoft Learn:\*\*/gm) ?? []).length;
    const relocated = chapter.slug === "client-side-customization"
      ? ["javascript-form", "javascript-read", "javascript-write"]
      : chapter.slug === "plug-ins-and-server-side-logic" ? ["resolution-lab"] : [];
    for (const slug of relocated) {
        const topic = matter(fs.readFileSync(path.join(root, "content", "learning", guide.slug, "topics", chapter.slug, `${slug}.md`), "utf8"));
        assert.equal(typeof topic.data.updated, "string");
        notes += (topic.content.match(/^\*\*Microsoft Learn:\*\*/gm) ?? []).length;
    }
  }
  assert.equal(notes, 224);
});

test("Previous/Next follows core order with sequenced lesson topics", () => {
  chapters.forEach((chapter, position) => {
    const page = record(chapter);
    const previous = chapters[position - 1];
    assert.equal(page.previous?.route ?? null,
      previous?.sequenceTopics ? previous.topics.at(-1).route : previous?.route ?? null);
    assert.equal(page.next?.route ?? null,
      chapter.sequenceTopics ? chapter.topics[0].route : chapters[position + 1]?.route ?? null);
  });
});

test("the existing Copilot course keeps its chapter-based presentation and reader records", () => {
  const copilot = index.guides.find((item) => item.slug === "copilot-studio");
  assert.equal(copilot.presentation, "guide");
  assert.equal(copilot.chapterCount, 19);
  assert.deepEqual(copilot.anchorRoutes, {});
  for (const chapter of copilot.parts.flatMap((part) => part.chapters)) {
    assert.deepEqual(chapter.headings, record(chapter).headings);
  }
});
