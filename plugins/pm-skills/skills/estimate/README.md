---
summary: For project managers - three-point (PERT) and analogous estimates of effort and cost, every number from a script, with the rates per role of BUDGET.md.
---

# estimate

Turns the team's ranges and the project's past work into effort and cost estimates: PERT means and confidence levels,
analogies with past items, and cost from the rates per role in the budget register. The estimate is shown with its
assumptions; writing it into the issues tool, or handing its figures to a change request, takes your request.

## Why

A single number said in a meeting becomes a commitment. This skill keeps the range attached to every figure, says
which confidence level a total stands for, and computes everything with a script so nobody has to trust mental
arithmetic. When the estimate goes to the client or into a change request, the critical reviewer challenges it first
for optimism, missing work and unstated assumptions.

## Use cases

### Three-point estimate of a feature

**Context:** The team gives ranges for the five stories of the payment feature.

**Action:** Ask "three-point estimate of these five stories" with the ranges.

**Result:** Per story the PERT mean and standard deviation, the total at 50, 85 and 95%, the note that the totals use
a normal approximation, and the assumptions behind them.

### Quote for a change requested by the client

**Context:** Acme Corp asks for an export feature; `BUDGET.md` has the rates per role.

**Action:** Ask "how much will the export feature cost? It's for a quote to the client".

**Result:** Effort ranges, cost per role at the confidence level recommended for a quote, the reviewer's findings
folded in or listed as open points, and the suggestion to raise it with `/pm-skills:change-request`.

### Analogous estimate from past work

**Context:** The issues tool holds a similar integration finished three months ago.

**Action:** Ask "estimate the new integration based on the last one".

**Result:** The past item, its actual effort and how the new work differs, with proposed ranges you accept or adjust
before the script computes the totals.

## Usage

Ask in your own words ("how much effort is this", "how much will it cost") or run `/pm-skills:estimate`.

## Inputs and outputs

- Reads `PROJECT.md` (declared in `AGENTS.md` or `CLAUDE.md`), the `estimate` section of `TAILORING.md`, the
  budget register (rates per role), the team register (roles), and the issues and costs tools listed in `TOOLS.md`.
- Writes nothing in the project. Temporary inputs for the script stay in the session's scratch space.
- Dispatches `pm-critical-reviewer` on an estimate for the client, for a change request or for a fixed-price contract,
  or above a threshold set in `TAILORING.md`. For a quote to the client or a steering committee the review uses a
  stronger model: the skill says so beforehand, and you can decline.
- Writes estimates to the issues tool only through a tool declared with Mode `write`, after you confirm the itemized
  list. For a change request it suggests `/pm-skills:change-request` and gives it the figures.

## Requirements

Python 3 for the shared scripts. A project register (`/pm-skills:project-setup`) and, for cost, a budget register
(`/pm-skills:budget-tracker`); without rates the skill gives effort only.

## Limitations

- Totals at 50, 85 and 95% use a normal approximation that assumes independent items.
- The costs of several roles at 85% do not add up to an 85% total: the total cost is the expected one.
- Cost is labor by role; other costs only as you give them. No individual cost, ever.
- The skill does not store estimates; record them in a change request or the issues tool.
