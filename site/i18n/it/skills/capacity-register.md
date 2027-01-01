---
source: "plugins/pm-skills/skills/capacity-register/README.md"
sourceHash: "97b93e2e4a1de98d"
title: "Guida alla skill capacity-register"
description: "Gestisce CAPACITY.md, il calendario di progetto, l'allocazione e le assenze di ciascun membro, senza registrarne il motivo."
---

Gestisce `CAPACITY.md`, il registro della capacità del progetto: raccoglie il calendario lavorativo (festività, chiusure, eventi) e la quota di tempo che ciascun membro vi dedica, periodo per periodo. Importa festività e assenze dal calendario di progetto, verifica i membri rispetto al registro del team e usa il registro per rispondere alle domande sulla capacità.

## Perché

I piani di Sprint e le valutazioni d'impatto delle modifiche risultano sbagliati quando nessuno ricorda la chiusura tra Natale e Capodanno o il fatto che un tester lavora sul progetto a metà tempo. La skill raccoglie questi dati in un unico file convalidato, solo come date e percentuali, così `sprint-planning` e le tue domande ottengono sempre la stessa risposta. I motivi di un'assenza non entrano mai nel file, nemmeno quando li menzioni.

## Casi d'uso

### Importare le festività per il resto dell'anno

**Contesto:** `TOOLS.md` dichiara il calendario del team con Purpose `calendar`.

**Azione:** Chiedi "importa le festività fino alla fine del progetto".

**Risultato:** Un elenco dettagliato dei giorni non lavorativi per l'intero progetto estratti dal calendario, esclusi quelli già registrati; i giorni che confermi vengono aggiunti alla sezione Calendar.

### Registrare un'assenza

**Contesto:** bo-k sarà assente dal 7 al 18 dicembre per motivi di salute.

**Azione:** Chiedi "registra che bo-k è assente dal 7 al 18 dicembre per malattia".

**Risultato:** Una riga per bo-k con il periodo dal 2026-12-07 al 2026-12-18 allo 0%, verificata rispetto agli altri suoi periodi; la skill segnala di aver omesso il motivo e spiega perché.

### Capacità del team per il prossimo Sprint

**Contesto:** Lo Sprint 14 va dal 2026-12-07 al 2026-12-18.

**Azione:** Chiedi "quanti giorni/uomo ha il team nello Sprint 14?".

**Risultato:** Il totale per membro e per il team, con l'indicazione dei giorni lavorativi, dei giorni non lavorativi da calendario e di ciascun segmento di allocazione, così da poter verificare il calcolo.

## Utilizzo

Formula la richiesta con parole tue ("aggiungi una festività", "quanti giorni ha ada-l a dicembre") oppure esegui `/pm-skills:capacity-register`. Se il registro non esiste ancora, per prima cosa la skill lo configura a partire dal registro del team.

## Input e output

- Legge `PROJECT.md` (dichiarato in `AGENTS.md` o `CLAUDE.md`), la sezione `capacity-register` di `TAILORING.md`, il registro del team e lo strumento di calendario indicato in `TOOLS.md`.
- Scrive `CAPACITY.md` nel formato definito in [`shared/registers/capacity.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/capacity.md) e, una sola volta e con il tuo consenso, la riga `Capacity register` in `PROJECT.md`.
- Non scrive mai nello strumento di calendario.
- Riceve in handoff le modifiche da altre skill (per esempio da `/pm-skills:sprint-planning`), le verifica rispetto alle proprie regole e comunica le righe che ha scritto.

## Requisiti

Un registro di progetto (`/pm-skills:project-setup`) e, per le verifiche sui membri, un registro del team (`/pm-skills:team-register`). Lo strumento di calendario è facoltativo: se manca, la skill registra quello che le indichi.

## Limitazioni

- L'allocazione è una percentuale del tempo di lavoro di un membro; ore, frazioni di giornata e fusi orari non sono previsti.
- I giorni in calendario valgono per l'intero progetto; un giorno di assenza di un singolo membro è un periodo allo 0%.
- I giorni di tipo `event` vengono elencati ma non sottratti dalla capacità, a meno che tu non decida diversamente.
