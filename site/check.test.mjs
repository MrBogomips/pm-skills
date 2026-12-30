import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { checkSources, isEnglishOnly, siteLinks } from "./check.mjs";

function siteWith(files) {
  const dir = mkdtempSync(join(tmpdir(), "pm-skills-site-"));
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
  return dir;
}

const page = (body = "") => `---\ntitle: "A page of the site"\n---\n\n${body}\n`;

test("siteLinks finds links to the site's pages, not GitHub URLs that contain the base path", () => {
  const text = "[a](/pm-skills/start/) [b](/pm-skills/it/agents/x/#why) [c](https://github.com/MrBogomips/pm-skills/tree/main/shared/) href=\"/pm-skills/\"";
  assert.deepEqual(siteLinks(text), [
    { lang: "en", page: "start", anchor: undefined },
    { lang: "it", page: "agents/x", anchor: "why" },
    { lang: "en", page: "index", anchor: undefined },
  ]);
});

test("generated pages are English only", () => {
  for (const id of ["404", "start", "skills/index", "skills/estimate", "guide/registers"]) assert.ok(isEnglishOnly(id), id);
  for (const id of ["index", "agents/flow-data-scout"]) assert.ok(!isEnglishOnly(id), id);
});

test("a consistent site passes", () => {
  const dir = siteWith({
    "src/content/docs/index.mdx": page("[s](/pm-skills/skills/) [a](/pm-skills/agents/x/#why)"),
    "src/content/docs/it/index.mdx": page("[s](/pm-skills/it/skills/estimate/) [i](/pm-skills/it/skills/) [a](/pm-skills/it/agents/x/#why)"),
    "src/content/docs/agents/x.md": page('## <a id="why" />Why'),
    "src/content/docs/it/agents/x.md": page('## <a id="why" />Perché'),
    "src/content/docs/skills/index.md": page(),
    "src/content/docs/skills/estimate.md": page(),
    "src/content/docs/start.md": page(),
  });
  assert.deepEqual(checkSources(dir), []);
});

test("problems are named: missing twin, cross-language link, missing page and anchor, forbidden text", () => {
  const dir = siteWith({
    "src/content/docs/index.mdx": page("[a](/pm-skills/it/agents/x/) [m](/pm-skills/nowhere/) [n](/pm-skills/agents/x/#nope)"),
    "src/content/docs/it/index.mdx": page("[s](/pm-skills/start/)"),
    "src/content/docs/agents/x.md": page('## <a id="why" />Why'),
    "src/content/docs/start.md": page("Co-Authored-By: someone"),
  });
  const problems = checkSources(dir);
  assert.ok(problems.includes("en/agents/x: no Italian page"), problems.join("\n"));
  assert.ok(problems.includes("en/index: links to the it page agents/x"));
  assert.ok(problems.includes("en/index: links to a missing page en/nowhere"));
  assert.ok(problems.includes("en/index: links to #nope, which en/agents/x does not declare"));
  assert.ok(problems.includes("it/index: links to the en page start: link its fallback /pm-skills/it/start/"), problems.join("\n"));
  assert.ok(problems.some((p) => p.startsWith("src/content/docs/start.md: forbidden text")));
});

test("a generated page may have an Italian copy, and Italian links reach it or its fallback", () => {
  const dir = siteWith({
    "src/content/docs/index.mdx": page(),
    "src/content/docs/it/index.mdx": page("[e](/pm-skills/it/skills/estimate/) [s](/pm-skills/it/start/)"),
    "src/content/docs/skills/estimate.md": page(),
    "src/content/docs/it/skills/estimate.md": page("[i](/pm-skills/it/) [x](/pm-skills/skills/estimate/)"),
    "src/content/docs/start.md": page(),
    "src/content/docs/404.md": page(),
    "src/content/docs/it/404.md": page(),
  });
  assert.deepEqual(checkSources(dir), ["it/404: an English-only page has an Italian copy", "it/skills/estimate: links to the en page skills/estimate: link its fallback /pm-skills/it/skills/estimate/"]);
});
