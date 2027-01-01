---
source: "plugins/pm-skills/README.md"
sourceHash: "a277896234607b95"
title: "Installazione e primi passi"
description: "Installa pm-skills dal marketplace mrbogomips, configura i registri di un progetto e inizia a usare le skill con parole tue."
---

Il progetto è già in corso, o ci stai subentrando? Dopo l'installazione segui [Progetto già in corso](/pm-skills/guide/running-project/). Se non conosci ancora il plugin, leggi prima [pm-skills in breve](/pm-skills/guide/overview/).

## Installazione

Ti serve Claude Code. Avvialo nella cartella del progetto e scrivi questi due comandi, uno alla volta, dove di solito scrivi le tue richieste:

```text
/plugin marketplace add MrBogomips/claude-plugins
/plugin install pm-skills@mrbogomips
```

Le skill sono disponibili solo tramite il plugin, non in versione standalone: al suo interno condividono i formati dei registri, i validatori e gli script, e ne avviano gli agenti, assistenti separati che si limitano a leggere e a riferire.

## Avvio rapido

1. Nel progetto, esegui `/pm-skills:project-setup`. In base a ciò che rileva, il comando propone `PROJECT.md` (identità, profilo, convenzioni di denominazione) e `TOOLS.md` (ad esempio Jira e GitHub, in sola lettura) e li scrive dopo la tua conferma.
2. Chiedi "configura il registro del team", poi usa le skill con parole tue: "aggiungi un rischio", "scrivi il verbale", "report di avanzamento", "pianifica il prossimo Sprint", "chi revisiona acme/web#42?". Puoi scrivere in qualsiasi lingua: le skill rispondono nella stessa lingua e, in italiano, usano i termini di un glossario condiviso (`shared/glossary/it.md`).
3. Per adattare una skill al modo di lavorare del progetto, esegui `/pm-skills:pm-tailoring`.

### Aggiornamento dalla versione 0.x

La versione 1.0 dichiara i registri in `PROJECT.md` anziché in `AGENTS.md` (il file di istruzioni del progetto), sposta la riga `Sources:` del registro del team in `TOOLS.md` e rinomina l'agente `team-activity-scout` in `project-activity-scout`. Finché non esegui la migrazione, una riga all'inizio di ogni sessione te lo ricorda: esegui `/pm-skills:project-setup` e il comando proporrà la migrazione in un unico passaggio.

## Hook

Un hook è un comando che Claude Code esegue da solo in un momento preciso. Il plugin ne ha due:

- **SessionStart**: aggiunge al contesto della sessione una riga che riepiloga i registri dichiarati dal progetto, oppure un promemoria se un registro manca o non è valido.
- **PostToolUse** (Write, Edit): quando Claude modifica un registro dichiarato, restituisce gli eventuali errori di validazione.

Entrambi restano silenziosi nei progetti che non dichiarano un registro di progetto, con un'eccezione: un progetto che dichiara ancora il registro del team come prima della versione 1.0 riceve un promemoria all'inizio di ogni sessione, finché non esegue la migrazione. Non si possono disattivare singolarmente: per fermarli, disabilita il plugin.

## Requisiti

- Python 3, su macOS o Linux, per i validatori, gli script e gli hook; git per il progetto.
- Per i fatti provenienti dagli strumenti, servono quelli dichiarati in `TOOLS.md`, ad esempio la CLI `gh` autenticata per GitHub e un server MCP Atlassian per Jira (un server MCP collega Claude Code a uno strumento esterno). Senza la CLI di un servizio di hosting del codice, i commit vengono letti dai cloni locali. Le skill indicano nell'output quali fonti non sono riuscite a leggere.

## Limitazioni

- L'attività letta dai cloni locali è aggiornata solo all'ultimo fetch: il plugin non lo esegue mai.
- I numeri provengono da registri, strumenti e script; le skill non stimano cifre mentre scrivono.
