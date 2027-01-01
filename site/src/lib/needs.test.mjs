import assert from "node:assert/strict";
import { test } from "node:test";
import { find, needsOf, purposesOf } from "./needs.mjs";
import { readFileSync } from "node:fs";
import { generatedPages } from "../../scripts/prepare.mjs";
import { parseComponents } from "./catalog.mjs";
import { skillsIn as skillsOf } from "./skills.mjs";

const pages = generatedPages();
const components = parseComponents(readFileSync(new URL("../../../plugins/pm-skills/README.md", import.meta.url), "utf8"));
const skillsIn = (lang) => skillsOf(lang, pages, components);

const README = `Text.

## Use cases

### Find out why

**Context:** A new developer asks.

**Action:** Ask "what did we decide about
notifications?", then wait.

**Result:** The decision.

### Set up

**Action:** Run \`/pm-skills:project-setup\`.

### Review

**Action:** Run \`/pm-skills:project-setup\` and say "review it".

### Collect

**Action:** Accept what \`/pm-skills:meeting-minutes\` proposes, and ask "add these".

## Usage

Ask in your own words ("decision log", "why did we").

## Other
"not this"
`;

test("needsOf reads the use cases, the words that ask for them and the phrases of the usage", () => {
  assert.deepEqual(needsOf(README, "en", "x"), {
    cases: [
      { title: "Find out why", command: "", ask: "what did we decide about notifications?" },
      { title: "Set up", command: "/pm-skills:project-setup", ask: "" },
      { title: "Review", command: "/pm-skills:project-setup", ask: "review it" },
      { title: "Collect", command: "", ask: "add these" },
    ],
    phrases: ["decision log", "why did we"],
  });
});

test("needsOf fails without use cases, naming the file", () => {
  assert.throws(() => needsOf("# x\n", "en", "skills/x"), /skills\/x: no use case/);
});

test("purposesOf reads the last cell of each skill's row", () => {
  assert.deepEqual([...purposesOf("| [`a-b`](skills/a-b/README.md) | Risk | Keeps `X.md`. |\n")], [["a-b", "Keeps `X.md`."]]);
});

const entriesIn = (lang) =>
  skillsIn(lang).map(({ name, does, cases, phrases }) => ({ name, does, said: [name, ...cases.flatMap(({ title, command, ask }) => [title, command, ask]), ...phrases].join(" ") }));

test("every skill has, in both languages, a purpose and a need with its words", () => {
  for (const lang of ["en", "it"]) {
    const skills = skillsIn(lang);
    assert.ok(skills.length > 0);
    for (const { name, does, cases } of skills) {
      assert.ok(does, `${lang} ${name}: no purpose`);
      assert.ok(cases.some(({ command, ask }) => command || ask), `${lang} ${name}: no words to ask with`);
    }
  }
});

test("the skills that only their command starts show it in every need", () => {
  const body = (name) => readFileSync(new URL(`../../../plugins/pm-skills/skills/${name}/SKILL.md`, import.meta.url), "utf8");
  for (const lang of ["en", "it"]) {
    const alone = skillsIn(lang).filter(({ name }) => /^disable-model-invocation: true$/m.test(body(name)));
    assert.equal(alone.length, 3, "the home says how many they are: needs.text in text.en.ts and text.it.ts");
    for (const { name, cases } of alone) {
      for (const { title, command } of cases) assert.equal(command, `/pm-skills:${name}`, `${lang} ${name}: "${title}"`);
    }
  }
});

const ASKED = {
  en: [
    ["are we late?", "schedule-check"],
    ["when will it be done", "delivery-forecast"],
    ["who should review this pull request", "assignment-advisor"],
    ["I have a transcript of a meeting", "meeting-minutes"],
    ["what did we decide", "decision-log"],
    ["the client asks for a change", "change-request"],
    ["how much will it cost", "estimate"],
    ["export to Word", "publish-deliverable"],
    ["holidays", "capacity-register"],
    ["someone is on vacation", "capacity-register"],
    ["who is accountable", "raci-matrix"],
    ["what do I have to do this week", "action-log"],
    ["new risks", "risk-register"],
  ],
  it: [
    ["siamo in ritardo?", "schedule-check"],
    ["quando sarà pronto", "delivery-forecast"],
    ["chi può revisionare la pull request", "assignment-advisor"],
    ["ho la trascrizione di una riunione", "meeting-minutes"],
    ["cosa abbiamo deciso", "decision-log"],
    ["il cliente chiede una modifica", "change-request"],
    ["quanto costa", "estimate"],
    ["esportare in Word", "publish-deliverable"],
    ["ferie e festività", "capacity-register"],
    ["ferie", "capacity-register"],
    ["cosa devo fare questa settimana", "action-log"],
    ["nuovi rischi", "risk-register"],
  ],
};
for (const [lang, asked] of Object.entries(ASKED)) {
  const entries = entriesIn(lang);
  for (const [need, skill] of asked) {
    test(`find (${lang}): "${need}" leads to ${skill}`, () => {
      const found = find(need, entries).map(({ name }) => name);
      assert.ok(found.slice(0, 2).includes(skill), `found ${found.join(", ")}`);
    });
  }
}

test("find has nothing to say about nothing, or about something else", () => {
  assert.deepEqual(find("the of", entriesIn("en")), []);
  assert.deepEqual(find("xylophone", entriesIn("en")), []);
});
