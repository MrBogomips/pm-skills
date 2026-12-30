---
title: "The pm-critical-reviewer agent"
description: "Reviews project plans, estimates and deliverables using the supplied evidence and ranks findings by severity."
---

The `pm-critical-reviewer` agent challenges a draft before it goes out: a plan, an estimate, a risk response, an impact analysis or a deliverable.

## What it does

It tests whether the draft is supported by the evidence and gives its intended readers enough to decide or act. It looks for what is missing, inconsistent, optimistic or not backed by facts.

## Who calls it

Six skills call the agent.

| Skill | What the agent reviews |
| --- | --- |
| [`risk-register`](/pm-skills/skills/risk-register/) | Responses to high risks |
| [`change-request`](/pm-skills/skills/change-request/) | Every impact analysis |
| [`estimate`](/pm-skills/skills/estimate/) | An estimate before it goes to a client or into a change request |
| [`project-charter`](/pm-skills/skills/project-charter/) | The draft charter |
| [`phase-gate-review`](/pm-skills/skills/phase-gate-review/) | A draft gate assessment before decision-makers see it |
| [`status-report`](/pm-skills/skills/status-report/) | Reports intended for a steering committee or a client |

## What it receives and returns

It receives the draft, its purpose and audience, the paths of the registers that bear on it and the facts already collected from the tools. It returns findings ranked by severity, separating what should not go out as it is from what a reader is likely to challenge and what is minor. Each finding is tied to a passage or fact and paired with a question or a concrete fix. The agent also records what holds up under review and which facts it lacked.

## Limits and model

The review is read-only and limited to the supplied material. The agent never queries project tools, rewrites the draft or treats a guess as a fact, and it never judges anyone's performance, competence or conduct.

It runs on `opus`, a Claude model suited to demanding reasoning, because the review requires weighing claims against evidence, spotting omissions and judging whether a proposed response fits the risk. When the text goes to a steering committee or a client, the calling skill moves the review to `fable`, a stronger model. [`change-request`](/pm-skills/skills/change-request/) also does so when a change has three or more impacts. The skill tells you before it starts the review, and you can decline: the review then runs on `opus`.

Read the agent definition in [agents/pm-critical-reviewer.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/pm-critical-reviewer.md).
