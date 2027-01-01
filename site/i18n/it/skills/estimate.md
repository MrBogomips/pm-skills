---
source: "plugins/pm-skills/skills/estimate/README.md"
sourceHash: "fc50b5acedce318e"
title: "Guida alla skill estimate"
description: "Stime di effort e costo a tre punti (PERT) e per analogia, con ogni numero calcolato da uno script e i costi ricavati dalle tariffe per ruolo in BUDGET.md."
---

Trasforma gli intervalli forniti dal team e il lavoro già svolto nel progetto in stime di effort e costo: medie PERT e livelli di confidenza, analogie con lavori precedenti e costi calcolati in base alle tariffe per ruolo nel registro del budget. Mostra la stima con le relative ipotesi; la scrive nello strumento per le issue, o ne passa le cifre a una richiesta di modifica, solo se lo chiedi.

## Perché

Un singolo numero pronunciato in riunione diventa un impegno. Questa skill mantiene l'intervallo associato a ogni cifra, indica a quale livello di confidenza corrisponde un totale e calcola tutto con uno script, così nessuno deve fare i conti a mente. Quando la stima è destinata al cliente o a una richiesta di modifica, prima la esamina il revisore critico per individuare eccessi di ottimismo, lavoro mancante e ipotesi non dichiarate.

## Casi d'uso

### Stima a tre punti di una funzionalità

**Contesto:** Il team fornisce gli intervalli per le cinque story della funzionalità di pagamento.

**Azione:** Chiedi "stima a tre punti di queste cinque story" indicando gli intervalli.

**Risultato:** La media PERT e la deviazione standard per ogni story, il totale al 50, 85 e 95%, la nota che segnala l'uso di un'approssimazione normale per i totali e le ipotesi alla base.

### Preventivo per una modifica richiesta dal cliente

**Contesto:** Acme Corp chiede una funzionalità di esportazione; `BUDGET.md` contiene le tariffe per ruolo.

**Azione:** Chiedi "quanto costa la funzionalità di esportazione? Serve per un preventivo al cliente".

**Risultato:** Gli intervalli di effort, il costo per ruolo al livello di confidenza raccomandato per un preventivo, i rilievi del revisore recepiti o elencati come punti aperti e il suggerimento di formalizzare la modifica con `/pm-skills:change-request`.

### Stima per analogia basata su lavori precedenti

**Contesto:** Lo strumento per le issue contiene un'integrazione simile completata tre mesi fa.

**Azione:** Chiedi "stima la nuova integrazione sulla base dell'ultima".

**Risultato:** Il work item precedente, il relativo effort effettivo e le differenze rispetto al nuovo lavoro, con gli intervalli proposti, che puoi accettare o modificare prima che lo script calcoli i totali.

## Utilizzo

Chiedi con parole tue ("quanto effort richiede", "quanto costa") oppure esegui `/pm-skills:estimate`.

## Input e output

- Legge `PROJECT.md` (indicato in `AGENTS.md` o `CLAUDE.md`), la sezione `estimate` di `TAILORING.md`, il registro del budget (tariffe per ruolo), il registro del team (ruoli) e gli strumenti per le issue e per i costi elencati in `TOOLS.md`.
- Non scrive nulla nel progetto. Gli input provvisori per lo script restano nello spazio temporaneo della sessione.
- Avvia `pm-critical-reviewer` su una stima destinata al cliente, a una richiesta di modifica o a un contratto a prezzo fisso, oppure oltre una soglia fissata in `TAILORING.md`. Per un preventivo al cliente o a uno steering committee la revisione usa un modello più potente: la skill lo dice prima, e puoi rifiutare.
- Scrive le stime solo in uno strumento per le issue dichiarato con Mode `write`, dopo che hai confermato l'elenco dettagliato. Per una richiesta di modifica suggerisce `/pm-skills:change-request` e le passa le cifre.

## Requisiti

Servono Python 3 per gli script condivisi, un registro di progetto (`/pm-skills:project-setup`) e, per i costi, un registro del budget (`/pm-skills:budget-tracker`); senza tariffe la skill fornisce solo l'effort.

## Limitazioni

- I totali al 50, 85 e 95% usano un'approssimazione normale che presuppone elementi indipendenti.
- I costi di più ruoli all'85% sommati non danno un totale all'85%: il costo totale è quello atteso.
- Il costo riguarda il lavoro per ruolo; altri costi sono inclusi solo se li fornisci. Nessun costo individuale, in nessun caso.
- La skill non salva le stime; registrale in una richiesta di modifica o nello strumento per le issue.
