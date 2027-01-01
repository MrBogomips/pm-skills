---
source: "plugins/pm-skills/skills/budget-tracker/README.md"
sourceHash: "e18a054285c7eefa"
title: "Guida alla skill budget-tracker"
description: "Gestisce BUDGET.md (voci di budget, riserve, tariffe per ruolo e modifiche approvate) e monitora la spesa con l'earned value e la previsione a finire."
---

La skill gestisce `BUDGET.md`, il registro del budget del progetto: voci di budget, riserva di contingenza e riserva di gestione, tariffe per ruolo e modifiche approvate che hanno cambiato il budget. Raccoglie i costi effettivi dallo strumento dei costi oppure li ricava moltiplicando le ore per ruolo per la tariffa in vigore, e presenta l'earned value: scostamenti, indici di prestazione, stima a finire e riserve residue.

## Perché

Tenere la spesa in un foglio di calcolo che nessuno riconcilia porta a sorprese alla fine. Questa skill mantiene il budget in un unico file convalidato, lo aggiorna solo tramite richieste di modifica approvate o decisioni e calcola l'earned value con uno script, in modo che indici e previsioni siano verificabili. I costi restano suddivisi per ruolo e per voce: il costo di una singola persona non entra mai nel file né nel report.

## Casi d'uso

### Verifica mensile del budget

**Contesto:** `TOOLS.md` indica un foglio di calcolo dei costi; `BUDGET.md` contiene le voci e le tariffe.

**Azione:** Chiedi "a che punto siamo con il budget a fine novembre?".

**Risultato:** BAC, PV, EV, AC, scostamenti e indici, EAC, ETC, VAC e TCPI calcolati dallo script, insieme alle fonti lette e alle riserve residue indicate a parte.

### Costi effettivi dalle ore registrate

**Contesto:** Non c'è uno strumento dei costi, ma quello delle issue contiene le ore registrate per ruolo.

**Azione:** Chiedi "calcola il costo effettivo dalle ore registrate".

**Risultato:** Ore aggregate per ruolo, valorizzate alla tariffa in vigore tramite lo script, e costo effettivo totale alla data di stato.

### Registrazione di una modifica approvata

**Contesto:** La CR-004 è stata approvata e aggiunge 12.000 EUR alla voce lavoro.

**Azione:** Chiedi "registra CR-004 nel budget".

**Risultato:** Una riga nella sezione `Approved changes` per la voce lavoro, con l'importo con segno e CR-004, verificata rispetto al registro delle modifiche e scritta dopo la tua conferma; l'importo originale della voce resta invariato.

## Utilizzo

Chiedi con parole tue ("earned value", "quanto abbiamo speso", "previsione a finire") oppure esegui `/pm-skills:budget-tracker`. Se non esiste ancora un registro del budget, la skill inizia configurandone uno.

## Input e output

- Legge `PROJECT.md` (indicato in `AGENTS.md` o `CLAUDE.md`), la sezione `budget-tracker` di `TAILORING.md`, il registro del team (ruoli), il registro delle modifiche, il cronoprogramma e gli strumenti per costi, issue e cronoprogramma elencati in `TOOLS.md`.
- Scrive `BUDGET.md` nel formato di [`shared/registers/budget.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/budget.md) e, una sola volta e con il tuo consenso, la riga `Budget register` in `PROJECT.md`.
- Non scrive mai nello strumento dei costi.
- Riceve in handoff le modifiche da altre skill (ad esempio da `/pm-skills:estimate`), le verifica rispetto alle proprie regole e restituisce gli ID delle voci che ha assegnato.

## Requisiti

Servono Python 3 per gli script condivisi e un registro di progetto (`/pm-skills:project-setup`). Lo strumento dei costi è facoltativo: se manca, la skill calcola il costo dell'effort registrato per ruolo oppure lavora sulle cifre che fornisci.

## Limitazioni

- Una sola valuta per progetto.
- Il valore pianificato e la percentuale di completamento arrivano da uno strumento o li fornisci tu; la skill non stima l'avanzamento.
- Nessun costo individuale: le tariffe sono per ruolo e i costi effettivi sono aggregati per ruolo o per voce.
