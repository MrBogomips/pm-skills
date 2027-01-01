---
source: "plugins/pm-skills/skills/change-request/README.md"
sourceHash: "0839ba8b00d5849d"
title: "Guida alla skill change-request"
description: "Gestisce CHANGES.md, registro delle modifiche: documenta impatto su ambito, cronoprogramma, costi e rischi, revisione critica e chi decide e quando."
---

Gestisce `CHANGES.md`, il registro delle modifiche del progetto. Apre una richiesta di modifica, ne valuta l'impatto su ambito, cronoprogramma, costi e rischi a partire dai registri e dagli strumenti del progetto e sottopone l'analisi a una revisione critica prima che tu ci faccia affidamento. Registra poi la decisione, indicando chi l'ha presa, e segna la modifica come implementata.

## Perché

Una modifica concordata in corridoio finisce per ripresentarsi più avanti come una scadenza mancata o una fattura imprevista. Questa skill fa seguire a ogni modifica lo stesso percorso: cosa si chiede e perché, le conseguenze su ambito, cronoprogramma, costi e rischi con i fatti alla base di ciascun impatto, una revisione critica dell'analisi, la decisione degli approvatori previsti dal progetto e un collegamento al registro delle decisioni. Non inventa mai un approvatore, una stima o una tariffa e non riscrive mai una richiesta su cui è già stata presa una decisione; il validatore controlla il formato del registro.

## Casi d'uso

### Valutare una modifica richiesta dal cliente

**Contesto:** Durante lo steering committee il cliente chiede di aggiungere il single sign-on per i partner prima del rilascio di dicembre.

**Azione:** Chiedi "apri una richiesta di modifica: SSO per i partner prima del rilascio di dicembre, richiesta dal cliente".

**Risultato:** CR-004 viene aperta come proposta. La skill legge il backlog, il registro della capacità, il cronoprogramma e le tariffe per ruolo, descrive i quattro impatti con le rispettive fonti e li sottopone al revisore critico (con un modello più potente, annunciato in anticipo, perché tre impatti sono diversi da `none`); infine indica gli approvatori richiesti dal tailoring del progetto oltre la soglia corrispondente.

### Registrare la decisione

**Contesto:** Lo steering committee ha approvato CR-004 il 2026-11-27.

**Azione:** Chiedi "CR-004 approvata dallo steering committee il 27 novembre".

**Risultato:** CR-004 passa allo stato approvato, con l'indicazione di chi ha deciso e quando. La skill propone inoltre di riportare la decisione nel registro delle decisioni e di aggiungere al registro dei rischi il nuovo rischio generato dalla modifica, ciascuno tramite handoff al rispettivo custode del registro, solo se acconsenti.

### Chiudere il cerchio

**Contesto:** Il lavoro sull'SSO è stato rilasciato.

**Azione:** Chiedi "segna CR-004 come implementata".

**Risultato:** CR-004 passa allo stato implementato con la data di rilascio, verificata in base al rilascio riportato dagli strumenti.

## Utilizzo

Chiedi con parole tue ("richiesta di modifica", "valuta l'impatto di questa modifica") oppure esegui `/pm-skills:change-request`. Se il registro delle modifiche non esiste, la skill inizia configurandone uno.

## Input e output

- Legge `PROJECT.md` (dichiarato in `AGENTS.md` o `CLAUDE.md`), la sezione `change-request` di `TAILORING.md`, il registro dei rischi, il registro delle decisioni, i registri del team, della capacità, del cronoprogramma e del budget, oltre agli strumenti del progetto elencati in `TOOLS.md` per funzionalità (issue, cronoprogramma, costi, rilasci).
- Scrive `CHANGES.md` nel formato di [`shared/registers/changes.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/changes.md) e, una sola volta e con il tuo consenso, la riga `Change log` in `PROJECT.md`.
- Con il tuo consenso, passa in handoff una decisione a `/pm-skills:decision-log` e i nuovi rischi a `/pm-skills:risk-register`, che li scrivono; accetta inoltre richieste di modifica ricevute in handoff da altre skill, ad esempio dai verbali di riunione.
- Chi ne ha l'autorità può respingere subito una richiesta, senza valutarla; il registro la riporta con `Recommendation: not assessed`.
- Avvia l'agente `pm-critical-reviewer` su ogni analisi d'impatto.

## Requisiti

Serve un registro di progetto (`/pm-skills:project-setup`). Il registro degli strumenti è facoltativo: se manca, l'analisi degli impatti si basa sui registri e sulle informazioni che fornisci, e la skill indica quali fonti non ha potuto leggere. Le soglie di approvazione e gli approvatori vengono letti da `rules` in `TAILORING.md`; se mancano, la skill chiede chi prende la decisione.

## Limitazioni

- L'effort e i costi derivano dalle tue stime e dalle tariffe del registro del budget o dello strumento dei costi; la skill non fa stime.
- Questa skill non scrive nel registro delle decisioni né nel registro dei rischi: invia decisioni e rischi come proposte di handoff ai rispettivi custodi dei registri, `/pm-skills:decision-log` e `/pm-skills:risk-register`.
- Una richiesta su cui è già stata presa una decisione non viene riscritta: un ripensamento è una nuova richiesta.
