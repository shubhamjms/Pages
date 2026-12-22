import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";
import YAML from "yaml";
import { renderColumnFormats } from "./column-formats.mjs";
import { zipSync } from "fflate";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentRoot = path.join(projectRoot, "content");
const blogContentRoot = path.join(contentRoot, "blogs");
const blogTemplateRoot = path.join(projectRoot, "templates", "blogs");
const generatedRoot = path.join(projectRoot, "src", "generated");
const publicContentRoot = path.join(projectRoot, "public", "content");
const publicBlogRoot = path.join(projectRoot, "public", "codefox-blogs");
const recordsRoot = path.join(publicContentRoot, "records");
const publicSiteUrl = "https://shubhamjms.github.io/Pages";
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function sourceLabel(absolutePath) {
  return path.relative(projectRoot, absolutePath).replaceAll("\\", "/");
}

function assertNoMergeConflictMarkers(value, sourcePath) {
  if (/^(?:<<<<<<< .+|=======|>>>>>>> .+)$/m.test(value)) {
    throw new Error(`${sourcePath}: unresolved Git merge-conflict markers were found.`);
  }
}

function requireString(value, field, sourcePath) {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`${sourcePath}: ${field} must be a non-empty string.`);
  }

  return value.trim();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function stringifyStructuredData(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function readYamlFile(absolutePath) {
  const label = sourceLabel(absolutePath);
  if (!fs.existsSync(absolutePath)) throw new Error(`${label}: required YAML file is missing.`);
  const source = fs.readFileSync(absolutePath, "utf8");
  assertNoMergeConflictMarkers(source, label);
  const value = YAML.parse(source);
  if (!value || typeof value !== "object") throw new Error(`${label}: expected a YAML object or array.`);
  return { value, sourcePath: label };
}

function formatBlogDate(value) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

function requireBoolean(value, field, sourcePath) {
  if (typeof value !== "boolean") {
    throw new Error(`${sourcePath}: ${field} must be true or false.`);
  }
  return value;
}

function requireDate(value, field, sourcePath) {
  const date = requireString(value, field, sourcePath);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
    throw new Error(`${sourcePath}: ${field} must use YYYY-MM-DD.`);
  }
  return date;
}

function requirePositiveInteger(value, field, sourcePath) {
  if (!Number.isInteger(value) || value < 1) {
    throw new Error(`${sourcePath}: ${field} must be a positive integer.`);
  }
  return value;
}

function optionalStringArray(value, field, sourcePath) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string" || item.trim() === "")) {
    throw new Error(`${sourcePath}: ${field} must be an array of non-empty strings.`);
  }
  return value.map((item) => item.trim());
}

function assertSlug(slug, sourcePath) {
  if (!slugPattern.test(slug)) {
    throw new Error(`${sourcePath}: derived slug "${slug}" must be lowercase kebab-case.`);
  }
}

function listDirectories(absolutePath) {
  if (!fs.existsSync(absolutePath)) return [];
  return fs
    .readdirSync(absolutePath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function readMarkdown(relativePath) {
  const absolutePath = path.join(contentRoot, relativePath);
  const sourcePath = sourceLabel(absolutePath);
  if (!fs.existsSync(absolutePath)) throw new Error(`${sourcePath}: required source file is missing.`);
  const source = fs.readFileSync(absolutePath, "utf8");
  assertNoMergeConflictMarkers(source, sourcePath);
  const parsed = matter(source);
  return { absolutePath, sourcePath, data: parsed.data, body: parsed.content.trim() };
}

function slugifyHeading(value) {
  return value
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function collectHeadings(body, sourcePath) {
  const headings = [];
  const anchorCounts = new Map();
  for (const line of body.split(/\r?\n/)) {
    const match = /^(#{2,6})\s+(.+?)\s*#*$/.exec(line);
    if (!match) continue;
    const text = match[2].trim();
    const baseId = slugifyHeading(text);
    if (!baseId) throw new Error(`${sourcePath}: heading "${text}" cannot produce an anchor.`);
    const occurrence = anchorCounts.get(baseId) ?? 0;
    const id = occurrence === 0 ? baseId : `${baseId}-${occurrence + 1}`;
    anchorCounts.set(baseId, occurrence + 1);
    headings.push({ level: match[1].length, text, id });
  }
  return headings;
}

function calculateReadingTime(body) {
  const words = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[^\p{L}\p{N}'-]+/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

function resolveLocalImage(sourceFile, imagePath) {
  const cleanPath = imagePath.split(/[?#]/, 1)[0];
  const absoluteImage = path.resolve(path.dirname(sourceFile), cleanPath);
  const relativeImage = path.relative(contentRoot, absoluteImage);
  if (relativeImage.startsWith("..") || path.isAbsolute(relativeImage) || !fs.existsSync(absoluteImage)) {
    throw new Error(`${sourceLabel(sourceFile)}: image "${imagePath}" is missing or outside content/.`);
  }
  return { absoluteImage, relativeImage };
}

function copyLocalImage(sourceFile, imagePath) {
  if (/^(?:https?:)?\/\//i.test(imagePath)) return imagePath;
  const { absoluteImage, relativeImage } = resolveLocalImage(sourceFile, imagePath);
  const outputPath = path.join(publicContentRoot, relativeImage);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.copyFileSync(absoluteImage, outputPath);
  return `./content/${relativeImage.replaceAll("\\", "/")}`;
}

export function renderScreenshotCallouts(data, png, sourcePath) {
  const field = "screenshot-callouts";
  if (png.length < 24 || png.readUInt32BE(0) !== 0x89504e47 || png.readUInt32BE(4) !== 0x0d0a1a0a ||
      png.toString("ascii", 12, 16) !== "IHDR") {
    throw new Error(`${sourcePath}: ${field} requires an original PNG.`);
  }
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (!width || !height || !Array.isArray(data?.callouts) || !data.callouts.length) {
    throw new Error(`${sourcePath}: ${field} requires a nonempty image and at least one callout.`);
  }
  const label = requireString(data.title, `${field}.title`, sourcePath);
  const railSide = data.railSide === undefined ? "left" : data.railSide;
  if (railSide !== "left" && railSide !== "right") {
    throw new Error(`${sourcePath}: ${field}.railSide must be left or right.`);
  }
  const onRight = railSide === "right";
  const unit = width >= 1000 ? 1.25 : 1;
  const inset = 24 * unit;
  const cardWidth = 428 * unit;
  const cardEnd = inset + cardWidth;
  const rail = 520 * unit;
  const gap = 16 * unit;
  const start = 85 * unit;
  let previousY = 0;
  const callouts = data.callouts.map((item, index) => {
    const name = `${field}.callouts[${index}]`;
    const y = item?.y;
    if (!Number.isInteger(y) || y <= previousY || y >= height) {
      throw new Error(`${sourcePath}: ${name}.y must be inside the image, in top-to-bottom order.`);
    }
    previousY = y;
    const title = requireString(item.title, `${name}.title`, sourcePath);
    const detail = requireString(item.detail, `${name}.detail`, sourcePath);
    const lines = detail.split(/\s+/).reduce((acc, word) => {
      const last = acc.at(-1);
      if (last && last.length + word.length + 1 <= 34) acc[acc.length - 1] = `${last} ${word}`;
      else acc.push(word);
      return acc;
    }, []);
    if (title.length > 28 || lines.some((line) => line.length > 34) || lines.length > 3) {
      throw new Error(`${sourcePath}: ${name} needs a short title and at most three lines of detail.`);
    }
    return { y, title, detail, lines, size: (53 + lines.length * 25) * unit, top: 0 };
  });
  const packedHeight = start + inset + callouts.reduce((total, { size }) => total + size, gap * (callouts.length - 1));
  const figureHeight = Math.max(height, Math.ceil(packedHeight));
  const imageTop = Math.floor((figureHeight - height) / 2);
  let next = start;
  for (const callout of callouts) {
    callout.top = Math.max(next, imageTop + callout.y - callout.size / 2);
    next = callout.top + callout.size + gap;
  }
  let bottom = figureHeight - inset;
  for (const callout of [...callouts].reverse()) {
    callout.top = Math.min(callout.top, bottom - callout.size);
    bottom = callout.top - gap;
  }
  const figureWidth = width + rail;
  const railX = onRight ? width : 0;
  const imageX = onRight ? 0 : rail;
  const cardX = onRight ? figureWidth - cardEnd : inset;
  const leaderX = (x) => onRight ? figureWidth - x : x;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${figureWidth}" height="${figureHeight}" viewBox="0 0 ${figureWidth} ${figureHeight}">
  <title>${escapeXml(label)}</title>
  <desc>${escapeXml(callouts.map(({ title, detail }) => `${title}: ${detail}`).join(" "))}</desc>
  ${figureHeight > height ? `<rect x="${imageX}" width="${width}" height="${figureHeight}" fill="#f7fafb"/>\n  ` : ""}<rect${railX ? ` x="${railX}"` : ""} width="${rail}" height="${figureHeight}" fill="#eff5f8"/>
  <image x="${imageX}" y="${imageTop}" width="${width}" height="${height}" href="data:image/png;base64,${png.toString("base64")}"/>
  <g font-family="Arial, sans-serif">
    <text x="${railX + inset}" y="${50 * unit}" fill="#173648" font-size="${24 * unit}" font-weight="700">${escapeXml(label)}</text>
    ${callouts.map(({ y, title, lines, top, size }) => {
      const end = rail - 5 * unit;
      const mid = top + size / 2;
      const target = imageTop + y;
      return `<path d="M ${leaderX(cardEnd)} ${mid} L ${leaderX(cardEnd + 14 * unit)} ${mid} L ${leaderX(end - 20 * unit)} ${target} H ${leaderX(end - 9 * unit)}" fill="none" stroke="#286484" stroke-width="${2.5 * unit}"/>
    <path d="M ${leaderX(end)} ${target} l ${(onRight ? 10 : -10) * unit} ${-6 * unit} v ${12 * unit} Z" fill="#286484"/>
    <rect x="${cardX}" y="${top}" width="${cardWidth}" height="${size}" rx="${9 * unit}" fill="#fff" stroke="#9ebac9"/>
    <text x="${cardX + 18 * unit}" y="${top + 31 * unit}" fill="#163a50" font-size="${24 * unit}" font-weight="700">${escapeXml(title)}</text>
    <text fill="#274553" font-size="${21 * unit}">${lines.map((line, index) =>
        `<tspan x="${cardX + 18 * unit}" y="${top + (60 + index * 25) * unit}">${escapeXml(line)}</tspan>`).join("")}</text>`;
    }).join("\n    ")}
  </g>
</svg>\n`;
  return { svg, label, callouts, width: figureWidth, height: figureHeight };
}

function buildScreenshotCallouts(data, document) {
  const field = "screenshot-callouts";
  const image = requireString(data?.image, `${field}.image`, document.sourcePath);
  if (!image.endsWith(".png") || /^(?:[a-z][a-z0-9+.-]*:|[/\\])/i.test(image)) {
    throw new Error(`${document.sourcePath}: ${field}.image must be a content-relative PNG path.`);
  }
  const caption = requireString(data.caption, `${field}.caption`, document.sourcePath);
  const labelsExpanded = data.labelsExpanded === undefined
    ? false
    : requireBoolean(data.labelsExpanded, `${field}.labelsExpanded`, document.sourcePath);
  const learnSource = data.learnSource === undefined
    ? ""
    : requireMicrosoftLearnUrl(data.learnSource, `${field}.learnSource`, document.sourcePath);
  const { absoluteImage, relativeImage } = resolveLocalImage(document.absolutePath, image);
  const figure = renderScreenshotCallouts(data, fs.readFileSync(absoluteImage), document.sourcePath);
  const original = copyLocalImage(document.absolutePath, image);
  const digest = createHash("sha256").update(figure.svg).digest("hex").slice(0, 12);
  const relativeFigure = relativeImage.replace(/\.png$/, `-callouts-${digest}.svg`);
  fs.writeFileSync(path.join(publicContentRoot, relativeFigure), figure.svg);
  const source = `./content/${relativeFigure.replaceAll("\\", "/")}`;
  const text = figure.callouts.map(({ title, detail }) => `${title}: ${detail}`).join(" ");
  const labels = `<ul>${figure.callouts.map(({ title, detail }) => `<li><strong>${escapeHtml(title)}:</strong> ${escapeHtml(detail)}</li>`).join("")}</ul>`;
  const credit = learnSource
    ? ` <a href="${escapeHtml(learnSource)}" target="_blank" rel="noopener noreferrer">Microsoft Learn source</a> &middot; <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.`
    : "";
  return {
    html: `<figure class="screenshot-callouts">
      <img src="${escapeHtml(source)}" alt="${escapeHtml(figure.label)} with labeled callouts." width="${figure.width}" height="${figure.height}" loading="lazy">
      <figcaption>${escapeHtml(caption)} Used with permission from Microsoft.${credit} <a href="${escapeHtml(original)}" target="_blank" rel="noopener noreferrer">Original screenshot</a>
        ${labelsExpanded ? labels : `<details><summary>Read the labels</summary>${labels}</details>`}
      </figcaption>
    </figure>`,
    text: `${figure.label} ${text} ${caption}`,
  };
}

export function renderIntegrationDiagram(data, sourcePath) {
  const field = "integration-diagram";
  const id = requireString(data?.id, `${field}.id`, sourcePath);
  assertSlug(id, sourcePath);
  const title = requireString(data.title, `${field}.title`, sourcePath);
  const caption = requireString(data.caption, `${field}.caption`, sourcePath);
  if (!Array.isArray(data.steps) || data.steps.length < 2 || data.steps.length > 5) {
    throw new Error(`${sourcePath}: ${field} requires two to five steps.`);
  }
  const wrap = (text) => text.split(/\s+/).reduce((lines, word) => {
    if (word.length > 26) throw new Error(`${sourcePath}: ${field} labels contain a word longer than 26 characters.`);
    const last = lines.at(-1);
    if (last && last.length + word.length + 1 <= 26) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
    return lines;
  }, []);
  const steps = data.steps.map((step, index) => {
    const label = requireString(step?.label, `${field}.steps[${index}].label`, sourcePath);
    const detail = requireString(step?.detail, `${field}.steps[${index}].detail`, sourcePath);
    const lines = wrap(detail);
    if (label.length > 24 || lines.length > 2) {
      throw new Error(`${sourcePath}: ${field} needs labels up to 24 characters and details up to two short lines.`);
    }
    const via = index < data.steps.length - 1
      ? requireString(step.via, `${field}.steps[${index}].via`, sourcePath)
      : "";
    if (via.length > 26 || (index === data.steps.length - 1 && step.via !== undefined)) {
      throw new Error(`${sourcePath}: ${field} needs short connectors and no connector after the final step.`);
    }
    return { label, detail, lines, via };
  });
  const width = 480;
  const height = 48 + steps.length * 128 + (steps.length - 1) * 54;
  const description = steps.map(({ label, detail, via }, index) =>
    `${index + 1}. ${label}: ${detail}${via ? ` Next: ${via}.` : ""}`).join(" ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${id}-title ${id}-description">
  <title id="${id}-title">${escapeXml(title)}</title>
  <desc id="${id}-description">${escapeXml(description)}</desc>
  <defs><marker id="${id}-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#32697a"/></marker></defs>
  <rect width="${width}" height="${height}" rx="16" fill="#f4f8fa"/>
  <g font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#17343e">
    ${steps.map(({ label, lines, via }, index) => {
      const top = 24 + index * 182;
      return `<rect x="24" y="${top}" width="432" height="128" rx="12" fill="${index % 2 ? "#e9f6f0" : "#eaf4ff"}" stroke="#7ea7c5" stroke-width="2"/>
    <circle cx="52" cy="${top + 36}" r="19" fill="#245b7e"/>
    <text x="52" y="${top + 45}" text-anchor="middle" fill="#ffffff" font-weight="700">${index + 1}</text>
    <text x="84" y="${top + 45}" font-weight="700">${escapeXml(label)}</text>
    ${lines.map((line, i) => `<text x="42" y="${top + 82 + i * 32}">${escapeXml(line)}</text>`).join("\n    ")}
    ${via ? `<path d="M52 ${top + 136}V${top + 172}" fill="none" stroke="#32697a" stroke-width="3" marker-end="url(#${id}-arrow)"/><text x="84" y="${top + 162}">${escapeXml(via)}</text>` : ""}`;
    }).join("\n    ")}
  </g>
</svg>\n`;
  return { id, title, caption, steps, svg, width, height, description };
}

export function renderLearningNotes(data, sourcePath) {
  const fields = [
    ["bestPractice", "best", "Best practice"],
    ["commonError", "error", "Common error"],
    ["remember", "remember", "Learning checkpoint"],
  ];
  if (!data || typeof data !== "object" || Array.isArray(data)
      || Object.keys(data).some((key) => !fields.some(([name]) => name === key))) {
    throw new Error(`${sourcePath}: learningNotes requires bestPractice, commonError, and remember text.`);
  }
  const notes = fields.map(([name, kind, label]) => {
    const text = requireString(data[name], `learningNotes.${name}`, sourcePath);
    if (text.length < 20 || text.length > 420) {
      throw new Error(`${sourcePath}: learningNotes.${name} must contain 20-420 characters.`);
    }
    return { kind, label, text };
  });
  return {
    html: `<aside class="learning-notes" aria-label="Learning takeaways">${notes.map(({ kind, label, text }) =>
      `<section class="learning-notes__item learning-notes__item--${kind}" role="note" aria-label="${label}"><p class="learning-notes__label">${label}</p><p>${escapeHtml(text)}</p></section>`).join("")}</aside>`,
    text: notes.map(({ label, text }) => `${label} ${text}`).join(" "),
  };
}

function buildIntegrationDiagram(data, document) {
  const figure = renderIntegrationDiagram(data, document.sourcePath);
  const digest = createHash("sha256").update(figure.svg).digest("hex").slice(0, 12);
  const directory = path.posix.join(path.posix.dirname(sourceLabel(document.absolutePath).replace(/^content\//, "")), "figures");
  const relativeFigure = `${directory}/integration-${figure.id}-${digest}.svg`;
  fs.mkdirSync(path.join(publicContentRoot, directory), { recursive: true });
  fs.writeFileSync(path.join(publicContentRoot, relativeFigure), figure.svg);
  return {
    id: figure.id,
    html: `<figure class="integration-diagram">
      <div class="integration-diagram__heading"><strong>${escapeHtml(figure.title)}</strong><p>${escapeHtml(figure.caption)}</p></div>
      <img src="./content/${relativeFigure}" alt="${escapeHtml(figure.title)}. ${escapeHtml(figure.steps.map(({ label }) => label).join(" to "))}." width="${figure.width}" height="${figure.height}" loading="lazy">
      <figcaption>Original scenario illustration, not a portal screenshot.
        <details><summary>Read the diagram labels</summary><ol>${figure.steps.map(({ label, detail, via }) =>
          `<li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(detail)}${via ? ` <em>Next: ${escapeHtml(via)}.</em>` : ""}</li>`).join("")}</ol></details>
      </figcaption>
    </figure>`,
    text: `${figure.title} ${figure.caption} ${figure.description}`,
  };
}

const functionTrainingFiles = new Map([
  ["CrmIntegrationTraining.csproj", "xml"], ["Program.cs", "csharp"],
  ["OrderValidator.cs", "csharp"], ["TrainingSettings.cs", "csharp"],
  ["Responses.cs", "csharp"], ["ValidateOrderFunction.cs", "csharp"],
  ["QueueValidationFunction.cs", "csharp"], ["DataverseIdentityFunction.cs", "csharp"],
  ["KeyVaultAccessFunction.cs", "csharp"], ["SampleChecks.cs", "csharp"],
  ["TrainingQueueSender.cs", "csharp"],
  ["host.json", "json"], ["local.settings.example.json", "json"],
]);

function buildTrainingCode(filename, document) {
  const file = filename.trim();
  const language = functionTrainingFiles.get(file);
  if (!language) throw new Error(`${document.sourcePath}: unsupported training-code file "${file}".`);
  const source = fs.readFileSync(path.join(projectRoot, "labs", "crm-functions", file), "utf8");
  const output = path.join(publicContentRoot, "labs", "crm-functions");
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(path.join(output, file), source);
  return {
    html: `<p class="code-download"><strong>${escapeHtml(file)}</strong> &middot; <a href="./content/labs/crm-functions/${file}" download="${file}">Download this exact file</a></p><pre aria-label="${language} code sample"><code class="language-${language}">${escapeHtml(source)}</code></pre>`,
    text: source,
  };
}

const capstoneFiles = [
  ".gitignore", "README.md",
  "Core/CrmCapstone.Core.csproj", "Core/Contracts.cs", "Core/LabSettings.cs",
  "Core/SqliteRecordStore.cs", "Core/AzureTableRecordStore.cs", "Core/LocalCrmOrders.cs",
  "Core/ExecutionContextDecoder.cs", "Core/DataverseTransport.cs", "Core/DataverseOrdersClient.cs",
  "Core/DataverseContactsClient.cs", "Core/WarehouseServices.cs", "Core/IntegrationService.cs",
  "LocalHost/CrmCapstone.LocalHost.csproj", "LocalHost/Program.cs", "LocalHost/IntegrationEndpoints.cs",
  "LocalHost/WarehouseEndpoints.cs", "LocalHost/Middleware/ApiExceptionHandler.cs",
  "LocalHost/ContactWorkshopCommands.cs", "LocalHost/LabChecks.cs", "LocalHost/OperationalChecks.cs",
  "LocalHost/Properties/launchSettings.json", "LocalHost/requests.http",
  "Functions/CrmCapstone.Functions.csproj", "Functions/Program.cs", "Functions/DispatchSender.cs",
  "Functions/HttpFunctions.cs", "Functions/QueueFunctions.cs",
  "Functions/host.json", "Functions/local.settings.example.json", "Functions/requests.http",
  "Fixtures/salesorder-update.json", "Fixtures/training-cloudevent.json", "Fixtures/synthetic-state-history.json",
  "Patterns/CrmCapstone.Patterns.csproj", "Patterns/Program.cs", "Patterns/PatternContracts.cs",
  "Patterns/TrainingPatternService.cs", "Patterns/ReservationFunctions.cs", "Patterns/GridReceiptFunction.cs",
  "Patterns/StreamCheckpointGate.cs", "Patterns/PatternChecks.cs",
  "Patterns/host.json", "Patterns/local.settings.example.json",
  "Monitoring/trace-operation.kql", "Monitoring/stale-business-work.kql", "Monitoring/synthetic-state-exercise.kql",
];

function publishCapstoneLab() {
  const output = path.join(publicContentRoot, "labs", "crm-capstone");
  fs.mkdirSync(output, { recursive: true });
  const archive = {};
  for (const file of capstoneFiles) {
    const content = fs.readFileSync(path.join(projectRoot, "labs", "crm-capstone", file));
    const destination = path.join(output, file);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, content);
    archive[`crm-capstone/${file}`] = content;
  }
  fs.writeFileSync(path.join(output, "crm-capstone.zip"), zipSync(archive, { level: 6 }));
}

function buildCapstoneCode(filename, document) {
  const file = filename.trim();
  if (!capstoneFiles.includes(file)) {
    throw new Error(`${document.sourcePath}: unsupported capstone-code file "${file}".`);
  }
  const source = fs.readFileSync(path.join(projectRoot, "labs", "crm-capstone", file), "utf8");
  const language = file.endsWith(".cs") ? "csharp" : file.endsWith(".json") ? "json"
    : file.endsWith(".csproj") ? "xml" : file.endsWith(".http") ? "http" : file.endsWith(".kql") ? "kusto" : "text";
  return {
    html: `<p class="code-download"><strong>${escapeHtml(file)}</strong> &middot; <a href="./content/labs/crm-capstone/${file}" download="${escapeHtml(path.basename(file))}">Download this exact file</a></p><pre aria-label="${language} code sample"><code class="language-${language}">${escapeHtml(source)}</code></pre>`,
    text: source,
  };
}

function buildColumnFormats(data, document) {
  const id = requireString(data?.id, "column-formats.id", document.sourcePath);
  assertSlug(id, document.sourcePath);
  const { svg, title, examples, width, height } = renderColumnFormats(data, document.sourcePath, { requireString, escapeXml });
  const digest = createHash("sha256").update(svg).digest("hex").slice(0, 12);
  const directory = path.posix.join(path.posix.dirname(sourceLabel(document.absolutePath).replace(/^content\//, "")), "figures");
  const relativeFigure = `${directory}/column-formats-${id}-${digest}.svg`;
  const output = path.join(publicContentRoot, relativeFigure);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, svg);
  return {
    id,
    html: `<figure class="screenshot-callouts column-formats">
      <img src="./content/${relativeFigure}" alt="${escapeHtml(title)}: illustrated column formats and example values." width="${width}" height="${height}" loading="lazy">
      <figcaption>Course illustration, not a Power Apps screenshot.
        <details><summary>Read the examples</summary><ul>${examples.map(({ name, setting, value, note }) =>
          `<li><strong>${escapeHtml(name)}:</strong> ${escapeHtml(setting)} &rarr; ${escapeHtml(value)}. ${escapeHtml(note)}</li>`).join("")}</ul></details>
      </figcaption>
    </figure>`,
    text: `${title} ${examples.map(({ name, setting, value, note }) => `${name} ${setting} ${value} ${note}`).join(" ")}`,
  };
}

function requireMicrosoftLearnUrl(value, field, sourcePath) {
  const source = requireString(value, field, sourcePath);
  let url;
  try {
    url = new URL(source);
  } catch {
    throw new Error(`${sourcePath}: ${field} must be a Microsoft Learn HTTPS page.`);
  }
  if (url.protocol !== "https:" || url.hostname !== "learn.microsoft.com" || url.username || url.password) {
    throw new Error(`${sourcePath}: ${field} must be a Microsoft Learn HTTPS page.`);
  }
  return source;
}

export function renderFieldSettings(data, sourcePath, copyImage) {
  const types = [
    ["text", "Text"], ["multiline-text", "Multiline text"], ["whole-number", "Whole number"],
    ["decimal", "Decimal number"], ["currency", "Currency"], ["date-time", "Date and time"],
    ["yes-no", "Yes/No"], ["file", "File"], ["choice", "Choice"],
    ["choices", "Choices (multiple selection)"], ["lookup", "Lookup"], ["customer", "Customer"],
  ];
  if (!data || typeof data !== "object" || Array.isArray(data) ||
      !data.images || typeof data.images !== "object" || Array.isArray(data.images) ||
      !Object.keys(data.images).length || !Array.isArray(data.fields) || data.fields.length !== types.length) {
    throw new Error(`${sourcePath}: field-settings requires an image catalog and all twelve field types.`);
  }
  const images = Object.fromEntries(Object.entries(data.images).map(([id, image]) => {
    assertSlug(id, `${sourcePath}: field-settings image`);
    if (!image || typeof image !== "object" || Array.isArray(image)) {
      throw new Error(`${sourcePath}: field-settings image "${id}" must be an object.`);
    }
    const file = requireString(image.image, `field-settings.images.${id}.image`, sourcePath);
    if (/^(?:[a-z][a-z0-9+.-]*:|[/\\])/i.test(file)) {
      throw new Error(`${sourcePath}: field-settings images must use content-relative paths.`);
    }
    return [id, {
      image: file,
      alt: requireString(image.alt, `field-settings.images.${id}.alt`, sourcePath),
      caption: requireString(image.caption, `field-settings.images.${id}.caption`, sourcePath),
      source: requireMicrosoftLearnUrl(image.source, `field-settings.images.${id}.source`, sourcePath),
      width: requirePositiveInteger(image.width, `field-settings.images.${id}.width`, sourcePath),
      height: requirePositiveInteger(image.height, `field-settings.images.${id}.height`, sourcePath),
    }];
  }));
  const fields = types.map(([id, label], index) => {
    const field = data.fields[index];
    if (!field || typeof field !== "object" || Array.isArray(field) || field.id !== id) {
      throw new Error(`${sourcePath}: field-settings field ${index + 1} must be "${id}".`);
    }
    const settings = optionalStringArray(field.settings, `field-settings.${id}.settings`, sourcePath);
    const advanced = optionalStringArray(field.advanced, `field-settings.${id}.advanced`, sourcePath);
    const limits = optionalStringArray(field.limits, `field-settings.${id}.limits`, sourcePath);
    if (settings.length !== 3 || advanced.length !== 2 || limits.length !== 2 ||
        !Array.isArray(field.references) || field.references.length < 1 || field.references.length > 3) {
      throw new Error(`${sourcePath}: field-settings.${id} requires three settings, two advanced notes, two limits and one to three references.`);
    }
    const image = requireString(field.image, `field-settings.${id}.image`, sourcePath);
    const advancedImage = requireString(field.advancedImage, `field-settings.${id}.advancedImage`, sourcePath);
    if (!Object.hasOwn(images, image)) throw new Error(`${sourcePath}: field-settings.${id} references an unknown image "${image}".`);
    if (!Object.hasOwn(images, advancedImage)) throw new Error(`${sourcePath}: field-settings.${id} references an unknown advanced image "${advancedImage}".`);
    if (images[image].image === images[advancedImage].image) {
      throw new Error(`${sourcePath}: field-settings.${id} requires different properties and advanced preview images.`);
    }
    const references = field.references.map((reference, position) => {
      if (!reference || typeof reference !== "object" || Array.isArray(reference)) {
        throw new Error(`${sourcePath}: field-settings.${id} reference ${position + 1} must be an object.`);
      }
      return {
        label: requireString(reference.label, `field-settings.${id}.references.${position}.label`, sourcePath),
        url: requireMicrosoftLearnUrl(reference.url, `field-settings.${id}.references.${position}.url`, sourcePath),
      };
    });
    return { id, label, image, advancedImage, settings, advanced, limits, references };
  });
  if (Object.keys(images).some((id) => !fields.some((field) => field.image === id || field.advancedImage === id))) {
    throw new Error(`${sourcePath}: field-settings contains an unused image.`);
  }
  const copied = Object.fromEntries(Object.entries(images).map(([id, image]) => [id, copyImage(image.image)]));
  const preview = (id, label, fieldLabel) => {
    const image = images[id];
    return `<figure class="field-settings__image">
      <span class="field-settings__preview-label">${label}</span>
      <img src="${escapeHtml(copied[id])}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy">
      <figcaption><span>${escapeHtml(image.caption)}</span> <a href="${escapeHtml(image.source)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(fieldLabel)} ${label} screenshot source">Image source</a></figcaption>
    </figure>`;
  };
  return `<div class="field-settings" role="region" aria-label="Field settings references">
    <p class="field-settings__credit">Screenshots &copy; Microsoft. Used with permission from Microsoft.
      <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.
      Unmodified images, proportionally scaled. Shared panels are labelled; expand a preview for detail.</p>
    ${fields.map((field) => {
      return `<section class="field-settings__item" id="field-settings-${field.id}" aria-labelledby="field-settings-${field.id}-title">
        <div class="field-settings__body">
          <h4 id="field-settings-${field.id}-title">${field.label}</h4>
          <ul>${field.settings.map((setting) => `<li>${escapeHtml(setting)}</li>`).join("")}</ul>
          <p class="field-settings__section-label">Advanced properties</p>
          <ul class="field-settings__advanced">${field.advanced.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>
          <p class="field-settings__section-label">Limits and cautions</p>
          <ul class="field-settings__limits">${field.limits.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>
          <p class="field-settings__links">${field.references.map((reference) => `<a href="${escapeHtml(reference.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(reference.label)}</a>`).join(" &middot; ")}</p>
        </div>
        <div class="field-settings__previews">
          ${preview(field.image, "Properties", field.label)}
          ${preview(field.advancedImage, "Advanced example", field.label)}
        </div>
      </section>`;
    }).join("")}
  </div>`;
}

export function renderAppTypeExplorer(data, sourcePath, copyImage) {
  const types = [
    { id: "model-driven", label: "Model-driven", product: "Power Apps app" },
    { id: "canvas", label: "Canvas", product: "Power Apps app" },
    { id: "power-pages", label: "Power Pages", product: "Website product" },
  ];
  if (!data || typeof data !== "object" || Array.isArray(data) || !Array.isArray(data.options) || data.options.length !== types.length) {
    throw new Error(`${sourcePath}: app-types requires three options: model-driven, canvas, power-pages.`);
  }
  const choices = types.map((type, index) => {
    const option = data.options[index];
    if (!option || typeof option !== "object" || Array.isArray(option) || option.id !== type.id) {
      throw new Error(`${sourcePath}: app-types option ${index + 1} must be "${type.id}".`);
    }
    const source = requireMicrosoftLearnUrl(option.source, `app-types.${type.id}.source`, sourcePath);
    return {
      ...type,
      image: requireString(option.image, `app-types.${type.id}.image`, sourcePath),
      alt: requireString(option.alt, `app-types.${type.id}.alt`, sourcePath),
      summary: requireString(option.summary, `app-types.${type.id}.summary`, sourcePath),
      source,
      width: requirePositiveInteger(option.width, `app-types.${type.id}.width`, sourcePath),
      height: requirePositiveInteger(option.height, `app-types.${type.id}.height`, sourcePath),
    };
  });
  return `
    <div class="app-type-explorer" role="group" aria-label="Interactive app and website comparison" aria-describedby="app-types-note">
      <fieldset class="app-type-explorer__controls">
        <legend>Choose an experience</legend>
        <div class="app-type-explorer__choices">
          ${choices.map((choice, index) => `<label class="app-type-explorer__choice${index === 0 ? " is-selected" : ""}" for="experience-${choice.id}">
            <input id="experience-${choice.id}" type="radio" name="app-type-choice" value="${choice.id}" aria-controls="experience-${choice.id}-panel"${index === 0 ? " checked" : ""}>
            <span id="experience-${choice.id}-label"><strong>${choice.label}</strong> <small>${choice.product}</small></span>
          </label>`).join("")}
        </div>
      </fieldset>
      ${choices.map((choice, index) => `<section class="app-type-explorer__panel" id="experience-${choice.id}-panel" role="region" aria-labelledby="experience-${choice.id}-label"${index === 0 ? "" : ' hidden="hidden"'}>
        <figure>
          <img src="${escapeHtml(copyImage(choice.image))}" alt="${escapeHtml(choice.alt)}" width="${choice.width}" height="${choice.height}" loading="lazy">
          <figcaption><span class="app-type-explorer__summary">${escapeHtml(choice.summary)}</span><span class="app-type-explorer__credit">Screenshot &copy; Microsoft. Used with permission from Microsoft. <a href="${escapeHtml(choice.source)}" target="_blank" rel="noopener noreferrer">Microsoft Learn source</a> &middot; <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Unmodified image.</span></figcaption>
        </figure>
      </section>`).join("")}
      <p class="app-type-explorer__note" id="app-types-note">Documentation screenshots, not live apps. Sample data/UI may differ from your environment. Use expand for details; selecting a view creates no app or data.</p>
      <p class="app-type-explorer__status" role="status" aria-live="polite" aria-atomic="true">Showing Model-driven.</p>
    </div>`;
}

export function renderFlowExplorer(data, sourcePath) {
  const field = "flow-explorer";
  const id = requireString(data?.id, `${field}.id`, sourcePath);
  assertSlug(id, sourcePath);
  const title = requireString(data.title, `${field}.title`, sourcePath);
  const expanded = data.expanded === undefined ? false : requireBoolean(data.expanded, `${field}.expanded`, sourcePath);
  if (!Array.isArray(data.cases) || data.cases.length < 2 || data.cases.length > 5) {
    throw new Error(`${sourcePath}: ${field} requires two to five cases.`);
  }
  const labels = new Set();
  const cases = data.cases.map((item, index) => {
    const key = `${field}.cases[${index}]`;
    const label = requireString(item?.label, `${key}.label`, sourcePath);
    if (labels.has(label)) throw new Error(`${sourcePath}: ${field} duplicates the case "${label}".`);
    labels.add(label);
    if (!Array.isArray(item.steps) || item.steps.length < 2 || item.steps.length > 4) {
      throw new Error(`${sourcePath}: ${key} requires two to four steps.`);
    }
    return {
      label,
      outcome: requireString(item.outcome, `${key}.outcome`, sourcePath),
      steps: item.steps.map((step, position) => ({
        label: requireString(step?.label, `${key}.steps[${position}].label`, sourcePath),
        detail: requireString(step?.detail, `${key}.steps[${position}].detail`, sourcePath),
      })),
    };
  });
  const group = `flow-${id}`;
  const paths = cases.map(({ label, steps, outcome }, index) => {
    const body = `<ol class="flow-explorer__path" role="list" aria-label="Flow steps">${steps.map((step) =>
      `<li><strong>${escapeHtml(step.label)}</strong><span>${escapeHtml(step.detail)}</span></li>`,
    ).join("")}</ol>
        <p class="flow-explorer__outcome"><strong>Result:</strong> ${escapeHtml(outcome)}</p>`;
    if (expanded) {
      const labelId = `${group}-case-${index + 1}`;
      return `<section class="flow-explorer__case flow-explorer__case--expanded" aria-labelledby="${labelId}">
        <p class="flow-explorer__case-label" id="${labelId}">${escapeHtml(label)}</p>
        ${body}
      </section>`;
    }
    return `<details class="flow-explorer__case" name="${group}"${index === 0 ? ' open="open"' : ""}>
        <summary>${escapeHtml(label)}</summary>
        ${body}
      </details>`;
  });
  return {
    id,
    html: `<div class="flow-explorer" role="group" aria-labelledby="${group}-title">
      <p class="flow-explorer__title" id="${group}-title">${escapeHtml(title)}</p>
      ${expanded ? "" : '<p class="flow-explorer__hint">Choose a case to reveal its path.</p>'}
      ${paths.join("")}
    </div>`,
    text: [title, ...cases.flatMap(({ label, steps, outcome }) =>
      [label, ...steps.flatMap((step) => [step.label, step.detail]), outcome])].join(" "),
  };
}

function normalizeVideoEmbedUrl(value, sourcePath) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error(`${sourcePath}: video embed URL "${value}" is invalid.`);
  }
  if (parsed.protocol !== "https:") throw new Error(`${sourcePath}: video embeds must use HTTPS.`);

  const hostname = parsed.hostname.toLowerCase().replace(/^www\./, "");
  let videoId;
  if (hostname === "youtu.be") {
    videoId = parsed.pathname.split("/").filter(Boolean)[0];
  } else if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(hostname)) {
    if (parsed.pathname === "/watch") videoId = parsed.searchParams.get("v");
    else {
      const segments = parsed.pathname.split("/").filter(Boolean);
      if (segments[0] === "embed") videoId = segments[1];
    }
  }
  if (videoId) {
    if (!/^[A-Za-z0-9_-]{6,20}$/.test(videoId)) throw new Error(`${sourcePath}: YouTube video ID is invalid.`);
    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  }

  if (hostname === "vimeo.com" || hostname === "player.vimeo.com") {
    const segments = parsed.pathname.split("/").filter(Boolean);
    const vimeoId = segments[0] === "video" ? segments[1] : segments[0];
    if (!/^\d{6,12}$/.test(vimeoId ?? "")) throw new Error(`${sourcePath}: Vimeo video ID is invalid.`);
    return `https://player.vimeo.com/video/${vimeoId}`;
  }

  throw new Error(`${sourcePath}: video embeds are limited to YouTube and Vimeo.`);
}

function expandContentShortcuts(body) {
  let insideFence = false;
  const output = [];
  for (const line of body.split(/\r?\n/)) {
    if (/^```/.test(line.trim())) {
      insideFence = !insideFence;
      output.push(line);
      continue;
    }
    if (insideFence) {
      output.push(line);
      continue;
    }

    const callout = /^##(note|warning|tip)\s+(.+)$/i.exec(line);
    if (callout) {
      const label = callout[1][0].toUpperCase() + callout[1].slice(1).toLowerCase();
      output.push(`> **${label}:** ${callout[2]}`);
      continue;
    }

    const video = /^##video\s+(\S+)(?:\s*\|\s*(.+))?$/i.exec(line);
    if (video) {
      output.push("```video", video[1], video[2] ?? "Embedded video", "```");
      continue;
    }

    output.push(line);
  }
  return output.join("\n");
}

function renderDocument(document, rewriteLink = (href) => href, options = {}) {
  const headings = collectHeadings(document.body, document.sourcePath);
  const anchorAliases = options.anchorAliases ?? {};
  if (!anchorAliases || typeof anchorAliases !== "object" || Array.isArray(anchorAliases)) {
    throw new Error(`${document.sourcePath}: anchorAliases must be an object.`);
  }
  for (const [alias, value] of Object.entries(anchorAliases)) {
    assertSlug(alias, document.sourcePath);
    const target = requireString(value, "anchor alias target", document.sourcePath);
    if (headings.some((heading) => heading.id === alias) || !headings.some((heading) => heading.id === target)) {
      throw new Error(`${document.sourcePath}: anchor alias "${alias}" must name a new alias for an existing heading.`);
    }
  }
  const headingQueue = [...headings];
  const markdown = new MarkdownIt({ html: false, linkify: true, typographer: true });
  const defaultFence = markdown.renderer.rules.fence.bind(markdown.renderer.rules);
  const defaultImage = markdown.renderer.rules.image.bind(markdown.renderer.rules);
  let hasAppTypeExplorer = false;
  let fieldSettingsHtml = "";
  const calloutText = [];
  const columnFormatIds = new Set();
  const flowExplorerIds = new Set();
  const integrationDiagramIds = new Set();

  markdown.renderer.rules.heading_open = (tokens, index, options, environment, renderer) => {
    const heading = headingQueue.shift();
    if (heading) tokens[index].attrSet("id", heading.id);
    const aliases = heading
      ? Object.entries(anchorAliases).filter(([, target]) => target === heading.id)
        .map(([alias]) => `<span id="${markdown.utils.escapeHtml(alias)}" class="roadmap-stage-anchor" aria-hidden="true"></span>`).join("")
      : "";
    return renderer.renderToken(tokens, index, options) + aliases;
  };
  markdown.renderer.rules.link_open = (tokens, index, options, environment, renderer) => {
    const hrefIndex = tokens[index].attrIndex("href");
    if (hrefIndex >= 0) {
      const href = tokens[index].attrs[hrefIndex][1];
      tokens[index].attrs[hrefIndex][1] = rewriteLink(href);
      if (/^https?:\/\//i.test(href)) {
        tokens[index].attrSet("target", "_blank");
        tokens[index].attrSet("rel", "noreferrer");
      }
    }
    return renderer.renderToken(tokens, index, options);
  };
  markdown.renderer.rules.image = (tokens, index, options, environment, renderer) => {
    const sourceIndex = tokens[index].attrIndex("src");
    if (sourceIndex >= 0) {
      tokens[index].attrs[sourceIndex][1] = copyLocalImage(document.absolutePath, tokens[index].attrs[sourceIndex][1]);
    }
    tokens[index].attrSet("loading", "lazy");
    return defaultImage(tokens, index, options, environment, renderer);
  };
  markdown.renderer.rules.table_open = () =>
    '<div class="table-scroll" role="region" aria-label="Scrollable data table" tabindex="0"><table>';
  markdown.renderer.rules.table_close = () => "</table></div>";
  markdown.renderer.rules.fence = (tokens, index, options, environment, renderer) => {
    const language = tokens[index].info.trim().split(/\s+/, 1)[0];
    if (language === "mermaid") {
      return `<div class="mermaid-shell"><pre class="mermaid" aria-label="Diagram">${markdown.utils.escapeHtml(tokens[index].content)}</pre></div>`;
    }
    if (language === "app-types") {
      if (hasAppTypeExplorer) throw new Error(`${document.sourcePath}: only one app-types comparison is allowed per page.`);
      hasAppTypeExplorer = true;
      return renderAppTypeExplorer(
        YAML.parse(tokens[index].content),
        document.sourcePath,
        (image) => copyLocalImage(document.absolutePath, image),
      );
    }
    if (language === "flow-explorer") {
      const explorer = renderFlowExplorer(YAML.parse(tokens[index].content), document.sourcePath);
      if (flowExplorerIds.has(explorer.id)) {
        throw new Error(`${document.sourcePath}: duplicate flow-explorer id "${explorer.id}".`);
      }
      flowExplorerIds.add(explorer.id);
      calloutText.push(explorer.text);
      return explorer.html;
    }
    if (language === "integration-diagram") {
      const figure = buildIntegrationDiagram(YAML.parse(tokens[index].content), document);
      if (integrationDiagramIds.has(figure.id)) {
        throw new Error(`${document.sourcePath}: duplicate integration-diagram id "${figure.id}".`);
      }
      integrationDiagramIds.add(figure.id);
      calloutText.push(figure.text);
      return figure.html;
    }
    if (language === "training-code") {
      const code = buildTrainingCode(tokens[index].content, document);
      calloutText.push(code.text);
      return code.html;
    }
    if (language === "capstone-code") {
      const code = buildCapstoneCode(tokens[index].content, document);
      calloutText.push(code.text);
      return code.html;
    }
    if (language === "field-settings") {
      if (fieldSettingsHtml) throw new Error(`${document.sourcePath}: only one field-settings reference is allowed per page.`);
      fieldSettingsHtml = renderFieldSettings(
        YAML.parse(tokens[index].content),
        document.sourcePath,
        (image) => copyLocalImage(document.absolutePath, image),
      );
      return fieldSettingsHtml;
    }
    if (language === "screenshot-callouts") {
      const figure = buildScreenshotCallouts(YAML.parse(tokens[index].content), document);
      calloutText.push(figure.text);
      return figure.html;
    }
    if (language === "column-formats") {
      const figure = buildColumnFormats(YAML.parse(tokens[index].content), document);
      if (columnFormatIds.has(figure.id)) {
        throw new Error(`${document.sourcePath}: duplicate column-formats id "${figure.id}".`);
      }
      columnFormatIds.add(figure.id);
      calloutText.push(figure.text);
      return figure.html;
    }
    if (language === "video-placeholder") {
      const caption = tokens[index].content.trim() || "Responsive video embed appears here";
      return `<figure class="video-embed"><div class="video-embed__frame video-embed__placeholder" role="img" aria-label="${markdown.utils.escapeHtml(caption)}"><span aria-hidden="true">▶</span><strong>${markdown.utils.escapeHtml(caption)}</strong><small>YouTube or Vimeo URL supplied by the contributor</small></div><figcaption>Optional video placement</figcaption></figure>`;
    }
    if (language === "video") {
      const [rawUrl, ...captionLines] = tokens[index].content.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      if (!rawUrl) throw new Error(`${document.sourcePath}: video fence must include a URL.`);
      const embedUrl = normalizeVideoEmbedUrl(rawUrl, document.sourcePath);
      const caption = captionLines.join(" ") || "Embedded video";
      return `<figure class="video-embed"><div class="video-embed__frame"><iframe src="${embedUrl}" title="${markdown.utils.escapeHtml(caption)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div><figcaption>${markdown.utils.escapeHtml(caption)}</figcaption></figure>`;
    }
    const rendered = defaultFence(tokens, index, options, environment, renderer);
    return rendered.replace("<pre>", `<pre aria-label="${language ? `${language} code sample` : "Code sample"}">`);
  };

  const sourceBody = options.contentShortcuts ? expandContentShortcuts(document.body) : document.body;
  const notes = document.data.learningNotes === undefined
    ? null : renderLearningNotes(document.data.learningNotes, document.sourcePath);
  if (notes) calloutText.push(notes.text);
  let html = sanitizeHtml(markdown.render(sourceBody) + (notes?.html ?? ""), {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "figure", "figcaption", "details", "summary", "iframe", "fieldset", "legend", "label", "input"]),
    allowedAttributes: {
      "*": ["id", "class", "role", "aria-label", "aria-labelledby", "aria-describedby", "tabindex"],
      a: ["href", "title", "target", "rel", "download"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      iframe: ["src", "title", "loading", "referrerpolicy", "allow", "allowfullscreen"],
      input: ["type", "name", "value", "checked", "aria-controls"],
      label: ["for"],
      section: ["hidden"],
      details: ["name", "open"],
      p: ["aria-live", "aria-atomic"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowedIframeHostnames: ["www.youtube-nocookie.com", "player.vimeo.com"],
  });
  if (options.contentShortcuts) {
    html = html.replace(
      /<blockquote>\s*<p><strong>(Note|Warning|Tip):<\/strong>/gi,
      (_match, type) => `<blockquote class="content-callout content-callout--${type.toLowerCase()}"><p><strong>${type}:<\/strong>`,
    );
  }
  return {
    html,
    headings,
    readingTime: calculateReadingTime(document.body + "\n" + sanitizeHtml(fieldSettingsHtml, { allowedTags: [], allowedAttributes: {} }) + "\n" + calloutText.join("\n")),
    hasMermaid: /```mermaid\s/i.test(document.body),
  };
}

function writeRecord(recordFile, value) {
  fs.writeFileSync(path.join(recordsRoot, `${recordFile}.json`), `${JSON.stringify(value, null, 2)}\n`);
}

function readPage(relativePath) {
  const document = readMarkdown(relativePath);
  const rendered = renderDocument(document);
  return {
    data: document.data,
    page: {
      title: requireString(document.data.title, "title", document.sourcePath),
      summary: requireString(document.data.summary, "summary", document.sourcePath),
      html: rendered.html,
    },
    sourcePath: document.sourcePath,
  };
}

function buildTopics() {
  const topics = [];
  for (const slug of listDirectories(path.join(contentRoot, "topics"))) {
    assertSlug(slug, `content/topics/${slug}`);
    const document = readMarkdown(`topics/${slug}/index.md`);
    const rendered = renderDocument(document);
    topics.push({
      slug,
      title: requireString(document.data.title, "title", document.sourcePath),
      summary: requireString(document.data.summary, "summary", document.sourcePath),
      html: rendered.html,
      route: `#/topic/${slug}`,
    });
  }
  return topics;
}

function buildArticles(topicSlugs) {
  const summaries = [];
  const records = [];
  for (const slug of listDirectories(path.join(contentRoot, "articles"))) {
    assertSlug(slug, `content/articles/${slug}`);
    const document = readMarkdown(`articles/${slug}/index.md`);
    const title = requireString(document.data.title, "title", document.sourcePath);
    const summary = requireString(document.data.summary, "summary", document.sourcePath);
    const type = requireString(document.data.type, "type", document.sourcePath);
    const topic = requireString(document.data.topic, "topic", document.sourcePath);
    const published = requireDate(document.data.published, "published", document.sourcePath);
    const updated = document.data.updated ? requireDate(document.data.updated, "updated", document.sourcePath) : published;
    const draft = requireBoolean(document.data.draft, "draft", document.sourcePath);
    if (draft) continue;
    if (!["essay", "guide", "note", "build", "reference"].includes(type)) {
      throw new Error(`${document.sourcePath}: unsupported article type "${type}".`);
    }
    if (!topicSlugs.has(topic)) throw new Error(`${document.sourcePath}: topic "${topic}" does not exist.`);

    const rendered = renderDocument(document);
    const recordFile = `article--${slug}`;
    const core = {
      slug,
      title,
      summary,
      type,
      topic,
      published,
      updated,
      readingTime: rendered.readingTime,
      tags: optionalStringArray(document.data.tags, "tags", document.sourcePath),
      route: `#/read/${slug}`,
      recordFile,
    };
    const relatedArticles = optionalStringArray(document.data.relatedArticles, "relatedArticles", document.sourcePath);
    summaries.push(core);
    records.push({ ...core, html: rendered.html, headings: rendered.headings, hasMermaid: rendered.hasMermaid, relatedArticles });
  }

  const articleSlugs = new Set(summaries.map((article) => article.slug));
  for (const record of records) {
    for (const relatedSlug of record.relatedArticles) {
      if (!articleSlugs.has(relatedSlug)) throw new Error(`${record.slug}: related article "${relatedSlug}" does not exist.`);
    }
    writeRecord(record.recordFile, record);
  }
  return summaries.sort((left, right) => right.published.localeCompare(left.published));
}

function buildLinkedInArticles() {
  const relativePath = "linkedin-articles.yml";
  const absolutePath = path.join(contentRoot, relativePath);
  const sourcePath = sourceLabel(absolutePath);
  if (!fs.existsSync(absolutePath)) throw new Error(`${sourcePath}: required article inventory is missing.`);

  const entries = YAML.parse(fs.readFileSync(absolutePath, "utf8"));
  if (!Array.isArray(entries)) throw new Error(`${sourcePath}: article inventory must be a YAML array.`);

  const urls = new Set();
  return entries
    .map((entry, index) => {
      const itemPath = `${sourcePath}: entry ${index + 1}`;
      if (!entry || typeof entry !== "object") throw new Error(`${itemPath} must be an object.`);
      const title = requireString(entry.title, "title", itemPath);
      const published = requireDate(entry.published, "published", itemPath);
      const linkedinUrl = requireString(entry.linkedinUrl, "linkedinUrl", itemPath);
      const coverImage = requireString(entry.coverImage, "coverImage", itemPath);
      let parsedUrl;
      try {
        parsedUrl = new URL(linkedinUrl);
      } catch {
        throw new Error(`${itemPath}: linkedinUrl must be a valid URL.`);
      }
      if (parsedUrl.protocol !== "https:" || !parsedUrl.hostname.endsWith("linkedin.com") || !parsedUrl.pathname.startsWith("/pulse/")) {
        throw new Error(`${itemPath}: linkedinUrl must be a LinkedIn Pulse URL.`);
      }
      if (urls.has(linkedinUrl)) throw new Error(`${itemPath}: linkedinUrl is duplicated.`);
      if (!coverImage.startsWith("./article-covers/")) {
        throw new Error(`${itemPath}: coverImage must point to ./article-covers/.`);
      }
      if (!fs.existsSync(path.join(projectRoot, "public", coverImage.slice(2)))) {
        throw new Error(`${itemPath}: coverImage "${coverImage}" does not exist in public/.`);
      }
      urls.add(linkedinUrl);
      return { title, published, linkedinUrl, coverImage };
    })
    .sort((left, right) => right.published.localeCompare(left.published));
}

function readGuideConfig(guideSlug) {
  const configPath = path.join(contentRoot, "learning", guideSlug, "guide.yml");
  if (!fs.existsSync(configPath)) throw new Error(`${sourceLabel(configPath)}: required guide config is missing.`);
  const sourcePath = sourceLabel(configPath);
  const config = YAML.parse(fs.readFileSync(configPath, "utf8"));
  if (!config || typeof config !== "object") throw new Error(`${sourcePath}: guide config must be a YAML object.`);
  const presentation = config.presentation === undefined ? "guide" : requireString(config.presentation, "presentation", sourcePath);
  if (!["guide", "roadmap"].includes(presentation)) {
    throw new Error(`${sourcePath}: presentation must be guide or roadmap.`);
  }
  const contents = config.contents === undefined ? "page" : requireString(config.contents, "contents", sourcePath);
  if (!["page", "main"].includes(contents)) {
    throw new Error(`${sourcePath}: contents must be page or main.`);
  }
  if (!Array.isArray(config.parts)) throw new Error(`${sourcePath}: parts must be an array.`);
  if (presentation === "guide" && config.parts.length === 0) {
    throw new Error(`${sourcePath}: guide parts must be a non-empty array.`);
  }
  return { config, sourcePath, presentation, contents };
}

function rewriteChapterLink(href, guideSlug, chapterSlugs, sourcePath) {
  if (/^(?:https?:|mailto:|#)/i.test(href) || !href.toLowerCase().includes(".md")) return href;
  const [target, fragment] = href.split("#", 2);
  const match = /^(?:\.\/)?(?:chapters\/)?(?:\d+-)?([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/i.exec(target);
  if (!match) throw new Error(`${sourcePath}: unsupported local Markdown link "${href}".`);
  const chapterSlug = match[1].toLowerCase();
  if (!chapterSlugs.has(chapterSlug)) {
    throw new Error(`${sourcePath}: Markdown link target "${chapterSlug}" is not a chapter in this guide.`);
  }
  return `#/learn/${guideSlug}/${chapterSlug}${fragment ? `#${fragment}` : ""}`;
}

function buildGuide(guideSlug) {
  assertSlug(guideSlug, `content/learning/${guideSlug}`);
  const { config, sourcePath, presentation, contents } = readGuideConfig(guideSlug);
  const title = requireString(config.title, "title", sourcePath);
  const summary = requireString(config.summary, "summary", sourcePath);
  const level = requireString(config.level, "level", sourcePath);
  const featured = requireBoolean(config.featured, "featured", sourcePath);
  if (requireBoolean(config.draft, "draft", sourcePath)) return null;

  const chapterDirectory = path.join(contentRoot, "learning", guideSlug, "chapters");
  const chapterFiles = fs.existsSync(chapterDirectory)
    ? fs.readdirSync(chapterDirectory).filter((fileName) => fileName.endsWith(".md")).sort()
    : [];
  const sourceBySlug = new Map();
  for (const fileName of chapterFiles) {
    const match = /^(\d+)-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(fileName);
    if (!match) throw new Error(`${sourceLabel(path.join(chapterDirectory, fileName))}: chapter filename must be {order}-{slug}.md.`);
    const chapterSlug = match[2];
    if (sourceBySlug.has(chapterSlug)) throw new Error(`${sourcePath}: chapter slug "${chapterSlug}" is duplicated.`);
    sourceBySlug.set(chapterSlug, { fileName, order: Number.parseInt(match[1], 10) });
  }

  const configuredSlugs = [];
  const partDefinitions = config.parts.map((part, partIndex) => {
    const partPath = `${sourcePath}: parts[${partIndex}]`;
    const key = requireString(part.key, "key", partPath);
    assertSlug(key, partPath);
    const chapters = optionalStringArray(part.chapters, "chapters", partPath);
    if (chapters.length === 0) throw new Error(`${partPath}: chapters must not be empty.`);
    for (const chapterSlug of chapters) {
      assertSlug(chapterSlug, partPath);
      if (configuredSlugs.includes(chapterSlug)) throw new Error(`${sourcePath}: chapter "${chapterSlug}" appears more than once.`);
      configuredSlugs.push(chapterSlug);
    }
    return {
      key,
      title: requireString(part.title, "title", partPath),
      summary: requireString(part.summary, "summary", partPath),
      chapterSlugs: chapters,
    };
  });

  for (const chapterSlug of configuredSlugs) {
    if (!sourceBySlug.has(chapterSlug)) throw new Error(`${sourcePath}: configured chapter "${chapterSlug}" has no source file.`);
  }
  for (const chapterSlug of sourceBySlug.keys()) {
    if (!configuredSlugs.includes(chapterSlug)) throw new Error(`${sourcePath}: source chapter "${chapterSlug}" is not assigned to a part.`);
  }

  const chapterSlugs = new Set(configuredSlugs);
  const compiled = configuredSlugs.map((chapterSlug, position) => {
    const source = sourceBySlug.get(chapterSlug);
    const document = readMarkdown(`learning/${guideSlug}/chapters/${source.fileName}`);
    const chapterTitle = requireString(document.data.title, "title", document.sourcePath);
    const chapterSummary = requireString(document.data.summary, "summary", document.sourcePath);
    const chapterType = requireString(document.data.type, "type", document.sourcePath);
    if (!["chapter", "lab", "reference"].includes(chapterType)) {
      throw new Error(`${document.sourcePath}: unsupported chapter type "${chapterType}".`);
    }
    if (requireBoolean(document.data.draft, "draft", document.sourcePath)) {
      throw new Error(`${document.sourcePath}: draft chapters must be removed from guide.yml.`);
    }
    const rendered = renderDocument(
      document,
      (href) => rewriteChapterLink(href, guideSlug, chapterSlugs, document.sourcePath),
    );
    const sequenceTopics = document.data.sequenceTopics === undefined
      ? false
      : requireBoolean(document.data.sequenceTopics, "sequenceTopics", document.sourcePath);
    const rawTopicGroups = document.data.topicGroups;
    let topicGroups;
    if (rawTopicGroups !== undefined) {
      if (!sequenceTopics || document.data.topics !== undefined || !Array.isArray(rawTopicGroups) || !rawTopicGroups.length) {
        throw new Error(`${document.sourcePath}: topicGroups must be a non-empty array and requires sequenceTopics instead of a separate topics list.`);
      }
      topicGroups = rawTopicGroups.map((group, i) => {
        const field = `topicGroups[${i}]`;
        const title = requireString(group?.title, `${field}.title`, document.sourcePath);
        const topics = optionalStringArray(group?.topics, `${field}.topics`, document.sourcePath);
        if (!topics.length) throw new Error(`${document.sourcePath}: ${field} must have at least one topic.`);
        return { title, topics };
      });
      if (new Set(topicGroups.map(({ title }) => title)).size !== topicGroups.length) {
        throw new Error(`${document.sourcePath}: topic group titles must be unique.`);
      }
    }
    const topicSlugs = topicGroups
      ? topicGroups.flatMap(({ topics }) => topics)
      : optionalStringArray(document.data.topics, "topics", document.sourcePath);
    if (new Set(topicSlugs).size !== topicSlugs.length) {
      throw new Error(`${document.sourcePath}: topics must be unique within a chapter.`);
    }
    if (sequenceTopics && !topicSlugs.length) {
      throw new Error(`${document.sourcePath}: sequenceTopics requires at least one topic.`);
    }
    const chapterRoute = `#/learn/${guideSlug}/${chapterSlug}`;
    const part = partDefinitions.find((candidate) => candidate.chapterSlugs.includes(chapterSlug));
    const topics = topicSlugs.map((slug) => {
      assertSlug(slug, document.sourcePath);
      const topic = readMarkdown(`learning/${guideSlug}/topics/${chapterSlug}/${slug}.md`);
      const page = renderDocument(topic, (href) => rewriteChapterLink(href, guideSlug, chapterSlugs, topic.sourcePath));
      if (!page.headings.length) throw new Error(`${topic.sourcePath}: a topic requires headings.`);
      return {
        summary: {
          guideSlug, partKey: part.key, slug, order: source.order, type: "chapter",
          title: requireString(topic.data.title, "title", topic.sourcePath),
          summary: requireString(topic.data.summary, "summary", topic.sourcePath),
          level: requireString(document.data.level, "level", document.sourcePath),
          updated: requireDate(topic.data.updated, "updated", topic.sourcePath),
          route: `${chapterRoute}/${slug}`,
          recordFile: `topic--${guideSlug}--${chapterSlug}--${slug}`,
          readingTime: page.readingTime, headings: page.headings,
        },
        page,
      };
    });
    const movedAnchors = document.data.movedAnchors ?? {};
    if (!movedAnchors || typeof movedAnchors !== "object" || Array.isArray(movedAnchors)) {
      throw new Error(`${document.sourcePath}: movedAnchors must be a mapping.`);
    }
    const sectionRoutes = Object.fromEntries(Object.entries(movedAnchors).map(([anchor, target]) => {
      assertSlug(anchor, document.sourcePath);
      const [slug, heading, ...rest] = requireString(target, `movedAnchors.${anchor}`, document.sourcePath).split("#");
      const topic = topics.find(({ summary }) => summary.slug === slug)?.summary;
      if (!topic || rest.length || (heading !== undefined && !topic.headings.some(({ id }) => id === heading))
          || rendered.headings.some(({ id }) => id === anchor)) {
        throw new Error(`${document.sourcePath}: invalid moved topic anchor "${anchor}" → "${target}".`);
      }
      return [anchor, `${topic.route}${heading ? `#${heading}` : ""}`];
    }));
    const legacyAnchors = document.data.legacyAnchors ?? {};
    if (!legacyAnchors || typeof legacyAnchors !== "object" || Array.isArray(legacyAnchors)) {
      throw new Error(`${document.sourcePath}: legacyAnchors must be an anchor-to-heading mapping.`);
    }
    const legacyRoutes = new Map();
    for (const [anchor, target] of Object.entries(legacyAnchors)) {
      assertSlug(anchor, document.sourcePath);
      requireString(target, `legacyAnchors.${anchor}`, document.sourcePath);
      const local = rendered.headings.some((heading) => heading.id === target);
      if (!local && !Object.hasOwn(sectionRoutes, target)) {
        throw new Error(`${document.sourcePath}: legacy anchor "${anchor}" targets a missing heading "${target}".`);
      }
      legacyRoutes.set(anchor, local ? `${chapterRoute}#${target}` : sectionRoutes[target]);
    }
    const recordFile = `chapter--${guideSlug}--${chapterSlug}`;
    const core = {
      guideSlug,
      partKey: part.key,
      slug: chapterSlug,
      order: source.order,
      title: chapterTitle,
      summary: chapterSummary,
      type: chapterType,
      level: requireString(document.data.level, "level", document.sourcePath),
      updated: requireDate(document.data.updated, "updated", document.sourcePath),
      readingTime: rendered.readingTime,
      route: chapterRoute,
      recordFile,
      headings: rendered.headings,
      ...(topics.length ? { topics: topics.map(({ summary }) => summary) } : {}),
      ...(topicGroups ? { topicGroups } : {}),
      ...(sequenceTopics ? { sequenceTopics } : {}),
      ...(Object.keys(sectionRoutes).length ? { sectionRoutes } : {}),
    };
    return { core, rendered, partTitle: part.title, position, legacyRoutes, topics };
  });

  for (let index = 1; index < compiled.length; index += 1) {
    if (compiled[index - 1].core.order >= compiled[index].core.order) {
      throw new Error(`${sourcePath}: guide chapter order must increase across parts.`);
    }
  }
  const summaries = compiled.map((chapter) => chapter.core);
  compiled.forEach((chapter, position) => {
    const priorChapter = compiled[position - 1];
    const nextChapter = summaries[position + 1] ?? null;
    writeRecord(chapter.core.recordFile, {
      ...chapter.core,
      guideTitle: title,
      partTitle: chapter.partTitle,
      position: position + 1,
      chapterCount: compiled.length,
      html: chapter.rendered.html,
      headings: chapter.rendered.headings,
      hasMermaid: chapter.rendered.hasMermaid,
      previous: priorChapter?.core.sequenceTopics ? priorChapter.topics.at(-1).summary : priorChapter?.core ?? null,
      next: chapter.core.sequenceTopics ? chapter.topics[0].summary : nextChapter,
    });
    const parentChapter = { title: chapter.core.title, route: chapter.core.route };
    chapter.topics.forEach(({ summary, page }, topicIndex) => {
      writeRecord(summary.recordFile, {
        ...summary,
        guideTitle: title,
        partTitle: chapter.partTitle,
        position: position + 1,
        chapterCount: compiled.length,
        parentChapter,
        html: page.html,
        hasMermaid: page.hasMermaid,
        previous: chapter.topics[topicIndex - 1]?.summary ?? null,
        next: chapter.topics[topicIndex + 1]?.summary ?? (chapter.core.sequenceTopics ? nextChapter : null),
      });
    });
  });

  const introductionPath = path.join(contentRoot, "learning", guideSlug, "index.md");
  const introduction = fs.existsSync(introductionPath)
    ? renderDocument(readMarkdown(`learning/${guideSlug}/index.md`), undefined, { anchorAliases: config.anchorAliases })
    : null;
  if (presentation === "roadmap" && !introduction?.html.trim()) {
    throw new Error(`${sourcePath}: a roadmap requires a non-empty index.md.`);
  }
  if (presentation === "roadmap") {
    const sections = introduction.headings.filter((heading) => heading.level === 2 && /^\d+\s*-\s+/.test(heading.text));
    if (!sections.length) throw new Error(`${sourcePath}: a roadmap requires numbered level-two section headings.`);
    sections.forEach((section, index) => {
      if (Number.parseInt(section.text, 10) !== index + 1) {
        throw new Error(`${sourcePath}: roadmap sections must be numbered consecutively from 1.`);
      }
      const following = introduction.headings.slice(introduction.headings.indexOf(section) + 1);
      const nextSection = following.findIndex((heading) => heading.level === 2);
      const children = nextSection < 0 ? following : following.slice(0, nextSection);
      if (!children.some((heading) => heading.level === 3)) {
        throw new Error(`${sourcePath}: roadmap section "${section.text}" requires level-three part headings.`);
      }
    });
  }
  const anchorRoutes = new Map();
  const addAnchorRoute = (anchor, route) => {
    if (anchorRoutes.has(anchor) && anchorRoutes.get(anchor) !== route) {
      throw new Error(`${sourcePath}: legacy anchor "${anchor}" has conflicting lesson destinations.`);
    }
    anchorRoutes.set(anchor, route);
  };
  if (presentation === "roadmap") {
    for (const chapter of compiled) {
      const outline = introduction.headings.find((heading) =>
        heading.level === 3 && /^\d+\s*-\s+/.test(heading.text) &&
        Number.parseInt(heading.text, 10) === chapter.core.order,
      );
      if (!outline) throw new Error(`${sourcePath}: lesson "${chapter.core.slug}" has no numbered roadmap entry.`);
      addAnchorRoute(outline.id, chapter.core.route);
      for (const [anchor, route] of chapter.legacyRoutes) {
        addAnchorRoute(anchor, route);
      }
    }
    for (const [alias, target] of Object.entries(config.anchorAliases ?? {})) {
      if (anchorRoutes.has(target)) addAnchorRoute(alias, anchorRoutes.get(target));
    }
  }
  const parts = partDefinitions.map((part) => {
    const chapters = summaries.filter((chapter) => part.chapterSlugs.includes(chapter.slug));
    return {
      key: part.key,
      title: part.title,
      summary: part.summary,
      readingTime: chapters.reduce((total, chapter) => total + totalChapterReadingTime(chapter), 0),
      chapters,
    };
  });
  return {
    slug: guideSlug,
    title,
    summary,
    level,
    presentation,
    contents,
    featured,
    route: `#/learn/${guideSlug}`,
    chapterCount: summaries.length,
    partCount: parts.length,
    readingTime: summaries.reduce((total, chapter) => total + totalChapterReadingTime(chapter), 0) +
      (presentation === "roadmap" ? introduction.readingTime : 0),
    updated: presentation === "roadmap"
      ? summaries.reduce((latest, chapter) => chapter.updated > latest ? chapter.updated : latest, requireDate(config.updated, "updated", sourcePath))
      : summaries.reduce((latest, chapter) => chapter.updated > latest ? chapter.updated : latest, "0000-00-00"),
    introductionHtml: introduction?.html ?? "",
    headings: introduction?.headings ?? [],
    anchorRoutes: Object.fromEntries(anchorRoutes),
    parts,
  };
}

function totalChapterReadingTime(chapter) {
  return chapter.readingTime + (chapter.topics ?? []).reduce((total, topic) => total + topic.readingTime, 0);
}

function buildGuides() {
  return listDirectories(path.join(contentRoot, "learning"))
    .map((guideSlug) => buildGuide(guideSlug))
    .filter(Boolean);
}

function requireExternalUrl(value, field, sourcePath) {
  const url = requireString(value, field, sourcePath);
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error(`${sourcePath}: ${field} must be an absolute URL.`);
  }
  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error(`${sourcePath}: ${field} must use http or https.`);
  }
  return url;
}

function normalizeToolLinks(value, sourcePath) {
  if (value === undefined) return {};
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${sourcePath}: links must be an object.`);
  }
  const links = {};
  for (const [key, link] of Object.entries(value)) {
    assertSlug(key, `${sourcePath}: links`);
    if (typeof link === "string") {
      links[key] = requireExternalUrl(link, `links.${key}`, sourcePath);
      continue;
    }
    if (!link || typeof link !== "object" || Array.isArray(link)) {
      throw new Error(`${sourcePath}: links.${key} must be a URL or a label and URL object.`);
    }
    links[key] = {
      label: requireString(link.label, `links.${key}.label`, sourcePath),
      url: requireExternalUrl(link.url, `links.${key}.url`, sourcePath),
    };
  }
  return links;
}

function assertToolSections(headings, sourcePath) {
  const sectionIds = new Set(headings.filter((heading) => heading.level === 2).map((heading) => slugifyHeading(heading.text)));
  for (const section of ["Overview", "Why it exists", "Useful for", "Usage", "Release notes", "Roadmap"]) {
    const id = slugifyHeading(section);
    if (!sectionIds.has(id)) throw new Error(`${sourcePath}: required section "${section}" is missing.`);
  }
}

function buildTools(articleSlugs) {
  const librarySource = readPage("tools/index.md");
  const categories = [];
  const records = [];
  const toolsRoot = path.join(contentRoot, "tools");

  for (const categorySlug of listDirectories(toolsRoot)) {
    assertSlug(categorySlug, `content/tools/${categorySlug}`);
    const configPath = path.join(toolsRoot, categorySlug, "category.yml");
    const configSource = sourceLabel(configPath);
    if (!fs.existsSync(configPath)) throw new Error(`${configSource}: required category config is missing.`);
    const config = YAML.parse(fs.readFileSync(configPath, "utf8"));
    if (!config || typeof config !== "object") throw new Error(`${configSource}: category config must be a YAML object.`);
    if (requireBoolean(config.draft, "draft", configSource)) continue;

    const categoryTitle = requireString(config.title, "title", configSource);
    const featuredTools = optionalStringArray(config.featuredTools, "featuredTools", configSource);
    const tools = [];
    for (const toolSlug of listDirectories(path.join(toolsRoot, categorySlug))) {
      assertSlug(toolSlug, `content/tools/${categorySlug}/${toolSlug}`);
      const document = readMarkdown(`tools/${categorySlug}/${toolSlug}/index.md`);
      if (requireBoolean(document.data.draft, "draft", document.sourcePath)) continue;
      const kind = requireString(document.data.kind, "kind", document.sourcePath);
      if (!["extension", "web-app", "desktop-app", "cli", "script", "library", "template", "utility"].includes(kind)) {
        throw new Error(`${document.sourcePath}: unsupported tool kind "${kind}".`);
      }
      const platforms = optionalStringArray(document.data.platforms, "platforms", document.sourcePath);
      if (platforms.length === 0) throw new Error(`${document.sourcePath}: platforms must not be empty.`);
      for (const platform of platforms) assertSlug(platform, `${document.sourcePath}: platforms`);
      const status = requireString(document.data.status, "status", document.sourcePath);
      if (!["stable", "preview", "archived"].includes(status)) {
        throw new Error(`${document.sourcePath}: unsupported tool status "${status}".`);
      }

      const rendered = renderDocument(document);
      assertToolSections(rendered.headings, document.sourcePath);
      const presentation = document.data.presentation === undefined
        ? undefined
        : requireString(document.data.presentation, "presentation", document.sourcePath);
      if (presentation !== undefined && !["reader", "product"].includes(presentation)) {
        throw new Error(`${document.sourcePath}: unsupported presentation "${presentation}".`);
      }
      const key = `${categorySlug}/${toolSlug}`;
      const recordFile = `tool--${categorySlug}--${toolSlug}`;
      const titleImage = document.data.titleImage === undefined
        ? undefined
        : copyLocalImage(document.absolutePath, requireString(document.data.titleImage, "titleImage", document.sourcePath));
      const core = {
        categorySlug,
        slug: toolSlug,
        key,
        title: requireString(document.data.title, "title", document.sourcePath),
        summary: requireString(document.data.summary, "summary", document.sourcePath),
        kind,
        platforms,
        ...(document.data.version === undefined
          ? {}
          : { version: requireString(document.data.version, "version", document.sourcePath) }),
        status,
        updated: requireDate(document.data.updated, "updated", document.sourcePath),
        route: `#/tools/${categorySlug}/${toolSlug}`,
        recordFile,
        ...(titleImage === undefined ? {} : { titleImage }),
      };
      tools.push(core);
      records.push({
        ...core,
        categoryTitle,
        ...(presentation === undefined ? {} : { presentation }),
        ...(document.data.latestReleaseSummary === undefined
          ? {}
          : { latestReleaseSummary: requireString(document.data.latestReleaseSummary, "latestReleaseSummary", document.sourcePath) }),
        html: rendered.html,
        headings: rendered.headings,
        hasMermaid: rendered.hasMermaid,
        links: normalizeToolLinks(document.data.links, document.sourcePath),
        relatedTools: optionalStringArray(document.data.relatedTools, "relatedTools", document.sourcePath),
        relatedArticles: optionalStringArray(document.data.relatedArticles, "relatedArticles", document.sourcePath),
      });
    }

    if (tools.length === 0) throw new Error(`${configSource}: category must contain at least one published tool.`);
    for (const toolSlug of featuredTools) {
      if (!tools.some((tool) => tool.slug === toolSlug)) {
        throw new Error(`${configSource}: featured tool "${toolSlug}" is not a published child tool.`);
      }
    }
    tools.sort((left, right) => right.updated.localeCompare(left.updated) || left.title.localeCompare(right.title));
    categories.push({
      slug: categorySlug,
      title: categoryTitle,
      summary: requireString(config.summary, "summary", configSource),
      order: requirePositiveInteger(config.order, "order", configSource),
      featured: requireBoolean(config.featured, "featured", configSource),
      featuredTools,
      route: `#/tools/${categorySlug}`,
      updated: tools.reduce((latest, tool) => tool.updated > latest ? tool.updated : latest, "0000-00-00"),
      toolCount: tools.length,
      stableCount: tools.filter((tool) => tool.status === "stable").length,
      previewCount: tools.filter((tool) => tool.status === "preview").length,
      archivedCount: tools.filter((tool) => tool.status === "archived").length,
      tools,
    });
  }

  const toolKeys = new Set(records.map((tool) => tool.key));
  for (const record of records) {
    for (const key of record.relatedTools) {
      if (!toolKeys.has(key)) throw new Error(`${record.key}: related tool "${key}" does not exist.`);
    }
    for (const articleSlug of record.relatedArticles) {
      if (!articleSlugs.has(articleSlug)) throw new Error(`${record.key}: related article "${articleSlug}" does not exist.`);
    }
    writeRecord(record.recordFile, record);
  }

  categories.sort((left, right) => left.order - right.order || left.title.localeCompare(right.title));
  return { library: librarySource.page, categories, toolKeys };
}

function validateHome(home, articleSlugs, topicSlugs, guideSlugs, toolKeys, sourcePath) {
  const references = [home.leadArticle, home.archiveHighlight, ...(home.featuredArticles ?? [])].filter(Boolean);
  for (const slug of references) {
    if (!articleSlugs.has(slug)) throw new Error(`${sourcePath}: article reference "${slug}" does not exist.`);
  }
  for (const slug of home.featuredTopics ?? []) {
    if (!topicSlugs.has(slug)) throw new Error(`${sourcePath}: topic reference "${slug}" does not exist.`);
  }
  for (const slug of home.featuredLearning ?? []) {
    if (!guideSlugs.has(slug)) throw new Error(`${sourcePath}: learning reference "${slug}" does not exist.`);
  }
  for (const key of home.featuredTools ?? []) {
    if (!toolKeys.has(key)) throw new Error(`${sourcePath}: tool reference "${key}" does not exist.`);
  }
}

function writeIndex(value) {
  fs.writeFileSync(
    path.join(generatedRoot, "content-index.ts"),
    `import type { ContentIndex } from "../types";\n\nexport const contentIndex = ${JSON.stringify(value, null, 2)} satisfies ContentIndex;\n`,
  );
}

function requireBlogCover(value, field, sourcePath) {
  const coverImage = requireString(value, field, sourcePath);
  if (!coverImage.startsWith("./article-covers/")) {
    throw new Error(`${sourcePath}: ${field} must point to ./article-covers/.`);
  }
  if (!fs.existsSync(path.join(projectRoot, "public", coverImage.slice(2)))) {
    throw new Error(`${sourcePath}: ${field} "${coverImage}" does not exist in public/.`);
  }
  return coverImage;
}

function buildBlogContent() {
  const postTemplatePath = path.join(blogContentRoot, "POST_TEMPLATE.md");
  if (!fs.existsSync(postTemplatePath)) throw new Error(`${sourceLabel(postTemplatePath)}: required contributor post template is missing.`);
  const postTemplateSource = fs.readFileSync(postTemplatePath, "utf8");
  if (!postTemplateSource.includes('layout: "standard"') || !postTemplateSource.includes('contentType: "article"')) {
    throw new Error(`${sourceLabel(postTemplatePath)}: template must use the standard article layout.`);
  }

  const publicationSource = readYamlFile(path.join(blogContentRoot, "publication.yml"));
  const publicationData = publicationSource.value;
  const publication = {
    title: requireString(publicationData.title, "title", publicationSource.sourcePath),
    brandName: requireString(publicationData.brandName, "brandName", publicationSource.sourcePath),
    brandSuffix: requireString(publicationData.brandSuffix, "brandSuffix", publicationSource.sourcePath),
    pageTitle: requireString(publicationData.pageTitle, "pageTitle", publicationSource.sourcePath),
    metaDescription: requireString(publicationData.metaDescription, "metaDescription", publicationSource.sourcePath),
    eyebrow: requireString(publicationData.eyebrow, "eyebrow", publicationSource.sourcePath),
    headline: requireString(publicationData.headline, "headline", publicationSource.sourcePath),
    headlineAccent: requireString(publicationData.headlineAccent, "headlineAccent", publicationSource.sourcePath),
    summary: requireString(publicationData.summary, "summary", publicationSource.sourcePath),
    featuredPost: requireString(publicationData.featuredPost, "featuredPost", publicationSource.sourcePath),
    ownerEmail: requireString(publicationData.ownerEmail, "ownerEmail", publicationSource.sourcePath),
    authorInterestOpen: requireBoolean(publicationData.authorInterestOpen, "authorInterestOpen", publicationSource.sourcePath),
  };
  assertSlug(publication.featuredPost, publicationSource.sourcePath);

  const categorySource = readYamlFile(path.join(blogContentRoot, "categories.yml"));
  if (!Array.isArray(categorySource.value)) throw new Error(`${categorySource.sourcePath}: expected a YAML array.`);
  const categorySlugs = new Set();
  const categories = categorySource.value
    .map((entry, index) => {
      const itemPath = `${categorySource.sourcePath}: entry ${index + 1}`;
      if (!entry || typeof entry !== "object") throw new Error(`${itemPath} must be an object.`);
      const slug = requireString(entry.slug, "slug", itemPath);
      assertSlug(slug, itemPath);
      if (categorySlugs.has(slug)) throw new Error(`${itemPath}: category slug "${slug}" is duplicated.`);
      categorySlugs.add(slug);
      const status = requireString(entry.status, "status", itemPath);
      if (!["active", "planned"].includes(status)) throw new Error(`${itemPath}: unsupported status "${status}".`);
      return {
        slug,
        title: requireString(entry.title, "title", itemPath),
        order: requirePositiveInteger(entry.order, "order", itemPath),
        status,
      };
    })
    .sort((left, right) => left.order - right.order || left.title.localeCompare(right.title));

  const adSource = readYamlFile(path.join(blogContentRoot, "ads.yml"));
  const adData = adSource.value;
  const adsEnabled = requireBoolean(adData.enabled, "enabled", adSource.sourcePath);
  if (!Array.isArray(adData.slots) || (adsEnabled && adData.slots.length === 0)) {
    throw new Error(`${adSource.sourcePath}: slots must be a non-empty array when ads are enabled.`);
  }
  const adSlotIds = new Set();
  const ads = {
    enabled: adsEnabled,
    label: requireString(adData.label, "label", adSource.sourcePath),
    policy: requireString(adData.policy, "policy", adSource.sourcePath),
    slots: adData.slots.map((entry, index) => {
      const itemPath = `${adSource.sourcePath}: slots[${index}]`;
      if (!entry || typeof entry !== "object") throw new Error(`${itemPath} must be an object.`);
      const id = requireString(entry.id, "id", itemPath);
      assertSlug(id, itemPath);
      if (adSlotIds.has(id)) throw new Error(`${itemPath}: ad slot id "${id}" is duplicated.`);
      adSlotIds.add(id);
      const variant = requireString(entry.variant, "variant", itemPath);
      if (!["standard", "short"].includes(variant)) throw new Error(`${itemPath}: unsupported variant "${variant}".`);
      return {
        id,
        title: requireString(entry.title, "title", itemPath),
        size: requireString(entry.size, "size", itemPath),
        variant,
      };
    }),
  };

  const authorRoot = path.join(blogContentRoot, "authors");
  const registrySource = readYamlFile(path.join(authorRoot, "registry.yml"));
  const registryData = registrySource.value;
  const schemaVersion = requirePositiveInteger(registryData.schemaVersion, "schemaVersion", registrySource.sourcePath);
  if (schemaVersion !== 1) throw new Error(`${registrySource.sourcePath}: unsupported schemaVersion "${schemaVersion}".`);
  const ownerAuthorId = requireString(registryData.ownerAuthorId, "ownerAuthorId", registrySource.sourcePath);
  if (!/^cf-author-\d{4}$/.test(ownerAuthorId)) {
    throw new Error(`${registrySource.sourcePath}: ownerAuthorId must use cf-author-NNNN format.`);
  }
  const externalAuthorStart = requirePositiveInteger(registryData.externalAuthorStart, "externalAuthorStart", registrySource.sourcePath);
  const nextAuthorNumber = requirePositiveInteger(registryData.nextAuthorNumber, "nextAuthorNumber", registrySource.sourcePath);
  if (!Array.isArray(registryData.authors) || registryData.authors.length === 0) {
    throw new Error(`${registrySource.sourcePath}: authors must be a non-empty array.`);
  }

  const registeredIds = new Set();
  const registryAuthors = registryData.authors.map((entry, index) => {
    const itemPath = `${registrySource.sourcePath}: authors[${index}]`;
    if (!entry || typeof entry !== "object") throw new Error(`${itemPath} must be an object.`);
    const id = requireString(entry.id, "id", itemPath);
    if (!/^cf-author-\d{4}$/.test(id)) throw new Error(`${itemPath}: id must use cf-author-NNNN format.`);
    if (registeredIds.has(id)) throw new Error(`${itemPath}: author id "${id}" is duplicated.`);
    registeredIds.add(id);
    const status = requireString(entry.status, "status", itemPath);
    if (!["active", "inactive"].includes(status)) throw new Error(`${itemPath}: unsupported status "${status}".`);
    const ownershipReference = requireString(entry.ownershipReference, "ownershipReference", itemPath);
    const expectedReference = `CF-AUTH-${id.slice("cf-author-".length)}`;
    if (ownershipReference !== expectedReference) {
      throw new Error(`${itemPath}: ownershipReference must be "${expectedReference}".`);
    }
    return {
      id,
      status,
      assignedAt: requireDate(entry.assignedAt, "assignedAt", itemPath),
      ownershipReference,
      number: Number(id.slice("cf-author-".length)),
    };
  });
  const ownerRecord = registryAuthors.find((author) => author.id === ownerAuthorId);
  if (!ownerRecord) throw new Error(`${registrySource.sourcePath}: ownerAuthorId "${ownerAuthorId}" is not registered.`);
  if (ownerRecord.number >= externalAuthorStart) {
    throw new Error(`${registrySource.sourcePath}: the owner author number must be below externalAuthorStart.`);
  }
  for (const author of registryAuthors) {
    if (author.id !== ownerAuthorId && author.number < externalAuthorStart) {
      throw new Error(`${registrySource.sourcePath}: external author "${author.id}" must start at ${externalAuthorStart}.`);
    }
  }
  if (nextAuthorNumber < externalAuthorStart) {
    throw new Error(`${registrySource.sourcePath}: nextAuthorNumber must be at least ${externalAuthorStart}.`);
  }
  const highestAuthorNumber = Math.max(...registryAuthors.map((author) => author.number));
  if (nextAuthorNumber <= highestAuthorNumber) {
    throw new Error(`${registrySource.sourcePath}: nextAuthorNumber must be greater than ${highestAuthorNumber}.`);
  }

  const profileRoot = path.join(authorRoot, "profiles");
  const profileIds = fs
    .readdirSync(profileRoot, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.ya?ml$/i.test(entry.name))
    .map((entry) => path.basename(entry.name, path.extname(entry.name)));
  for (const authorId of profileIds) {
    if (!registeredIds.has(authorId)) throw new Error(`content/blogs/authors/profiles/${authorId}.yml: profile is not registered.`);
  }
  for (const authorId of registeredIds) {
    if (!profileIds.includes(authorId)) throw new Error(`${registrySource.sourcePath}: registered author "${authorId}" has no profile.`);
  }

  const authors = new Map();
  for (const registeredAuthor of registryAuthors) {
    const authorId = registeredAuthor.id;
    assertSlug(authorId, `content/blogs/authors/profiles/${authorId}.yml`);
    const authorSource = readYamlFile(path.join(profileRoot, `${authorId}.yml`));
    const authorData = authorSource.value;
    for (const field of Object.keys(authorData)) {
      if (field.toLowerCase().includes("email")) {
        throw new Error(`${authorSource.sourcePath}: private email fields are not allowed in public author profiles.`);
      }
    }
    const id = requireString(authorData.id, "id", authorSource.sourcePath);
    assertSlug(id, authorSource.sourcePath);
    if (authorId !== id) {
      throw new Error(`${authorSource.sourcePath}: filename must match author id "${id}".`);
    }
    if (authors.has(id)) throw new Error(`${authorSource.sourcePath}: author id "${id}" is duplicated.`);
    authors.set(id, {
      id,
      name: requireString(authorData.name, "name", authorSource.sourcePath),
      initials: requireString(authorData.initials, "initials", authorSource.sourcePath),
      role: requireString(authorData.role, "role", authorSource.sourcePath),
      bio: requireString(authorData.bio, "bio", authorSource.sourcePath),
      profileUrl: requireString(authorData.profileUrl, "profileUrl", authorSource.sourcePath),
      status: registeredAuthor.status,
      assignedAt: registeredAuthor.assignedAt,
      ownershipReference: registeredAuthor.ownershipReference,
    });
  }
  if (authors.size === 0) throw new Error("content/blogs/authors: at least one author is required.");

  const posts = [];
  const postSlugs = new Set();
  const postRoot = path.join(blogContentRoot, "posts");
  const postAuthorIds = listDirectories(postRoot);
  for (const authorId of postAuthorIds) {
    if (!registeredIds.has(authorId)) throw new Error(`content/blogs/posts/${authorId}: post owner is not registered.`);
  }
  for (const author of authors.values()) {
    const authorPostRoot = path.join(postRoot, author.id);
    for (const slug of listDirectories(authorPostRoot)) {
      const postPath = `content/blogs/posts/${author.id}/${slug}`;
      assertSlug(slug, postPath);
      if (postSlugs.has(slug)) throw new Error(`${postPath}: post slug "${slug}" is duplicated across authors.`);
      postSlugs.add(slug);

      const document = readMarkdown(`blogs/posts/${author.id}/${slug}/index.md`);
      if (Object.hasOwn(document.data, "author")) {
        throw new Error(`${document.sourcePath}: author must be derived from the parent author folder.`);
      }
      for (const field of Object.keys(document.data)) {
        if (field.toLowerCase().includes("email")) {
          throw new Error(`${document.sourcePath}: private email fields are not allowed in published post frontmatter.`);
        }
      }
      const draft = requireBoolean(document.data.draft, "draft", document.sourcePath);
      if (draft) continue;

      const postCategorySlugs = optionalStringArray(document.data.categories, "categories", document.sourcePath);
      if (postCategorySlugs.length === 0) throw new Error(`${document.sourcePath}: categories must not be empty.`);
      for (const categorySlug of postCategorySlugs) {
        if (!categorySlugs.has(categorySlug)) throw new Error(`${document.sourcePath}: category "${categorySlug}" does not exist.`);
      }

      const rendered = renderDocument(document, undefined, { contentShortcuts: true });
      const layout = requireString(document.data.layout, "layout", document.sourcePath);
      if (layout !== "standard") throw new Error(`${document.sourcePath}: unsupported layout "${layout}".`);
      const contentType = requireString(document.data.contentType, "contentType", document.sourcePath);
      if (contentType !== "article") throw new Error(`${document.sourcePath}: unsupported contentType "${contentType}".`);
      posts.push({
        slug,
        isExample: false,
        layout,
        contentType,
        title: requireString(document.data.title, "title", document.sourcePath),
        subtitle: requireString(document.data.subtitle, "subtitle", document.sourcePath),
        breadcrumb: requireString(document.data.breadcrumb, "breadcrumb", document.sourcePath),
        eyebrow: requireString(document.data.eyebrow, "eyebrow", document.sourcePath),
        author,
        categories: postCategorySlugs,
        categoryRecords: postCategorySlugs.map((categorySlug) => categories.find((category) => category.slug === categorySlug)),
        published: requireDate(document.data.published, "published", document.sourcePath),
        updated: requireDate(document.data.updated, "updated", document.sourcePath),
        coverImage: requireBlogCover(document.data.coverImage, "coverImage", document.sourcePath),
        featured: requireBoolean(document.data.featured, "featured", document.sourcePath),
        tags: optionalStringArray(document.data.tags, "tags", document.sourcePath),
        html: rendered.html
          .replace("<p>", '<p class="lead">')
          .replaceAll('src="./content/', 'src="../../content/'),
        headings: rendered.headings,
        readingTime: rendered.readingTime,
      });
    }
  }
  posts.sort((left, right) => right.published.localeCompare(left.published));
  if (posts.length === 0) throw new Error("content/blogs/posts: at least one published author post is required.");

  const featured = posts.find((post) => post.slug === publication.featuredPost);
  if (!featured) throw new Error(`${publicationSource.sourcePath}: featuredPost "${publication.featuredPost}" is not published.`);
  if (!featured.featured) throw new Error(`${publicationSource.sourcePath}: featuredPost "${publication.featuredPost}" must set featured: true.`);
  const featuredPosts = posts.filter((post) => post.featured);
  if (featuredPosts.length === 0) throw new Error("content/blogs/posts: at least one post must set featured: true.");

  const exampleDocument = readMarkdown("blogs/ARTICLE_EXAMPLE.md");
  const exampleLayout = requireString(exampleDocument.data.layout, "layout", exampleDocument.sourcePath);
  const exampleContentType = requireString(exampleDocument.data.contentType, "contentType", exampleDocument.sourcePath);
  if (exampleLayout !== "standard" || exampleContentType !== "article") {
    throw new Error(`${exampleDocument.sourcePath}: contributor example must use the standard article layout.`);
  }
  const renderedExample = renderDocument(exampleDocument, undefined, { contentShortcuts: true });
  const rulesDocument = readMarkdown("blogs/CONTENT_RULES.md");
  const renderedRules = renderDocument(rulesDocument);
  const articleExample = {
    slug: "article-template",
    layout: exampleLayout,
    contentType: exampleContentType,
    title: requireString(exampleDocument.data.title, "title", exampleDocument.sourcePath),
    subtitle: requireString(exampleDocument.data.subtitle, "subtitle", exampleDocument.sourcePath),
    breadcrumb: requireString(exampleDocument.data.breadcrumb, "breadcrumb", exampleDocument.sourcePath),
    eyebrow: requireString(exampleDocument.data.eyebrow, "eyebrow", exampleDocument.sourcePath),
    author: {
      initials: requireString(exampleDocument.data.authorInitials, "authorInitials", exampleDocument.sourcePath),
      name: requireString(exampleDocument.data.authorName, "authorName", exampleDocument.sourcePath),
      role: requireString(exampleDocument.data.authorRole, "authorRole", exampleDocument.sourcePath),
      bio: requireString(exampleDocument.data.authorBio, "authorBio", exampleDocument.sourcePath),
      profileUrl: "../#contributors",
    },
    categoryRecords: [{
      title: requireString(exampleDocument.data.primaryCategory, "primaryCategory", exampleDocument.sourcePath),
    }],
    published: requireDate(exampleDocument.data.published, "published", exampleDocument.sourcePath),
    updated: requireDate(exampleDocument.data.published, "published", exampleDocument.sourcePath),
    coverImage: requireBlogCover(exampleDocument.data.coverImage, "coverImage", exampleDocument.sourcePath),
    html: `${renderedExample.html.replace("<p>", '<p class="lead">')}<section class="component-rulebook">${renderedRules.html}</section>`
      .replaceAll('src="./content/', 'src="../../content/'),
    headings: [...renderedExample.headings, ...renderedRules.headings],
    readingTime: renderedExample.readingTime + renderedRules.readingTime,
    sourceLabel: "Example structure",
    isExample: true,
  };

  return { publication, categories, authors, posts, featured, featuredPosts, ads, articleExample };
}

function renderBlogTemplate(templateName, tokens) {
  const templatePath = path.join(blogTemplateRoot, templateName);
  if (!fs.existsSync(templatePath)) throw new Error(`${sourceLabel(templatePath)}: required blog template is missing.`);
  let html = fs.readFileSync(templatePath, "utf8");
  assertNoMergeConflictMarkers(html, sourceLabel(templatePath));
  for (const [name, value] of Object.entries(tokens)) {
    html = html.replaceAll(`{{${name}}}`, String(value));
  }
  const unresolved = html.match(/\{\{[A-Z0-9_]+\}\}/g);
  if (unresolved) throw new Error(`${sourceLabel(templatePath)}: unresolved template tokens: ${[...new Set(unresolved)].join(", ")}.`);
  return html;
}

function writeBlogPage(outputParts, html) {
  assertNoMergeConflictMarkers(html, `Generated blog page ${outputParts.join("/")}`);
  for (const previewPath of ["../site/", "blogs-preview.html", "blog-article-preview.html"]) {
    if (html.includes(previewPath)) throw new Error(`Generated blog page contains unresolved template path "${previewPath}".`);
  }
  const outputPath = path.join(publicBlogRoot, ...outputParts);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html);
}

function generateBlogSite(blog) {
  fs.rmSync(publicBlogRoot, { recursive: true, force: true });
  const { publication, categories, posts, featured, featuredPosts, ads, articleExample } = blog;
  const featuredCategory = featured.categoryRecords[0];
  const categoryCounts = new Map(categories.map((category) => [
    category.slug,
    posts.filter((post) => post.categories.includes(category.slug)).length,
  ]));
  const topicLinks = [
    `<a href="#latest" aria-current="true"><span>All stories</span><strong>${String(posts.length).padStart(2, "0")}</strong></a>`,
    ...categories.map((category) => {
      const count = categoryCounts.get(category.slug) ?? 0;
      if (category.status === "planned" && count === 0) {
        return `<span class="topic-coming-soon"><span>${escapeHtml(category.title)}</span><strong>Coming soon</strong></span>`;
      }
      return `<a href="#latest"><span>${escapeHtml(category.title)}</span><strong>${String(count).padStart(2, "0")}</strong></a>`;
    }),
  ].join("");
  const categoryOptions = categories
    .map((category) => `<option value="${escapeHtml(category.slug)}">${escapeHtml(category.title)}</option>`)
    .join("");
  const storyCards = posts
    .map((post) => {
      const category = post.categoryRecords[0];
      const route = `./${post.slug}/`;
      const cover = `.${post.coverImage}`;
      return `<article class="story-card" data-category="${escapeHtml(category.slug)}"><a class="story-card__image" href="${route}"><img src="${cover}" alt="${escapeHtml(post.title)} cover" loading="lazy" /></a><div class="story-card__body"><div class="story-meta"><span class="category">${escapeHtml(category.title)}</span><span>/</span><time datetime="${post.published}">${formatBlogDate(post.published)}</time><span>/</span><span>${escapeHtml(post.author.name)}</span></div><h3><a href="${route}">${escapeHtml(post.title)}</a></h3><p>${escapeHtml(post.subtitle)}</p><a class="text-link" href="${route}">Read article</a></div></article>`;
    })
    .join("");
  const featuredDeckCards = featuredPosts
    .map((post, index) => {
      const category = post.categoryRecords[0];
      const route = `./${post.slug}/`;
      const cover = `.${post.coverImage}`;
      return `<article class="feature-card" data-feature-card data-position="${index === 0 ? "active" : "inactive"}" aria-hidden="${index === 0 ? "false" : "true"}"><a class="feature-image" href="${route}" aria-label="Read ${escapeHtml(post.title)}"><img src="${cover}" alt="${escapeHtml(post.title)} cover" /></a><div class="feature-body"><div class="story-meta"><span class="category">${escapeHtml(category.title)}</span><span>/</span><time datetime="${post.published}">${formatBlogDate(post.published)}</time><span>/</span><span>By ${escapeHtml(post.author.name)}</span></div><h2>${escapeHtml(post.title)}</h2><p>${escapeHtml(post.subtitle)}</p><a class="text-link" href="${route}">Read the feature</a></div></article>`;
    })
    .join("");
  const adSlots = ads.slots
    .map((slot) => `<div class="ad-slot${slot.variant === "short" ? " ad-slot--short" : ""}" data-ad-slot="${escapeHtml(slot.id)}" aria-label="${escapeHtml(slot.title)} placeholder"><strong>${escapeHtml(slot.title)}</strong><span>${escapeHtml(slot.size)}</span></div>`)
    .join("");
  const sitemapUrl = `${publicSiteUrl}/sitemap.xml`;
  const blogCanonicalUrl = `${publicSiteUrl}/codefox-blogs/`;
  const absoluteCoverUrl = (post) => `${publicSiteUrl}/${post.coverImage.slice(2)}`;
  const blogStructuredData = stringifyStructuredData({
    "@context": "https://schema.org",
    "@type": "Blog",
    name: publication.title,
    description: publication.metaDescription,
    url: blogCanonicalUrl,
    inLanguage: "en",
    publisher: {
      "@type": "Person",
      name: featured.author.name,
      url: featured.author.profileUrl,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.subtitle,
      url: `${blogCanonicalUrl}${post.slug}/`,
      datePublished: post.published,
      dateModified: post.updated,
      author: {
        "@type": "Person",
        name: post.author.name,
      },
    })),
  });

  let homeHtml = renderBlogTemplate("home.html", {
    BLOG_META_DESCRIPTION: escapeHtml(publication.metaDescription),
    BLOG_PAGE_TITLE: escapeHtml(publication.pageTitle),
    BLOG_TITLE: escapeHtml(publication.title),
    BLOG_BRAND_NAME: escapeHtml(publication.brandName),
    BLOG_BRAND_SUFFIX: escapeHtml(publication.brandSuffix),
    BLOG_EYEBROW: escapeHtml(publication.eyebrow),
    BLOG_HEADLINE: escapeHtml(publication.headline),
    BLOG_HEADLINE_ACCENT: escapeHtml(publication.headlineAccent),
    BLOG_SUMMARY: escapeHtml(publication.summary),
    BLOG_POST_COUNT_PADDED: String(posts.length).padStart(2, "0"),
    BLOG_POST_COUNT_LABEL: `${posts.length} published ${posts.length === 1 ? "story" : "stories"}`,
    BLOG_STORY_CARDS: storyCards,
    BLOG_FEATURED_CARDS: featuredDeckCards,
    AUTHOR_INTEREST_STATUS: publication.authorInterestOpen ? "Open" : "Closed",
    BLOG_TOPIC_LINKS: topicLinks,
    BLOG_CATEGORY_OPTIONS: categoryOptions,
    OWNER_EMAIL: escapeHtml(publication.ownerEmail),
    BLOG_CANONICAL_URL: blogCanonicalUrl,
    BLOG_OG_IMAGE: absoluteCoverUrl(featured),
    BLOG_STRUCTURED_DATA: blogStructuredData,
    SITEMAP_URL: sitemapUrl,
    FEATURED_ROUTE: `./${featured.slug}/`,
    FEATURED_HOME_COVER: `.${featured.coverImage}`,
    FEATURED_TITLE: escapeHtml(featured.title),
    FEATURED_SUMMARY: escapeHtml(featured.subtitle),
    FEATURED_CATEGORY: escapeHtml(featuredCategory.title),
    FEATURED_PUBLISHED_ISO: featured.published,
    FEATURED_PUBLISHED_DISPLAY: formatBlogDate(featured.published),
    FEATURED_AUTHOR: escapeHtml(featured.author.name),
  });
  homeHtml = homeHtml
    .replaceAll('href="blogs-preview.html"', 'href="./"')
    .replaceAll('href="../site/index.html"', 'href="../"');
  writeBlogPage(["index.html"], homeHtml);

  for (const post of [...posts, articleExample]) {
    const primaryCategory = post.categoryRecords[0];
    const articleCanonicalUrl = `${blogCanonicalUrl}${post.slug}/`;
    const articleImageUrl = absoluteCoverUrl(post);
    const articleStructuredData = post.isExample
      ? stringifyStructuredData({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: post.title,
          description: post.subtitle,
          url: articleCanonicalUrl,
          isPartOf: {
            "@type": "Blog",
            name: publication.title,
            url: blogCanonicalUrl,
          },
        })
      : stringifyStructuredData({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: post.title,
              description: post.subtitle,
              image: [articleImageUrl],
              datePublished: post.published,
              dateModified: post.updated,
              mainEntityOfPage: articleCanonicalUrl,
              inLanguage: "en",
              author: {
                "@type": "Person",
                name: post.author.name,
                url: post.author.profileUrl,
              },
              publisher: {
                "@type": "Person",
                name: featured.author.name,
                url: featured.author.profileUrl,
              },
              isPartOf: {
                "@type": "Blog",
                name: publication.title,
                url: blogCanonicalUrl,
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: publication.title,
                  item: blogCanonicalUrl,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: post.title,
                  item: articleCanonicalUrl,
                },
              ],
            },
          ],
        });
    const toc = post.headings
      .filter((heading) => heading.level === 2)
      .map((heading) => `<li><a href="#${escapeHtml(heading.id)}">${escapeHtml(heading.text)}</a></li>`)
      .join("");
    let articleHtml = renderBlogTemplate("article.html", {
      BLOG_TITLE: escapeHtml(publication.title),
      BLOG_BRAND_NAME: escapeHtml(publication.brandName),
      BLOG_BRAND_SUFFIX: escapeHtml(publication.brandSuffix),
      ARTICLE_META_DESCRIPTION: escapeHtml(post.subtitle),
      ARTICLE_PAGE_TITLE: escapeHtml(`${post.title} | ${publication.title}`),
      ARTICLE_PRIMARY_CATEGORY: escapeHtml(primaryCategory.title),
      ARTICLE_BREADCRUMB: escapeHtml(post.breadcrumb),
      ARTICLE_CATEGORY_LABEL: escapeHtml(post.eyebrow),
      ARTICLE_TITLE: escapeHtml(post.title),
      ARTICLE_SUMMARY: escapeHtml(post.subtitle),
      ARTICLE_PUBLISHED_ISO: post.published,
      ARTICLE_PUBLISHED_DISPLAY: formatBlogDate(post.published),
      ARTICLE_READING_TIME: post.readingTime,
      ARTICLE_SOURCE_LABEL: escapeHtml(post.sourceLabel ?? "CodeFox original"),
      ARTICLE_ROBOTS: post.isExample ? "noindex, follow" : "index, follow, max-image-preview:large",
      ARTICLE_CANONICAL_URL: articleCanonicalUrl,
      ARTICLE_OG_TYPE: post.isExample ? "website" : "article",
      ARTICLE_OG_IMAGE: articleImageUrl,
      ARTICLE_UPDATED_ISO: post.updated,
      ARTICLE_STRUCTURED_DATA: articleStructuredData,
      SITEMAP_URL: sitemapUrl,
      ARTICLE_COVER: `../.${post.coverImage}`,
      ARTICLE_TOC: toc,
      ADS_HIDDEN_ATTRIBUTE: ads.enabled ? "" : " hidden",
      ADS_LABEL: escapeHtml(ads.label),
      ADS_SLOTS: adSlots,
      ADS_POLICY: escapeHtml(ads.policy),
      AUTHOR_INITIALS: escapeHtml(post.author.initials),
      AUTHOR_NAME: escapeHtml(post.author.name),
      AUTHOR_ROLE: escapeHtml(post.author.role),
      AUTHOR_BIO: escapeHtml(post.author.bio),
      AUTHOR_PROFILE_URL: escapeHtml(post.author.profileUrl),
    });
    articleHtml = articleHtml.replace(
      /<!-- BLOG_POST_CONTENT_START -->[\s\S]*?<!-- BLOG_POST_CONTENT_END -->/,
      `<!-- BLOG_POST_CONTENT_START -->\n${post.html}\n          <!-- BLOG_POST_CONTENT_END -->`,
    );
    articleHtml = articleHtml
      .replaceAll('href="blogs-preview.html#topics"', 'href="../#topics"')
      .replaceAll('href="blogs-preview.html#contributors"', 'href="../#contributors"')
      .replaceAll('href="blogs-preview.html"', 'href="../"')
      .replaceAll('href="../site/index.html"', 'href="../../"');
    writeBlogPage([post.slug, "index.html"], articleHtml);
  }
}

function generateSeoFiles(blog) {
  const latestPostDate = blog.posts
    .map((post) => post.updated)
    .sort()
    .at(-1);
  const urls = [
    { loc: `${publicSiteUrl}/` },
    { loc: `${publicSiteUrl}/codefox-blogs/`, lastmod: latestPostDate },
    ...blog.posts.map((post) => ({
      loc: `${publicSiteUrl}/codefox-blogs/${post.slug}/`,
      lastmod: post.updated,
    })),
  ];
  for (const entry of urls) {
    if (!entry.loc.startsWith(`${publicSiteUrl}/`) || entry.loc.includes("#") || entry.loc.includes("?")) {
      throw new Error(`Invalid canonical sitemap URL "${entry.loc}".`);
    }
  }
  const urlEntries = urls
    .map((entry) => [
      "  <url>",
      `    <loc>${escapeXml(entry.loc)}</loc>`,
      ...(entry.lastmod ? [`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`] : []),
      "  </url>",
    ].join("\n"))
    .join("\n");
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlEntries,
    "</urlset>",
    "",
  ].join("\n");
  fs.writeFileSync(path.join(projectRoot, "public", "sitemap.xml"), sitemap);
}

function publishChapterLab(chapterPath, slug, files) {
  const chapter = readMarkdown(chapterPath);
  const tokens = new MarkdownIt().parse(chapter.body, {});
  const output = path.join(publicContentRoot, "labs", slug);
  fs.mkdirSync(output, { recursive: true });

  for (const [file, ...fences] of files) {
    const source = fences.map((info) => {
      const blocks = tokens.filter((token) => token.type === "fence" && token.info === info);
      if (blocks.length !== 1 || !blocks[0].content.trim()) {
        throw new Error(`${chapter.sourcePath}: expected one code block with info "${info}" for ${file}.`);
      }
      return blocks[0].content;
    }).join("\n");
    const destination = path.join(output, file);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, source);
  }
  return output;
}

function publishResolveRequestLab() {
  const output = publishChapterLab(
    "learning/dynamics-365-crm/chapters/20-custom-apis-and-business-operations.md",
    "resolve-request",
    ["ResolutionInput.cs", "ResolveRequest.cs", "ResolveRequestCall.cs"].map((file) => [file, `csharp ${file}`]),
  );
  for (const file of ["ResolveRequestLab.csproj", "Program.cs"]) {
    fs.copyFileSync(path.join(projectRoot, "labs", "resolve-request", file), path.join(output, file));
  }
}

export function generateContent() {
  fs.rmSync(generatedRoot, { recursive: true, force: true });
  fs.rmSync(publicContentRoot, { recursive: true, force: true });
  fs.mkdirSync(generatedRoot, { recursive: true });
  fs.mkdirSync(recordsRoot, { recursive: true });
  const blog = buildBlogContent();
  generateBlogSite(blog);
  generateSeoFiles(blog);

  const homeSource = readPage("home.md");
  const aboutSource = readPage("about.md");
  const topics = buildTopics();
  const topicSlugs = new Set(topics.map((topic) => topic.slug));
  const articles = buildArticles(topicSlugs);
  const linkedinArticles = buildLinkedInArticles();
  const guides = buildGuides();
  publishCapstoneLab();
  publishResolveRequestLab();
  publishChapterLab(
    "learning/dynamics-365-crm/chapters/21-dataverse-apis-and-external-integration.md",
    "dataverse-integration",
    [
      ["integration.cjs", "javascript integration.cjs part-1", "javascript integration.cjs part-2"],
      ["integration.test.cjs", "javascript integration.test.cjs"],
    ],
  );
  publishChapterLab(
    "learning/dynamics-365-crm/chapters/22-pcf-components.md",
    "request-stage-card",
    [
      ["ControlManifest.Input.xml", "xml ControlManifest.Input.xml"],
      ["index.ts", "typescript index.ts"],
      ["StageState.ts", "typescript StageState.ts"],
      ["css/RequestStageCard.css", "css RequestStageCard.css"],
      ["strings/RequestStageCard.1033.resx", "xml RequestStageCard.1033.resx"],
      ["tests/stage-state.test.cjs", "javascript stage-state.test.cjs"],
    ],
  );
  const toolLibrary = buildTools(new Set(articles.map((article) => article.slug)));
  validateHome(
    homeSource.data,
    new Set(articles.map((article) => article.slug)),
    topicSlugs,
    new Set(guides.map((guide) => guide.slug)),
    toolLibrary.toolKeys,
    homeSource.sourcePath,
  );

  writeIndex({
    generatedAt: new Date().toISOString(),
    home: { ...homeSource.page, ...homeSource.data },
    about: aboutSource.page,
    topics: topics.map((topic) => ({
      ...topic,
      articleCount: articles.filter((article) => article.topic === topic.slug).length,
    })),
    articles,
    linkedinArticles,
    guides,
    toolLibrary: toolLibrary.library,
    toolCategories: toolLibrary.categories,
  });
  const toolCount = toolLibrary.categories.reduce((total, category) => total + category.toolCount, 0);
  console.log(`Generated ${articles.length} fieldnotes, ${linkedinArticles.length} LinkedIn articles, ${guides.length} guides, ${toolCount} tools, and ${blog.posts.length + 2} static blog pages.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  generateContent();
}