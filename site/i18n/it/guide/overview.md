---
source: "docs/overview.md"
sourceHash: "3843080c2b8322ae"
title: "pm-skills in breve"
description: "Che problema risolve pm-skills, come lavora in un progetto, quali regole segue e da dove cominciare, con una mappa dei registri e delle skill."
---

pm-skills è un plugin per Claude Code che aiuta chi guida un progetto a registrare ciò che si decide e a renderne conto.

## Il problema

Le informazioni di un progetto stanno in tanti posti: il codice, Jira, il calendario, i verbali, la memoria di chi c'era. Per scrivere un report bisogna raccoglierle ogni volta, e dopo qualche mese nessuno ricorda perché si è scelta una strada.

## Il plugin al lavoro

Una **skill** è un compito che il plugin sa svolgere: scrivere un verbale, valutare una modifica, preparare un report. Le skill sono 35. Quasi tutte si avviano chiedendo a parole; `project-setup`, `pm-tailoring` e `pm-coach` partono solo con il loro comando.

Ciò che deve durare finisce nei **registri**: file di testo nel repository del progetto, uno per tipo. Ogni registro ha una skill custode, l'unica che lo scrive. Le altre lo leggono, così ciò che registri lunedì è nel report di venerdì.

<!-- site: MapDiagram -->

Per vedere chi legge e chi scrive ciascun registro, apri [Registri e skill, chi lavora con chi](/pm-skills/guide/relations/).

## Il metodo

- **Decidi tu.** Le skill propongono; scrivono solo dopo la tua conferma.
- **Una cosa sta in un posto solo.** Una decisione è nel registro delle decisioni, e tutti gli altri documenti la citano con il suo ID.
- **Le fonti sono dichiarate.** Ogni risultato distingue ciò che è stato letto, ciò che è stato dedotto e ciò che non era raggiungibile.
- **I calcoli li fanno gli script.** Previsioni, cammino critico e indici di costo vengono da script verificati.

Il resto è in [Principi](/pm-skills/guide/principles/).

## Da dove cominciare

| Se… | Comincia da |
|---|---|
| il progetto parte adesso | [Installazione e primi passi](/pm-skills/start/), poi `project-charter` |
| il progetto è già in corso | [Progetto già in corso](/pm-skills/guide/running-project/) |
| vuoi vedere prima come funziona | [Una settimana con Acme Portal](/pm-skills/guide/a-week/) |
| hai già un compito in mente | [Tutte le skill](/pm-skills/skills/) |
