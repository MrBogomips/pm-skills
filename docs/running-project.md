---
title: A project already under way
description: How to start using pm-skills in a project that has been running for a while, or that you are taking over. What to do now, what later, what to skip.
area: plugin
type: operational
---

# A project already under way

There is no need to rebuild the whole history. In a project that is under way, or that you are taking over, a few
registers are enough to start; the others are created when they are needed.

## The first day

1. **Install the plugin** and open Claude Code in the project's folder:
   [Install and get started](../plugins/pm-skills/README.md#installation).
2. **Run `/pm-skills:project-setup`.** It reads what is already there, such as the README, the git remotes and the tools it can
reach, and proposes `PROJECT.md` and `TOOLS.md`. You can stop after any section and go on another day.
3. **Ask "set up the team register".** If a list of the people already exists, `team-register` imports it. Then, if
`TOOLS.md` declares your code and issues tools, it offers to compare it with recent activity, and points out who is missing and who no longer seems active.

## The first week

| To know… | Ask | Skill |
|---|---|---|
| what can go wrong | "look for the project's risks" | `risk-register` starts from decisions, blocked issues, incidents, suppliers and releases; it writes only the risks you accept |
| who decides and who must be involved | "identify the stakeholders" | `stakeholder-register` finds them in decisions, minutes and documents |
| what has already been decided | "import these minutes", for the ones that matter | `meeting-minutes` extracts the decisions and proposes them to `decision-log` |
| whether you are late | "are we late?" | `schedule-check` reads the plan from a declared tool or from its register; if there is none, it offers to build it |
| what is due | "what do I have to do" | `action-log` gathers what is due in the registers |

Do you have a folder of documents from whoever was there before? Put them in the inbox and ask "triage the inbox": see
[The inbox](inbox.md).

## What you can skip

- **The full history.** Record the decisions still in force, not every past one.
- **The project charter and the WBS**, if the scope is already agreed elsewhere. The skills that read them work without
  them too, and say what they did not find.
- **The registers you will not use.** No skill requires them all: when one is missing, it says so and proposes to create
  it, or goes on.

## If you already used pm-skills 0.x

Run `/pm-skills:project-setup` again: it proposes the migration in one step, and you confirm it.

## After a month

Ask "check that the project's registers agree with each other": the `register-reviewer` agent lists what does not add up,
the most serious first. It is a quick way to find overdue entries and broken references.
