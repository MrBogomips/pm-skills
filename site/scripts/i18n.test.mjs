import assert from "node:assert/strict";
import { test } from "node:test";
import { fitDescription, hashOf, localizeLinks, orphansOf, metadataProblems, parseTranslation, renderTranslation, statusOf, TITLES, translationPath, translationState } from "./i18n.mjs";
import { skillContent, translatedPage } from "./prepare.mjs";

const README = `---
summary: For project managers - keeps RISKS.md, the register of threats and opportunities with their assessment, response and owner.
---

# risk-register

Keeps \`RISKS.md\`. See [estimate](../estimate/README.md).

## Why

Because.
`;

const page = skillContent("risk-register", README);

const translation = (overrides = {}) =>
  renderTranslation({
    source: "plugins/pm-skills/skills/risk-register/README.md",
    sourceHash: hashOf(page),
    title: TITLES.it(page.id),
    description: "Tiene RISKS.md, il registro di minacce e opportunità con valutazione, risposta e owner di ciascuna.",
    body: "Tiene `RISKS.md`. Vedi [estimate](/pm-skills/skills/estimate/).\n\n## Perché\n\nPerché sì.",
    ...overrides,
  });

test("a translation made from the current English text is fresh", () => {
  const s = translationState(page, translation(), "it/skills/risk-register.md");
  assert.equal(s.state, "fresh");
  assert.equal(s.translation.fields.title, "Guida alla skill risk-register");
});

test("every translated page has a title, and a page without one is named", () => {
  assert.equal(TITLES.it("guide/overview"), "pm-skills in breve");
  assert.throws(() => TITLES.it("guide/none"), /guide\/none: no Italian title/);
});

test("a translation made from another version of the README is stale", () => {
  const changed = skillContent("risk-register", README.replace("Because.", "Because it matters."));
  assert.notEqual(hashOf(changed), hashOf(page));
  assert.equal(translationState(changed, translation(), "x").state, "stale");
});

test("a page with no translation file is missing", () => {
  assert.deepEqual(translationState(page, undefined, "x"), { state: "missing" });
  const status = statusOf([page], () => undefined);
  assert.deepEqual(status.map((s) => [s.lang, s.page.id, s.state]), [["it", "skills/risk-register", "missing"]]);
  assert.match(status[0].path, /site\/i18n\/it\/skills\/risk-register\.md$/);
  assert.equal(statusOf([page], (p) => (p === translationPath("it", page.id) ? translation() : undefined))[0].state, "fresh");
});

test("the hash covers the description and the body, not the title", () => {
  assert.notEqual(hashOf({ ...page, description: `${page.description} More.` }), hashOf(page));
  assert.equal(hashOf({ ...page, title: "Another" }), hashOf(page));
  assert.match(hashOf(page), /^[0-9a-f]{16}$/);
});

test("a translation of another file, empty, or with metadata the gates reject, is invalid and falls back", () => {
  const invalid = (text) => translationState(page, text, "it/x.md");
  assert.deepEqual(invalid(translation({ source: "README.md" })), { state: "invalid", problem: "it/x.md: source README.md, but the page comes from plugins/pm-skills/skills/risk-register/README.md" });
  assert.match(invalid(translation({ description: "Troppo corta." })).problem, /it\/x\.md: description of 13 characters/);
  assert.equal(invalid(translation({ body: "" })).problem, "it/x.md: empty body");
  assert.throws(() => parseTranslation(translation({ description: "Troppo corta." }), "it/x.md"), /it\/x\.md: description of 13 characters/);
  assert.throws(() => parseTranslation(translation({ title: "La skill estimate" }), "it/x.md"), /full title of 29 characters/);
  assert.throws(() => parseTranslation("---\ntitle: x\n---\n\nbody\n", "it/x.md"), /no source/);
});

test("every Italian title makes a full title the gates accept", () => {
  for (const id of ["skills/estimate", "skills/pm-coach", "skills/stakeholder-register", "skills/index", "start"]) {
    assert.deepEqual(metadataProblems({ title: TITLES.it(id), description: "x".repeat(80) }), [], id);
  }
});

test("localizeLinks sends site links to the Italian pages, leaving code, other sites and Italian links alone", () => {
  const md = "[a](/pm-skills/skills/estimate/) [b](/pm-skills/it/start/) [c](https://github.com/MrBogomips/pm-skills/blob/main/x.md) `[e](/pm-skills/start/)`\n```md\n[d](/pm-skills/start/)\n```";
  assert.equal(
    localizeLinks(md, "it"),
    "[a](/pm-skills/it/skills/estimate/) [b](/pm-skills/it/start/) [c](https://github.com/MrBogomips/pm-skills/blob/main/x.md) `[e](/pm-skills/start/)`\n```md\n[d](/pm-skills/start/)\n```",
  );
});

test("the translated page has the translation's title and description, Italian links and the README's edit link", () => {
  const { translation: t } = translationState(page, translation(), "x");
  const out = translatedPage(page, t, "it", undefined);
  assert.match(out, /^---\ntitle: "Guida alla skill risk-register"\ndescription: "Tiene RISKS\.md/);
  assert.match(out, /\neditUrl: "https:\/\/github\.com\/MrBogomips\/pm-skills\/edit\/main\/plugins\/pm-skills\/skills\/risk-register\/README\.md"\n/);
  assert.match(out, /\[estimate\]\(\/pm-skills\/it\/skills\/estimate\/\)/);
  assert.match(out, /## Perché/);
});

test("fitDescription normalizes a description without cutting it", () => {
  assert.equal(fitDescription("  Breve,\n ma intera "), "Breve, ma intera.");
  const long = "x".repeat(170);
  assert.equal(fitDescription(long), `${long}.`);
});

test("orphansOf names translation files no page comes from any more", () => {
  const list = (root) => [`${root}/skills/risk-register.md`, `${root}/skills/old-name.md`, `${root}/start.md`];
  assert.deepEqual(orphansOf([page, { id: "start" }], list), ["i18n/it/skills/old-name.md"]);
});

test("a translation that lost a component line is invalid", () => {
  const shown = { ...page, body: `${page.body}\n\n<!-- site: Map -->` };
  const text = (body) => renderTranslation({ ...parseTranslation(translation(), "x").fields, sourceHash: hashOf(shown), body });
  assert.equal(translationState(shown, text("Testo.\n\n<!-- site: Map -->"), "x").state, "fresh");
  assert.match(translationState(shown, text("Testo."), "x").problem, /lines are not those of/);
});
