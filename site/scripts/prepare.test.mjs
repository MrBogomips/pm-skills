import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { checkCatalog, guideContent, mapOutsideCodeSpans, describe, rewriteLinks, sections, skillPage, skillsIndexPage, splitFrontMatter, startPage, START_SECTIONS, withComponents, withFinder, withRelations } from "./prepare.mjs";

test("describe drops the audience prefix and keeps a short summary whole", () => {
  const s = "For project managers - records decisions in DECISIONS.md and answers what was decided, when and why, with the alternatives.";
  assert.equal(describe(s, "x"), "Records decisions in DECISIONS.md and answers what was decided, when and why, with the alternatives.");
});

test("describe keeps whole clauses up to 160 characters", () => {
  const s =
    "For project managers - three-point (PERT) and analogous estimates of effort and cost, every number from a script, cost from the rates per role in BUDGET.md, and high-stakes estimates challenged before they go out.";
  const d = describe(s, "x");
  assert.equal(d, "Three-point (PERT) and analogous estimates of effort and cost, every number from a script, cost from the rates per role in BUDGET.md.");
  assert.ok(d.length <= 160);
});

test("describe fails when no description of 70 to 160 characters can be made", () => {
  assert.throws(() => describe("For project managers - too short.", "skills/x/README.md"), /skills\/x\/README\.md: cannot make a description/);
});

test("rewriteLinks sends files to GitHub and skill READMEs to their pages, leaving code alone", () => {
  const md = [
    "See [risks](../../shared/registers/risks.md#rules), [all](../../shared/registers/) and [coach](../pm-coach/README.md).",
    "Keep [web](https://example.com/x) and [here](#usage). In code: `[a](../b.md)`.",
    "```text",
    "[x](../../y.md)",
    "```",
  ].join("\n");
  const out = rewriteLinks(md, "plugins/pm-skills/skills/risk-register");
  assert.match(out, /\(https:\/\/github\.com\/MrBogomips\/pm-skills\/blob\/main\/plugins\/pm-skills\/shared\/registers\/risks\.md#rules\)/);
  assert.match(out, /\(https:\/\/github\.com\/MrBogomips\/pm-skills\/tree\/main\/plugins\/pm-skills\/shared\/registers\/\)/);
  assert.match(out, /\[coach\]\(\/pm-skills\/skills\/pm-coach\/\)/);
  assert.match(out, /\(https:\/\/example\.com\/x\)/);
  assert.match(out, /\(#usage\)/);
  assert.match(out, /`\[a\]\(\.\.\/b\.md\)`/);
  assert.match(out, /\[x\]\(\.\.\/\.\.\/y\.md\)/);
});

test("rewriteLinks resolves the links of the plugin's README, in its folder and out of it", () => {
  assert.equal(rewriteLinks("[s](skills/estimate/README.md) [g](../../docs/meetings.md#4-distribute) [d](../../DESIGN.md)", "plugins/pm-skills"), "[s](/pm-skills/skills/estimate/) [g](/pm-skills/guide/meetings/#4-distribute) [d](https://github.com/MrBogomips/pm-skills/blob/main/DESIGN.md)");
});

test("rewriteLinks refuses a link that leaves the repository", () => {
  assert.throws(() => rewriteLinks("[x](../../../../../etc.md)", "plugins/pm-skills/skills/a"), /leaves the repository/);
});

const README = `---
summary: For project managers - keeps RISKS.md, the register of threats and opportunities with their assessment, response and owner.
---

# risk-register

Keeps \`RISKS.md\`.

## Why

Because.
`;

test("skillPage writes front matter, drops the README title and keeps the body", () => {
  const page = skillPage("risk-register", README, new Date("2026-11-20T10:00:00+01:00"));
  assert.match(page, /^---\ntitle: "The risk-register skill"\n/);
  assert.match(page, /\ndescription: "Keeps RISKS\.md, the register of threats and opportunities with their assessment, response and owner\."\n/);
  assert.match(page, /\neditUrl: "https:\/\/github\.com\/MrBogomips\/pm-skills\/edit\/main\/plugins\/pm-skills\/skills\/risk-register\/README\.md"\n/);
  assert.match(page, /\nlastUpdated: 2026-11-20T09:00:00\.000Z\n/);
  assert.doesNotMatch(page, /^# risk-register/m);
  assert.match(page, /## Why\n\nBecause\./);
});

test("skillPage leaves lastUpdated out when git gives no date", () => {
  assert.doesNotMatch(skillPage("risk-register", README, undefined), /lastUpdated/);
});

test("skillPage fails without a summary", () => {
  assert.throws(() => skillPage("x", "# x\n\nBody\n", undefined), /skills\/x\/README\.md: no summary/);
});

test("sections splits on level-2 headings only", () => {
  const s = sections("# T\n\n## A\n\none\n\n### Sub\n\ntwo\n\n## B\n\nthree\n");
  assert.deepEqual([...s.keys()], ["A", "B"]);
  assert.equal(s.get("A"), "one\n\n### Sub\n\ntwo");
});

test("startPage takes the install and use sections in order and fails on a missing one", () => {
  const readme = `# p\n\n## Limitations\n\nL\n\n## Installation\n\nI\n\n## Hooks\n\nH\n\n## Quick start\n\nQ [g](../../docs/index.md)\n\n## Requirements\n\nR\n\n## License\n\nMIT\n`;
  const page = startPage(readme, undefined);
  const order = START_SECTIONS.map((s) => page.indexOf(`## ${s}\n`));
  assert.deepEqual([...order].sort((a, b) => a - b), order);
  assert.doesNotMatch(page, /License/);
  assert.match(page, /\(\/pm-skills\/guide\/index\/\)/);
  assert.ok(page.indexOf("(/pm-skills/guide/running-project/)") < page.indexOf("## Installation"), "the opening comes first");
  assert.throws(() => startPage("# p\n\n## Installation\n\nI\n", undefined), /no '## Quick start' section/);
});

test("checkCatalog names skills missing on either side", () => {
  assert.doesNotThrow(() => checkCatalog(["a", "b"], ["b", "a"]));
  assert.throws(() => checkCatalog(["a", "c"], ["a", "b"]), /README\.md lists c.*skills\/b is missing/);
});

test("skillsIndexPage keeps the components and the agents, with links to the skill pages", () => {
  const readme = "# p\n\n## Included components\n\n| Skill | Domain |\n|---|---|\n| [`estimate`](skills/estimate/README.md) | Finance |\n\nSee the [guide](../../docs/index.md).\n\n## Agents\n\n- a\n";
  const page = skillsIndexPage(readme, undefined);
  assert.match(page, /\[`estimate`\]\(\/pm-skills\/skills\/estimate\/\)/);
  assert.match(page, /\(\/pm-skills\/guide\/index\/\)/);
  assert.match(page, /## Agents\n\n- a\n/);
  assert.throws(() => skillsIndexPage("# p\n", undefined), /Included components/);
  assert.throws(() => skillsIndexPage("# p\n\n## Included components\n\nx\n", undefined), /Agents/);
});

test("rewriteLinks escapes a stray tag outside code and keeps it inside code", () => {
  assert.equal(rewriteLinks("a `x` <path> `<b>`", "skills/a"), "a `x` &lt;path> `<b>`");
});

test("mapOutsideCodeSpans leaves single and double backtick spans alone", () => {
  const up = (t) => t.toUpperCase();
  assert.equal(mapOutsideCodeSpans("a `b` c `` d `<e>` f `` g", up), "A `b` C `` d `<e>` f `` G");
});

test("sections ignores headings in fenced code, of any fence, and refuses a duplicate", () => {
  const s = sections("## Installation\n\n```sh\n## a shell comment\n```\n\n~~~\n## also code\n~~~\n\nafter\n\n## Quick start\n\nq\n");
  assert.deepEqual([...s.keys()], ["Installation", "Quick start"]);
  assert.match(s.get("Installation"), /after$/);
  assert.throws(() => sections("## A\n\n## A\n"), /two '## A' sections/);
});

test("rewriteLinks leaves tilde and long backtick fences alone", () => {
  const md = "~~~\n[x](../a/README.md) <i>\n~~~\n````md\n[y](../b/README.md)\n````\n[z](../c/README.md)";
  const out = rewriteLinks(md, "plugins/pm-skills/skills/s");
  assert.match(out, /\[x\]\(\.\.\/a\/README\.md\) <i>/);
  assert.match(out, /\[y\]\(\.\.\/b\/README\.md\)/);
  assert.match(out, /\[z\]\(\/pm-skills\/skills\/c\/\)/);
});

test("a quoted or folded summary fails instead of being read raw", () => {
  assert.throws(() => skillPage("x", '---\nsummary: "For project managers - quoted."\n---\n\n# x\n', undefined), /summary: write it as a plain YAML scalar/);
  assert.throws(() => skillPage("x", "---\nsummary: >-\n  folded\n---\n\n# x\n", undefined), /plain YAML scalar/);
});

test("withFinder puts the finder of the language above the list and escapes braces outside code", () => {
  const page = withFinder("---\ntitle: x\n---\n\nA {b} and `{c}`.\n", "it");
  assert.match(page, /^---\ntitle: x\n---\n\nimport Finder from "(\.\.\/){4}components\/finder\/Finder\.astro";\n\n<Finder lang="it" \/>\n/);
  assert.match(page, /A &#123;b&#125; and `\{c\}`\./);
});

const GUIDE = `---
title: Meetings
description: Prepare a meeting and write its minutes.
area: stakeholders
type: operational
---

# Meetings

See [the inbox](inbox.md), [install](../plugins/pm-skills/README.md#installation) and [every skill](../plugins/pm-skills/README.md#included-components).

<!-- site: MeetingDiagram -->

A <b> and {braces}.
`;

test("guideContent takes title and description from the front matter and keeps the component lines", () => {
  const page = guideContent("meetings", GUIDE);
  assert.deepEqual([page.id, page.source, page.title], ["guide/meetings", "docs/meetings.md", "Meetings"]);
  assert.match(page.body, /\(\/pm-skills\/guide\/inbox\/\), \[install\]\(\/pm-skills\/start\/\) and \[every skill\]\(\/pm-skills\/skills\/\)/);
  assert.match(page.body, /^<!-- site: MeetingDiagram -->$/m);
  assert.match(page.body, /A &lt;b> and/);
  assert.throws(() => guideContent("x", GUIDE.replace(/^description.*\n/m, "")), /docs\/x\.md: no description/);
});

test("withComponents turns component lines into MDX, and leaves a page without them alone", () => {
  const front = "---\ntitle: x\n---\n";
  const { mdx, text } = withComponents(`${front}\nA {b} \`{c}\`.\n\n<!-- site: Map -->\n\n\`\`\`text\n<!-- site: No --> {d}\n\`\`\`\n`, "../");
  assert.ok(mdx);
  assert.match(text, /^---\ntitle: x\n---\n\nimport Map from "\.\.\/components\/guide\/Map\.astro";\n\nA &#123;b&#125; `\{c\}`\.\n\n<Map \/>\n/);
  assert.match(text, /<!-- site: No --> \{d\}/);
  const plain = `${front}\nA {b}.\n`;
  assert.deepEqual(withComponents(plain, "../"), { mdx: false, text: plain });
});

test("withRelations puts the relations of a skill before its requirements, in both languages", () => {
  const page = withRelations("---\ntitle: x\n---\n\n## Usage\n\n## Requirements\n\nGit.\n", "estimate", "en");
  assert.match(page, /## Usage\n\n## Works with\n\n<!-- site: WorksWith estimate -->\n\n.*\(\/pm-skills\/guide\/relations\/#estimate\)\.\n\n## Requirements\n/);
  assert.match(withComponents(page, "../").text, /<WorksWith name="estimate" \/>/);
  assert.match(withRelations("## Requisiti\n", "estimate", "it"), /^## Lavora con\n[^]*\/pm-skills\/it\/guide\/relations\/#estimate/);
  assert.throws(() => withRelations("## Usage\n", "estimate", "en"), /no '## Requirements' heading/);
});

test("a component line is found with spaces around it, and one that is malformed stops the build", () => {
  const front = "---\ntitle: T\n---\n";
  assert.match(withComponents(`${front}\n  <!-- site: Map --> \n`, "../").text, /^<Map \/>$/m);
  assert.throws(() => withComponents(`${front}\nSee <!-- site: Map -->\n`, "../"), /not understood/);
});

test("a front matter value over two lines is refused", () => {
  assert.throws(() => splitFrontMatter("---\ndescription: first\n  second\n---\n"), /on one line/);
});

test("the menu lists every page of the guide", () => {
  const config = readFileSync(new URL("../astro.config.mjs", import.meta.url), "utf8");
  for (const file of readdirSync(new URL("../../docs/", import.meta.url)).filter((f) => f.endsWith(".md"))) {
    const name = file.replace(/\.md$/, "");
    assert.ok(config.includes(`["${name}", `) || config.includes(`"guide/${name}"`), `docs/${file} is not in the menu of astro.config.mjs`);
  }
});
