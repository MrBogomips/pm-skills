---
source: "plugins/pm-skills/skills/project-setup/README.md"
sourceHash: "6bf1145ff7ab10af"
title: "Guida alla skill project-setup"
description: "Imposta e rivede la configurazione del progetto per pm-skills (PROJECT.md e TOOLS.md), una sezione alla volta, e migra i progetti dalle versioni precedenti."
---

Prepara i due file letti da ogni skill di pm-skills. `PROJECT.md` definisce per chi è il progetto, come viene gestito, come vanno nominati i documenti e quali registri prevede; `TOOLS.md` elenca gli strumenti usati nel progetto e indica ciò che le skill possono fare con ciascuno. Procede una sezione alla volta e rivede entrambi i file quando il progetto cambia.

## Perché

Quando conoscono l'approccio di delivery del progetto, la cadenza di reporting, la convenzione sui nomi e gli strumenti in uso, le skill lavorano nel modo giusto senza dover chiedere ogni volta. Questa skill raccoglie le informazioni una volta sola, ricavandole da quanto è già presente nel progetto (README, remote git, strumenti collegati) e da poche domande raggruppate, e le salva in due piccoli file validati e tracciati in git. Migra inoltre il progetto dalla struttura 0.x, in cui il registro del team era dichiarato in `AGENTS.md`, alla struttura 1.0.

## Casi d'uso

### Configura un nuovo progetto

**Contesto:** Un nuovo progetto per un cliente, Acme Portal, con Jira e GitHub collegati alla sessione.

**Azione:** Esegui `/pm-skills:project-setup`.

**Risultato:** Mostra una checklist delle sezioni e propone identità, profilo e convenzioni a partire dal README e da alcune domande, oltre a Jira e GitHub come strumenti in sola lettura salvo diversa scelta. Scrive `PROJECT.md`, `TOOLS.md` e la riga `- Project register:` in `AGENTS.md` dopo la tua verifica.

### Migra da pm-skills 0.x

**Contesto:** `AGENTS.md` dichiara `` - Team register: `TEAMS.md` `` e il registro contiene una riga `Sources:`.

**Azione:** Esegui `/pm-skills:project-setup`.

**Risultato:** Prepara un'unica proposta: `PROJECT.md` elenca il registro del team, le fonti passano in `TOOLS.md` e la riga nel file di istruzioni viene sostituita. Non scrive nulla prima della tua conferma.

### Rivedi la configurazione

**Contesto:** Al progetto è stato aggiunto un repository e la data di fine è stata spostata.

**Azione:** Esegui `/pm-skills:project-setup` e scrivi "rivedi la configurazione".

**Risultato:** Presenta come proposte solo le differenze tra i registri e ciò che risulta ora dal progetto.

## Utilizzo

È invocabile solo dall'utente: esegui `/pm-skills:project-setup`. Puoi interrompere la procedura dopo qualsiasi sezione e riprendere in una sessione successiva.

## Input e output

- Legge `AGENTS.md` o `CLAUDE.md`, il README, i remote git, gli strumenti raggiungibili dalla sessione e i registri esistenti.
- Scrive `PROJECT.md`, `TOOLS.md`, la riga `- Project register:` nel file di istruzioni, la sezione Working documents di quel file quando manca e, se lo chiedi, una Definition of Done o una Definition of Workflow. Quando migra un progetto dalla versione 0.x, rimuove anche la riga `Sources:` dal registro del team. I formati sono descritti in [`shared/registers/project.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/project.md) e [`shared/registers/tools.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/tools.md).
- Una modifica a questi file proposta da un'altra skill ti viene mostrata con il comando `/pm-skills:project-setup` pronto da incollare: lo esegui tu, e questa skill verifica la modifica, la mostra e riporta le righe che ha scritto.

## Requisiti

Richiede Python 3 per i validatori e git, che la skill propone di inizializzare se non è presente nel progetto.

## Limitazioni

- Non gestisce il team: ne mostra lo stato e rimanda a `team-register`.
- Non dichiara mai di propria iniziativa uno strumento scrivibile e non lo testa mai con una scrittura.
