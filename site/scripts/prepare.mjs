#!/usr/bin/env node
// Writes the site pages that come from elsewhere in the repository, before every build, so the site
// keeps no second copy of them (all are ignored by git):
// - src/content/docs/skills/<name>.md, one page per skill, from skills/<name>/README.md: its summary
//   becomes the page description, its body the page, its relative links point to the repository on
//   GitHub or to the other skill pages, and its edit link to the README;
// - src/content/docs/skills/index.md, the list of skills, from README.md's components table and the
//   paragraphs that follow it;
// - src/content/docs/start.md, the install and quick start page, from the sections of README.md that
//   say how to install and use the plugin.
// The Italian site shows them as untranslated pages. A skill missing from README.md's components
// table, or listed there with no directory, fails the run and names it.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseComponents } from "../src/lib/catalog.mjs";
import { fencedLines, fencedRuns } from "../src/lib/markdown.mjs";

const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repo = resolve(site, "..");

export const BASE = "/pm-skills/";
export const REPO_URL = "https://github.com/MrBogomips/pm-skills";
const MAX_DESCRIPTION = 160;
const MIN_DESCRIPTION = 70;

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
  const fields = Object.fromEntries(
    m[1]
      .split("\n")
      .map((l) => /^([A-Za-z][\w-]*):\s*(.*)$/.exec(l))
      .filter(Boolean)
      .map(([, k, v]) => {
        const value = v.trim();
        if (/^["'>|]/.test(value)) throw new Error(`${where}: ${k}: write it as a plain YAML scalar, not quoted or folded`);
        return [k, value];
      }),
  );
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
 * to a skill's README goes to its site page, any other file to the repository on GitHub. Absolute
 * links, anchors and the text of code fences and code spans are left alone. A `<` outside code is
 * escaped: the READMEs hold no HTML, and a stray tag (GitHub drops it) would break the page.
 */
export function rewriteLinks(markdown, fromDir) {
  const rewrite = (target) => {
    if (/^([a-z][a-z0-9+.-]*:|#|\/)/i.test(target)) return target;
    const [path, anchor = ""] = target.split(/(?=#)/);
    const resolved = posix.normalize(posix.join(fromDir || ".", path));
    if (resolved.startsWith("..")) throw new Error(`${fromDir || "."}: link ${target} leaves the repository`);
    const skill = /^skills\/([a-z0-9-]+)\/README\.md$/.exec(resolved);
    if (skill) return `${BASE}skills/${skill[1]}/${anchor}`;
    const kind = path.endsWith("/") ? "tree" : "blob";
    const clean = resolved === "." ? "" : resolved.replace(/\/$/, "");
    return `${REPO_URL}/${kind}/main/${clean}${path.endsWith("/") && clean ? "/" : ""}${anchor}`;
  };
  const outside = (text) => text.replace(/\]\(([^)\s]+)\)/g, (_, t) => `](${rewrite(t)})`).replace(/</g, "&lt;");
  return fencedRuns(markdown)
    .map((run) => (run.code ? run.text : mapOutsideCodeSpans(run.text, outside)))
    .join("\n");
}

/** A code span: a run of backticks, up to the next run of the same length, on one line. */
const CODE_SPAN = /(`+)[^\n]*?(?<!`)\1(?!`)/g;

/** Applies `fn` to the text between code spans, leaving the spans as they are. */
export function mapOutsideCodeSpans(text, fn) {
  let out = "";
  let last = 0;
  for (const m of text.matchAll(CODE_SPAN)) {
    out += fn(text.slice(last, m.index)) + m[0];
    last = m.index + m[0].length;
  }
  return out + fn(text.slice(last));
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

/** The site page of a skill, from its README. */
export function skillPage(name, readme, lastUpdated) {
  const where = `skills/${name}/README.md`;
  const { fields, body } = bodyOf(readme, where);
  if (!fields.summary) throw new Error(`${where}: no summary in the front matter`);
  const front = frontMatter({
    title: `The ${name} skill`,
    description: describe(fields.summary, where),
    editUrl: `${REPO_URL}/edit/main/${where}`,
    lastUpdated,
  });
  return `${front}\n${rewriteLinks(body, `skills/${name}`)}\n`;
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

/** The install and quick start page, from README.md. */
export function startPage(readme, lastUpdated) {
  const found = sections(splitFrontMatter(readme).body);
  const parts = START_SECTIONS.map((name) => {
    if (!found.has(name)) throw new Error(`README.md: no '## ${name}' section`);
    return `## ${name}\n\n${found.get(name)}`;
  });
  const front = frontMatter({ ...START_FRONT, editUrl: `${REPO_URL}/edit/main/README.md`, lastUpdated });
  return `${front}\n${rewriteLinks(parts.join("\n\n"), "")}\n`;
}

export const SKILLS_FRONT = Object.freeze({
  title: "Every skill, by domain",
  description:
    "The skills of pm-skills, each with its performance domain and what it does: registers, plans, reports, meetings, metrics and forecasts.",
});

/** The list of skills: README.md's components section, its links pointing to the skill pages. */
export function skillsIndexPage(readme, lastUpdated) {
  const found = sections(splitFrontMatter(readme).body);
  if (!found.has("Included components")) throw new Error("README.md: no '## Included components' section");
  const front = frontMatter({ ...SKILLS_FRONT, editUrl: `${REPO_URL}/edit/main/README.md`, lastUpdated });
  return `${front}\n${rewriteLinks(found.get("Included components"), "")}\n`;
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

function main() {
  const readme = readFileSync(join(repo, "README.md"), "utf8");
  const components = parseComponents(readme);
  const directories = readdirSync(join(repo, "skills")).filter((d) => existsSync(join(repo, "skills", d, "README.md")));
  checkCatalog(components.map((c) => c.name), directories);

  const out = join(site, "src/content/docs/skills");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (const { name } of components) {
    const source = `skills/${name}/README.md`;
    writeFileSync(join(out, `${name}.md`), skillPage(name, readFileSync(join(repo, source), "utf8"), lastCommitDate(source)));
  }
  writeFileSync(join(out, "index.md"), skillsIndexPage(readme, lastCommitDate("README.md")));
  writeFileSync(join(site, "src/content/docs/start.md"), startPage(readme, lastCommitDate("README.md")));
  console.log(`prepare: ${components.length} skill pages, the skills list and the start page written`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (err) {
    console.error(`prepare: ${err.message}`);
    process.exit(1);
  }
}
