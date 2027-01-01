---
source: "plugins/pm-skills/skills/status-report/README.md"
sourceHash: "8fd3bd4559c36be8"
title: "Guida alla skill status-report"
description: "Redige il report di avanzamento per il periodo di rendicontazione a partire dai registri e dagli strumenti del progetto, mettendo in primo piano i risultati."
---

Il report copre il periodo corrente e comprende sintesi, risultati, cronoprogramma, ambito, budget, rischi e problemi, decisioni, prossimo periodo e fonti. La skill raccoglie i fatti dagli strumenti del progetto (tramite l'agente `project-activity-scout`), dai registri e dal report precedente.

## Perché

Un report di avanzamento scritto a memoria elenca attività, nasconde gli slittamenti dietro un semaforo verde e non è confrontabile con il precedente. Questa skill definisce il periodo in base alla cadenza di rendicontazione e al report precedente, poi raccoglie i fatti prima di stendere la bozza. Mette i risultati prima delle attività, motiva ogni colore del semaforo e segnala ogni fonte che non ha potuto leggere. Se il report è destinato allo steering committee o al cliente, un revisore critico lo esamina prima che tu lo veda.

## Casi d'uso

### Il report quindicinale per il team

**Contesto:** Per Acme Portal il report si redige ogni due settimane; l'ultimo si è chiuso il 2026-11-10.

**Azione:** Chiedi "il report di avanzamento".

**Risultato:** La skill prepara il report per il periodo 2026-11-11..2026-11-24 con le issue chiuse, le pull request integrate, i rilasci, i rischi che sono cambiati e le decisioni prese; dopo la tua conferma lo salva come bozza.

### L'highlight report per il cliente

**Contesto:** Il report è destinato allo steering committee del cliente e il progetto lo chiama "highlight report".

**Azione:** Chiedi "prepara l'highlight report per il comitato".

**Risultato:** La skill prepara la bozza con il titolo previsto dal progetto e la sezione aggiuntiva per il cliente. Prima che tu la veda, la sottopone a una revisione critica (annunciata in anticipo, con un modello più avanzato che puoi rifiutare) e la presenta insieme ai punti aperti emersi.

## Utilizzo

Chiedi il report con parole tue ("report di avanzamento", "stato di avanzamento", "report settimanale") oppure esegui `/pm-skills:status-report`. Indica il periodo o i destinatari se li conosci; altrimenti la skill li propone e chiede conferma.

## Input e output

- Legge `PROJECT.md` (cadenza, denominazione, lingua, registri), `TAILORING.md`, `RISKS.md`, `DECISIONS.md`, `CHANGES.md`, `SCHEDULE.md`, `GATES.md`, `BUDGET.md`, `TEAMS.md` e il report precedente; consulta inoltre gli strumenti del progetto tramite `TOOLS.md`.
- Scrive il report nella cartella della sezione Working documents del progetto, con il nome assegnato da `shared/scripts/doc_naming.py`, nel formato di [`shared/documents/status-report.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/status-report.md): prima come `draft`, poi come `issued` quando lo approvi.

## Requisiti

Servono un registro di progetto (`/pm-skills:project-setup`) e, per raccogliere i fatti dagli strumenti, un registro degli strumenti. Gli agenti `project-activity-scout` e `pm-critical-reviewer` sono inclusi nel plugin.

## Limitazioni

- Riporta solo ciò che risulta dai registri e dagli strumenti; se manca una fonte, dichiara la lacuna e non la sostituisce mai con una stima.
- Con un registro del budget ma senza strumento `costs` riporta il budget approvato, non la spesa; se mancano entrambi, indica il budget come "non tracciato qui".
- Non invia mai il report: per farlo usa `/pm-skills:publish-deliverable`.
