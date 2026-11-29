---
title: "L'agente project-activity-scout"
description: "Riepiloga le attività recenti rilevate negli strumenti, per membro del team o per l’intero progetto."
---

L’agente `project-activity-scout` raccoglie i dati sulle attività recenti dagli strumenti dichiarati in `TOOLS.md`. Per il periodo richiesto restituisce un riepilogo in Markdown, per l’intero progetto o per i membri del team indicati, e riporta l’esito dell’accesso alle fonti.

Quando prepari un report di avanzamento, [`status-report`](/pm-skills/it/skills/status-report/) gli chiede i fatti del periodo, come i work item chiusi e i rilasci. [`sprint-review`](/pm-skills/it/skills/sprint-review/) gli affida la raccolta delle evidenze sul lavoro dello Sprint. [`team-register`](/pm-skills/it/skills/team-register/) lo usa per verificare se il registro del team rispecchia l’attività recente negli strumenti `code` e `issues`. [`assignment-advisor`](/pm-skills/it/skills/assignment-advisor/) gli chiede i dati recenti quando cerchi una persona a cui assegnare un work item o la revisione di una pull request o di un documento.

Nel riepilogo per persona trovi le pull request che ciascun membro ha creato o revisionato, i conteggi dei work item, la data dell’ultima attività e gli account che il registro del team non associa a nessuno. A livello di progetto, il riepilogo copre work item, codice, rilasci, incidenti ed esito della CI sul ramo principale, secondo le fonti disponibili.

L’agente usa `haiku` perché deve raccogliere e sintetizzare fatti in un formato prestabilito. Opera in sola lettura, senza scrivere file, pubblicare commenti, inviare revisioni o assegnare work item. Se una fonte è inaccessibile, lo segnala e indica come non disponibili i conteggi che dipendono da quella fonte. L’interpretazione dei dati e le eventuali proposte spettano alla skill.

Leggi la definizione dell’agente in [agents/project-activity-scout.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/project-activity-scout.md).
