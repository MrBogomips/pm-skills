---
title: pm-skills in brief
description: What problem pm-skills solves, how it works in a project, which rules it follows and where to start, with a map of its registers and skills.
area: plugin
type: concept
---

# pm-skills in brief

pm-skills is a plugin for Claude Code that helps whoever runs a project to record what is decided and to report on it.

## The problem

What a project knows is scattered: the code, Jira, the calendar, the minutes, the memory of those who were there. Every
report means gathering it again, and a few months later nobody remembers why one option was chosen over another.

## The plugin at work

A **skill** is a job the plugin can do: write minutes, assess a change, prepare a report. There are 35 skills. Nearly all
of them start when you ask in your own words; `project-setup`, `pm-tailoring` and `pm-coach` start only with their command.

What has to last goes into the **registers**: text files in the project's repository, one for each kind. Every register
has a keeper, the only skill that writes it. The others read it, so what you record on Monday is in Friday's report.

<!-- site: MapDiagram -->

To see who reads and who writes each register, open [Registers and skills, who works with whom](relations.md).

## The method

- **You decide.** Skills propose; they write only after you confirm.
- **Each thing has one home.** A decision is in the decision log, and every other document cites it by its ID.
- **Sources are stated.** Every result separates what was read, what was inferred and what could not be reached.
- **Scripts do the calculations.** Forecasts, critical path and cost indices come from tested scripts.

The rest is in [Principles](principles.md).

## Where to start

| If… | Start from |
|---|---|
| the project starts now | [Install and get started](../plugins/pm-skills/README.md#installation), then `project-charter` |
| the project is already under way | [A project already under way](running-project.md) |
| you want to see how it works first | [A week with Acme Portal](a-week.md) |
| you already have a job in mind | [Every skill](../plugins/pm-skills/README.md#included-components) |
