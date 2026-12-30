import assert from "node:assert/strict";
import { test } from "node:test";
import { linkNames, pathsOf } from "./names.mjs";

const PATHS = pathsOf(["risk-register", "team-register", "project-setup"], ["pm-critical-reviewer"]);
const link = (text, self) => linkNames(text, PATHS, self);

test("linkNames links the first citation of a name in each section, whatever way it is written", () => {
  assert.equal(
    link("Use `risk-register`, then `risk-register`.\n\n## A\n\nRun `/pm-skills:risk-register add a risk`.\n\n### B\n\nThe `pm-critical-reviewer` agent."),
    "Use [`risk-register`](/pm-skills/skills/risk-register/), then `risk-register`.\n\n## A\n\nRun [`/pm-skills:risk-register add a risk`](/pm-skills/skills/risk-register/).\n\n### B\n\nThe [`pm-critical-reviewer`](/pm-skills/agents/pm-critical-reviewer/) agent.",
  );
});

test("linkNames leaves the page's own name, headings, code blocks and other code alone", () => {
  const text = "`team-register` keeps `TEAMS.md`.\n\n## The `risk-register`\n\n```text\n`risk-register`\n```\n\n`risk-register.md` and `run risk-register`";
  assert.equal(link(text, "team-register"), text);
});

test("linkNames adds nothing where a link already leads to the page, or inside another link", () => {
  const known = "[the register](/pm-skills/skills/risk-register/#usage) and `risk-register`";
  assert.equal(link(known), known);
  assert.equal(link("[see\n`risk-register`](https://example.com/) or `risk-register`"), "[see\n`risk-register`](https://example.com/) or [`risk-register`](/pm-skills/skills/risk-register/)");
});
