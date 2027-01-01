---
source: "plugins/pm-skills/skills/delivery-forecast/README.md"
sourceHash: "2bc4a0d386e99923"
title: "Guida alla skill delivery-forecast"
description: "Prevede quando il team completerà un certo numero di work item, o quanti ne chiuderà entro una data, con una simulazione Monte Carlo del throughput settimanale."
---

Formula previsioni di consegna a partire dallo storico del team: "quando saranno pronti questi 40 work item?" oppure "quanti work item riusciamo a chiudere entro il 15 gennaio?". Uno script esegue una simulazione Monte Carlo sul throughput settimanale contenuto in uno snapshot salvato e restituisce il risultato al 50%, all'85% e al 95%, insieme alle ipotesi su cui si basa.

## Perché

Una data secca ricavata da una stima nasconde il margine di incertezza e il team ne paga le conseguenze più avanti. Lo storico del throughput incorpora già quell'incertezza: le settimane in cui si è chiuso molto e quelle in cui non si è chiuso nulla. Questa skill lo campiona migliaia di volte con uno script testato. Restituisce un intervallo con la soglia dell'85% su cui impegnarsi, le ipotesi esplicitate (finestra storica, processo stabile, ambito che non cresce) e lo snapshot salvato per verifiche successive.

## Casi d'uso

### Quando sarà pronta l'epic

**Contesto:** L'epic del checkout di Acme Portal ha 24 work item non ancora completati.

**Azione:** Chiedi "quando sarà pronta l'epic del checkout?".

**Risultato:** Il conteggio dei 24 work item rilevati dallo strumento per le issue, le date al 50%, all'85% e al 95%, la soglia dell'85% consigliata per prendere un impegno e le ipotesi con il numero di settimane di storico usate.

### Quanti work item entro una data

**Contesto:** Il cliente chiede cosa può rientrare nel rilascio del 15 gennaio.

**Azione:** Chiedi "quanti work item riusciamo a chiudere entro il 15 gennaio?".

**Risultato:** Almeno N work item nell'85% delle simulazioni e M nel 50%, le festività del periodo elencate tra le ipotesi (il calcolo non le sottrae) e il suggerimento di trasformare il risultato in un piano di rilascio.

## Utilizzo

Chiedi con parole tue ("quando sarà pronto", "previsione", "quanti work item entro") oppure esegui `/pm-skills:delivery-forecast`. Indica l'ambito (un rilascio, un'epic, un filtro) o il numero di work item; aggiungi la data se vuoi prevedere quanti ne saranno completati.

## Input e output

- Legge `PROJECT.md` (Definition of Workflow, lingua, registri), `TAILORING.md`, `CAPACITY.md`, il file della Definition of Workflow e lo strumento per le issue tramite `TOOLS.md`, usando l'agente `flow-data-scout` per lo storico.
- Scrive uno snapshot, dopo conferma, nella cartella dei dati di flusso indicata nella sezione Working documents del progetto (di default `flow/`), nel formato di [`shared/registers/flow-snapshot.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/flow-snapshot.md).
- Risponde nella conversazione; non genera documenti e non modifica nulla negli strumenti.

## Requisiti

Servono un registro di progetto (`/pm-skills:project-setup`) e un registro degli strumenti con uno strumento `issues` che conservi la cronologia delle transizioni, insieme a uno storico sufficiente da campionare, idealmente di almeno dieci settimane.

## Limitazioni

- Conta i work item, non i punti o le ore: presuppone che il mix di dimensioni rimanga invariato.
- Non modella la crescita dell'ambito: riesegui la previsione quando si suddividono o si aggiungono work item.
- Un cambio di team o di flusso di lavoro rende lo storico poco affidabile; la skill lo segnala, ma non può compensarlo.
