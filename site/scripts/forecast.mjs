#!/usr/bin/env node
// The figures of the forecast on the home page, computed by the plugin's own script (forecast.py) from the
// invented history of src/components/home/week.mjs. They are committed, so that a build needs no Python; week.test.mjs runs the script
// again and compares. After a change to the history or to the script: node scripts/forecast.mjs
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { GO_LIVE, ITEMS, SEED, snapshot, WEDNESDAY } from "../src/components/home/week.mjs";

const scripts = fileURLToPath(new URL("../../plugins/pm-skills/shared/scripts/", import.meta.url));
export const FIGURES = fileURLToPath(new URL("../src/components/home/forecast.json", import.meta.url));

const run = (args) => execFileSync("python3", [join(scripts, "forecast.py"), ...args, "--started", "In Progress", "--finished", "Done", "--seed", String(SEED), "--today", WEDNESDAY], { encoding: "utf8" });
const percents = (text, pattern) => Object.fromEntries([...text.matchAll(pattern)].map((m) => [m[1], m[2]]));

/** `{ when: { items: { 50, 85, 95 } }, howMany }`: the dates for each number of items, and how many fit before the go-live in 85% of runs. */
export function forecast() {
  const dir = mkdtempSync(join(tmpdir(), "pm-skills-forecast-"));
  try {
    const file = join(dir, "flow.csv");
    writeFileSync(file, snapshot());
    const when = {};
    for (let items = 1; items <= ITEMS.max; items += 1) when[items] = percents(run(["when", file, "--items", String(items)]), /^ {2}(\d+)%: (\d{4}-\d{2}-\d{2})/gm);
    const howMany = Number(percents(run(["how-many", file, "--until", GO_LIVE]), /^ {2}(\d+)%: at least (\d+)/gm)[85]);
    return { when, howMany };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  writeFileSync(FIGURES, `${JSON.stringify(forecast(), null, 1)}\n`);
  console.log(`forecast: ${FIGURES} written`);
}
