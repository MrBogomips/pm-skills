---
title: "L'agente project-activity-scout"
description: "Riepiloga le attività recenti rilevate negli strumenti, per membro del team o per l’intero progetto."
---

L’agente `project-activity-scout` raccoglie i dati sulle attività recenti dagli strumenti elencati in `TOOLS.md`. Per il periodo richiesto restituisce un riepilogo in Markdown, riferito all’intero progetto o ai membri del team indicati, e riporta l’esito dell’accesso alle fonti.

Lo richiamano diverse skill del plugin:

- [`status-report`](/pm-skills/it/skills/status-report/), per ottenere i fatti del periodo (come i work item chiusi e i rilasci) quando prepari un report di avanzamento;
- [`sprint-review`](/pm-skills/it/skills/sprint-review/), per raccogliere i riscontri sul lavoro dello Sprint;
- [`team-register`](/pm-skills/it/skills/team-register/), per verificare se il registro del team rispecchia l’attività recente negli strumenti `code` e `issues`;
- [`assignment-advisor`](/pm-skills/it/skills/assignment-advisor/), per avere i dati recenti quando cerchi a chi assegnare un work item oppure la revisione di una pull request o di un documento.

Nel riepilogo per persona trovi le pull request che ciascun membro ha creato o revisionato, i conteggi dei work item, la data dell’ultima attività e gli account non associati a nessuno nel registro del team. Quello di progetto include invece work item, codice, rilasci, incidenti ed esito della CI sul ramo principale, in base alle fonti disponibili.

L’agente usa `haiku` perché il suo compito è raccogliere e sintetizzare fatti in un formato prestabilito. Lavora in sola lettura, senza scrivere file, pubblicare commenti, inviare revisioni o assegnare work item. Se una fonte è inaccessibile, lo segnala e indica come non disponibili i conteggi che ne dipendono. Spetta poi alla skill che lo ha chiamato interpretare i dati e formulare eventuali proposte.

Leggi la definizione dell’agente in [agents/project-activity-scout.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/project-activity-scout.md).