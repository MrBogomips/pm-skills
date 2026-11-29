---
title: "L'agente flow-data-scout"
description: "Raccoglie i passaggi di stato dei work item in un CSV per metriche di flusso, previsioni di consegna e piani di rilascio."
---

L’agente `flow-data-scout` legge lo storico dei work item nello strumento `issues` dichiarato in `TOOLS.md`. Restituisce un CSV con le date di ingresso dei work item nei vari stati e indica il periodo e l’ambito della raccolta, le lacune nello storico e l’esito della verifica di ogni fonte.

Sono tre le skill che richiamano l’agente. Quando chiedi di misurare il flusso di lavoro, [`flow-metrics`](/pm-skills/it/skills/flow-metrics/) raccoglie lo storico per calcolare cycle time, throughput, WIP ed età dei work item. [`delivery-forecast`](/pm-skills/it/skills/delivery-forecast/) lo usa per stimare quanti work item puoi completare entro una data o quando puoi completarne un certo numero. Con [`release-plan`](/pm-skills/it/skills/release-plan/) lo storico serve a prevedere le date di rilascio e a capire quali work item rientrano verosimilmente nel rilascio previsto per una certa data.

Nel CSV puoi trovare anche passaggi di stato precedenti al periodo richiesto. Per calcolare il cycle time di un work item concluso nel periodo serve infatti sapere quando è iniziato. La skill che ha richiesto la raccolta convalida e salva il CSV.

L’agente usa `haiku` perché raccoglie dati grezzi e li organizza in un formato prestabilito. Opera in sola lettura ed esclude da ciò che restituisce nomi, assegnatari, segnalatori e qualsiasi altro dato sulle persone. Segnala le lacune nei dati. Gli script calcolano le metriche e la skill interpreta i risultati.

Leggi la definizione dell’agente in [agents/flow-data-scout.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/flow-data-scout.md).
