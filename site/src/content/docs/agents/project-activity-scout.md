---
title: "The project-activity-scout agent"
description: "Summarizes recent activity from the project's tools by team member or for the project as a whole."
---

The `project-activity-scout` agent gathers recent activity from the tools declared in `TOOLS.md` over a given period. It returns a Markdown report for the project or for specific team members and records which sources it could access.

These skills call `project-activity-scout`:

- [`status-report`](/pm-skills/skills/status-report/) pulls facts from the reporting period, such as completed issues and releases.
- [`sprint-review`](/pm-skills/skills/sprint-review/) gathers evidence about the Sprint's work.
- [`team-register`](/pm-skills/skills/team-register/) reconciles the team register with recent activity in the code and issue tools.
- [`assignment-advisor`](/pm-skills/skills/assignment-advisor/) looks up recent activity when suggesting who could take a task or review a pull request or document.

What the report contains depends on its scope. A per-person report lists pull requests authored or reviewed, issue counts, the latest activity and accounts the team register does not map to a member. A per-project report covers issues, code, releases, incidents and main-branch CI when the corresponding sources are available.

Because the agent collects and summarizes raw facts in a fixed format, it runs on `haiku`; the calling skill interprets those facts and decides what to propose. It works in read-only mode, with no file writes, comments, reviews or assignments. When it encounters access problems, the report flags them and leaves affected counts unknown.

Read the agent definition in [agents/project-activity-scout.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/project-activity-scout.md).