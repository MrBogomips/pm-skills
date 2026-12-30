#!/usr/bin/env node
// Translations of the generated pages. Each one is a committed file, site/i18n/<lang>/<page id>.md,
// that records the repository file it comes from and the hash of the English text it was translated
// from (the page's description and body, as scripts/prepare.mjs writes them). prepare.mjs writes the
// translated page only while that hash matches: when the README changes, the page falls back to the
// English one (Starlight's notice and noindex) and the build warns, without failing; so does a
// malformed translation.
//
//   node scripts/i18n.mjs status [--strict]   lists missing, stale, invalid and orphan translations (--strict: exit 1 on any)
//   node scripts/i18n.mjs export <dir>        writes the English text of each missing or stale page to translate
//   node scripts/i18n.mjs import <dir>        writes the translations of <dir> to site/i18n, with their hashes
//
// An exported file holds the description as its first paragraph, then the body; its `.json` sidecar
// keeps the page id, the source, the hash and the title. Import reads the translated file under the
// same name in <dir>/out and refuses one whose description or title the gates would reject: the
// description is never shortened by cutting it, which could break an enumeration.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { fencedRuns, mapOutsideCodeSpans } from "../src/lib/markdown.mjs";

const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export const LANGS = Object.freeze(["it"]);
const BASE = "/pm-skills/";
/** The site name the harness appends to every title: `<title> · pm-skills`. */
const TITLE_SUFFIX = " · pm-skills";
export const TITLE_LENGTH = Object.freeze({ min: 30, max: 60 });
export const DESCRIPTION_LENGTH = Object.freeze({ min: 70, max: 160 });

/** Titles of the translated pages that are not of a skill, chosen here rather than by the translator. */
const PAGE_TITLES = Object.freeze({
  it: {
    start: "Installazione e primi passi",
    "skills/index": "Tutte le skill, per dominio",
    "guide/overview": "pm-skills in breve",
    "guide/registers": "Registri e custodi",
    "guide/relations": "Registri e skill, chi lavora con chi",
    "guide/principles": "I principi del plugin",
    "guide/folders": "Le cartelle del progetto",
    "guide/a-week": "Una settimana con Acme Portal",
    "guide/running-project": "Progetto già in corso",
    "guide/meetings": "Le riunioni, dalla scheda al verbale",
    "guide/inbox": "L'inbox e lo smistamento",
    "guide/actions": "Azioni e backlog del PM",
  },
});
export const TITLES = Object.freeze({
  it: (id) => {
    const title = PAGE_TITLES.it[id] ?? (id.startsWith("skills/") ? `Guida alla skill ${id.replace(/^skills\//, "")}` : undefined);
    if (!title) throw new Error(`${id}: no Italian title in scripts/i18n.mjs`);
    return title;
  },
});

/** The hash of the English text a translation is made from: the page's description and body. */
export function hashOf({ description, body }) {
  return createHash("sha256").update(`${description}\n\n${body.trim()}\n`).digest("hex").slice(0, 16);
}

export const translationPath = (lang, id) => join(site, "i18n", lang, `${id}.md`);

/** Front matter values: JSON strings (as this script writes them) or plain scalars. */
function frontValue(raw, key, where) {
  const v = raw.trim();
  if (!v.startsWith('"')) return v;
  try {
    return JSON.parse(v);
  } catch {
    throw new Error(`${where}: ${key}: not a valid quoted string`);
  }
}

/** A translation file: its front matter fields (source, sourceHash, title, description) and body. */
export function parseTranslation(text, where) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text.replace(/\r\n/g, "\n"));
  if (!m) throw new Error(`${where}: no front matter`);
  const fields = {};
  for (const line of m[1].split("\n")) {
    const kv = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line);
    if (kv) fields[kv[1]] = frontValue(kv[2], kv[1], where);
  }
  for (const key of ["source", "sourceHash", "title", "description"]) {
    if (!fields[key]) throw new Error(`${where}: no ${key} in the front matter`);
  }
  const problems = metadataProblems(fields);
  if (problems.length) throw new Error(`${where}: ${problems.join("; ")}`);
  return { fields, body: text.replace(/\r\n/g, "\n").slice(m[0].length).trim() };
}

/** What the harness's gates would reject in a title or a description. */
export function metadataProblems({ title, description }) {
  const problems = [];
  const full = `${title}${TITLE_SUFFIX}`.length;
  if (full < TITLE_LENGTH.min || full > TITLE_LENGTH.max) {
    problems.push(`title "${title}" makes a full title of ${full} characters, not ${TITLE_LENGTH.min}-${TITLE_LENGTH.max}`);
  }
  if (description.length < DESCRIPTION_LENGTH.min || description.length > DESCRIPTION_LENGTH.max) {
    problems.push(`description of ${description.length} characters, not ${DESCRIPTION_LENGTH.min}-${DESCRIPTION_LENGTH.max}`);
  }
  return problems;
}

/**
 * A translated description as the page uses it: one line, ending with a full stop. It is never
 * shortened here: cutting at a comma can break an enumeration, so a description the gates would reject
 * is refused at import and condensed by whoever translates it.
 */
export function fitDescription(text) {
  return `${text.trim().replace(/\s+/g, " ").replace(/\.$/, "")}.`;
}

export function renderTranslation({ source, sourceHash, title, description, body }) {
  const front = { source, sourceHash, title, description };
  const lines = Object.entries(front).map(([k, v]) => `${k}: ${JSON.stringify(v)}`);
  return `---\n${lines.join("\n")}\n---\n\n${body.trim()}\n`;
}

/** The components a page shows, in their order. */
const markers = (body) => (body.match(/<!-- site: [^\n]*?-->/g) ?? []).join("\n");

/**
 * Where a page's translation stands: `fresh` (its hash matches the English text), `stale` (it was made
 * from another version), `missing`, or `invalid` (malformed, of another source, or with metadata the
 * gates reject: `problem` says why). Only a fresh translation is published; the others fall back.
 */
export function translationState(page, text, where) {
  if (text === undefined) return { state: "missing" };
  let translation;
  try {
    translation = parseTranslation(text, where);
  } catch (err) {
    return { state: "invalid", problem: err.message };
  }
  if (translation.fields.source !== page.source) {
    return { state: "invalid", problem: `${where}: source ${translation.fields.source}, but the page comes from ${page.source}` };
  }
  if (!translation.body) return { state: "invalid", problem: `${where}: empty body` };
  const fresh = translation.fields.sourceHash === hashOf(page);
  if (fresh && markers(translation.body) !== markers(page.body)) {
    return { state: "invalid", problem: `${where}: its "<!-- site: ... -->" lines are not those of ${page.source}` };
  }
  return { state: fresh ? "fresh" : "stale", translation };
}

/** Links to the site's pages, outside code fences and code spans, sent to the same page in `lang`. */
export function localizeLinks(markdown, lang) {
  const re = new RegExp(`\\]\\(${BASE.replace(/\//g, "\\/")}(?!${LANGS.join("|")}\\/)`, "g");
  const outside = (text) => text.replace(re, `](${BASE}${lang}/`);
  return fencedRuns(markdown)
    .map((run) => (run.code ? run.text : mapOutsideCodeSpans(run.text, outside)))
    .join("\n");
}

const readIfExists = (path) => (existsSync(path) ? readFileSync(path, "utf8") : undefined);

/** The state of every page's translation in every language: `[{ lang, page, state, translation? }]`. */
export function statusOf(pages, read = readIfExists) {
  return LANGS.flatMap((lang) =>
    pages.map((page) => {
      const path = translationPath(lang, page.id);
      return { lang, page, path, ...translationState(page, read(path), `i18n/${lang}/${page.id}.md`) };
    }),
  );
}

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
}

/** Translation files that no page comes from any more (a skill renamed or removed): `i18n/<lang>/<id>.md`. */
export function orphansOf(pages, list = walk) {
  const ids = new Set(pages.map((p) => p.id));
  return LANGS.flatMap((lang) => {
    const root = join(site, "i18n", lang);
    return list(root)
      .map((f) => relative(root, f).replace(/\\/g, "/"))
      .filter((f) => f.endsWith(".md") && !ids.has(f.replace(/\.md$/, "")))
      .map((f) => `i18n/${lang}/${f}`);
  });
}

const fileName = (id) => id.replace(/\//g, "__");

function exportPages(pages, dir) {
  mkdirSync(dir, { recursive: true });
  const todo = statusOf(pages).filter((s) => s.state !== "fresh");
  for (const { lang, page } of todo) {
    const name = `${lang}.${fileName(page.id)}`;
    writeFileSync(join(dir, `${name}.md`), `${page.description}\n\n${page.body.trim()}\n`);
    const meta = { lang, id: page.id, source: page.source, sourceHash: hashOf(page), title: TITLES[lang](page.id) };
    writeFileSync(join(dir, `${name}.json`), `${JSON.stringify(meta, null, 2)}\n`);
  }
  console.log(`i18n: ${todo.length} page(s) exported to ${dir}`);
}

function importPages(dir) {
  const metas = readdirSync(dir).filter((f) => f.endsWith(".json"));
  let written = 0;
  const problems = [];
  const skipped = [];
  for (const m of metas) {
    let meta;
    try {
      meta = JSON.parse(readFileSync(join(dir, m), "utf8"));
    } catch (err) {
      problems.push(`${m}: ${err.message}`);
      continue;
    }
    const translated = join(dir, "out", m.replace(/\.json$/, ".md"));
    if (!existsSync(translated)) {
      skipped.push(`${meta.lang}/${meta.id}`);
      continue;
    }
    const text = readFileSync(translated, "utf8").replace(/\r\n/g, "\n").trim();
    const [description, ...rest] = text.split(/\n\n/);
    const fields = { source: meta.source, sourceHash: meta.sourceHash, title: meta.title, description: fitDescription(description), body: rest.join("\n\n").trim() };
    const bad = metadataProblems(fields);
    if (!fields.body) bad.push("no body after the description");
    if (bad.length) {
      problems.push(`${meta.lang}/${meta.id}: ${bad.join("; ")}`);
      continue;
    }
    const path = translationPath(meta.lang, meta.id);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, renderTranslation(fields));
    written++;
  }
  for (const p of problems) console.error(`i18n: ${p}`);
  if (skipped.length) console.warn(`i18n: no translation in ${join(dir, "out")} for ${skipped.join(", ")}`);
  console.log(`i18n: ${written} translation(s) written`);
  if (problems.length) process.exit(1);
}

async function main([command, arg, ...rest]) {
  const { generatedPages } = await import("./prepare.mjs");
  if (command === "status") {
    const pages = generatedPages();
    const status = statusOf(pages);
    const open = status.filter((s) => s.state !== "fresh");
    for (const s of open) console.log(`${s.state.padEnd(7)} ${s.lang}/${s.page.id}  (from ${s.page.source})${s.problem ? `: ${s.problem}` : ""}`);
    const orphans = orphansOf(pages);
    for (const o of orphans) console.log(`orphan  ${o}: no page comes from it any more`);
    console.log(`i18n: ${status.length - open.length} of ${status.length} translations fresh`);
    if ((open.length || orphans.length) && [arg, ...rest].includes("--strict")) process.exit(1);
  } else if (command === "export" && arg) {
    exportPages(generatedPages(), resolve(arg));
  } else if (command === "import" && arg) {
    importPages(resolve(arg));
  } else {
    console.error("usage: i18n.mjs status [--strict] | export <dir> | import <dir>");
    process.exit(2);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((err) => {
    console.error(`i18n: ${err.message}`);
    process.exit(1);
  });
}
