---
source: "plugins/pm-skills/skills/release-plan/README.md"
sourceHash: "c5a05a0a83e21961"
title: "Guida alla skill release-plan"
description: "Crea il piano di rilascio con obiettivo, date al 50/85/95% e ambito diviso in probabile, a rischio e improbabile secondo la previsione del throughput."
---

Prepara il piano di un rilascio: a cosa serve, quali work item hanno buone probabilità di rientrare entro la data prevista, quando è probabile che esca, quali requisiti deve soddisfare e da cosa dipende. Le date e la suddivisione dell'ambito derivano da una previsione del throughput del team; gli impegni provengono dal contratto, dal registro delle decisioni o dalle richieste di modifica approvate.

## Perché

Un piano di rilascio basato sui desideri diventa un elenco di promesse mancate. Questa skill elabora la previsione del rilascio a partire dal throughput effettivo del team e suddivide l'ambito ordinato sulle soglie dell'85% e del 50%, così che sia chiaro a tutti quali work item sono al sicuro e quali no. Mantiene le date fissate dagli impegni separate da quelle previste, segnala eventuali discrepanze tra impegni e previsioni e propone le opzioni per risolverle. Ogni revisione ricalcola la previsione e registra cosa è cambiato.

## Casi d'uso

### Pianificare un rilascio con una data vincolante

**Contesto:** Acme Portal 2.0 è previsto per il 15 gennaio in seguito a una richiesta di modifica approvata; la fix version corrispondente contiene 30 work item.

**Azione:** Chiedi "pianifica il rilascio 2.0".

**Risultato:** Una bozza con i 30 work item suddivisi nelle fasce probabile, a rischio e improbabile al 15 gennaio, le date previste per l'intero ambito, i criteri di rilascio tratti dalla Definition of Done e CR-004 nella sezione Modifiche approvate. Se l'ambito coperto da un impegno supera la soglia dell'85%, la sezione Date lo segnala ed elenca le opzioni disponibili.

### Rivedere il piano due settimane dopo

**Contesto:** Esiste già la versione 1.0.0 del piano; sono stati aggiunti tre work item e ne sono stati completati cinque.

**Azione:** Chiedi "aggiorna il piano di rilascio".

**Risultato:** Un nuovo snapshot e una nuova previsione, i work item spostati tra le fasce, la sezione Modifiche rispetto alla versione precedente compilata e il numero di versione incrementato.

## Utilizzo

Chiedi con parole tue ("piano di rilascio", "pianifica il rilascio") oppure esegui `/pm-skills:release-plan`. Indica il nome del rilascio: la skill recupera i work item associati dallo strumento per le issue o i rilasci, oppure te li chiede.

## Input e output

- Legge `PROJECT.md` (Definition of Done, Definition of Workflow, convenzioni di denominazione, lingua, registri), `TAILORING.md`, `CHANGES.md`, `DECISIONS.md`, `RISKS.md`, `CAPACITY.md`, l'ultima roadmap e il piano precedente. Legge anche gli strumenti per le issue e i rilasci tramite `TOOLS.md`, usando l'agente `flow-data-scout` per lo storico.
- Scrive uno snapshot, dopo la tua conferma, nella cartella dei dati di flusso (predefinita: `flow/`) e un piano nella cartella dei documenti della sezione Working documents del progetto, con il nome assegnato tramite `shared/scripts/doc_naming.py` e nel formato di [`shared/documents/release-plan.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/release-plan.md).
- Non modifica nulla negli strumenti.

## Requisiti

Un registro di progetto (`/pm-skills:project-setup`), un registro degli strumenti con uno strumento `issues` che conservi lo storico delle transizioni e una Definition of Done per i criteri di rilascio. Se questa manca, il piano elenca solo i criteri a livello di rilascio.

## Limitazioni

- La previsione conta i work item e presuppone che l'ambito non cresca; rivedi il piano quando aumenta.
- Senza una data vincolante, o se a quella data manca meno di una settimana intera, il piano riporta le date previste ma non suddivide l'ambito, e spiega perché.
- Non taglia mai l'ambito né sposta la data da sola: mostra le opzioni e lascia a te la decisione.
- Non modifica le fix version né l'ordine del backlog.
