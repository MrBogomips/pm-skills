---
title: "The register-reviewer agent"
description: "Checks project registers against each other or against collected facts and names the skill that can address each finding."
---

The `register-reviewer` agent checks the project's registers more widely than the validators do.

## What it does

It checks the registers declared in `PROJECT.md` in one of two modes:

- `consistency` (default) checks whether the records agree, catching issues such as a reference to a missing decision or a gate that points to a milestone not in the schedule. It also runs the validators for the declared registers.
- `alignment` compares what the registers say with dated facts already collected by [`project-activity-scout`](/pm-skills/agents/project-activity-scout/) or [`flow-data-scout`](/pm-skills/agents/flow-data-scout/).

## How to ask for it

No skill calls it: you ask for the check in your own words, for example "check that the project's registers agree with each other". You can also name the agent.

## What it receives and returns

It receives the path of `PROJECT.md` and the mode; for `alignment`, also the facts and the period they cover. It returns findings by severity, each with the evidence for the discrepancy and the skill that maintains the register to correct. It also reports which checks passed, which registers it skipped and which facts it lacked.

## Limits and model

The agent works in read-only mode: it never queries external systems, edits a register or proposes replacement text or values. It never judges people either: an overdue action is a fact about the entry.

It runs on `sonnet`, a mid-range Claude model, because it compares several structured files against rules and supplied facts within a defined set of checks.

Read the agent definition in [agents/register-reviewer.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/register-reviewer.md).
