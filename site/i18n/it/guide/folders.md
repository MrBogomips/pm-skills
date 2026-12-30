---
source: "docs/folders.md"
sourceHash: "93f3c48d8423850b"
title: "Le cartelle del progetto"
description: "Che cosa resta su disco in un progetto che usa pm-skills: la dichiarazione, i registri, i documenti, l'inbox, e come si chiamano i file."
---

Un progetto che usa il plugin ha una dichiarazione breve, un registro che elenca gli altri, e documenti messi dove dici tu. La base la prepara con te `/pm-skills:project-setup`; ogni altro registro nasce con la sua skill custode.

## Che cosa resta su disco

```text
acme-portal/
├── AGENTS.md            dichiara PROJECT.md; sezione «Working documents»
├── PROJECT.md           identità, profilo, nomi dei file, elenco dei registri
├── TOOLS.md             Jira e GitHub in lettura, un renderer per Word
├── TEAMS.md             ada-l, bo-k, cy-t
├── DECISIONS.md         decisioni
├── RISKS.md             rischi
├── CHANGES.md           richieste di modifica
├── ACTIONS.md           azioni
├── GATES.md             revisioni di fase
├── SCHEDULE.md          cronoprogramma
├── BUDGET.md            budget
├── inbox/               materiale in arrivo, da smistare
└── docs/
    ├── ACME-MB-004.md   scheda di preparazione della riunione
    ├── ACME-MM-004.md   verbale
    └── ACME-SR-007.md   report di avanzamento
```

Un registro nasce quando serve: nessun progetto deve averli tutti.

## La dichiarazione

Il file di istruzioni del progetto, `AGENTS.md` o `CLAUDE.md`, contiene una sola riga per il plugin:

```markdown
- Project register: `PROJECT.md`
```

Tutto il resto parte da `PROJECT.md`, che elenca i registri e dove si trovano.

## La sezione «Working documents»

Nello stesso file di istruzioni, questa sezione dice dove vanno i documenti. Non ha un formato fisso: basta che si capisca in quale cartella va ogni cosa.

```markdown
## Working documents

- Documenti (report, schede, verbali): `docs/`
- Materiale in arrivo: `inbox/`
- Word e PDF generati dai documenti: `docs/published/`
```

Se manca, `project-setup` ne propone una; le altre skill chiedono una volta dove scrivere e suggeriscono di annotarlo lì.

## Come si chiamano i documenti

Alla configurazione scegli uno di due schemi. Il nome lo calcola uno script.

| Schema | Esempio | Adatto a |
|---|---|---|
| per data | `status-report/2026-11-27-status-report.md` | progetti interni |
| con codice | `ACME-SR-007.md` | progetti con un cliente esterno |

Nel secondo, `ACME` è il codice del progetto, `SR` il tipo di documento e `007` un numero progressivo per tipo.

## Versioni e storia

Ogni documento ha una `version` nell'intestazione. Una revisione cambia lo stesso file e aumenta la versione; la storia la conserva git. Se scegli di mettere la versione nel nome, ogni revisione è un file nuovo. Per questo il progetto dovrebbe stare in un repository: se non c'è, `project-setup` propone di crearlo.

Word e PDF si rigenerano sempre dal documento Markdown e non si modificano.
