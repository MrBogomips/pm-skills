// What a reader may need and the skill that answers, read from the skills' READMEs and their translations: the use cases,
// with the words a user says, and the phrases of the usage section. The home and the list of skills are built from here, so a new
// skill, or a new use case, shows up without touching the site. Plain JavaScript: the browser searches with `find`, node tests it.

/** How the READMEs and their translations name the parts that are read. */
const PARTS = Object.freeze({
  en: { cases: "Use cases", usage: "Usage", action: "Action" },
  it: { cases: "Casi d'uso", usage: "Utilizzo", action: "Azione" },
});

/** The text of a `## ` section, up to the next one. */
function section(markdown, name) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const from = lines.findIndex((line) => line.trim() === `## ${name}`);
  if (from < 0) return undefined;
  const length = lines.slice(from + 1).findIndex((line) => line.startsWith("## "));
  return lines.slice(from + 1, length < 0 ? undefined : from + 1 + length).join("\n");
}

const quoted = (text) => [...text.matchAll(/"([^"]+)"/g)].map((m) => m[1].replace(/\s+/g, " ").trim());

/** The command an action begins with: "Run `/pm-skills:name` and say ...". A command named later belongs to another skill. */
const commandOf = (action) => /^\s*\S+ `(\/pm-skills:[^`]+)`/.exec(action)?.[1] ?? "";

/**
 * The use cases of a skill, `[{ title, command, ask }]`, and the other `phrases` that start it. `command` is the command to run,
 * for the skills that start only so, and `ask` what the user says; either may be empty. A README without use cases fails, naming it.
 */
export function needsOf(markdown, lang, where) {
  const part = PARTS[lang];
  const text = section(markdown, part.cases);
  const cases = (text ?? "").split(/^### /m).slice(1).map((block) => {
    const [title, ...rest] = block.split("\n");
    const action = new RegExp(`\\*\\*${part.action}:\\*\\*([\\s\\S]*?)(?:\\n\\n|$)`).exec(rest.join("\n"))?.[1] ?? "";
    return { title: title.trim(), command: commandOf(action), ask: quoted(action)[0] ?? "" };
  });
  if (cases.length === 0) throw new Error(`${where}: no use case under '## ${part.cases}'`);
  return { cases, phrases: quoted(section(markdown, part.usage) ?? "") };
}

/** What each skill does, from a components table: skill → the last cell of its row, with its code marks. */
export function purposesOf(markdown) {
  const rows = [...markdown.matchAll(/^\|\s*\[`([a-z0-9-]+)`\]\([^)]*\)\s*\|[^|]*\|([^|]+)\|\s*$/gm)];
  return new Map(rows.map(([, name, does]) => [name, does.trim()]));
}

/* ---------- finding a skill ---------- */

const SMALL_WORDS = new Set(
  ("a an and are as at be by can could do does for from get give have how i if in is it its make me my need of on or our should some that the "
    + "their them there these this to up us want was we what when where which who whom why will with would you your "
    + "al alla alle ai agli allo all che chi ci come con cosa da dal dalla dei del della delle dello degli di dove e ed fare gli ha ho i il "
    + "in io la le lo ma mi nel nella nelle nei non o per perche piu qual quale quali quando quanto se si sono su sul sulla un una uno vorrei "
    + "voglio devo posso serve abbiamo avevamo hanno").split(" "),
);
/** Words that are small ones elsewhere and say a need when little else is written. */
const TELLING = new Set("who when why how chi quando perche quanto".split(" "));

/** Words of the readers that the READMEs say otherwise. */
const SAID_AS = new Map(Object.entries({ vacation: "absences", vacations: "absences", leave: "absences", sick: "absences", ferie: "assenze", malattia: "assenze", permessi: "assenze" }));

export const wordsOf = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(/[^a-z0-9#]+/).filter((word) => word.length > 0);

/** Two words that begin alike are the same word: assign, assigned; assegna, assegnare. */
const alike = (a, b) => {
  if (a === b) return true;
  const shortest = Math.min(a.length, b.length);
  if (shortest < 4) return false;
  let same = 0;
  while (same < shortest && a[same] === b[same]) same += 1;
  return same >= Math.max(4, shortest - 1) || same >= 6;
};

const SAID = 3;
/** A word that only begins like the one typed. */
const ALIKE = 0.6;
/** Typed words found one after the other, in the same order, are the same question. */
const IN_A_ROW = 1.2;
/** ... when they are most of the question. */
const WHOLE = 0.6;
const AGAIN = 0.15;

/** How many of the typed words, two at least, stand in a row in `words`. */
function longestRun(typed, words) {
  let longest = 0;
  typed.forEach((_, i) => words.forEach((_, j) => {
    let run = 0;
    while (i + run < typed.length && typed[i + run] === words[j + run]) run += 1;
    longest = Math.max(longest, run);
  }));
  return longest < 2 || longest / typed.length < WHOLE ? 0 : longest;
}

/** How well a word is found: written so or only alike, and a little better when it comes back. */
function match(word, words) {
  const times = words.filter((w) => alike(w, word)).length;
  if (times === 0) return 0;
  return (words.includes(word) ? 1 : ALIKE) * (1 + AGAIN * Math.min(4, times - 1));
}
/** A skill well below the first is noise. */
const CLOSE = 0.4;

/**
 * The entries that answer a need, the best first. An entry has the words that say its needs (`said`) and those that say what it
 * does (`does`). A rare word counts more than a common one.
 */
export function find(query, entries, most = 5) {
  const typed = wordsOf(query);
  const telling = typed.filter((word) => !SMALL_WORDS.has(word)).map((word) => SAID_AS.get(word) ?? word);
  const small = typed.filter((word) => TELLING.has(word));
  if (telling.length === 0 && small.length === 0) return [];
  const indexed = entries.map((entry) => ({ entry, said: wordsOf(entry.said), does: wordsOf(entry.does) }));
  const weigh = (word, share) => {
    const hits = indexed.map(({ said, does }) => Math.max(SAID * match(word, said), match(word, does)));
    const known = hits.filter(Boolean).length;
    const rare = known ? Math.log(1 + entries.length / known) : 0;
    return hits.map((hit) => hit * rare * share);
  };
  const weights = [...telling.map((word) => weigh(word, 1)), ...small.map((word) => weigh(word, 0.3))];
  const scores = indexed.map((_, i) => weights.reduce((sum, weight) => sum + weight[i], 0));
  if (Math.max(...scores) > 0) indexed.forEach(({ said }, i) => { scores[i] += IN_A_ROW * longestRun(typed, said); });
  const best = Math.max(...scores);
  if (best === 0) return [];
  return indexed
    .map(({ entry }, i) => ({ entry, score: scores[i], i }))
    .filter(({ score }) => score >= best * CLOSE)
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, most)
    .map(({ entry }) => entry);
}
