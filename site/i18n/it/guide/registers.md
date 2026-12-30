---
source: "docs/registers.md"
sourceHash: "6e60c6d719dc9a69"
title: "Registri e custodi"
description: "Quali registri tiene pm-skills, quale skill scrive ciascuno, come una voce passa da una skill all'altra e che cosa succede se li modifichi a mano."
---

Un registro conserva ciò che deve restare vero da una settimana all'altra: rischi, decisioni, azioni, persone. È un file Markdown nel repository del progetto.

## Registri e documenti

| | Registro | Documento |
|---|---|---|
| Che cos'è | uno stato che dura e che altre skill rileggono | una fotografia a una certa data |
| Esempi | rischi, decisioni, azioni, team | report, verbale, project charter |
| Come cambia | le voci si aggiornano sul posto; una decisione presa non si riscrive, se ne registra una nuova che la sostituisce | si rivede con una nuova `version`, di solito nello stesso file |

## Chi tiene che cosa

Ogni registro ha una sola **skill custode**: l'unica che lo scrive. I nomi dei file sono quelli abituali; dove si trova ciascuno lo dice `PROJECT.md`.

<!-- site: RegisterTable -->

I dati di flusso raccolti dallo strumento per le issue sono file di dati, non registri: li scrivono le skill che li calcolano.

## Come una voce passa da una skill all'altra

Quando una skill trova qualcosa che spetta a un altro registro, non lo scrive. Prepara una proposta per la skill custode: è l'**handoff**.

```mermaid
sequenceDiagram
  accTitle: Come una voce entra nel registro
  accDescr {
    Una skill, per esempio meeting-minutes, ti mostra una proposta senza ID.
    Scegli tu se passarla. La skill custode riceve le voci accettate,
    chiede ciò che manca e mostra la voce. Solo dopo la tua conferma
    scrive la voce nel registro e la verifica. Poi restituisce l'ID alla
    prima skill, che lo mette nel suo documento.
  }
  participant You as Tu
  participant Skill as meeting-minutes
  participant Keeper as decision-log
  participant File as DECISIONS.md
  Skill->>You: 1. proposta, senza ID
  You->>Skill: 2. tutte, alcune o no
  Skill->>Keeper: 3. voci accettate
  Keeper->>You: 4. mostra la voce
  You->>Keeper: 5. conferma
  Keeper->>File: 6. scrive e verifica
  Keeper-->>Skill: 7. restituisce l'ID
%% ink1: You
%% ink2: Keeper
%% ink3: File
%% hot: You>Keeper
```

Accettare la proposta non basta a scrivere la voce: la skill custode ti mostra sempre la modifica e aspetta la tua conferma. Una proposta si presenta così:

```markdown
1. **Handoff a `/pm-skills:decision-log`**: aggiungere una decisione
   - Register: `DECISIONS.md`
   - Source: `docs/ACME-MM-004.md`
   - Raised by: `meeting-minutes`
   - Fields:
     - Date: 2026-11-23
     - Decided by: Steering committee
     - Decision: Il rilascio 2.0 va in produzione il 15 gennaio 2027.
```

- Un valore dedotto è segnato `(inferred)`; uno che manca viene lasciato fuori, e te lo chiede la skill custode.
- `project-setup` e `pm-tailoring` li avvii solo tu: per loro la proposta arriva con il comando pronto da incollare.
- Una proposta che rifiuti non entra in nessun registro.

**Le eccezioni sono due.** Chi crea un registro aggiunge a `PROJECT.md` la riga che lo dichiara. `project-setup`, quando migra un progetto da una versione 0.x, toglie una riga dal registro del team.

## E se li modifico a mano?

I registri sono file di testo, quindi nulla lo impedisce, ma la strada prevista è la skill custode: assegna l'ID, dove c'è, controlla i rimandi e verifica il formato. All'inizio di ogni sessione Claude riceve un riepilogo dei registri dichiarati, con il numero di errori di formato di ciascuno: chiedi "i registri sono in ordine?". Il controllo non vede tutto, per esempio una decisione già presa che è stata riscritta. Solo le regole di `TAILORING.md` sono pensate anche per essere scritte a mano.

## Un controllo più ampio

L'agente `register-reviewer` confronta i registri tra loro: owner che non sono nel team, decisioni citate che non esistono, gate che non tornano con il cronoprogramma, voci scadute. Legge soltanto, e per ogni rilievo nomina la skill che può correggerlo. Con i fatti raccolti da un altro agente controlla anche se i registri corrispondono ancora allo stato reale del progetto.

## Le parole di questa guida

| Parola | Che cosa vuol dire |
|---|---|
| skill custode | la skill che, da sola, scrive un registro |
| handoff | il passaggio di una proposta alla skill custode |
| `Purpose`, `Scope`, `Mode` | in `TOOLS.md`: a che cosa serve uno strumento, che cosa copre, se si legge soltanto o ci si può scrivere |
| renderer | lo strumento che trasforma un documento Markdown in Word, PDF o altro |
| `issued` | lo stato di un documento che hai approvato; prima è `draft`, una bozza |
| scala del riuso | prima di proporre una skill nuova, `pm-tailoring` cerca se ne basta una già disponibile, un comando o uno script |
| extension point | il punto in cui una skill accetta una regola del progetto |
