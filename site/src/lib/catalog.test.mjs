import assert from "node:assert/strict";
import { test } from "node:test";
import { DOMAINS, groupByDomain, parseComponents } from "./catalog.mjs";

const README = `# pm-skills

## Included components

| Skill | Domain | What it does |
|---|---|---|
| [\`project-setup\`](skills/project-setup/README.md) | Governance | Sets up. |
| [\`risk-register\`](skills/risk-register/README.md) | Risk | Keeps risks. |
| [\`status-report\`](skills/status-report/README.md) | Governance, Stakeholders | The report. |
| [\`pm-coach\`](skills/pm-coach/README.md) | All | Advice. |

Every register has one keeper skill.

## Agents
`;

test("parseComponents reads every skill row with its domains, in README order", () => {
  assert.deepEqual(parseComponents(README), [
    { name: "project-setup", domains: ["Governance"] },
    { name: "risk-register", domains: ["Risk"] },
    { name: "status-report", domains: ["Governance", "Stakeholders"] },
    { name: "pm-coach", domains: ["All"] },
  ]);
});

test("parseComponents fails without the components table", () => {
  assert.throws(() => parseComponents("# pm-skills\n\nNo table here.\n"), /Included components/);
});

test("parseComponents fails on a domain it does not know", () => {
  const bad = README.replace("| Risk |", "| Quality |");
  assert.throws(() => parseComponents(bad), /risk-register: unknown domain "Quality"/);
});

test("groupByDomain puts each skill under its first domain, in the domains' order, empty groups left out", () => {
  const groups = groupByDomain(parseComponents(README));
  assert.deepEqual(
    groups.map((g) => [g.domain, g.skills]),
    [
      ["Governance", ["project-setup", "status-report"]],
      ["Risk", ["risk-register"]],
      ["All", ["pm-coach"]],
    ],
  );
});

test("every domain has an Italian label", () => {
  for (const d of DOMAINS) assert.ok(d.it && d.en, d.key);
});

test("parseComponents ignores rows in fenced code and refuses a skill listed twice", () => {
  const fenced = README.replace("Every register has one keeper skill.", "```md\n| [`ghost`](skills/ghost/README.md) | Risk | x |\n```\n");
  assert.ok(!parseComponents(fenced).some((c) => c.name === "ghost"));
  const twice = README.replace("| [`pm-coach`]", "| [`risk-register`](skills/risk-register/README.md) | Scope | Again. |\n| [`pm-coach`]");
  assert.throws(() => parseComponents(twice), /risk-register is listed twice/);
});
