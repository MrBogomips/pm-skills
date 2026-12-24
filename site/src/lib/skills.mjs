// The skills as the pages show them: in Italian from the translations of the READMEs, while they are fresh, and in English
// otherwise, as their pages are. scripts/prepare.mjs writes them to src/generated/skills.json, which the finder reads.
import { statusOf } from "../../scripts/i18n.mjs";
import { needsOf, purposesOf } from "./needs.mjs";

/**
 * `[{ name, domains, lang, does, cases, phrases }]`, in README order; `lang` is the language its words are in. `pages` are the
 * generated pages, `components` the rows of README.md's table.
 */
export function skillsIn(lang, pages, components) {
  /** The body of a page in the language, and the language it is in. */
  const bodyOf = (id) => {
    const page = pages.find((p) => p.id === id);
    if (lang === "en") return { lang, text: page.body };
    const { state, translation } = statusOf([page]).find((s) => s.lang === lang);
    return state === "fresh" ? { lang, text: translation.body } : { lang: "en", text: page.body };
  };
  const index = bodyOf("skills/index");
  const does = purposesOf(index.text);
  return components.map(({ name, domains }) => {
    const body = bodyOf(`skills/${name}`);
    const purpose = does.get(name);
    if (!purpose) throw new Error(`skills/index (${index.lang}): no row for ${name}`);
    return { name, domains, lang: body.lang, does: purpose, ...needsOf(body.text, body.lang, `skills/${name} (${body.lang})`) };
  });
}
