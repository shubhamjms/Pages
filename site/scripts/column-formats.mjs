function wrap(value, limit, maxLines, field, sourcePath) {
  const lines = [];
  for (const paragraph of value.split(/\r?\n/)) {
    let line = "";
    for (const word of paragraph.trim().split(/\s+/)) {
      if (word.length > limit) throw new Error(`${sourcePath}: ${field} contains a word longer than ${limit} characters.`);
      if (line && line.length + word.length + 1 > limit) {
        lines.push(line);
        line = word;
      } else {
        line = line ? `${line} ${word}` : word;
      }
    }
    lines.push(line);
  }
  if (lines.length > maxLines || lines.some(line => !line)) {
    throw new Error(`${sourcePath}: ${field} must fit in ${maxLines} non-empty lines.`);
  }
  return lines;
}

const controlSymbols = {
  picker: '<path d="M985 28l6 6 6-6" fill="none" stroke="#286484" stroke-width="2.5" stroke-linecap="round"/>',
  toggle: '<rect x="956" y="21" width="38" height="22" rx="11" fill="#286484"/><circle cx="982" cy="32" r="8" fill="#fff"/>',
  "rich-text": '<text x="932" y="39" font-size="17" font-weight="700" fill="#286484">B<tspan x="952" font-style="italic">I</tspan></text><path d="M975 25h18m-18 7h18m-18 7h18" stroke="#286484" stroke-width="1.7"/>',
  file: '<path d="M968 20h15l8 8v17h-23z M982 20v9h9 M974 35h11m-11 5h11" fill="none" stroke="#286484" stroke-width="1.7"/>',
  image: '<rect x="963" y="20" width="32" height="24" rx="3" fill="none" stroke="#286484" stroke-width="1.7"/><path d="M965 41l9-10 5 5 6-8 8 13" fill="none" stroke="#286484" stroke-width="1.7"/><circle cx="975" cy="26" r="2" fill="#286484"/>',
};

export function renderColumnFormats(data, sourcePath, { requireString, escapeXml }) {
  if (!Array.isArray(data?.examples) || !data.examples.length || data.examples.length > 10) {
    throw new Error(`${sourcePath}: column-formats requires one to ten examples per image.`);
  }
  const title = requireString(data.title, "column-formats.title", sourcePath);
  if (title.length > 46) throw new Error(`${sourcePath}: column-formats.title must be at most 46 characters.`);
  const names = new Set();
  const examples = data.examples.map((row, i) => {
    const prefix = `column-formats.examples[${i}]`;
    const name = requireString(row?.name, `${prefix}.name`, sourcePath);
    if (names.has(name)) throw new Error(`${sourcePath}: duplicate column format "${name}".`);
    names.add(name);
    const setting = requireString(row.setting, `${prefix}.setting`, sourcePath);
    const value = requireString(row.value, `${prefix}.value`, sourcePath);
    const note = requireString(row.note, `${prefix}.note`, sourcePath);
    const kind = row.kind === undefined ? "input" : row.kind;
    if (!["input", "link", "result"].includes(kind) && !Object.hasOwn(controlSymbols, kind)) {
      throw new Error(`${sourcePath}: ${prefix}.kind is not a supported example control.`);
    }
    return {
      name, setting, value, note, kind,
      nameLines: wrap(name, 29, 2, `${prefix}.name`, sourcePath),
      settingLines: wrap(setting, 35, 2, `${prefix}.setting`, sourcePath),
      valueLines: wrap(value, Object.hasOwn(controlSymbols, kind) ? 35 : 39, 2, `${prefix}.value`, sourcePath),
      noteLines: wrap(note, 47, 2, `${prefix}.note`, sourcePath),
    };
  });
  const width = 1050;
  const height = 145 + examples.length * 116;
  const lines = (values, x, y, interval, style) => (
    `<text ${style}>${values.map((text, i) => `<tspan x="${x}" y="${y + i * interval}">${escapeXml(text)}</tspan>`).join("")}</text>`
  );
  const description = examples.map(({ name, setting, value, note }) => `${name}. ${setting}. Example: ${value}. ${note}`).join(" ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title description">
  <title id="title">${escapeXml(title)}</title>
  <desc id="description">${escapeXml(description)}</desc>
  <defs><path id="arrow" d="M0 0h36m-8-7 8 7-8 7" fill="none" stroke="#286484" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></defs>
  <rect width="${width}" height="${height}" rx="14" fill="#eff5f8"/>
  <g font-family="Arial, sans-serif">
    <text x="24" y="46" font-size="29" font-weight="700" fill="#163a50">${escapeXml(title)}</text>
    <text x="24" y="76" font-size="17" fill="#274553">Course illustration &#183; not a Power Apps screenshot</text>
    <text x="24" y="116" font-size="18" font-weight="700" fill="#163a50">TYPE, FORMAT OR BEHAVIOR</text>
    <text x="494" y="116" font-size="18" font-weight="700" fill="#163a50">EXAMPLE VALUE OR DISPLAY</text>
    ${examples.map((row, i) => {
      const { nameLines, settingLines, valueLines, noteLines, kind } = row;
      return `<g transform="translate(0 ${134 + i * 116})">
        <rect x="24" width="408" height="104" rx="8" fill="#fff" stroke="#9ebac9"/>
        ${lines(nameLines, 44, 27, 24, 'font-size="22" font-weight="700" fill="#163a50"')}
        ${lines(settingLines, 44, 26 + nameLines.length * 24, 21, 'font-size="18" fill="#274553"')}
        <use href="#arrow" x="445" y="52"/>
        <rect x="494" width="532" height="104" rx="8" fill="#fff" stroke="#9ebac9"/>
        <rect x="510" y="10" width="500" height="44" rx="5" fill="${kind === "result" ? "#eff5f8" : "#f8fbfc"}" stroke="#9ebac9"/>
        ${lines(valueLines, 525, valueLines.length === 1 ? 39 : 28, 19, `font-size="20" font-weight="700" fill="#174d71"${kind === "link" ? ' text-decoration="underline"' : ""}`)}
        ${Object.hasOwn(controlSymbols, kind) ? controlSymbols[kind] : ""}
        ${lines(noteLines, 512, 76, 20, 'font-size="17" fill="#274553"')}
      </g>`;
    }).join("\n    ")}
  </g>
</svg>\n`;
  return { svg, title, examples, width, height };
}
