---
title: "The register-reviewer agent"
description: "Checks project registers against each other or against collected facts and names the skill that can address each finding."
---

The `register-reviewer` agent checks the registers declared in `PROJECT.md` for consistency with each other or for alignment with collected project facts. It returns findings by severity and names the skill that keeps the relevant register, so you know where to address each issue.

No skill dispatches it: you ask for a check of the registers when you want a wider view than the validators give. It has two modes. The default, `consistency`, checks whether the records agree. For instance, it can detect a reference to a missing decision, or a gate that points to an absent milestone in the schedule. It also runs the validators for the declared registers. The `alignment` mode checks what the registers say against dated facts already collected by `project-activity-scout` or `flow-data-scout`. That review requires those facts and their time window.

The agent runs on `sonnet` because it needs to compare several structured files with rules and supplied facts within a defined set of checks. Alongside the findings, it reports which checks passed, which registers it skipped, and which facts it lacked. Each finding gives evidence for the discrepancy.

The agent works in read-only mode. It never queries external systems, edits a register, proposes replacement text or values, or judges people. It flags an overdue action as a fact about the entry and leaves missing evidence visible.

Read the agent definition in [agents/register-reviewer.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/register-reviewer.md).
