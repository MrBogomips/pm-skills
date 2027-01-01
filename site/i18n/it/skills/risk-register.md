---
source: "plugins/pm-skills/skills/risk-register/README.md"
sourceHash: "11cbbc27360b7307"
title: "Guida alla skill risk-register"
description: "Gestisce RISKS.md, il registro di minacce e opportunità con valutazione, risposta, owner e data di revisione, e lo riesamina alla luce dei fatti del progetto."
---

La skill si occupa di `RISKS.md`, il registro dei rischi del progetto. Lo configura, trasforma quello che segnali o che emerge dagli strumenti di progetto in formulazioni di rischio, valuta ogni rischio sulla scala del progetto, pianifica le risposte con owner e date di revisione e riesamina il registro quando i rischi arrivano a scadenza.

## Perché

Un elenco di rischi scritto al kick-off e mai più riaperto non protegge nessuno. Questa skill mantiene vivo il registro: legge il registro delle decisioni, i ticket aperti, gli incidenti, la CI e i rilasci per individuare i rischi che non hai annotato, propone valutazioni e risposte motivate, segnala i rischi che hanno superato la data di revisione e chiede al revisore critico di mettere in discussione le risposte ai rischi alti. Scrive solo quello che accetti e il validatore controlla ogni punteggio.

## Casi d'uso

### Trovare i rischi che nessuno ha annotato

**Contesto:** Il progetto ha un registro con pochi rischi scritti al kick-off e un rilascio previsto a dicembre.

**Azione:** Chiedi "cerca nuovi rischi nel progetto".

**Risultato:** Ricevi un elenco numerato di possibili nuovi rischi, ciascuno collegato al fatto da cui deriva (un ticket bloccato, un incidente recente, una nuova dipendenza nel registro delle decisioni), con una proposta di valutazione; quelli che accetti vengono aggiunti con gli ID successivi.

### Revisionare i rischi arrivati a scadenza

**Contesto:** La sessione si apre con "1 past their review date" (1 oltre la data di revisione).

**Azione:** Chiedi "revisiona i rischi".

**Risultato:** La skill mostra prima i rischi scaduti e poi quelli alti, ciascuno con una proposta di rivalutazione, nuova risposta o chiusura; una volta revisionato l'intero registro, `Last reviewed` viene aggiornato alla data di oggi.

### Mettere in discussione la risposta a un rischio alto prima dello steering committee

**Contesto:** Un rischio alto richiede una risposta da presentare allo steering committee.

**Azione:** Chiedi "revisiona la risposta a R-001 per lo steering committee".

**Risultato:** Il revisore critico mette in discussione la risposta in base ai fatti; la skill avvisa in anticipo che usa un modello più potente per questa revisione e propone modifiche che puoi accettare o rifiutare.

## Utilizzo

Formula la richiesta con parole tue ("aggiungi un rischio: il fornitore dei pagamenti potrebbe slittare", "revisiona i rischi") oppure esegui `/pm-skills:risk-register`. Se non c'è ancora un registro dei rischi, la skill inizia configurandone uno.

## Input e output

- Legge `PROJECT.md` (dichiarato in `AGENTS.md` o `CLAUDE.md`), la sezione `risk-register` di `TAILORING.md`, il registro delle decisioni e il registro del team, oltre agli strumenti di progetto elencati per funzionalità in `TOOLS.md` (ticket, incidenti, codice, CI, rilasci); quando c'è molto da leggere, avvia l'agente `project-activity-scout`.
- Scrive `RISKS.md` nel formato definito in [`shared/registers/risks.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/risks.md) e, una sola volta e con il tuo consenso, la riga `Risk register` in `PROJECT.md`.
- Invia un messaggio di escalation solo tramite uno strumento di messaggistica dichiarato con Mode `write` e solo dopo una tua conferma.
- Riceve le modifiche in handoff da altre skill (per esempio dai verbali di riunione), le verifica in base alle proprie regole e restituisce gli ID assegnati.

## Requisiti

Serve un registro di progetto (`/pm-skills:project-setup`). Il registro degli strumenti è facoltativo: se manca, la skill lavora su quello che le segnali e indica quali fonti non ha potuto leggere.

## Limitazioni

- I punteggi si calcolano come probabilità × impatto su un'unica scala; altri modelli di calcolo non sono previsti.
- Quali rischi sono considerati alti dipende dal tailoring del progetto o dall'impostazione predefinita (60% del punteggio massimo: 15 su una scala da 1 a 5). La destinazione dei rischi alti dipende dal tailoring; se manca una regola, la skill te la chiede.
- Nel registro non entrano dati personali né giudizi sulle persone: un rischio legato alle persone viene formulato come un fatto che riguarda la consegna.
