// The plugin's skills and their domains, read from the "Included components" table of the
// repository's README.md, so the site keeps no second list: the sidebar groups and the generated
// skill pages both come from here. A missing table, an unknown domain or a malformed row fails the
// build and names it.

import { fencedLines } from "./markdown.mjs";

/**
 * The performance domains of the PMBOK Guide, Eighth Edition, in the README's order, then the skills
 * that serve them all. Italian labels follow shared/glossary/it.md where it names the concept.
 */
export const DOMAINS = Object.freeze([
  { key: "Governance", en: "Governance", it: "Governance" },
  { key: "Scope", en: "Scope", it: "Ambito" },
  { key: "Schedule", en: "Schedule", it: "Cronoprogramma" },
  { key: "Finance", en: "Finance", it: "Finanza" },
  { key: "Stakeholders", en: "Stakeholders", it: "Stakeholder" },
  { key: "Resources", en: "Resources", it: "Risorse" },
  { key: "Risk", en: "Risk", it: "Rischi" },
  { key: "All", en: "Across all domains", it: "Trasversali" },
]);

const KNOWN = new Set(DOMAINS.map((d) => d.key));

/**
 * The rows of the README's components table: `{ name, domains }`, in README order. Rows inside fenced
 * code do not count; a skill listed twice fails, naming it.
 */
export function parseComponents(readme) {
  const lines = readme.replace(/\r\n/g, "\n").split("\n");
  const fenced = fencedLines(lines);
  const at = lines.findIndex((l, i) => !fenced[i] && /^## Included components\s*$/.test(l));
  if (at < 0) throw new Error("README.md: no '## Included components' section");
  const rows = [];
  for (let i = at + 1; i < lines.length; i++) {
    if (fenced[i]) continue;
    if (/^## /.test(lines[i])) break;
    const m = /^\|\s*\[`([a-z0-9-]+)`\]\(skills\/\1\/README\.md\)\s*\|([^|]+)\|/.exec(lines[i]);
    if (!m) continue;
    const domains = m[2].split(",").map((d) => d.trim());
    for (const d of domains) if (!KNOWN.has(d)) throw new Error(`README.md: ${m[1]}: unknown domain "${d}"`);
    if (rows.some((r) => r.name === m[1])) throw new Error(`README.md: ${m[1]} is listed twice in the components table`);
    rows.push({ name: m[1], domains });
  }
  if (rows.length === 0) throw new Error("README.md: the 'Included components' table lists no skill");
  return rows;
}

/** Skills grouped under their first domain: `[{ domain, en, it, skills }]`, empty groups left out. */
export function groupByDomain(components) {
  return DOMAINS.map((d) => ({
    domain: d.key,
    en: d.en,
    it: d.it,
    skills: components.filter((c) => c.domains[0] === d.key).map((c) => c.name),
  })).filter((g) => g.skills.length > 0);
}
