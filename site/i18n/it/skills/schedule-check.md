---
source: "plugins/pm-skills/skills/schedule-check/README.md"
sourceHash: "10e7e1e694c75b86"
title: "Guida alla skill schedule-check"
description: "Da SCHEDULE.md o dallo strumento di cronoprogramma calcola cammino critico, margine e slittamento sulla baseline approvata col calendario di progetto."
---

Verifica la tenuta del piano. Il calcolo del cammino critico sul calendario lavorativo dà la data di fine, il cammino critico, il margine residuo e di quanto si è spostata ciascuna data rispetto alla baseline approvata. È custode di `SCHEDULE.md`: il piano quando manca uno strumento per il cronoprogramma e l'archivio di ogni baseline approvata, indipendentemente dallo strumento in cui si trova il piano.

## Perché

"Siamo in ritardo?" merita una risposta che non dipenda da chi legge il diagramma di Gantt. Questa skill calcola date e margine con uno script che tiene conto delle festività e delle chiusure del progetto, misura lo slittamento rispetto a una baseline specifica e collega le date spostate alle modifiche approvate che le spiegano. Una baseline si registra solo indicando chi l'ha approvata e quando, così il confronto resta onesto.

## Casi d'uso

### Verifica settimanale del cronoprogramma

**Contesto:** Il piano si trova in un file di cronoprogramma indicato in `TOOLS.md`; la baseline B-01 è stata approvata al kick-off.

**Azione:** Chiedi "siamo in ritardo?".

**Risultato:** La data di fine confrontata con quella pianificata e con B-01, il cammino critico, le attività quasi critiche e quelle in ritardo, con ogni dato calcolato dallo script e le fonti lette.

### Nuova baseline dopo una modifica approvata

**Contesto:** La CR-004 ha spostato il rilascio di due settimane e lo steering committee ha approvato il nuovo piano il 2026-11-20.

**Azione:** Chiedi "registra la nuova baseline approvata dal comitato il 20 novembre".

**Risultato:** Una proposta di sezione `B-02` con la data di approvazione, l'organo approvatore, `Change: CR-004` e le date pianificate di ciascuna attività. Viene scritta dopo la tua conferma e B-01 resta invariata.

### Piano di fallback da un foglio di calcolo

**Contesto:** Lo strumento per il cronoprogramma elenca solo le date, senza dipendenze.

**Azione:** Chiedi "importa il piano nel registro del cronoprogramma".

**Risultato:** Le attività proposte nella tabella Activities del registro, con le dipendenze che aggiungi per calcolare il cammino critico.

## Utilizzo

Chiedi con parole tue ("cammino critico", "siamo in ritardo", "slittamento rispetto alla baseline") oppure esegui `/pm-skills:schedule-check`.

## Input e output

- Legge `PROJECT.md` (indicato in `AGENTS.md` o `CLAUDE.md`), la sezione `schedule-check` di `TAILORING.md`, il registro della capacità (giorni lavorativi), il registro delle modifiche e gli strumenti per cronoprogramma, issue e rilasci elencati in `TOOLS.md`.
- Scrive `SCHEDULE.md` nel formato di [`shared/registers/schedule.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/schedule.md) e, una sola volta e con il tuo consenso, la riga `Schedule register` in `PROJECT.md`.
- Non scrive mai nello strumento per il cronoprogramma.
- Riceve le modifiche in handoff da altre skill (ad esempio da `/pm-skills:wbs-builder`), le verifica secondo le proprie regole e riporta gli ID delle attività o la baseline che ha assegnato.

## Requisiti

Gli script condivisi richiedono Python 3. Occorrono inoltre un registro di progetto (`/pm-skills:project-setup`) e uno strumento per il cronoprogramma oppure un registro del cronoprogramma: per la verifica basta lo strumento. Per includere festività e chiusure serve un registro della capacità (`/pm-skills:capacity-register`); in sua assenza il calcolo considera i giorni dal lunedì al venerdì.

## Limitazioni

- Le durate sono espresse in giorni lavorativi interi; le dipendenze sono di tipo fine-inizio, inizio-inizio o fine-fine, con un lag.
- Non è previsto il livellamento delle risorse: le attività non hanno risorse o persone associate.
- La completezza di un piano letto da uno strumento dipende dai dati registrati nello strumento stesso: la skill segnala le dipendenze mancanti senza inventarle.
