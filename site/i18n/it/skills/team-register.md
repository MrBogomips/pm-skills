---
source: "plugins/pm-skills/skills/team-register/README.md"
sourceHash: "2bfff0d00da3a4df"
title: "Guida alla skill team-register"
description: "Mantiene TEAMS.md, l'elenco dei membri attuali e precedenti del team con account, ruoli e aree, allineato agli strumenti del progetto."
---

Gestisce `TEAMS.md`, il registro di chi fa parte del progetto e di chi vi ha partecipato, con account GitHub e Jira, ruoli e aree. Importa un elenco esistente, registra ingressi, uscite e cambi di ruolo e riconcilia il registro con l'attività recente del team negli strumenti per il codice e le issue del progetto (GitHub, Jira o altri dichiarati in `TOOLS.md`).

## Perché

Un elenco del team diventa obsoleto senza farsi notare: le persone entrano con una pull request, escono senza che nessuno lo annoti e cambiano ruolo. Questa skill trasforma l'elenco in un registro con uno storico, propone le modifiche ricavate dall'attività recente e scrive solo quelle che accetti. Gli account, i ruoli e le aree raccolti nel registro sono quelli usati da `assignment-advisor` per suggerire le persone. La skill rifiuta dati personali sensibili e valutazioni, così il registro può stare in un repository condiviso.

## Casi d'uso

### Partire da un elenco informale del team

**Contesto:** Nel progetto c'è un elenco di persone compilato a mano, mescolato a email e note.

**Azione:** Chiedi "configura il registro del team".

**Risultato:** Un file `TEAMS.md` valido con i membri attuali e precedenti, una riga `- Team register:` nella sezione Registers di `PROJECT.md` e un elenco di ciò che è stato escluso, con il motivo.

### Scoprire chi si è aggiunto o non è più attivo

**Contesto:** L'ultimo controllo del registro risale a mesi fa.

**Azione:** Chiedi "riconcilia il registro del team".

**Risultato:** Proposte numerate (nuove persone, membri inattivi, account mancanti); la skill scrive solo quelle che accetti e `Last reconciled` si aggiorna alla data di oggi quando è stato possibile leggere tutte le fonti.

## Utilizzo

Fai la richiesta con parole tue ("aggiorna il team", "da oggi Ada è la tech lead") oppure esegui `/pm-skills:team-register`. Se non c'è un registro dichiarato, la skill ne configura uno per prima cosa.

## Input e output

- Legge e scrive il registro dichiarato con `` - Team register: `<path>` `` nella sezione Registers di `PROJECT.md`; per impostazione predefinita è `TEAMS.md` nella root del progetto. Il formato è definito in [`shared/registers/teams.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/teams.md).
- Legge gli strumenti `code` e `issues` del progetto tramite l'agente `project-activity-scout`.
- Non scrive nient'altro, a parte la riga di dichiarazione, che aggiunge una sola volta con il tuo consenso.
- Riceve in handoff le modifiche da altre skill (ad esempio da `/pm-skills:actionable-message`), le verifica in base alle proprie regole e comunica ciò che ha scritto.

## Requisiti

Serve un registro di progetto (`/pm-skills:project-setup`). Per la riconciliazione è necessario anche un registro degli strumenti che includa `code` e `issues` del progetto, ad esempio GitHub tramite la CLI `gh` e Jira tramite un server MCP Atlassian. Quando l'host del codice non è raggiungibile, la skill legge i commit dai cloni locali: quanto basta per trovare nuove persone e indirizzi email mancanti usati nei commit, ma non per dichiarare qualcuno inattivo. Se non riesce a leggere uno strumento, la skill indica qual è, non propone nulla che ne dipenda e lascia invariato `Last reconciled`. La configurazione e gli aggiornamenti non richiedono strumenti.

## Limitazioni

- Il registro contiene solo fatti legati alla delivery: niente contatti, disponibilità, allocazione, valutazioni o note personali.
- La skill legge gli strumenti del progetto, ma non vi scrive mai.
