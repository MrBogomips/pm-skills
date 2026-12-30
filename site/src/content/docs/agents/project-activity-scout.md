---
title: "The project-activity-scout agent"
description: "Summarizes recent activity from the project's tools by team member or for the project as a whole."
---

The `project-activity-scout` agent gathers what happened recently in the project's tools.

## What it does

It reads the tools declared in `TOOLS.md` over a given period and writes a report, for the whole project or for specific team members.

## Who calls it

Five skills call the agent.

| Skill | What it needs the activity for |
| --- | --- |
| [`status-report`](/pm-skills/skills/status-report/) | Facts from the reporting period, such as completed issues and releases |
| [`sprint-review`](/pm-skills/skills/sprint-review/) | Evidence about the Sprint's work |
| [`team-register`](/pm-skills/skills/team-register/) | Comparing the team register with recent activity in the code and issue tools |
| [`assignment-advisor`](/pm-skills/skills/assignment-advisor/) | Suggesting who could take a task or review a pull request or document |
| [`risk-register`](/pm-skills/skills/risk-register/) | Looking for new risks, when there is a lot to read |

## What it receives and returns

It receives the path of `PROJECT.md`, the kind of report, the period (42 days by default) and, for a report per person, the members to cover. It returns a Markdown report:

- per person, the pull requests authored or reviewed, issue counts, the latest activity and the accounts the team register does not map to a member;
- per project, issues, code, releases, incidents and main-branch CI, when the corresponding sources are available.

Both say which sources the agent could read.

## Limits and model

The agent works in read-only mode, with no file writes, comments, reviews or assignments. When it cannot access a source, the report says so and leaves the affected counts unknown. The calling skill interprets the facts and decides what to propose.

It runs on `haiku`, a small and fast Claude model, because it collects and summarizes raw facts in a fixed format.

Read the agent definition in [agents/project-activity-scout.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/project-activity-scout.md).
