---
title: The project's folders
description: What is left on disk in a project that uses pm-skills. The declaration, the registers, the documents, the inbox, and how the files are named.
area: plugin
type: concept
---

# The project's folders

A project that uses the plugin has a short declaration, one register that lists the others, and documents placed where you
say. `/pm-skills:project-setup` prepares the base with you; every other register is created by its keeper.

## What is left on disk

```text
acme-portal/
├── AGENTS.md            declares PROJECT.md; "Working documents" section
├── PROJECT.md           identity, profile, file names, list of registers
├── TOOLS.md             Jira and GitHub, read only; a renderer for Word
├── TEAMS.md             ada-l, bo-k, cy-t
├── DECISIONS.md         decisions
├── RISKS.md             risks
├── CHANGES.md           change requests
├── ACTIONS.md           actions
├── GATES.md             gate reviews
├── SCHEDULE.md          schedule
├── BUDGET.md            budget
├── inbox/               incoming material, to be sorted
└── docs/
    ├── ACME-MB-004.md   meeting brief
    ├── ACME-MM-004.md   minutes
    └── ACME-SR-007.md   status report
```

A register is created when it is needed: no project has to have them all.

## The declaration

The project's instruction file, `AGENTS.md` or `CLAUDE.md`, holds a single line for the plugin:

```markdown
- Project register: `PROJECT.md`
```

Everything else starts from `PROJECT.md`, which lists the registers and where they are.

## The "Working documents" section

In the same instruction file, this section says where documents go. It has no fixed format: it only has to be clear which
folder each thing goes in.

```markdown
## Working documents

- Documents (reports, briefs, minutes): `docs/`
- Incoming material: `inbox/`
- Word and PDF generated from the documents: `docs/published/`
```

If it is missing, `project-setup` proposes one; the other skills ask once where to write and suggest noting it there.

## How documents are named

At setup you choose one of two schemes. A script works out the name.

| Scheme | Example | Suits |
|---|---|---|
| by date | `status-report/2026-11-27-status-report.md` | internal projects |
| coded | `ACME-SR-007.md` | projects with an external client |

In the second, `ACME` is the project's code, `SR` the type of document and `007` a number that grows for each type.

## Versions and history

Every document has a `version` in its frontmatter. A revision changes the same file and raises the version; git keeps the
history. If you choose to put the version in the name, every revision is a new file. This is why the project should be in
a repository: if there is none, `project-setup` proposes to create it.

Word and PDF files are always generated again from the Markdown document and never edited.
