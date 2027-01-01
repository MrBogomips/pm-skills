---
source: "plugins/pm-skills/skills/product-roadmap/README.md"
sourceHash: "f952f519b1c72621"
title: "Guida alla skill product-roadmap"
description: "Redige e aggiorna la roadmap di prodotto (Product Goal, temi, orizzonti temporali) collegata a epic e rilasci, distinguendo gli impegni dalle intenzioni."
---

Scrive e tiene aggiornata la roadmap di prodotto come documento Markdown: il Product Goal, i temi che lo sostengono e gli orizzonti temporali in cui sono previsti (ora, prossimamente, più avanti, oppure date specifiche). Ogni elemento è collegato a una epic nello strumento per le issue o a un rilascio ed è contrassegnato come impegno o intenzione in base alla fonte.

## Perché

Le roadmap perdono credibilità quando le intenzioni vengono lette come promesse e compaiono date su cui nessuno si è impegnato. Questa skill costruisce la roadmap a partire dai fatti (epic, rilasci, decisioni, modifiche approvate) e indica per ogni elemento da dove deriva l'impegno. Aggiorna lo stesso documento, ne incrementa la versione e registra cosa è stato spostato e perché, in modo che gli stakeholder possano seguire l'evoluzione del piano.

## Casi d'uso

### Redigere la prima roadmap

**Contesto:** Un nuovo prodotto ha epic nello strumento per le issue e un primo rilascio pianificato.

**Azione:** Chiedi "redigi la roadmap di prodotto".

**Risultato:** La skill chiede il Product Goal e i temi, propone la ripartizione in ora, prossimamente e più avanti a partire dalle epic, contrassegna gli elementi del rilascio come impegni e mostra la bozza prima di scriverla.

### Aggiornare la roadmap dopo una richiesta di modifica

**Contesto:** È stata approvata una richiesta di modifica e un tema è stato spostato al trimestre successivo.

**Azione:** Chiedi "aggiorna la roadmap".

**Risultato:** La skill prepara una revisione con un incremento della versione minore e riporta nella sezione "Modifiche rispetto alla versione precedente" cosa è stato spostato e la richiesta di modifica corrispondente; dopo la tua conferma, aggiorna lo stesso file.

### Rispondere a "quando sarà pronto?"

**Contesto:** Uno stakeholder chiede una data per un tema in "Più avanti".

**Azione:** Chiedi "metti una data sul tema della reportistica".

**Risultato:** La skill non inserisce la data se il progetto non si è impegnato su una scadenza precisa; rimanda invece a una previsione basata sul throughput, che è un'attività separata.

## Utilizzo

Fai la richiesta con parole tue ("roadmap di prodotto", "aggiorna la roadmap", "ora/prossimamente/più avanti") oppure esegui `/pm-skills:product-roadmap`.

## Input e output

- Legge `PROJECT.md` (dichiarato in `AGENTS.md` o `CLAUDE.md`) e la sezione `product-roadmap` di `TAILORING.md`; il registro delle decisioni, il registro delle modifiche e il registro dei rischi; le epic (tramite la funzionalità di gestione delle issue), i rilasci e le milestone (tramite le funzionalità di gestione dei rilasci e del cronoprogramma in `TOOLS.md`), oltre alla roadmap precedente.
- Scrive la roadmap nel formato di [`shared/documents/product-roadmap.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/product-roadmap.md), con nome e versione secondo le convenzioni del progetto, nella posizione indicata dalla sezione Working documents.

## Requisiti

Serve un registro di progetto (`/pm-skills:project-setup`). Il registro degli strumenti è facoltativo: se manca, la skill redige la roadmap in base alle informazioni che fornisci e indica quali fonti non ha potuto leggere.

## Limitazioni

- Non fa previsioni sulle date; una data compare solo quando il progetto si è impegnato a rispettarla.
- Spetta a te definire il Product Goal, i temi e l'ordine; la skill propone una formulazione basata sui fatti.
- Non modifica epic o rilasci negli strumenti.
