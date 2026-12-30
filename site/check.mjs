#!/usr/bin/env node
// Checks the site's sources with Node alone, before installing the site: the harness gates (build,
// browser, previews) run after the build in the Pages workflow. Fails (exit 1) on: AI attribution or
// AI-service links in a source; a hand-written page that exists in one language only; a link between
// pages that leaves the page's language (an Italian page links an English-only page at its Italian
// fallback URL, /pm-skills/it/<page>/); a link to a page that does not exist; a link to an anchor the target page does not declare. Prints one line per problem.
// The pages written by scripts/prepare.mjs have an Italian copy only while their translation in i18n/
// is fresh, and are shown to Italian readers as untranslated pages otherwise; run the script first so
// links to them can be checked.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** AI attribution and AI-service links: never in the site, the commits or the pull request. */
export const FORBIDDEN = [
  /claude\.ai\/(code|chat|artifact)/i, /anthropic\.com/i, /co-authored-by/i, /generated (with|by) (claude|ai|chatgpt|codex|gemini)/i,
  /claude-session/i, /🤖/u,
];

const BASE = "/pm-skills/";

/** Pages written by scripts/prepare.mjs: the Italian copy, when there is one, comes from i18n/. */
export function isGenerated(id) {
  return id === "start" || id.startsWith("skills/") || id.startsWith("guide/");
}

/** Pages that need no hand-written Italian twin: the generated pages and the 404 page. */
export function isEnglishOnly(id) {
  return id === "404" || isGenerated(id);
}

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

/** The pages of one language: page id (path without extension, `index` for a folder's index) → text. */
export function pagesOf(docs, lang) {
  const dir = lang === "en" ? docs : join(docs, lang);
  const files = walk(dir).filter((f) => /\.mdx?$/.test(f));
  const pages = new Map();
  for (const f of files) {
    const id = relative(dir, f).replace(/\\/g, "/").replace(/\.mdx?$/, "");
    if (lang === "en" && id.startsWith("it/")) continue;
    pages.set(id, readFileSync(f, "utf8"));
  }
  return pages;
}

const anchorsOf = (text) => new Set([...text.matchAll(/<a id="([^"]+)"\s*\/?>/g)].map((m) => m[1]));

/** Links to the site's own pages in a page's text: { lang, page, anchor }. */
export function siteLinks(text) {
  const links = [];
  const re = new RegExp(`(?<=[("'\\s])${BASE.replace(/\//g, "\\/")}(it\\/)?((?:[a-z0-9-]+\\/)*)(#[a-z0-9-]+)?(?=[)"'\\s])`, "g");
  for (const m of text.matchAll(re)) {
    const path = m[2].replace(/\/$/, "");
    links.push({ lang: m[1] ? "it" : "en", page: path || "index", anchor: m[3]?.slice(1) });
  }
  return links;
}

/** A page id as the site serves it: `skills` is the folder index `skills/index`. */
function resolvePage(pages, id) {
  if (pages.has(id)) return { id, text: pages.get(id) };
  if (pages.has(`${id}/index`)) return { id: `${id}/index`, text: pages.get(`${id}/index`) };
  return null;
}

export function checkSources(siteDir) {
  const problems = [];
  const sources = ["src", "scripts", "i18n", "astro.config.mjs", "README.md"]
    .flatMap((p) => (statSync(join(siteDir, p), { throwIfNoEntry: false })?.isDirectory() ? walk(join(siteDir, p)) : [join(siteDir, p)]))
    .filter((f) => existsSync(f) && /\.(mdx?|astro|mjs|ts|css|json)$/.test(f));
  for (const file of sources) {
    const text = readFileSync(file, "utf8");
    for (const re of FORBIDDEN) if (re.test(text)) problems.push(`${relative(siteDir, file)}: forbidden text ${re}`);
  }

  const docs = join(siteDir, "src/content/docs");
  const pages = { en: pagesOf(docs, "en"), it: pagesOf(docs, "it") };
  for (const id of pages.en.keys()) {
    if (!isEnglishOnly(id) && !pages.it.has(id)) problems.push(`en/${id}: no Italian page`);
  }
  for (const id of pages.it.keys()) {
    if (isGenerated(id)) continue;
    if (isEnglishOnly(id)) problems.push(`it/${id}: an English-only page has an Italian copy`);
    else if (!pages.en.has(id)) problems.push(`it/${id}: no English page`);
  }
  for (const lang of ["en", "it"]) {
    for (const [id, text] of pages[lang]) {
      for (const link of siteLinks(text)) {
        const where = `${lang}/${id}`;
        const englishOnly = isEnglishOnly(link.page) || isEnglishOnly(`${link.page}/index`);
        if (link.lang !== lang) {
          problems.push(`${where}: links to the ${link.lang} page ${link.page}${englishOnly ? `: link its fallback /pm-skills/it/${link.page === "index" ? "" : `${link.page}/`}` : ""}`);
          continue;
        }
        // An Italian link to an English-only page goes to its translation or to its fallback, which the
        // English page backs.
        const target = resolvePage(pages[link.lang], link.page) ?? (englishOnly ? resolvePage(pages.en, link.page) : null);
        if (!target) {
          problems.push(`${where}: links to a missing page ${link.lang}/${link.page}`);
          continue;
        }
        if (link.anchor && target.text.includes("<a id=") && !anchorsOf(target.text).has(link.anchor)) {
          problems.push(`${where}: links to #${link.anchor}, which ${link.lang}/${target.id} does not declare`);
        }
      }
    }
  }
  return problems;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const problems = checkSources(dirname(fileURLToPath(import.meta.url)));
  for (const p of problems) console.error(p);
  if (problems.length) process.exit(1);
  console.log("site: sources checked");
}
