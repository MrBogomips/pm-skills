---
title: "The register-reviewer agent"
description: "Checks project registers against each other or against collected facts and names the skill that can address each finding."
---

The `register-reviewer` agent checks the registers declared in `PROJECT.md` against each other for consistency or against collected project facts for alignment. It returns findings by severity and names the skill that maintains the relevant register, so you know where to address each issue.

No skill dispatches it; you ask for a register check when you want a wider view than the validators give. It has two modes:

- `consistency` (default) checks whether the records agree, catching issues such as a reference to a missing decision or a gate that points to a milestone not in the schedule. It also runs the validators for the declared registers.
- `alignment` compares what the registers say against dated facts already collected by `project-activity-scout` or `flow-data-scout`. This mode requires those facts and their time window.

Every finding comes with evidence for the discrepancy. Alongside the findings, the agent reports which checks passed, which registers it skipped and which facts it lacked.

The agent runs on `sonnet` because it needs to compare several structured files against rules and supplied facts within a defined set of checks. Working in read-only mode, it never queries external systems, edits a register or proposes replacement text or values. It never judges people either: it flags an overdue action as a fact about the entry and leaves missing evidence visible.

Read the agent definition in [agents/register-reviewer.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/register-reviewer.md).