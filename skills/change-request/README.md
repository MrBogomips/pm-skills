---
summary: For project managers - keeps CHANGES.md, the change log, with the impact of each request on scope, schedule, cost and risk, who decided and when, and its implementation.
---

# change-request

Keeps `CHANGES.md`, the project's change log. It raises a change request, assesses its impact on scope, schedule,
cost and risk from the project's registers and tools, has the analysis challenged before you rely on it, records the
decision and who took it, and marks the change implemented.

## Why

A change agreed in a corridor turns up later as a missed date or an invoice nobody expected. This skill puts every
change through the same path: what is asked and why, what it does to scope, schedule, cost and risk with the facts
behind each impact, a critical review of that analysis, a decision by the approvers your project names, and a link
to the decision log. It never invents an approver, an estimate or a rate, and never rewrites a request already
decided; the validator checks the format of the log.

## Use cases

### Assess a change the client asked for

**Context:** In the steering committee the client asks to add single sign-on for partners before the December
release.

**Action:** Ask "raise a change request: SSO for partners before the December release, asked by the client".

**Result:** CR-004 is raised as proposed; the skill reads the backlog, the capacity register, the schedule and the
rates per role, drafts the four impacts with their sources, has the critical reviewer challenge them (with a
stronger model, announced beforehand, because three impacts are not `none`), and names the approvers the project's
tailoring requires above its threshold.

### Record the decision

**Context:** The steering committee approved CR-004 on 2026-11-27.

**Action:** Ask "CR-004 approved by the steering committee on 27 November".

**Result:** CR-004 moves to approved with who decided and when; the skill offers a handoff for the decision log
and proposes the new risk the change creates for the risk register, each as a handoff to the skill that keeps that register, only if you agree.

### Close the loop

**Context:** The SSO work was released.

**Action:** Ask "mark CR-004 as implemented".

**Result:** CR-004 moves to implemented with the release date, checked against the release the tools show.

## Usage

Ask in your own words ("change request", "assess the impact of this change") or run `/pm-skills:change-request`.
Without a change log the skill starts by setting one up.

## Inputs and outputs

- Reads `PROJECT.md` (declared in `AGENTS.md` or `CLAUDE.md`), the `change-request` section of `TAILORING.md`,
  the risk register, decision log, team, capacity, schedule and budget registers, and the project's tools by capability
  (issues, schedule, costs, releases) as listed in `TOOLS.md`.
- Writes `CHANGES.md` in the format of [`shared/registers/changes.md`](../../shared/registers/changes.md), and once,
  with your consent, the `Change log` line in `PROJECT.md`.
- With your agreement, hands off a decision to `/pm-skills:decision-log` and new risks to `/pm-skills:risk-register`, which write them; it also accepts change requests handed off by other skills, for example from meeting minutes.
- A request can be rejected at once, without an assessment, by whoever has the authority; the log records it as `Recommendation: not assessed`.
- Dispatches the `pm-critical-reviewer` agent on every impact analysis.

## Requirements

A project register (`/pm-skills:project-setup`). The tools register is optional: without it the impacts rest on
what you tell the skill and on the registers, and it says which sources it could not read. Approval thresholds and
approvers come from `rules` in `TAILORING.md`; without them the skill asks who decides.

## Limitations

- Effort and cost come from your estimates and the rates of the budget register or the costs tool; the skill does not estimate.
- The decision log and the risk register are not written here: decisions and risks go to their keepers,
  `/pm-skills:decision-log` and `/pm-skills:risk-register`, as handoff proposals.
- A decided request is not rewritten: a change of mind is a new request.
