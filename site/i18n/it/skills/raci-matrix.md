---
source: "plugins/pm-skills/skills/raci-matrix/README.md"
sourceHash: "4029df56d5cadc35"
title: "Guida alla skill raci-matrix"
description: "Gestisce RACI.md, la matrice RACI per ruoli con un unico responsabile per deliverable, costruita da WBS o project charter e verificata sui registri."
---

La skill gestisce la matrice RACI del progetto: per ogni deliverable o attività indica quale ruolo è esecutore, responsabile, consultato e informato. Le colonne rappresentano ruoli, così la matrice resta valida anche quando qualcuno entra o esce dal team; il registro del team indica chi ricopre ciascun ruolo.

## Perché

Una matrice delle responsabilità fallisce in due modi: da un lato, due persone pensano di essere responsabili dello stesso deliverable, oppure non lo pensa nessuno; dall'altro, diventa obsoleta non appena qualcuno se ne va. Questa skill mantiene un unico ruolo responsabile per riga, garantito da un validatore eseguito dopo ogni modifica fatta da Claude, e usa i ruoli al posto dei nomi. Segnala inoltre quando un ruolo non compare più nel registro del team o in quello degli stakeholder, oppure quando un work package non è più presente nell'ultima WBS.

## Casi d'uso

### Costruire la matrice dalla WBS

**Contesto:** Acme Portal ha una WBS emessa e un registro del team con Product Owner, Tech lead e Developers.

**Azione:** Chiedi "costruisci la matrice RACI".

**Risultato:** Una riga per ogni work package con il rispettivo ID della WBS, colonne per i ruoli del team (più lo Sponsor e il Security office dal registro degli stakeholder) e una `A` proposta per riga con la motivazione; la skill scrive la matrice dopo la tua conferma.

### Chiedere chi è il responsabile

**Contesto:** Il runbook di go-live è in ritardo e devi sapere chi ne risponde.

**Azione:** Chiedi "chi è il responsabile del runbook?".

**Risultato:** Il ruolo responsabile presente nella matrice e il ruolo esecutore del lavoro; la skill indica la persona che ricopre il ruolo solo se lo chiedi.

## Utilizzo

Chiedi con parole tue ("RACI", "matrice delle responsabilità", "chi è il responsabile di") oppure esegui `/pm-skills:raci-matrix`.

## Input e output

- Legge `PROJECT.md`, `TAILORING.md`, `TEAMS.md` (solo i ruoli), `STAKEHOLDERS.md`, `DECISIONS.md`, l'ultima WBS e il project charter.
- Scrive `RACI.md` nel formato di [`shared/registers/raci.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/raci.md), verificato da `shared/scripts/raci_register.py`; gli hook del plugin eseguono la validazione dopo ogni modifica fatta da Claude.
- Durante la configurazione iniziale aggiunge la riga `- RACI matrix:` a `PROJECT.md`.
- Riceve in handoff le modifiche da altre skill (ad esempio da `/pm-skills:wbs-builder`), le verifica rispetto alle proprie regole e riporta gli ID assegnati.

## Requisiti

È consigliato un registro di progetto (`/pm-skills:project-setup`). Un registro del team è utile; se manca, la skill chiede di confermare le colonne.

## Limitazioni

- La matrice contiene ruoli, mai persone; associare un ruolo a una persona è compito del registro del team.
- Il validatore non verifica i nomi dei ruoli rispetto agli altri registri: è la skill a segnalare le incongruenze quando la esegui.
- La skill non modifica la WBS, il registro del team o il registro degli stakeholder.
