---
title: Registers and skills, who works with whom
description: For every register, skill and agent of pm-skills, who writes and who reads what, where entries go, which skills are suggested and which agents start.
area: plugin
type: concept
---

# Registers and skills, who works with whom

Choose a register, a skill or an agent to see who it works with. Each choice has its own address, which you can save or send to
someone.

<!-- site: Relations -->

## How to read the rows

| Row | What it means |
|---|---|
| Keeps | it is the keeper: it writes that register, after you confirm |
| Reads | it consults the register, if the project declares it, without changing it |
| Proposes entries to | it prepares a proposal that the keeper checks and shows you |
| Suggests | it points you to a useful skill, as a next step or when something is missing |
| Starts | it puts a read-only agent to work |

The other rows show the same relations from the other side. *Writes* is what a skill produces besides registers, and *Read
by* lists only skills.

Every skill reads `PROJECT.md`, when there is one. The `register-reviewer` agent reads every declared register, and `pm-coach`
those your question needs.
