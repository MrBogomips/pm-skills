// The invented project of the home page against the released plugin: its registers pass the validators, its list is what the backlog
// script prints, and its forecast is what the forecast script computes.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { FIGURES, forecast } from "../../../scripts/forecast.mjs";
import { FRIDAY, registers, SAID, todo } from "./week.mjs";

const scripts = fileURLToPath(new URL("../../../../plugins/pm-skills/shared/scripts/", import.meta.url));
const python = (script, ...args) => execFileSync("python3", [join(scripts, script), ...args], { encoding: "utf8" });
const PROJECT = `# Project

## Identity

- Client: Acme Corp
- Project name: Acme Portal
- Internal code: ACME
- Start date: 2026-03-02
- Planned end date: 2027-01-15
- Contract type: time and materials
- Deliverable language: English

## Profile

- Delivery approach: hybrid
- Reporting cadence: weekly
- Agile framework: scrum
- Sprint length: 2

## Conventions

- Naming: by date
- Version in file name: no

## Registers

- Decision log: \`DECISIONS.md\`
- Risk register: \`RISKS.md\`
- Change log: \`CHANGES.md\`
- Action log: \`ACTIONS.md\`
- Gate register: \`GATES.md\`
`;
const VALIDATORS = { "DECISIONS.md": "decisions", "RISKS.md": "risks", "CHANGES.md": "changes", "ACTIONS.md": "actions", "GATES.md": "gates" };

function inProject(files, check) {
  const dir = mkdtempSync(join(tmpdir(), "pm-skills-week-"));
  try {
    writeFileSync(join(dir, "AGENTS.md"), "- Project register: `PROJECT.md`\n");
    writeFileSync(join(dir, "PROJECT.md"), PROJECT);
    for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
    check(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const STATES = [
  [new Set(SAID), "yes"], [new Set(SAID), "open"], [new Set(SAID), "no"], [new Set(), "open"],
  [new Set(["decision", "change", "action"]), "open"], [new Set(["risk"]), "open"], [new Set(["risk", "change"]), "yes"],
];

for (const lang of ["en", "it"]) {
  test(`the registers of the week pass the plugin's validators (${lang})`, () => {
    for (const [confirmed, answer] of STATES) {
      inProject(registers(lang, confirmed, answer), (dir) => {
        python("project_register.py", "validate", join(dir, "PROJECT.md"));
        for (const [name, script] of Object.entries(VALIDATORS)) python(`${script}_register.py`, "validate", join(dir, name));
      });
    }
  });

  test(`the list of Friday is what the backlog script prints (${lang})`, () => {
    for (const [confirmed, answer] of STATES) {
      inProject(registers(lang, confirmed, answer), (dir) => {
        const printed = python("pm_backlog.py", join(dir, "PROJECT.md"), "--today", FRIDAY).split("\n").filter((line) => /^\| (\d{4}|-) ?/.test(line))
          .map((line) => line.split("|").slice(1, -1).map((cell) => cell.trim())).map(([due, days, id, , what]) => ({ due, days, id, what: what.replace(/^(Implement change|Gate review): /, "") }));
        const shown = todo(lang).filter(({ from }) => !from || (confirmed.has(from) && (from !== "change" || answer === "yes")))
          .map(({ due, days, id, what }) => ({ due: due ?? "-", days: String(days ?? "-"), id, what }));
        assert.deepEqual(printed, shown);
      });
    }
  });
}

test("the approval of the request supersedes Monday's date, when that is on record", () => {
  const both = registers("en", new Set(SAID), "yes");
  assert.match(both["DECISIONS.md"], /## D-004 [\s\S]*- Status: superseded[\s\S]*- Superseded by: D-005[\s\S]*## D-005 [\s\S]*- Supersedes: D-004/);
  assert.match(both["CHANGES.md"], /- Decision: D-005/);
  const alone = registers("en", new Set(["change"]), "yes");
  assert.doesNotMatch(alone["DECISIONS.md"], /Supersedes: D-004|D-005/);
  assert.match(alone["CHANGES.md"], /- Decision: D-004/);
});

test("the forecast of Wednesday is what the forecast script computes", () => {
  assert.deepEqual(JSON.parse(readFileSync(FIGURES, "utf8")), forecast());
});
