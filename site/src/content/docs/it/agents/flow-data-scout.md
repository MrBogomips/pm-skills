---
title: "L'agente flow-data-scout"
description: "Raccoglie i passaggi di stato dei work item in un CSV per metriche di flusso, previsioni di consegna e piani di rilascio."
---

L’agente `flow-data-scout` raccoglie lo storico dei work item di un progetto: quando ciascuno è entrato in ogni stato.

## Che cosa fa

Legge lo storico dei work item nello strumento per le issue dichiarato in `TOOLS.md` e lo riporta in uno snapshot CSV. Nello snapshot puoi trovare anche passaggi di stato precedenti al periodo richiesto: un work item concluso in quel periodo può essere iniziato prima, e per calcolare il cycle time serve sapere quando.

## Chi lo chiama

Lo richiamano tre skill; non lo chiedi direttamente.

| Skill | A che cosa le serve lo storico |
| --- | --- |
| [`flow-metrics`](/pm-skills/it/skills/flow-metrics/) | Cycle time, throughput, WIP ed età dei work item |
| [`delivery-forecast`](/pm-skills/it/skills/delivery-forecast/) | Quanti work item il team può completare entro una data, o quando può completarne un certo numero |
| [`release-plan`](/pm-skills/it/skills/release-plan/) | Le date di un rilascio e i work item che probabilmente rientrano entro una certa data |

## Che cosa riceve e restituisce

Riceve il percorso di `PROJECT.md`, il periodo (180 giorni per impostazione predefinita), la board o il progetto da leggere e i tipi di work item da includere. Restituisce lo snapshot CSV, il periodo e l’ambito coperti, le lacune nello storico e l’esito della verifica di ogni fonte. La skill che lo ha chiamato convalida e salva lo snapshot.

## Limiti e modello

L’agente opera in sola lettura. Non restituisce metriche né raccomandazioni, lascia visibili le lacune ed esclude nomi, assegnatari, segnalatori e qualsiasi altro dato sulle persone.

Usa `haiku`, un modello Claude piccolo e veloce, perché si limita a raccogliere dati grezzi e a organizzarli in un formato prestabilito.

Leggi la definizione dell’agente in [agents/flow-data-scout.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/flow-data-scout.md).
