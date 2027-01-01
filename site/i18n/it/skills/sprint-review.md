---
source: "plugins/pm-skills/skills/sprint-review/README.md"
sourceHash: "faf5307243c2b61f"
title: "Guida alla skill sprint-review"
description: "Redige la Sprint Review, indicando cosa è stato consegnato rispetto allo Sprint Goal e alla Definition of Done, cosa non è stato consegnato e perché."
---

Il documento riporta lo Sprint Goal precisando se è stato raggiunto, gli elementi consegnati con le prove del rispetto della Definition of Done, quelli non consegnati e il relativo motivo; raccoglie inoltre il feedback degli stakeholder e le proposte di adattamento del Product Backlog. I fatti provengono dallo strumento per le issue e dall'agente `project-activity-scout`, mentre il feedback arriva dagli appunti o dallo strumento per le riunioni.

## Perché

Una Sprint Review che elenca ogni ticket chiuso nasconde quelli completati nello strumento per le issue ma non rilasciabili, e il feedback raccolto durante la riunione va perso prima della pianificazione successiva. Questa skill considera consegnato un elemento solo se ci sono prove del rispetto della Definition of Done e riporta sulla base dei fatti perché il resto non è stato consegnato. Registra il feedback per ruolo, lo trasforma in proposte di adattamento del Product Backlog e instrada i nuovi rischi e le nuove decisioni verso i rispettivi registri.

## Casi d'uso

### Preparare la Sprint Review prima della riunione

**Contesto:** Lo Sprint 14 di Acme Portal termina oggi; il piano dello Sprint contiene lo Sprint Goal.

**Azione:** Chiedi "prepara la Sprint Review".

**Risultato:** Una bozza con le sezioni Consegnato e Non consegnato compilate in base ai fatti, la valutazione motivata dello Sprint Goal e la sezione Feedback da completare dopo la riunione.

### Registrare il feedback degli stakeholder

**Contesto:** Dopo la Sprint Review incolli gli appunti: lo sponsor vuole l'esportazione in CSV e gli utenti finali hanno trovato lenta la ricerca.

**Azione:** Chiedi "aggiungi il feedback alla Sprint Review".

**Risultato:** Il feedback organizzato per ruolo, due proposte di elementi del Product Backlog collegate e, in caso di contratto a prezzo fisso, il suggerimento di eseguire `/pm-skills:change-request` per la nuova esportazione.

## Utilizzo

Chiedi con parole tue ("Sprint Review", "cosa ha consegnato lo Sprint") oppure esegui `/pm-skills:sprint-review`. Fornisci gli appunti o il verbale di riunione quando sono disponibili.

## Input e output

- Legge `PROJECT.md` (framework, Definition of Done, tipo di contratto, convenzioni di denominazione, lingua, registri), `TAILORING.md`, `RISKS.md`, `DECISIONS.md`, `STAKEHOLDERS.md`, il piano dello Sprint, gli appunti o lo strumento per le riunioni e gli strumenti del progetto tramite `TOOLS.md`.
- Scrive una Sprint Review nella cartella della sezione Working documents del progetto, assegnandole il nome con `shared/scripts/doc_naming.py`, nel formato di [`shared/documents/sprint-review.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/sprint-review.md).
- Su richiesta, crea gli elementi del Product Backlog accettati tramite uno strumento per le issue dichiarato con Mode `write`, solo dopo la conferma dell'elenco dettagliato.

## Requisiti

Un registro di progetto (`/pm-skills:project-setup`) e un registro degli strumenti con uno strumento `issues`. L'agente `project-activity-scout` è incluso nel plugin.

## Limitazioni

- Valuta il completamento in base a ciò che mostrano gli strumenti; se manca un file con la Definition of Done, si limita allo stato nello strumento per le issue.
- Non registra mai direttamente rischi o decisioni: passa le proposte a `/pm-skills:risk-register` e `/pm-skills:decision-log`.
- Non invia mai la Sprint Review: per farlo usa `/pm-skills:publish-deliverable`.
