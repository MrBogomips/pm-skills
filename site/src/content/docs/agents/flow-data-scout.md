---
title: "The flow-data-scout agent"
description: "Collects work item transitions in a CSV snapshot for flow metrics, delivery forecasts, and release plans."
---

The `flow-data-scout` agent reads work item histories from the issues tool declared in `TOOLS.md`. It returns a CSV snapshot showing when each item entered each state, along with the period and scope covered, gaps in the history, and the status of each source it checked.

The plugin calls the agent through three skills. [`flow-metrics`](/pm-skills/skills/flow-metrics/) collects the history to calculate cycle time, throughput, WIP, and work item age. [`delivery-forecast`](/pm-skills/skills/delivery-forecast/) uses the history to forecast how many items the team can finish by a date or when it can finish a given number. [`release-plan`](/pm-skills/skills/release-plan/) uses it to forecast release dates and show which items are likely to make a given date.

The snapshot can include transitions from before the requested period. For example, the start of an item completed during the period can fall before it, and that earlier transition matters for cycle time. The calling skill validates and saves the snapshot.

The agent runs on `haiku` because its work consists of collecting raw data and putting it into a fixed format. It works in read-only mode. The output excludes names, assignees, reporters, and all other person fields. The agent leaves gaps visible and gives no metrics or recommendations.

Read the agent definition in [agents/flow-data-scout.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/flow-data-scout.md).
