---
title: "The project-activity-scout agent"
description: "Summarizes recent activity from the project's tools by team member or for the project as a whole."
---

The `project-activity-scout` agent gathers recent activity from the tools declared in `TOOLS.md`. It returns a Markdown report for a project or for specified team members over a given period, and records which sources it could access.

[`status-report`](/pm-skills/skills/status-report/) calls it for facts from the reporting period, such as completed issues and releases. [`sprint-review`](/pm-skills/skills/sprint-review/) uses it to gather evidence about the Sprint’s work. [`team-register`](/pm-skills/skills/team-register/) uses it when reconciling the team register with recent activity in the code and issues tools. [`assignment-advisor`](/pm-skills/skills/assignment-advisor/) requests recent activity when suggesting who could take a task or review a pull request or document.

In a per-person report, you can see pull requests authored or reviewed, issue counts, the latest activity, and accounts the team register does not map to a member. A per-project report covers issues, code, releases, incidents, and main-branch CI when the corresponding sources are available.

The agent runs on `haiku` because it collects and summarizes raw facts in a fixed format. It works in read-only mode, with no file writes, comments, reviews, or assignments. The report flags access problems and leaves affected counts unknown. The calling skill interprets the facts and decides what to propose.

Read the agent definition in [agents/project-activity-scout.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/project-activity-scout.md).
