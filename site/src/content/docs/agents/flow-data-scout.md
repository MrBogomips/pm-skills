---
title: "The flow-data-scout agent"
description: "Collects work item transitions in a CSV snapshot for flow metrics, delivery forecasts and release plans."
---

The `flow-data-scout` agent reads work item histories from the issues tool declared in `TOOLS.md`. It returns a CSV snapshot showing when each item entered each state, along with the period and scope covered, gaps in the history and the status of each source it checked.

The plugin calls the agent through three skills:

- [`flow-metrics`](/pm-skills/skills/flow-metrics/) calculates cycle time, throughput, WIP and work item age.
- [`delivery-forecast`](/pm-skills/skills/delivery-forecast/) forecasts how many items the team can finish by a date or when it can finish a given number.
- [`release-plan`](/pm-skills/skills/release-plan/) forecasts release dates and shows which items are likely to make a given date.

The snapshot can include transitions from before the requested period. For example, an item completed during the period may have started earlier, and that earlier transition matters for cycle time. The output leaves gaps visible and excludes names, assignees, reporters and all other person fields.

Because `flow-data-scout` only collects raw data and puts it into a fixed format, it runs on `haiku`. It works in read-only mode and returns no metrics or recommendations; the calling skill validates and saves the snapshot.

Read the agent definition in [agents/flow-data-scout.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/flow-data-scout.md).