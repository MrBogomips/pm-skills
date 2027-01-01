# AGENTS.md

The rules for every coding agent working in this repository.

## What this repository is

`pm-skills` is one Claude Code plugin: skills, agents and hooks that support everyday project management work on
any project, optimized for software. It is listed in the `mrbogomips` marketplace, which lives in its own repository
(`MrBogomips/claude-plugins`) and reads the version from
`plugins/pm-skills/.claude-plugin/plugin.json`:
`/plugin marketplace add MrBogomips/claude-plugins`, then `/plugin install pm-skills@mrbogomips`. Skills are invoked
as `/pm-skills:<name>`.

The plugin is Claude Code-only on purpose: skills share formats and scripts through `${CLAUDE_PLUGIN_ROOT}`, and the
plugin ships agents and hooks. It is not distributed through the `skills` CLI.

**Read `DESIGN.md` before adding or changing a skill, agent or hook.** It holds the design goals, principles and
patterns: what a skill is, what it leaves to the model, registers and documents, the project and tools registers,
hooks, agents and their models, the PMBOK, Scrum and Kanban coverage maps and the planned skills. This file holds
the operational rules only.

## Confidentiality

This repository is public. No client names, client data or client conventions in any file: examples, fixtures and
scenarios use an invented team and project (Acme). Projects where the plugin is tested stay out of the repository.

The list of forbidden terms lives outside the repository, in a local file named by `PM_SKILLS_FORBIDDEN_TERMS` (one
term per line, `#` for comments). `tests/validate.sh` checks every file against it when the variable is set, and
warns when it is not; set it before every pull request.

## Layout

The plugin lives in `plugins/pm-skills/`, because an install copies the plugin's whole folder and no file can be left
out. Only what users receive goes there; `tests/validate.sh` refuses any other entry at its
top level, and a plugin or a `skills/`, `agents/`, `hooks/` or `shared/` folder at the root. The documents of this repository write the paths of the plugin's files
from that folder: `shared/handoff.md` is `plugins/pm-skills/shared/handoff.md`.

```
plugins/pm-skills/                  the plugin: all that an install copies
  README.md                         the plugin's page: the site builds its list of skills and install page from it
  LICENSE                           a copy of the one in the root
  .claude-plugin/plugin.json        the plugin manifest: no `skills` field, no marketplace.json
  skills/<name>/SKILL.md            one directory per skill, with its README.md and references/ if needed
  agents/<name>.md                  subagents of the plugin
  hooks/hooks.json, hooks/*.py      hooks and their scripts
  shared/registers/<register>.md    the format of each project register: the single source, read by skills
  shared/documents/<type>.md        the format of each document type, and common.md for what they share
  shared/tools/<tool>.md            known pitfalls of a tool reached by several skills or agents
  shared/glossary/<language>.md     the plugin's terms in another language and back (it.md for Italian)
  shared/handoff.md                 the keeper of each register and how other skills hand changes off to it
  shared/integration-contract.md    what a project skill must respect to work with the plugin
  shared/scripts/                   Python stdlib scripts shared by skills and hooks
README.md                           what the repository is, with a link to the plugin's page
tests/                              validate.sh, selftest.sh, Python unit tests, fixtures/, scenarios/
docs/                               the user guide, which the site publishes: principles, patterns and practices
.claude/agents/, .claude/skills/    the repository harness: not part of the plugin (below)
site/                               the website (see site/README.md)
```

## Repository harness

Two kinds of skills and agents live in this repository, and they never mix:

- **The plugin**: `skills/`, `agents/` and `hooks/`, distributed to users. Nothing there serves the maintenance of
  this repository.
- **The harness**: `.claude/agents/` and `.claude/skills/`, which help maintain and evolve the plugin. Claude Code
  loads them in sessions opened in this repository; the plugin never loads them and users never receive them. They
  follow the writing rules below, but are not listed in the plugin's `README.md`, the coverage map or the user guide.

| Harness component | What it does |
|---|---|
| `.claude/agents/user-docs-reviewer.md` | reviews the user guide in `docs/` against a pull request's changes, read only |

## User guide

`docs/` holds the user guide: the principles, patterns and practices of the plugin, for the people who use it. It is the
only English source of the guide: the site publishes each page as `guide/<file name>/`, with the Italian translation in
`site/i18n/it/guide/` (see `site/README.md`). Each page starts with a frontmatter that `tests/validate.sh` checks:

```yaml
---
title: Registers and their keepers
description: Which registers pm-skills keeps and which skill writes each one.   # 70-160 characters, no ": "
area: plugin            # plugin, or a performance domain: governance, scope, schedule, finance, stakeholders, resources, risk
type: concept           # concept (why and how it works) or operational (how to do a job)
---
```

The components table of the plugin's `README.md` lists every skill, and the validator checks that none is missing.
`site/src/data/relations.json` says what every skill and agent reads, writes and works with; the site builds "Works with"
and the view of the relations from it, and `tests/test_relations.py` fails when the plugin and the file differ.

Every pull request that adds or changes a skill, agent, hook, register or document format updates the guide, its
translation and the relations in the same pull request, and has the guide reviewed by the `user-docs-reviewer` agent
before the pull request is opened.

## Writing rules

- Skills and agents are general purpose: frontmatter, `SKILL.md`, agents, READMEs and examples are in English, with
  terms English-speaking practitioners use; skills talk to the user and write documents in the user's language,
  with the terms of `shared/glossary/` (see `DESIGN.md`, Skill anatomy).
- The frontmatter `name` equals the directory (skills) or the file name (agents).
- Scripts are Python 3 standard library, macOS and Linux compatible; shell scripts are bash 3.2, with no `grep -P`
  and no `sed -i`.

Naming, registers, integrations, hooks and agents follow `DESIGN.md`.

## Version

Every pull request that changes what the plugin does bumps `version` in `.claude-plugin/plugin.json` once: patch for
a fix, minor for a new skill, agent or hook or a compatible extension, major when a component is renamed or removed
or its behavior changes incompatibly. Claude Code updates installed plugins only when the version changes.

## Verification

From the repository root (requires `jq`):

```bash
bash tests/selftest.sh                                  # the validator's own tests
PM_SKILLS_FORBIDDEN_TERMS=<local file> bash tests/validate.sh   # plugin structure and confidentiality
python3 -m unittest discover -s tests -p 'test_*.py'    # shared scripts and hooks (also with /usr/bin/python3)
claude plugin validate plugins/pm-skills --strict       # manifest schema
```

Skills and agents are checked with the manual scenarios in `tests/scenarios/<component>/`. To try the plugin without
installing it: `claude --plugin-dir plugins/pm-skills`.

## Working documents

- **Authoritative**: `DESIGN.md`, `docs/` and `plugins/pm-skills/`.
- **AI working material** (brainstorms, plans, decision logs) stays in the session scratchpad; nothing is written to
  the repository for it. Tool defaults such as `docs/superpowers/...` follow this rule too.

## Git / PR Working Policy
- Worktree usage: disabled
- Worktree location: n/a (topic branch in main checkout)
- Base branch: main
- Recorded on: 2026-11-23
