---
source: "plugins/pm-skills/skills/pm-coach/README.md"
sourceHash: "771641ff1eeafcc8"
title: "Guida alla skill pm-coach"
description: "Un coach che legge i registri del progetto, fa qualche domanda e offre consigli ragionati, una risposta diretta o domande socratiche."
---

Un coach per il project manager: descrivi una situazione e ricevi consigli basati sui registri del progetto, nello stile che preferisci. Legge, ragiona e suggerisce; non scrive mai nulla.

## Perché

I consigli di project management sono facili da trovare, ma difficili da adattare al caso specifico: la mossa giusta dipende dall'approccio di delivery, dal contratto, dai rischi già noti e dalle decisioni già prese. Prima di dare un consiglio, la skill legge questi elementi da `PROJECT.md` e dai registri, indica su quali fatti si è basata e quali mancavano, cita la guida di riferimento (PMBOK Guide, Eighth Edition; Scrum Guide 2020; Kanban Guide v2025.5) e segnala quale skill del plugin esegue il passo successivo. Dato che non scrive mai nulla, ti permette di ragionare ad alta voce senza modificare il progetto.

## Casi d'uso

### Decidere come gestire lo slittamento di una milestone

**Contesto:** Un rilascio a prezzo fisso di Acme Portal è in ritardo di due settimane e il cliente chiede una nuova data.

**Azione:** Esegui `/pm-skills:pm-coach` e descrivi la situazione.

**Risultato:** Due o tre domande (cosa causa il ritardo, cosa consente il contratto, chi decide), seguite da una raccomandazione che soppesa le opzioni, con i rischi di `RISKS.md` presi in considerazione e il suggerimento di registrare l'esito con `/pm-skills:decision-log` e di aggiornare `/pm-skills:risk-register`.

### Ottenere una risposta diretta

**Contesto:** Devi capire se portare un rischio legato a una dipendenza allo steering committee di domani.

**Azione:** Esegui `/pm-skills:pm-coach` e scrivi "dimmi cosa fare: faccio escalation?".

**Risultato:** Una raccomandazione diretta in poche righe, accompagnata dall'ipotesi principale su cui si basa.

### Ragionare a fondo su un problema

**Contesto:** Un team Scrum continua a mancare lo Sprint Goal e vuoi capirne il motivo prima di agire.

**Azione:** Esegui `/pm-skills:pm-coach` e scrivi "fammi ragionare".

**Risultato:** Una o due domande alla volta, basate sulle tue risposte, senza alcuna raccomandazione finché non la chiedi; il coach indica a chi spetta ogni responsabilità Scrum invece di assegnartene una.

## Utilizzo

Esegui `/pm-skills:pm-coach` e descrivi la situazione con parole tue ("come dovrei gestire...", "consigliami come PM"). Scrivi "dimmi cosa fare" o "fammi ragionare" per cambiare stile in qualsiasi momento. La skill si avvia solo quando la invochi.

## Input e output

- Legge il registro di progetto dichiarato come `` - Project register: `PROJECT.md` `` in `AGENTS.md` (o `CLAUDE.md`), i registri elencati lì che riguardano la domanda, la Definition of Done o la Definition of Workflow quando sono rilevanti e i file che indichi. I formati si trovano in [`shared/registers/`](https://github.com/MrBogomips/pm-skills/tree/main/plugins/pm-skills/shared/registers/).
- Legge la propria sezione in `TAILORING.md`: `rules` (la governance che i consigli devono rispettare) e `terms` (il vocabolario del progetto).
- Restituisce i consigli solo nella conversazione. Non scrive alcun file e non scrive nulla nei sistemi esterni.

## Requisiti

Nessuno oltre al plugin. Se il registro di progetto non è presente, lo segnala, suggerisce `/pm-skills:project-setup` e fornisce consigli in base a ciò che dici.

## Limitazioni

- Non interroga strumenti esterni (issue, codice, cronoprogramma): ragiona sui file di progetto e su ciò che dici.
- Non esegue altre skill o agenti: li indica perché sia tu a eseguirli.
- Non valuta le persone e non dà consigli in tema di risorse umane: riguardo alle persone ragiona solo sui fatti legati alla delivery.
- Date, costi e previsioni provengono dai registri o dalle skill del plugin, non da calcoli propri.
