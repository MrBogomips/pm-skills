---
title: Meetings, from the brief to the minutes
description: Prepare a meeting, write its minutes, hand decisions, risks and actions off to the registers and distribute the document without the internal notes.
area: stakeholders
type: operational
---

# Meetings, from the brief to the minutes

A meeting has four steps: prepare it, hold it, write the minutes, distribute them. The plugin helps with the first and
the last two.

<!-- site: MeetingDiagram -->

## 1. Prepare

Ask "prepare the steering committee of 23 November". `meeting-prep` goes over what is open in the registers: actions due,
decisions pending, high risks, change requests to decide, upcoming gates, questions left open. Then it asks you one question
at a time about the objective, the attendees and the agenda.

The result is a **meeting brief**, which is only for you: it may hold your position and the objections you expect. Only the
pre-reads go to the attendees.

## 2. Hold the meeting

Take notes, or let a tool record. The plugin does not transcribe or translate: it starts from what you give it.

## 3. Write the minutes

Give `meeting-minutes` your notes, a transcript, a file from the inbox or minutes written by someone else. In that last
case the text stays as it is, and the skill extracts decisions and actions from it.

Every action must have an owner and a due date: if they are missing, the skill asks for them or moves the point to the open
questions. When you are happy with the content, it proposes what to hand off to the registers the project declares:

| Raised in the meeting | Goes to |
|---|---|
| a decision | `decision-log` |
| a risk, new or changed | `risk-register` |
| a change request | `change-request` |
| an action | `action-log` |

The minutes are written as a draft first, because the registers cite them as their source. Then they receive the IDs and
become `issued`.

### A change request raised in a meeting

For each one you choose one of four options:

1. **Record it** as proposed, to be assessed later.
2. **Assess it now**, with `change-request`.
3. **Record it and reject it at once**: the skill asks who has the authority to do so.
4. **Do not record it**: a trace stays only in the internal notes.

### The internal notes

They are the last part of the minutes: a reservation, background the client should not read. Everything before them is
written to be distributed.

## 4. Distribute

Ask "export the minutes to Word" or "send the minutes". `publish-deliverable` always removes the internal notes, and uses
the renderer declared in `TOOLS.md`; if there is none, it proposes one. It sends only through a tool declared for writing,
after you confirm what goes where. Without one, it gives you the file and says that it was not sent.
