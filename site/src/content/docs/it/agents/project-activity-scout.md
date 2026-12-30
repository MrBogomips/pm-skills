---
title: "L'agente project-activity-scout"
description: "Riepiloga le attività recenti rilevate negli strumenti, per membro del team o per l’intero progetto."
---

L’agente `project-activity-scout` raccoglie ciò che è successo di recente negli strumenti del progetto.

## Che cosa fa

Legge gli strumenti dichiarati in `TOOLS.md` per il periodo richiesto e scrive un riepilogo, riferito all’intero progetto o ai membri del team indicati.

## Chi lo chiama

Lo richiamano cinque skill.

| Skill | A che cosa le serve l’attività |
| --- | --- |
| [`status-report`](/pm-skills/it/skills/status-report/) | I fatti del periodo del report, come i work item chiusi e i rilasci |
| [`sprint-review`](/pm-skills/it/skills/sprint-review/) | I riscontri sul lavoro dello Sprint |
| [`team-register`](/pm-skills/it/skills/team-register/) | Verificare se il registro del team rispecchia l’attività recente negli strumenti per il codice e per le issue |
| [`assignment-advisor`](/pm-skills/it/skills/assignment-advisor/) | Suggerire chi può prendere un’attività oppure revisionare una pull request o un documento |
| [`risk-register`](/pm-skills/it/skills/risk-register/) | Cercare nuovi rischi, quando c’è molto da leggere |

## Che cosa riceve e restituisce

Riceve il percorso di `PROJECT.md`, il tipo di riepilogo, il periodo (42 giorni per impostazione predefinita) e, per il riepilogo per persona, i membri da includere. Restituisce un riepilogo in Markdown:

- per persona, le pull request create o revisionate, i conteggi dei work item, l’ultima attività e gli account che il registro del team non associa a nessun membro;
- per progetto, work item, codice, rilasci, incidenti ed esito della CI sul ramo principale, quando le fonti corrispondenti sono disponibili.

Entrambi indicano quali fonti l’agente è riuscito a leggere.

## Limiti e modello

L’agente opera in sola lettura: non scrive file, non pubblica commenti, non invia revisioni e non fa assegnazioni. Se non riesce ad accedere a una fonte, il riepilogo lo segnala e indica come non disponibili i conteggi che ne dipendono. Spetta alla skill che lo ha chiamato interpretare i fatti e decidere che cosa proporre.

Usa `haiku`, un modello Claude piccolo e veloce, perché raccoglie e sintetizza fatti grezzi in un formato prestabilito.

Leggi la definizione dell’agente in [agents/project-activity-scout.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/project-activity-scout.md).
