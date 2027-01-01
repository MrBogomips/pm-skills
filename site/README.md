# Documentation site

The source of <https://mrbogomips.github.io/pm-skills/>, in English (at the root) and Italian (under `it/`),
with a dark and a light theme.

It is an Astro site on Starlight, themed and checked by the MrBogomips site harness: `@mrbogomips/theme` gives
the look, the header and footer, the language switch and the theme toggles; `@mrbogomips/seo` gives the
metadata, the sitemap, `llms.txt`, the Markdown copies and the gates. The site's URL, base path, languages,
colour, repository and edit links come from its entry, `pm-skills`, in the harness's registry.

## Build and preview

Requirements: Node 24 and pnpm 11.

```bash
cd site
pnpm install
pnpm build                  # writes the generated pages, then astro build and the harness's build checks
pnpm preview                # http://localhost:4321/pm-skills/
pnpm check:sources          # writes the generated pages, then the source check, with Node alone
pnpm test                   # unit tests of the site's scripts
pnpm i18n:status            # translations of the generated pages that are missing, stale, invalid or orphan
```

The harness packages are private on GitHub Packages: a developer reads them with a classic token that has only
`read:packages`, in the user-level `~/.npmrc`, never in the repository; the site's own `.npmrc` only names the
registry of the `@mrbogomips` scope.

## The site-kit plugin

The repository requires the `site-kit` Claude Code plugin (it draws the site's images). The declaration is
committed in `.claude/settings.json` at the repository root: the `web-platform` marketplace, the plugin enabled,
and a SessionStart hook that checks it is installed. `check:static` fails with the rule `site-kit-declaration`
while the declaration is incomplete. Each checkout installs the plugin once, from `site/`, then restarts the
session (sessions load the plugin only when started at the repository root):

```bash
pnpm exec mrbogomips-seo site-kit install   # reads github.com/MrBogomips/web-platform
pnpm exec mrbogomips-seo site-kit setup     # writes or completes the declaration; a repeat run changes nothing
```

## Gates

```bash
pnpm exec mrbogomips-seo check:static dist --site pm-skills
pnpm exec mrbogomips-seo check:browser dist --site pm-skills    # needs: pnpm exec playwright install chromium
pnpm exec mrbogomips-seo check:previews dist --site pm-skills
```

`check.mjs` adds what the gates do not see: every hand-written page exists in both languages, Italian pages link
Italian pages (an English-only page at its Italian fallback URL), every link to a page or an anchor finds it,
and no source carries AI attribution.

## Generated pages

The site keeps no second copy of what the repository already says. Before every build, `scripts/prepare.mjs`
writes, from the repository's own files, pages that git ignores. Here `README.md`, `skills/`, `agents/` and `shared/` are
those of the plugin's folder, `plugins/pm-skills/`:

| Page | Written from |
| --- | --- |
| `skills/<name>/` | `skills/<name>/README.md`: the summary becomes the description, the body the page |
| `skills/` | The finder, then the "Included components" and "Agents" sections of `README.md` |
| `start/` | The Installation, Quick start, Hooks, Requirements and Limitations sections of `README.md`, after an opening kept in `prepare.mjs` |
| `guide/<name>/` | `docs/<name>.md`, the user guide: its `title` and `description` are in its front matter |

Relative links in a README point to the skill pages or to the repository on GitHub, and each page's edit link
opens its source. The first time a section names a skill or an agent, the name leads to its page: `prepare.mjs` adds
those links as it writes the pages, in both languages (`src/lib/names.mjs`), so the READMEs and the translations carry
none. The sidebar groups the skills by the first domain of each row in `README.md`'s components
table (`src/lib/catalog.mjs`), so a new skill appears without touching the site; a skill directory missing from
the table, or a row with no directory, fails the build.

A page of `docs/` shows a component of the site with a line of its own, `<!-- site: Name -->`, which GitHub does not
show: `prepare.mjs` puts `src/components/guide/Name.astro` there and writes the page as MDX. Links between pages of
`docs/` are relative, so they work on GitHub too. A new page also needs its entry in the sidebar (`astro.config.mjs`) and
its Italian title (`scripts/i18n.mjs`).

`src/data/relations.json` holds what each skill and agent reads (`reads`), keeps (`creates`, `updates`) and works with
(`worksWith`, the sum of `proposesTo`, `suggests` and `starts`), and what it `writes` besides registers. From it come
"Works with" on every skill and agent page, the table of the registers, the map and the view of the relations. `alsoNames`
lists what a tool's file names without working with it, `inOtherWords` the registers it reads but calls by another name.
`tests/test_relations.py`, which runs on every pull request, compares the file with `skills/`, `agents/` and
`shared/handoff.md`: it sees a skill, an agent, a keeper or a name added or removed, not a relation that changes kind while the names stay, which takes a reader.

The **finder**, on the home page and on `skills/`, leads from a need to a skill. `src/lib/needs.mjs` reads the needs
from each README: the titles under `## Use cases`, the words quoted after `**Action:**`, the command
the action begins with and the phrases of `## Usage`; in Italian, from the fresh translations. `prepare.mjs` writes them to `src/generated/skills.json`, also
ignored by git. A README without use cases fails the build. `needs.test.mjs` holds the needs that must find their skill.

## The home page

`src/components/home/` holds the home page, one component per part: a week of an invented project, Acme Portal. What
the reader confirms or leaves out on Monday (`state.ts`) changes what the other days show; a part names the state it
needs with `data-if`, and the HTML is the state the page starts from. The words are in `text.en.ts` and `text.it.ts`.

What the page shows of the plugin comes from the plugin: `week.mjs` holds the invented registers, and
`week.test.mjs` gives them to the validators and to `pm_backlog.py` in `shared/scripts/`. The dates of the forecast are in
`forecast.json`, computed by `forecast.py`; after a change to the history in `week.mjs` or to the script, write them
again with `node scripts/forecast.mjs`. The tests need `python3`.

## Translations

The Italian copy of each generated page is a committed file under `i18n/it/`, with the page's path:
`i18n/it/skills/<name>.md`, `i18n/it/skills/index.md`, `i18n/it/start.md`, `i18n/it/guide/<name>.md`. The READMEs and `docs/` stay the only English
source, and the skill directories stay as the plugin installs them. A translation's front matter records where
it comes from:

```yaml
---
source: "plugins/pm-skills/skills/risk-register/README.md"   # the file the English page is written from
sourceHash: "3f1c0a9b2e7d4c61"                                 # the English description and body it was translated from
title: "Guida alla skill risk-register"
description: "Gestisce RISKS.md, il registro di minacce e opportunità con valutazione, risposta e owner."
---
```

Its body keeps the links of the English page (`/pm-skills/skills/...`); `prepare.mjs` sends them to the Italian
pages and points the edit link to the English README. It writes the Italian page only while `sourceHash`
matches the English text it generates now. When a README changes, its Italian page goes back to the English
fallback, with Starlight's notice and `noindex`, and the build prints a warning without failing, so a README
change never blocks a deploy. A malformed translation, or one whose title or description the gates would
reject, falls back and warns in the same way. `pnpm i18n:status` lists what is missing, stale or invalid, and
the translations no page comes from any more, after a skill is renamed or removed (`--strict` exits 1 on
any).

To translate them again:

```bash
node scripts/i18n.mjs export ../.scratch/en     # the English text of each missing or stale page, with its hash
# translate each <file>.md into ../.scratch/en/out/<file>.md, keeping the description as its first paragraph
node scripts/i18n.mjs import ../.scratch/en     # writes i18n/it/, with the hash recorded at export
```

Translations use the terms of `shared/glossary/it.md`. Code, commands, file names and the names of skills,
registers and fields stay in English; the examples of what a user asks are translated. Import refuses a
description outside 70-160 characters rather than cutting it, and the Italian titles are fixed by `scripts/i18n.mjs`
so that every full title stays within 30-60 characters.

## Layout

| Path | What it holds |
| --- | --- |
| `astro.config.mjs` | One call to the harness's `defineSiteConfig`: title, value proposition, navigation, sidebar |
| `src/content/docs/` | Hand-written pages: the home page (one component) and the agent pages, English at the root and Italian under `it/` |
| `src/lib/catalog.mjs` | Reading the skills and their domains from `README.md`, with the domains' Italian labels |
| `src/lib/markdown.mjs` | Telling fenced code from text, so that headings, rows and links in examples are left alone |
| `src/lib/names.mjs` | Linking the names of skills and agents to their pages |
| `src/lib/needs.mjs`, `src/lib/skills.mjs` | Reading the needs each skill answers, and searching them |
| `src/components/finder/` | The finder |
| `src/components/home/` | The home page |
| `src/components/guide/` | The diagrams, tables and relations of the guide |
| `src/data/relations.json` | What each skill and agent reads, writes and works with |
| `docs-check.json` | What the documentation check of the `site-kit` plugin (`ds-docs`) needs to know of this site |
| `scripts/forecast.mjs` | Writes the figures of the home page's forecast |
| `scripts/prepare.mjs` | Writes the generated pages before each build, and their fresh translations |
| `scripts/i18n.mjs` | The translations' format, freshness check, status, export and import |
| `i18n/it/` | The Italian translations of the generated pages |
| `check.mjs` | The source check |

## Writing a page

A hand-written page is a Markdown or MDX file with a `title` and a `description`. The gates want a full title
(`<title> · pm-skills`) of 30 to 60 characters and a description of 70 to 160. Every hand-written page has an
Italian twin with the same file name under `it/`.

- **Styles** come from the harness; the home page and the finder have their own next to their components, on the
  harness's tokens.
- **Links** between pages are absolute paths with the base: `/pm-skills/start/` in English,
  `/pm-skills/it/start/` in Italian, also for the English-only pages.
- Italian pages use the terms of `shared/glossary/it.md`.

Tone: a colleague explaining the plugin to a project manager. Exact, in full sentences, no marketing filler and no
claim the READMEs, `DESIGN.md` or the agent files do not support. An agent page distills its file in
`agents/` for a reader who uses the plugin; it does not repeat the agent's instructions.

## Publishing

`.github/workflows/pages.yml` writes the generated pages, checks the sources, runs `pnpm test`, builds the site with
the harness's build checks and runs the browser and preview gates on every push to `main` that touches the site, the
READMEs, `docs/`, the plugin's manifest (the home shows its version) or `shared/scripts/`, and deploys `site/dist/` to
GitHub Pages (the repository's Pages source must be "GitHub Actions").
