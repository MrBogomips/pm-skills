---
source: "plugins/pm-skills/skills/project-charter/README.md"
sourceHash: "1b2e140d90481362"
title: "Guida alla skill project-charter"
description: "Redige il project charter dai registri con revisione critica e propone i primi rischi, stakeholder e gate ai rispettivi registri."
---

Il documento raccoglie scopo, obiettivi e criteri di successo, ambito e fuori ambito, milestone, fasi e gate, vincoli, budget, rischi, stakeholder e autorità. La skill legge quanto è già presente nei registri, chiede solo ciò che manca, sottopone la bozza a revisione critica prima dell'emissione e propone le voci iniziali per i registri ancora vuoti.

## Perché

Un project charter scritto una sola volta in un programma di videoscrittura si disallinea dai registri nel giro di poche settimane e nessuno sa più dire quale versione sia stata approvata né perché sia cambiata. Questa skill costruisce il charter a partire dai registri e vi rimanda, annota chi lo ha approvato e quando, e lo revisiona solo quando lo richiede una modifica approvata. I registri avviati dal charter (rischi, stakeholder e gate iniziali) partono dal documento, così non devi inserire gli stessi dati due volte.

## Casi d'uso

### Redigere il charter al kick-off

**Contesto:** Acme Portal ha già un registro di progetto, un registro del budget e una roadmap, mentre i registri dei rischi e dei gate sono ancora vuoti.

**Azione:** Chiedi "redigi il project charter".

**Risultato:** Ottieni un charter con le milestone tratte dal cronoprogramma (o dalla roadmap, se il cronoprogramma manca) e il budget dal relativo registro, insieme a domande su scopo, obiettivi e autorità e ai rilievi del revisore critico. Infine ricevi un elenco numerato di rischi, stakeholder e gate iniziali da aggiungere ai registri: vengono inserite solo le voci che accetti.

### Revisionare dopo una modifica

**Contesto:** La richiesta di modifica CR-004, approvata la settimana scorsa, sposta il modulo dei pagamenti fuori ambito.

**Azione:** Chiedi "aggiorna il project charter per CR-004" (puoi scrivere in italiano: la skill risponde nella tua lingua).

**Risultato:** Vedi a confronto le modifiche all'ambito e, dopo la tua conferma, viene scritta una versione major con `change: CR-004`.

## Utilizzo

Chiedi con parole tue ("project charter", "revisiona il charter") oppure esegui `/pm-skills:project-charter`.

## Input e output

- Legge `PROJECT.md`, `TAILORING.md`, i registri degli stakeholder, dei rischi, delle decisioni, del budget, dei gate e delle modifiche, il cronoprogramma, la matrice RACI e la roadmap.
- Scrive il charter nella cartella della sezione Working documents del progetto, con il nome assegnato da `shared/scripts/doc_naming.py` e nel formato definito in [`shared/documents/project-charter.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/project-charter.md).
- Su tua conferma, passa i rischi, gli stakeholder e i gate iniziali a `/pm-skills:risk-register`, `/pm-skills:stakeholder-register` e `/pm-skills:phase-gate-review`, che li scrivono e ne riportano gli ID; il charter è l'unico file scritto da questa skill.
- Avvia `pm-critical-reviewer` sulla bozza. Quando il charter è destinato a uno steering committee o al cliente, la revisione usa un modello più potente: la skill lo dice prima, e puoi rifiutare.

## Requisiti

È consigliato un registro di progetto (`/pm-skills:project-setup`); se manca, la skill redige la bozza nella sessione. Gli altri registri sono facoltativi: ciò che manca ti viene chiesto.

## Limitazioni

- Non contrassegna mai il charter come approvato finché non glielo comunichi tu.
- Non scrive in alcun registro: le voci e le modifiche passano al custode di ciascun registro.
- Revisiona un charter emesso solo tramite una modifica approvata nel registro delle modifiche.
