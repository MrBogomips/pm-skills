---
title: A week with Acme Portal
description: Five days of an invented project. What the project manager writes, which skill starts, what they confirm and which file changes.
area: plugin
type: operational
---

# A week with Acme Portal

Acme Portal is an invented project, in the last weeks before its release. We follow the project manager from Monday to
Friday: what they write, what they confirm, what they find on disk. The project is already set up; if yours is not, start
from [Install and get started](../plugins/pm-skills/README.md#installation).

| Day | What they write | Skill | Files that change |
|---|---|---|---|
| Monday | "write the minutes of today's steering committee" | `meeting-minutes` | minutes, decisions, risks, changes, actions |
| Tuesday | "who moved the go-live, and why?" | `decision-log` | none |
| Wednesday | "when will the 20 remaining items be done?" | `delivery-forecast` | flow data, if they confirm |
| Thursday | "assess the impact of CR-002" | `change-request` | changes, decisions |
| Friday | "the status report" | `status-report` | report |

## Monday: the minutes

The meeting is over. The project manager pastes the notes and writes:

> write the minutes of today's steering committee

`meeting-minutes` prepares the draft and asks for what is missing, for example the due date of an action. For the client's
request it offers [four options](meetings.md): the project manager chooses to record it and assess it later. Then come four proposals.

| Said in the meeting | Keeper | ID |
|---|---|---|
| The go-live moves to 15 January | `decision-log` | D-004 |
| The payment test environment is unstable | `risk-register` | R-002 |
| The partners could sign in with their own account | `change-request` | CR-002 |
| Ask the supplier when it will be stable | `action-log` | AC-002 |

**What they confirm.** The text of the draft; which proposals to hand off to the registers; the writing of the minutes;
finally each entry, when its keeper shows it. For the risk, the skill also proposes probability, impact, strategy,
response and review date, and asks for the owner.

**What is left on disk.** `docs/ACME-MM-004.md`, with the IDs in place, and four updated registers. `DECISIONS.md` has one
more entry:

```markdown
## D-004 Go-live on 15 January

- Date: 2026-11-23
- Status: accepted
- Decided by: Steering committee
- Context: The acceptance tests need more time.
- Decision: Release 2.0 goes live on 15 January 2027 instead of 18 December.
- Source: `docs/ACME-MM-004.md`
```

## Tuesday: a question

A developer asks why the date changed. The project manager passes the question on:

> who moved the go-live, and why?

`decision-log` answers from the register: the steering committee, on 23 November, because the acceptance tests need more
time (D-004). If the register held nothing, it would say so. **No file changes.**

## Wednesday: a forecast

> when will the 20 remaining items be done?

`delivery-forecast` takes the history of the work items from the issues tool, through the `flow-data-scout` agent, and has a
script compute three dates with their likelihood. It never gives a single date.

**What they confirm.** Whether to save the collected data in the `flow/` folder. The forecast stays in the conversation.

## Thursday: the client's request

> assess the impact of CR-002

`change-request` works out the effects on scope, schedule, cost and risk. The `pm-critical-reviewer` agent challenges them
and asks who guarantees the partners' directory. Because the assessment goes to the steering committee, the skill says
that it will use a more powerful model for this review; the project manager can decline, and the review runs on the usual
model. The committee approves, and the
project manager reports it:

> CR-002 was approved by the steering committee, today

**What they confirm.** The assessment, before it is written. After the committee's answer, the `approved` status; then the
handoff to `decision-log` and the new decision. D-005 moves the go-live to 29 January and replaces D-004, which stays in
the register as `superseded`. The last confirmation adds the reference to D-005 to CR-002.

The skill also proposes the risk the change brings with it, and suggests updating the project charter, the WBS, the
schedule and the budget, if the project has them.

**What is left on disk.** In `CHANGES.md`, CR-002 has the `approved` status, the cost, who decided and the reference to
D-005.

## Friday: the report

> the status report

`status-report` reads the registers again, takes what was finished from Jira and GitHub and writes the draft. The risks,
decisions and changes of Monday and Thursday are already there, with their IDs. At the end come the sources it read and
those it could not.

**What they confirm.** The report goes to the steering committee, so the skill announces that the critical review will use a more
powerful model; the project manager can decline the model, not the review. Then the draft, its issue and, if any, the handoff to the
registers of what the report brought to light. To send the report as a Word file there is `publish-deliverable`.

Before closing the week:

> what do I have to do?

`action-log` answers with a single list: the user guide to send on 30 November, the supplier to hear from by 1 December,
the gate review of 8 January and, last because it has no date, CR-002 to implement.

## What is left

One set of minutes, one report, perhaps a data file, and four registers richer than on Monday morning. Each entry has one
place where it is updated; the other documents cite it by its ID.
