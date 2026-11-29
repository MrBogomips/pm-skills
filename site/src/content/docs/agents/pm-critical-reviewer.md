---
title: "The pm-critical-reviewer agent"
description: "Reviews project plans, estimates, and deliverables and ranks findings by severity using the evidence supplied."
---

The `pm-critical-reviewer` agent tests whether a draft is supported by the evidence and gives its intended readers enough to decide or act. It returns findings ranked by severity, each tied to a passage or fact and accompanied by a question or a concrete fix.

[`risk-register`](/pm-skills/skills/risk-register/) calls it to test responses to high risks. [`change-request`](/pm-skills/skills/change-request/) calls it for every impact analysis, and [`estimate`](/pm-skills/skills/estimate/) uses it before an estimate goes to a client or into a change request. [`project-charter`](/pm-skills/skills/project-charter/) calls it on the draft charter, and [`phase-gate-review`](/pm-skills/skills/phase-gate-review/) uses it before decision-makers see a draft gate assessment. [`status-report`](/pm-skills/skills/status-report/) calls it for reports intended for a steering committee or a client.

The agent runs on `opus` by default because the review requires weighing claims against evidence, spotting omissions, and judging whether a proposed response fits the risk. Its findings separate what should not go out as it is from what a reader is likely to challenge and what is minor. It also records what holds up under review and which facts it would need to resolve open points.

The review is read-only and limited to the supplied material. The agent never queries project tools, rewrites the draft, judges anyone’s performance, competence, or conduct, or treats a guess as a fact.

Read the agent definition in [agents/pm-critical-reviewer.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/pm-critical-reviewer.md).
