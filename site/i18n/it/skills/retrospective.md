---
source: "plugins/pm-skills/skills/retrospective/README.md"
sourceHash: "e7c72c94e5c6a3cd"
title: "Guida alla skill retrospective"
description: "Prepara retrospettive con fatti del periodo e stato delle azioni precedenti; annota azioni con owner e scadenza e cosa mantenere, cambiare e provare."
---

La skill prepara e registra una retrospettiva. Prima della riunione riporta i fatti dello Sprint o del periodo (flusso, incidenti, build, rilasci) e lo stato delle azioni concordate la volta precedente. Dopo la riunione registra cosa mantenere, modificare e provare insieme alle nuove azioni, ciascuna con un owner e una scadenza, da verificare nella retrospettiva successiva.

## Perché

Le retrospettive falliscono in due modi: le stesse lamentele ritornano perché nessuno ha dato seguito alle azioni e gli appunti diventano un resoconto di chi ha detto cosa. La skill apre la retrospettiva con i fatti e le azioni precedenti, così il team parte da elementi concreti; registra solo azioni con un owner e una data e mantiene ogni riga incentrata sul modo di lavorare, mai sulle persone.

## Casi d'uso

### Preparare la retrospettiva

**Contesto:** Lo Sprint 14 di Acme Portal termina domani; nell'ultima retrospettiva sono state concordate due azioni.

**Azione:** Chiedi "prepara la retro".

**Risultato:** Una bozza con i fatti dello Sprint (work item completati rispetto al piano, work item aperti da tempo, una build di rilascio fallita) e le due azioni precedenti con il loro stato, oppure "da confermare con il team" se gli strumenti non lo mostrano.

### Registrare l'esito

**Contesto:** Dopo la riunione incolli gli appunti della lavagna.

**Azione:** Chiedi "registra la retrospettiva".

**Risultato:** Punti da mantenere, modificare e provare riformulati come pratiche, azioni con uno slug e una data, nomi e citazioni rimossi; se lo chiedi, e con uno strumento per le issue in Mode `write`, le azioni create come work item, dopo la tua conferma.

## Utilizzo

Chiedi con parole tue ("retro", "prepara la retrospettiva", "azioni della retro") oppure esegui `/pm-skills:retrospective`. Indica se vuoi preparare la retrospettiva o registrarne l'esito; se non riesce a capirlo, la skill te lo chiede.

## Input e output

- Legge `PROJECT.md` (framework, durata dello Sprint, Definition of Workflow, nomenclatura, lingua, registri), `TAILORING.md`, `TEAMS.md`, la retrospettiva precedente, il piano dello Sprint, l'ultimo snapshot del flusso e gli strumenti del progetto tramite `TOOLS.md`.
- Scrive la retrospettiva nella cartella della sezione Working documents del progetto, con il nome generato da `shared/scripts/doc_naming.py` e nel formato di [`shared/documents/retrospective.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/retrospective.md).
- Su richiesta, crea le azioni come work item tramite uno strumento per le issue dichiarato con Mode `write`, dopo che hai confermato l'elenco dettagliato.

## Requisiti

Serve un registro di progetto (`/pm-skills:project-setup`). Per i fatti occorre anche un registro degli strumenti; se manca, la skill lavora sui tuoi appunti e indica quali fonti non ha potuto leggere.

## Limitazioni

- Funziona sia per i team Scrum sia per quelli Kanban; in assenza di Sprint il periodo parte dalla retrospettiva precedente.
- I fatti sul flusso sono conteggi estratti dagli strumenti e, quando il progetto ha una Definition of Workflow, le cifre che uno script calcola dall'ultimo snapshot di flusso; senza snapshot la skill suggerisce `flow-metrics`.
- Non registra mai chi ha detto cosa ed elimina o riformula qualsiasi osservazione riferita a una persona.
