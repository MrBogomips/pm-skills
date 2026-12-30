---
title: "The flow-data-scout agent"
description: "Collects work item transitions in a CSV snapshot for flow metrics, delivery forecasts and release plans."
---

The `flow-data-scout` agent collects the history of a project's work items: when each one entered each state.

## What it does

It reads the work item histories from the issues tool declared in `TOOLS.md` and puts them into a CSV snapshot. The snapshot can include transitions from before the requested period: an item completed during the period may have started earlier, and that earlier transition matters for cycle time.

## Who calls it

Three skills call the agent; you do not ask for it directly.

| Skill | What it needs the history for |
| --- | --- |
| [`flow-metrics`](/pm-skills/skills/flow-metrics/) | Cycle time, throughput, WIP and work item age |
| [`delivery-forecast`](/pm-skills/skills/delivery-forecast/) | How many items the team can finish by a date, or when it can finish a given number |
| [`release-plan`](/pm-skills/skills/release-plan/) | The dates of a release and the items likely to make a given date |

## What it receives and returns

It receives the path of `PROJECT.md`, the period (180 days by default), the board or project to read and the item types to include. It returns the CSV snapshot, the period and scope covered, the gaps in the history and the status of each source it checked. The calling skill validates and saves the snapshot.

## Limits and model

The agent works in read-only mode. It returns no metrics or recommendations, leaves gaps visible, and excludes names, assignees, reporters and all other person fields.

It runs on `haiku`, a small and fast Claude model, because it only collects raw data and puts it into a fixed format.

Read the agent definition in [agents/flow-data-scout.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/flow-data-scout.md).
