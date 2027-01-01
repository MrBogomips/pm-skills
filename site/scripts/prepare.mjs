#!/usr/bin/env node
// Writes the site pages that come from elsewhere in the repository, before every build, so the site
// keeps no second copy of them (all are ignored by git):
// - src/content/docs/skills/<name>.md, one page per skill, from the README.md of each skill in plugins/pm-skills/: its summary
//   becomes the page description, its body the page, its relative links point to the repository on
//   GitHub or to the other skill pages, and its edit link to the README;
// - src/content/docs/skills/index.mdx, the list of skills: the finder, which leads from a need to a
//   skill, then the components table of the plugin's README.md, the paragraphs that follow it and the agents;
// - src/content/docs/start.md, the install and quick start page, from the sections of the same README.md that
//   say how to install and use the plugin;
// - src/content/docs/guide/<name>.md, the user guide, one page per file of docs/. A line
//   `<!-- site: Name -->` there becomes the component src/components/guide/Name.astro;
// - src/generated/skills.json, the plugin's version and, for the finder, the needs each skill answers.
// In every page, in both languages, the first citation of a skill or an agent in a section links its page.
// Each page also gets its translation, from site/i18n/<lang>/ (scripts/i18n.mjs), while the translation
// was made from the English text the page has now; otherwise the translated site shows the English page
// as untranslated (Starlight's notice and noindex) and the run warns. A skill missing from README.md's
// components table, or listed there with no directory, fails the run and names it.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseComponents } from "../src/lib/catalog.mjs";
import { linkNames, pathsOf } from "../src/lib/names.mjs";
import { skillsIn } from "../src/lib/skills.mjs";
import { fencedLines, fencedRuns, mapOutsideCodeSpans } from "../src/lib/markdown.mjs";

export { mapOutsideCodeSpans };
import { LANGS, localizeLinks, orphansOf, statusOf } from "./i18n.mjs";

const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repo = resolve(site, "..");

/** The plugin's folder, from the root of the repository: what an install copies. */
export const PLUGIN = "plugins/pm-skills";
export const BASE = "/pm-skills/";
export const REPO_URL = "https://github.com/MrBogomips/pm-skills";
const MAX_DESCRIPTION = 160;
const MIN_DESCRIPTION = 70;

/** Sections of the plugin's README.md that a page of the guide links to, and where the site shows them. */
const README_PAGES = Object.freeze({ "#installation": "start/", "#included-components": "skills/" });

/** README.md sections, in this order, that make the install and quick start page. */
export const START_SECTIONS = Object.freeze(["Installation", "Quick start", "Hooks", "Requirements", "Limitations"]);
export const START_FRONT = Object.freeze({
  title: "Install and get started",
  description:
    "Install pm-skills from the mrbogomips marketplace, set up a project's registers and start using the skills in your own words.",
});

/**
 * Splits a Markdown file into its front matter fields (flat `key: value` lines, plain scalars only)
 * and its body. A quoted or block scalar fails, naming the key, rather than being read raw.
 */
export function splitFrontMatter(markdown, where = "front matter") {
  const text = markdown.replace(/\r\n/g, "\n");
  const m = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!m) return { fields: {}, body: text };
  const lines = m[1].split("\n");
  const fields = Object.fromEntries(
    lines
      .map((l) => /^([A-Za-z][\w-]*):\s*(.*)$/.exec(l))
      .filter(Boolean)
      .map(([, k, v]) => {
        const value = v.trim();
        if (/^["'>|]/.test(value)) throw new Error(`${where}: ${k}: write it as a plain YAML scalar, not quoted or folded`);
        return [k, value];
      }),
  );
  const continued = lines.find((l) => /^\s+\S/.test(l));
  if (continued) throw new Error(`${where}: "${continued.trim()}": write each value on one line`);
  return { fields, body: text.slice(m[0].length) };
}

/**
 * A meta description of 70 to 160 characters from a README summary: the audience prefix dropped,
 * then whole clauses (split at ", ") kept while they fit.
 */
export function describe(summary, where) {
  const text = summary.replace(/^For [^-]+ - /, "").replace(/`/g, "").replace(/\.$/, "").trim();
  if (!text) throw new Error(`${where}: empty summary`);
  const first = text[0].toUpperCase() + text.slice(1);
  let result = first;
  if (result.length + 1 > MAX_DESCRIPTION) {
    const clauses = first.split(", ");
    result = clauses[0];
    for (const c of clauses.slice(1)) {
      if (`${result}, ${c}`.length + 1 > MAX_DESCRIPTION) break;
      result = `${result}, ${c}`;
    }
  }
  result = result.replace(/[,;:]$/, "") + ".";
  if (result.length < MIN_DESCRIPTION || result.length > MAX_DESCRIPTION) {
    throw new Error(`${where}: cannot make a description of ${MIN_DESCRIPTION}-${MAX_DESCRIPTION} characters from the summary (got ${result.length})`);
  }
  return result;
}

/**
 * Rewrites the relative links of a Markdown text written at `fromDir` (repository-relative): a link
 * to a skill's README or to a page of the guide goes to its site page, any other file to the repository on GitHub. Absolute
 * links, anchors and the text of code fences and code spans are left alone. A `<` outside code is
 * escaped: the READMEs hold no HTML, and a stray tag (GitHub drops it) would break the page.
 */
export function rewriteLinks(markdown, fromDir) {
  const rewrite = (target) => {
    if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(target)) return target;
    const [path, anchor = ""] = target.split(/(?=#)/);
    const resolved = posix.normalize(posix.join(fromDir || ".", path));
    if (resolved.startsWith("..")) throw new Error(`${fromDir || "."}: link ${target} leaves the repository`);
    const shipped = resolved.startsWith(`${PLUGIN}/`) ? resolved.slice(PLUGIN.length + 1) : "";
    const skill = /^skills\/([a-z0-9-]+)\/README\.md$/.exec(shipped);
    if (skill) return `${BASE}skills/${skill[1]}/${anchor}`;
    const guide = /^docs\/([a-z0-9-]+)\.md$/.exec(resolved);
    if (guide) return `${BASE}guide/${guide[1]}/${anchor}`;
    if (shipped === "README.md" && README_PAGES[anchor]) return `${BASE}${README_PAGES[anchor]}`;
    const kind = path.endsWith("/") ? "tree" : "blob";
    const clean = resolved === "." ? "" : resolved.replace(/\/$/, "");
    return `${REPO_URL}/${kind}/main/${clean}${path.endsWith("/") && clean ? "/" : ""}${anchor}`;
  };
  const outside = (text) => text.replace(/\]\(([^)\s]+)\)/g, (_, t) => `](${rewrite(t)})`).replace(/<(?!!-- site: \w+ -->)/g, "&lt;");
  return fencedRuns(markdown)
    .map((run) => (run.code ? run.text : mapOutsideCodeSpans(run.text, outside)))
    .join("\n");
}

/** The body of a README: the front matter and the `# title` line dropped (the page's title is its h1). */
export function bodyOf(markdown, where) {
  const { fields, body } = splitFrontMatter(markdown, where);
  const lines = body.split("\n");
  const fenced = fencedLines(lines);
  const at = lines.findIndex((l, i) => !fenced[i] && /^# /.test(l));
  if (at < 0) throw new Error(`${where}: no '# ' title`);
  return { fields, body: lines.slice(at + 1).join("\n").trim() };
}

/** YAML front matter: strings quoted, dates as unquoted timestamps, undefined values left out. */
const frontMatter = (entries) =>
  [
    "---",
    ...Object.entries(entries)
      .filter(([, v]) => v !== undefined)
      .map(([k, v]) => `${k}: ${v instanceof Date ? v.toISOString() : typeof v === "string" ? JSON.stringify(v) : v}`),
    "---",
    "",
  ].join("\n");

/** A generated page as data: `{ id, source, title, description, body }`, links already rewritten. */
export function renderPage({ title, description, source, body }, lastUpdated) {
  const front = frontMatter({ title, description, editUrl: `${REPO_URL}/edit/main/${source}`, lastUpdated });
  return `${front}\n${body}\n`;
}

/** The content of a skill's page, from its README. */
export function skillContent(name, readme) {
  const source = `${PLUGIN}/skills/${name}/README.md`;
  const { fields, body } = bodyOf(readme, source);
  if (!fields.summary) throw new Error(`${source}: no summary in the front matter`);
  return { id: `skills/${name}`, source, title: `The ${name} skill`, description: describe(fields.summary, source), body: rewriteLinks(body, `${PLUGIN}/skills/${name}`) };
}

/** The site page of a skill, from its README. */
export function skillPage(name, readme, lastUpdated) {
  return renderPage(skillContent(name, readme), lastUpdated);
}

/**
 * The `## ` sections of a Markdown text: heading → text up to the next `## ` heading. Headings inside
 * fenced code do not count; a heading that appears twice fails, naming it.
 */
export function sections(markdown, where = "README.md") {
  const out = new Map();
  let current = null;
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const fenced = fencedLines(lines);
  for (const [i, line] of lines.entries()) {
    const h = fenced[i] ? null : /^## (.+?)\s*$/.exec(line);
    if (h) {
      current = h[1];
      if (out.has(current)) throw new Error(`${where}: two '## ${current}' sections`);
      out.set(current, []);
    } else if (current) {
      out.get(current).push(line);
    }
  }
  return new Map([...out].map(([k, v]) => [k, v.join("\n").trim()]));
}

/** What opens the install page: where a reader who is not starting from zero goes. */
// Its links are relative to the plugin's folder, like those of the README it opens.
const START_OPENING =
  "Is the project already under way, or are you taking it over? After installing, follow [A project already under way](../../docs/running-project.md). If you do not know the plugin yet, read [pm-skills in brief](../../docs/overview.md) first.";

/** The content of the install and quick start page, from README.md. */
export function startContent(readme) {
  const found = sections(splitFrontMatter(readme).body);
  const parts = START_SECTIONS.map((name) => {
    if (!found.has(name)) throw new Error(`README.md: no '## ${name}' section`);
    return `## ${name}\n\n${found.get(name)}`;
  });
  return { id: "start", source: `${PLUGIN}/README.md`, ...START_FRONT, body: rewriteLinks([START_OPENING, ...parts].join("\n\n"), PLUGIN) };
}

/** The install and quick start page, from README.md. */
export function startPage(readme, lastUpdated) {
  return renderPage(startContent(readme), lastUpdated);
}

export const SKILLS_FRONT = Object.freeze({
  title: "Every skill, by domain",
  description:
    "The skills of pm-skills, each with its performance domain and what it does: registers, plans, reports, meetings, metrics and forecasts.",
});

/** The content of the list of skills: README.md's components and agents sections, linking the skill pages. */
export function skillsIndexContent(readme) {
  const found = sections(splitFrontMatter(readme).body);
  for (const name of ["Included components", "Agents"]) if (!found.has(name)) throw new Error(`README.md: no '## ${name}' section`);
  const body = `${found.get("Included components")}\n\n## Agents\n\n${found.get("Agents")}`;
  return { id: "skills/index", source: `${PLUGIN}/README.md`, ...SKILLS_FRONT, body: rewriteLinks(body, PLUGIN) };
}

/** The list of skills: README.md's components and agents sections, their links pointing to the skill pages. */
export function skillsIndexPage(readme, lastUpdated) {
  return renderPage(skillsIndexContent(readme), lastUpdated);
}

/** The content of a page of the user guide, from docs/<name>.md: its title and description are in the front matter. */
export function guideContent(name, text) {
  const source = `docs/${name}.md`;
  const { fields, body } = bodyOf(text, source);
  const { title, description } = fields;
  if (!title || !description) throw new Error(`${source}: no ${title ? "description" : "title"} in the front matter`);
  return { id: `guide/${name}`, source, title, description, body: rewriteLinks(body, "docs") };
}

/**
 * The translated page of `page` in `lang`: the translation's title, description and body, its links
 * sent to the pages of the same language, and the edit link of the English source.
 */
export function translatedPage(page, translation, lang, lastUpdated) {
  const { title, description } = translation.fields;
  return renderPage({ title, description, source: page.source, body: localizeLinks(translation.body, lang) }, lastUpdated);
}

/** The date of the last commit that touched a file, or undefined outside a git checkout. */
function lastCommitDate(path) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", path], { cwd: repo, encoding: "utf8" }).trim();
    return out ? new Date(out) : undefined;
  } catch {
    return undefined;
  }
}

/** Skills listed in README.md and skill directories that must match one to one. */
export function checkCatalog(listed, directories) {
  const problems = [
    ...listed.filter((n) => !directories.includes(n)).map((n) => `README.md lists ${n}, which has no skills/${n}/README.md`),
    ...directories.filter((n) => !listed.includes(n)).map((n) => `skills/${n} is missing from README.md's components table`),
  ];
  if (problems.length) throw new Error(problems.join("; "));
}

/** Every generated page, in English, from the repository's files. */
export function generatedPages(dir = repo) {
  const readme = readFileSync(join(dir, PLUGIN, "README.md"), "utf8");
  const components = parseComponents(readme);
  const directories = readdirSync(join(dir, PLUGIN, "skills")).filter((d) => existsSync(join(dir, PLUGIN, "skills", d, "README.md")));
  checkCatalog(components.map((c) => c.name), directories);
  const folder = readdirSync(join(dir, "docs"), { withFileTypes: true }).find((e) => e.isDirectory());
  if (folder) throw new Error(`docs/${folder.name}: the guide's pages go directly in docs/`);
  const guides = readdirSync(join(dir, "docs")).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, "")).sort();
  return [
    ...components.map(({ name }) => skillContent(name, readFileSync(join(dir, PLUGIN, "skills", name, "README.md"), "utf8"))),
    skillsIndexContent(readme),
    startContent(readme),
    ...guides.map((name) => guideContent(name, readFileSync(join(dir, "docs", `${name}.md`), "utf8"))),
  ];
}

const INDEX = "skills/index";

/** The heading of a skill page before which "Works with" goes, and its words, in each language. */
const WORKS_WITH = Object.freeze({
  en: { before: "## Requirements", heading: "## Works with", more: "The whole picture is in [Who works with whom]" },
  it: { before: "## Requisiti", heading: "## Lavora con", more: "Il quadro completo è in [Chi lavora con chi]" },
});

/** A skill's page with what it reads, writes and works with, from src/data/relations.json, before its requirements. */
export function withRelations(markdown, name, lang) {
  const { before, heading, more } = WORKS_WITH[lang];
  const lines = markdown.split("\n");
  const fenced = fencedLines(lines);
  const at = lines.findIndex((line, i) => !fenced[i] && line === before);
  if (at < 0) throw new Error(`${lang}/skills/${name}: no '${before}' heading to put '${heading}' before`);
  const block = [heading, "", `<!-- site: WorksWith ${name} -->`, "", `${more}(${BASE}${lang === "en" ? "" : `${lang}/`}guide/relations/#${name}).`, ""];
  return [...lines.slice(0, at), ...block, ...lines.slice(at)].join("\n");
}

const COMPONENT = /^[ \t]*<!-- site: (\w+)(?: ([a-z0-9-]+))? -->[ \t]*$/gm;
const braces = (text) => text.replace(/[{}]/g, (brace) => (brace === "{" ? "&#123;" : "&#125;"));

/**
 * A page as MDX, when it shows components: each `<!-- site: Name -->` line becomes the component Name of
 * src/components/guide/, with the word after it as its `name`. MDX reads a brace outside code as an expression: it is
 * escaped. A page with no such line comes back as it is.
 */
export function withComponents(markdown, up) {
  const end = markdown.indexOf("\n---\n", 4) + 5;
  const used = new Set();
  const body = fencedRuns(markdown.slice(end))
    .map((run) => {
      if (run.code) return run.text;
      return mapOutsideCodeSpans(run.text, braces).replace(COMPONENT, (_, component, name) => {
        used.add(component);
        return name ? `<${component} name="${name}" />` : `<${component} />`;
      });
    })
    .join("\n");
  const lost = fencedRuns(body).filter((run) => !run.code).map((run) => /<!-- site:[^\n]*/.exec(run.text)?.[0]).find(Boolean);
  if (lost) throw new Error(`component line not understood: ${lost}`);
  if (!used.size) return { mdx: false, text: markdown };
  const imports = [...used].map((component) => `import ${component} from "${up}components/guide/${component}.astro";`);
  return { mdx: true, text: `${markdown.slice(0, end)}\n${imports.join("\n")}\n\n${body.trimStart()}` };
}

/** The list of skills with the finder above it. */
export function withFinder(markdown, lang) {
  const end = markdown.indexOf("\n---\n", 4) + 5;
  const body = fencedRuns(markdown.slice(end)).map((run) => (run.code ? run.text : mapOutsideCodeSpans(run.text, braces))).join("\n");
  return `${markdown.slice(0, end)}\nimport Finder from "${upFrom(lang)}components/finder/Finder.astro";\n\n<Finder lang="${lang}" />\n${body}`;
}

/** From the folder of a page one level down (`skills/`, `guide/`) to src/. */
const upFrom = (lang) => "../".repeat(lang === "en" ? 3 : 4);

/** Writes a generated page: `skills/<name>`, `guide/<name>`, `start`, under `it/` for Italian; MDX when it holds components. */
function writePage(lang, id, markdown) {
  const skill = /^skills\/(?!index$)(.+)$/.exec(id)?.[1];
  const { mdx, text } = id === INDEX ? { mdx: true, text: withFinder(markdown, lang) } : withComponents(skill ? withRelations(markdown, skill, lang) : markdown, upFrom(lang));
  const path = join(site, "src/content/docs", lang === "en" ? "" : lang, `${id}.${mdx ? "mdx" : "md"}`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

function main() {
  const pages = generatedPages();
  const components = parseComponents(readFileSync(join(repo, PLUGIN, "README.md"), "utf8"));
  const docs = join(site, "src/content/docs");
  for (const lang of ["en", ...LANGS]) {
    const root = lang === "en" ? docs : join(docs, lang);
    for (const folder of ["skills", "guide"]) rmSync(join(root, folder), { recursive: true, force: true });
    rmSync(join(root, "start.md"), { force: true });
  }
  const agents = readdirSync(join(docs, "agents")).map((file) => file.replace(/\.mdx?$/, ""));
  const paths = pathsOf(components.map(({ name }) => name), agents);
  // Linked as the pages are written: a translation is compared with the README's own text, and the links are no part of it.
  const linked = (page, text) => ({ ...text, body: linkNames(text.body, paths, page.id.replace(/^skills\//, "")) });
  for (const page of pages) writePage("en", page.id, renderPage(linked(page, page), lastCommitDate(page.source)));
  const status = statusOf(pages);
  for (const s of status.filter((x) => x.state === "fresh")) {
    // An uncommitted translation (while it is being written) takes its source's date.
    writePage(s.lang, s.page.id, translatedPage(s.page, linked(s.page, s.translation), s.lang, lastCommitDate(s.path) ?? lastCommitDate(s.page.source)));
  }
  const { version } = JSON.parse(readFileSync(join(repo, PLUGIN, ".claude-plugin/plugin.json"), "utf8"));
  mkdirSync(join(site, "src/generated"), { recursive: true });
  writeFileSync(join(site, "src/generated/skills.json"), JSON.stringify({ version, ...Object.fromEntries(["en", ...LANGS].map((lang) => [lang, skillsIn(lang, pages, components)])) }));
  const stale = status.filter((x) => x.state === "stale");
  const missing = status.filter((x) => x.state === "missing");
  for (const s of status.filter((x) => x.state === "invalid")) console.warn(`prepare: warning: ${s.problem}: shown in English until it is fixed`);
  for (const o of orphansOf(pages)) console.warn(`prepare: warning: ${o}: no page comes from it any more`);
  for (const s of stale) console.warn(`prepare: warning: ${s.lang}/${s.page.id} is stale (${s.page.source} changed): shown in English until it is translated again`);
  if (missing.length) console.warn(`prepare: warning: ${missing.length} page(s) with no translation, shown in English: ${missing.map((s) => `${s.lang}/${s.page.id}`).join(", ")}`);
  const fresh = status.filter((x) => x.state === "fresh").length;
  console.log(`prepare: ${pages.length} pages written, ${fresh} of ${status.length} translations fresh`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (err) {
    console.error(`prepare: ${err.message}`);
    process.exit(1);
  }
}
