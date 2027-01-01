---
source: "plugins/pm-skills/skills/decision-log/README.md"
sourceHash: "fdd2eeadfa6b3248"
title: "Guida alla skill decision-log"
description: "Gestisce DECISIONS.md, il registro delle decisioni con il contesto, le opzioni e chi le ha prese, e risponde alle domande su cosa è stato deciso e perché."
---

Gestisce `DECISIONS.md`, il registro delle decisioni del progetto. Registra le decisioni con il contesto, le opzioni valutate e chi le ha prese; le sostituisce o le ritira senza riscrivere lo storico e risponde a domande come "perché abbiamo scelto quel message broker?".

## Perché

Le decisioni si perdono tra riunioni e thread, e mesi dopo nessuno ricorda perché il team abbia fatto quella scelta o se sia ancora valida. La skill chiede solo ciò che manca, si rifiuta di registrare una discussione come decisione, collega ogni decisione a quella che sostituisce e segnala le conseguenze che andrebbero nel registro dei rischi.

## Casi d'uso

### Registrare una decisione presa in riunione

**Contesto:** Lo steering committee ha scelto un message broker gestito; il verbale riporta le motivazioni.

**Azione:** Chiedi "registra la decisione sul message broker dal verbale di oggi".

**Risultato:** Una nuova voce con l'ID successivo, il contesto, le opzioni, la decisione e la fonte, mostrata prima di scriverla; se sostituisce una decisione precedente, la skill collega entrambe le voci nella stessa operazione.

### Scoprire il perché

**Contesto:** Un nuovo sviluppatore chiede perché le notifiche non usino la tabella dei job.

**Azione:** Chiedi "cosa avevamo deciso sulle notifiche?".

**Risultato:** La decisione in vigore, con ID, data, chi ha deciso e perché, oltre alla decisione precedente che è stata sostituita.

### Escludere una discussione dal registro

**Contesto:** Incolli un thread in cui il team era orientato verso un nuovo framework, ma nessuno ha preso una decisione.

**Azione:** Chiedi "registra una decisione".

**Risultato:** La skill segnala che il thread non contiene una decisione, non scrive nulla e si offre di registrarla appena qualcuno avrà deciso.

## Utilizzo

Fai una richiesta con parole tue oppure esegui `/pm-skills:decision-log`. Se non esiste un registro delle decisioni, la skill per prima cosa ne configura uno.

## Input e output

- Legge `PROJECT.md` (dichiarato in `AGENTS.md` o `CLAUDE.md`), la sezione `decision-log` di `TAILORING.md` e il registro del team; quando indichi una fonte, la legge tramite gli strumenti del progetto (riunioni, messaggi, documenti, issue).
- Scrive `DECISIONS.md` nel formato di [`shared/registers/decisions.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/decisions.md) e, una sola volta e con il tuo consenso, la riga `Decision log` in `PROJECT.md`.
- Passa i rischi a `/pm-skills:risk-register` come proposte; non scrive mai nel registro dei rischi.
- Riceve le modifiche trasmesse da altre skill (ad esempio dai verbali di riunione), le verifica secondo le proprie regole e restituisce gli ID assegnati.

## Requisiti

Un registro di progetto (`/pm-skills:project-setup`). Non serve nessuno strumento.

## Limitazioni

- Registra decisioni prese, non proposte o questioni aperte.
- Una decisione accettata non viene mai modificata, se non per correzioni di forma: un cambio di idea è una nuova decisione.
- Nessuna voce contiene contatti o giudizi sulle persone.
