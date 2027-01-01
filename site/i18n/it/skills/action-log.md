---
source: "plugins/pm-skills/skills/action-log/README.md"
sourceHash: "a76caf4f39a287c5"
title: "Guida alla skill action-log"
description: "Gestisce ACTIONS.md, il registro delle azioni con owner e scadenza, e mostra il backlog del PM raccolto dai registri, ordinato per scadenza."
---

Gestisce `ACTIONS.md`, il registro delle azioni del progetto. Registra le azioni concordate in riunione, le azioni conseguenti e i prossimi passi, ciascuno con un owner e una data di scadenza, e collega ogni azione al work item corrispondente. Mostra inoltre ciò che il project manager deve fare, unendo queste azioni a revisioni, richieste di modifica e gate in scadenza negli altri registri.

## Perché

Le azioni concordate in riunione restano dimenticate nei verbali e i compiti del project manager sono sparsi tra revisioni dei rischi, revisioni degli stakeholder, richieste di modifica e gate. Questa skill raccoglie ogni azione in un unico posto: ciò che ha già una data e un owner in un altro registro resta lì e non viene mai copiato. Il backlog del PM è una vista calcolata da uno script, quindi l'ordine e i giorni rimanenti non vengono mai indovinati dal modello. La skill chiede l'owner e la data quando mancano; per i work item collegati legge lo stato direttamente dallo strumento, invece di fidarsi di quanto scritto nella riga.

## Casi d'uso

### Registrare le azioni di una riunione

**Contesto:** La riunione settimanale si è chiusa con tre cose da fare e nessuno le ha annotate.

**Azione:** Incolla gli appunti, oppure accetta le azioni proposte da `/pm-skills:meeting-minutes`, e chiedi "aggiungi queste azioni".

**Risultato:** Prima di scrivere, la skill mostra ogni azione con l'ID successivo, un owner, una data di scadenza e la fonte; segnala e ignora quelle già presenti in un altro registro.

### Vedere cosa c'è da fare

**Contesto:** È lunedì mattina e vuoi un unico elenco.

**Azione:** Chiedi "cosa devo fare questa settimana?" o "backlog del PM".

**Risultato:** La skill mostra una tabella ordinata per data di scadenza che elenca le tue azioni aperte insieme a revisioni dei rischi, revisioni degli stakeholder, richieste di modifica e gate a te assegnati, ciascuno con il proprio ID; gli elementi scaduti compaiono per primi e viene segnalato ogni registro che non è stato possibile leggere.

### Allineare un'azione al relativo work item

**Contesto:** Un'azione è diventata un work item su Jira e il team l'ha spostato.

**Azione:** Chiedi "rivedi le azioni aperte".

**Risultato:** Per ogni azione collegata, la skill mostra lo stato letto dallo strumento e propone una modifica alla riga (completata, nuovo owner o nuova data); non modifica mai il work item per adeguarlo al registro.

## Utilizzo

Fai una richiesta con parole tue oppure esegui `/pm-skills:action-log`. Se manca un registro delle azioni, la skill inizia configurandone uno.

## Input e output

- Legge `PROJECT.md` (dichiarato in `AGENTS.md` o `CLAUDE.md`), la sezione `action-log` di `TAILORING.md`, il registro del team, le proposte di handoff da altre skill e, per il backlog del PM, i registri dei rischi, degli stakeholder, delle modifiche e dei gate. Con uno strumento di tipo `issues`, legge lo stato dei work item collegati.
- Scrive `ACTIONS.md` nel formato di [`shared/registers/actions.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/actions.md) e, una sola volta e con il tuo consenso, la riga `Action log` in `PROJECT.md`. Con uno strumento di tipo `issues` in modalità di scrittura, crea un work item dopo la tua conferma.
- Genera il backlog del PM tramite `shared/scripts/pm_backlog.py`; non scrive mai in altri registri.

## Requisiti

Serve un registro di progetto (`/pm-skills:project-setup`). Il backlog del PM e l'allineamento con i work item richiedono, rispettivamente, gli altri registri e uno strumento di tipo `issues`; la skill segnala ciò che non è riuscita a leggere.

## Limitazioni

- Il registro contiene solo le azioni che non hanno un'altra collocazione; revisioni, richieste di modifica, date dei gate e attività di delivery restano dove sono.
- Gli aggiornamenti a rischi, stakeholder, richieste di modifica o gate passano dalle rispettive skill.
- Le voci non includono dati di contatto né giudizi sulle persone.
