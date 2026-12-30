---
title: Registers and their keepers
description: Which registers pm-skills keeps, which skill writes each one, how an entry passes from skill to skill and what happens if you edit them by hand.
area: plugin
type: concept
---

# Registers and their keepers

A register holds what must stay true from one week to the next: risks, decisions, actions, people. It is a Markdown file
in the project's repository.

## Registers and documents

| | Register | Document |
|---|---|---|
| What it is | a state that lasts and that other skills read again | a snapshot at a given date |
| Examples | risks, decisions, actions, team | status report, minutes, project charter |
| How it changes | entries are updated in place; a decision taken is not rewritten: a new one is recorded and replaces it | it is revised with a new `version`, usually in the same file |

## Who keeps what

Every register has one **keeper**: the only skill that writes it. The file names are the usual ones; `PROJECT.md` says
where each register is.

<!-- site: RegisterTable -->

The flow data collected from the issues tool are data files, not registers: the skills that compute them write them.

## How an entry passes from one skill to another

When a skill finds something that belongs in another register, it does not write it. It prepares a proposal for the
keeper: this is the **handoff**.

```mermaid
sequenceDiagram
  accTitle: How an entry gets into the register
  accDescr {
    A skill, for example meeting-minutes, shows you a proposal with no ID.
    You choose whether to hand it off. The keeper receives the accepted entries,
    asks for what is missing and shows the entry. Only after you confirm does it
    write and validate the entry in the register; then it returns the ID to the
    first skill, which puts it in its own document.
  }
  participant You
  participant Skill as meeting-minutes
  participant Keeper as decision-log
  participant File as DECISIONS.md
  Skill->>You: 1. proposal, no ID
  You->>Skill: 2. all, some, none
  Skill->>Keeper: 3. accepted entries
  Keeper->>You: 4. shows the entry
  You->>Keeper: 5. confirm
  Keeper->>File: 6. writes, validates
  Keeper-->>Skill: 7. returns the ID
%% ink1: You
%% ink2: Keeper
%% ink3: File
%% hot: You>Keeper
```

Accepting the proposal is not enough for the entry to be written: the keeper always shows you the change and waits for
your confirmation. A proposal looks like this:

```markdown
1. **Handoff to `/pm-skills:decision-log`**: add a decision
   - Register: `DECISIONS.md`
   - Source: `docs/ACME-MM-004.md`
   - Raised by: `meeting-minutes`
   - Fields:
     - Date: 2026-11-23
     - Decided by: Steering committee
     - Decision: Release 2.0 goes live on 15 January 2027.
```

- An inferred value is marked `(inferred)`; a missing one is left out, and the keeper asks you for it.
- Only you can start `project-setup` and `pm-tailoring`: for them, the proposal comes with the command ready to paste.
- A proposal you decline goes into no register.

**There are two exceptions.** Whoever creates a register adds the line that declares it to `PROJECT.md`. When
`project-setup` migrates a project from a 0.x version, it removes one line from the team register.

## What if I edit them by hand?

Registers are text files, so nothing prevents it, but the intended way is through the keeper: it assigns the ID, where there is one, checks
the references and validates the format. At the start of every session Claude receives a summary of the declared
registers, with the number of format errors in each: ask "are the registers in order?". The check does not see everything, for example a
decision already taken that was rewritten. Only the rules in `TAILORING.md` are meant to be written by hand too.

## A wider check

The `register-reviewer` agent compares the registers with each other: owners who are not in the team, cited decisions
that do not exist, gates that do not match the schedule, overdue entries. It only reads, and for each finding it names
the skill that can correct it. Given facts another agent collected, it also checks whether the registers still match the
real state of the project.

## The words of this guide

| Word | What it means |
|---|---|
| keeper | the one skill that writes a register |
| handoff | passing a proposal to the keeper |
| `Purpose`, `Scope`, `Mode` | in `TOOLS.md`: what a tool is for, what it covers, whether it is only read or can be written to |
| renderer | the tool that turns a Markdown document into Word, PDF or another format |
| `issued` | the status of a document you have approved; until then it is a `draft` |
| reuse ladder | before proposing a new skill, `pm-tailoring` checks whether one already available, a command or a script is enough |
| extension point | the place where a skill accepts a rule of the project |
