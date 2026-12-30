---
title: The principles of the plugin
description: The rules every skill of pm-skills follows. You decide, nothing is written without your confirmation, sources are stated, people are not judged.
area: plugin
type: concept
---

# The principles of the plugin

The plugin follows a few rules, the same in every skill. They tell you what to expect and what it will not do, even if
you ask.

## You decide, the plugin proposes

A skill prepares, analyses and suggests. It does not take the decisions that are yours: who approves a change request,
who owns an action, whether a risk is high enough to act on. When a fact is missing, it asks.

## Show first, then write

Every change to the project's files is shown to you and made only after you confirm. An operation on several entries is
confirmed on the itemized list. The same holds for what a skill proposes to another skill's register: see
[Registers and their keepers](registers.md).

## It writes to external systems only if you declared it

A comment, an assignment, a change of status, a message: a skill makes them only through a tool declared in `TOOLS.md`
with `Mode: write`, and only after you confirm that write. A tool declared `read` is only read.

## It says what it read and what it did not

Every result separates what comes from a source, what was inferred and what was not available. A gap is not filled with a
guess: the skill names the source it could not read.

## About people, only the facts of the work

The project's files live in a repository that others read. They hold no sensitive personal data, such as health, the
reason for an absence, private contacts or what a person costs, and no judgments. They may hold what the project needs:
availability by period, with no reason, and measurable results. When a skill suggests who should take a piece of work, it
does so to assign it, and explains why.

## Scripts do the calculations

Cost indices and the forecast at completion, critical path, three-point estimates, delivery forecasts, flow metrics and
date calculations come from tested scripts that ship with the plugin. The figures they start from come from the
registers, from your tools or from you.

## It works with the tools you have

A skill does not depend on a product. It asks for a capability, such as `issues` or `code`, and uses the project's tool
that offers it. Which tools there are, how to reach them and whether they can be written to is said once, in `TOOLS.md`,
kept by `project-setup`.

## It speaks your language

Write in the language you prefer: the skill answers in the same one. Documents come out in the language `PROJECT.md` gives
as `Deliverable language`, when it gives one. If your project has words of its own, such as "highlight report" for the
status report, you record them with `/pm-skills:pm-tailoring` for the skills that
have to use them, and they stay.

## It adapts, but does not loosen the rules

With `/pm-skills:pm-tailoring` you adapt a skill to the way you work, with the lightest change that is enough. You can add
the sponsor's approval; you cannot remove the confirmation before a write.
