---
source: "plugins/pm-skills/skills/flow-metrics/README.md"
sourceHash: "b4a22caba733a2c8"
title: "Guida alla skill flow-metrics"
description: "Calcola cycle time, throughput, WIP ed età dei work item del team rispetto all'SLE da snapshot salvati delle transizioni e li confronta nel tempo."
---

La skill calcola le metriche di flusso del team dallo storico delle transizioni dei work item: percentili del cycle time, throughput settimanale, WIP ed età dei work item in corso rispetto all'SLE (Service Level Expectation) della Definition of Workflow. Salva lo storico nel progetto come snapshot, così puoi ricalcolare e confrontare le metriche in seguito.

## Perché

Le metriche di flusso lette dai grafici di una board sono difficili da verificare e impossibili da confrontare a distanza di mesi, quando la board è cambiata. Questa skill raccoglie lo storico delle transizioni una sola volta, lo salva in un semplice file CSV senza riferimenti alle persone e affida ogni calcolo a uno script testato: così il team vede sempre gli stessi numeri e può confrontare il trimestre in corso con il precedente. Segnala i work item la cui età supera l'SLE mentre c'è ancora tempo per intervenire e aggiunge frequenza di deploy, lead time, change failure rate e tempo di ripristino quando sono dichiarati gli strumenti per i rilasci e gli incidenti.

## Casi d'uso

### Individuare i work item che stanno invecchiando

**Contesto:** La Definition of Workflow di Acme Portal fissa l'SLE all'85% dei work item entro 10 giorni.

**Azione:** Chiedi "quali work item stanno invecchiando?".

**Risultato:** Un nuovo snapshot, salvato dopo la tua conferma, e i work item in corso che si avvicinano ai 10 giorni o li hanno superati, elencati per chiave; il WIP confrontato con i limiti e domande per il team sui punti in cui i work item restano in attesa.

### Confrontare con il trimestre precedente

**Contesto:** La cartella di progetto contiene uno snapshot di agosto.

**Azione:** Chiedi "confronta le metriche di flusso con agosto".

**Risultato:** I due snapshot affiancati con la stessa mappatura del flusso di lavoro: percentili del cycle time, throughput e WIP, insieme alle variazioni rilevate.

### Metriche DORA

**Contesto:** `TOOLS.md` dichiara GitHub per `code`, `ci` e `releases`, e un incident tracker per `incidents`.

**Azione:** Chiedi "metriche DORA degli ultimi tre mesi".

**Risultato:** Frequenza di deploy, lead time delle modifiche, change failure rate e tempo di ripristino, calcolati da uno script a partire da file temporanei che non vengono conservati; se per una metrica mancano i dati, la skill la segnala e la esclude.

## Utilizzo

Chiedi con parole tue ("metriche di flusso", "cycle time", "throughput", "work item che stanno invecchiando") oppure esegui `/pm-skills:flow-metrics`. Indica il periodo o lo snapshot con cui fare il confronto, se ne hai uno in mente.

## Input e output

- Legge `PROJECT.md` (Definition of Workflow, lingua, registri), `TAILORING.md`, il file della Definition of Workflow e, tramite l'agente `flow-data-scout`, lo strumento per le issue dichiarato in `TOOLS.md`; per le metriche DORA, gli strumenti `releases`, `code`, `ci` e `incidents`.
- Scrive uno snapshot per ogni raccolta, dopo la tua conferma, nella cartella dei dati di flusso della sezione Working documents del progetto (predefinita: `flow/`), nel formato di [`shared/registers/flow-snapshot.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/flow-snapshot.md): solo work item e transizioni.
- Risponde nella conversazione; non scrive documenti e non modifica nulla negli strumenti.

## Requisiti

Un registro di progetto (`/pm-skills:project-setup`) e un registro degli strumenti con uno strumento `issues` che conservi lo storico delle transizioni. Una Definition of Workflow con i punti di inizio e fine e l'SLE; se manca, la skill usa la configurazione della board oppure chiede a te.

## Limitazioni

- Solo a livello di team: lo snapshot non ha colonne per le persone e la skill non confronta mai i singoli.
- La qualità delle metriche dipende da quella dello storico: gli stati rinominati o saltati nello strumento compaiono come lacune.
- Le metriche DORA richiedono dati su deploy e incidenti in uno strumento dichiarato; per il lead time servono gli orari dei commit.
