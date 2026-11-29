---
title: "L'agente pm-critical-reviewer"
description: "Esamina piani, stime e deliverable alla luce dei fatti disponibili e restituisce i rilievi in ordine di gravità."
---

L’agente `pm-critical-reviewer` verifica se una bozza poggia sui fatti e se dà ai destinatari le informazioni necessarie per decidere o agire. Restituisce i rilievi in ordine di gravità, così puoi distinguere i punti che bloccano l’invio, quelli che potrebbero sollevare obiezioni e quelli secondari. Ogni rilievo cita un passaggio della bozza o un fatto a supporto e indica una correzione o una domanda a cui rispondere. Oltre ai rilievi, l’agente segnala quali parti sono sostenute dai fatti e quali informazioni gli sono mancate.

Lo richiamano sei skill del plugin:

- [`risk-register`](/pm-skills/it/skills/risk-register/), per esaminare le risposte ai rischi alti;
- [`change-request`](/pm-skills/it/skills/change-request/), per ogni analisi d’impatto;
- [`estimate`](/pm-skills/it/skills/estimate/), per le stime destinate al cliente o a una richiesta di modifica;
- [`project-charter`](/pm-skills/it/skills/project-charter/), per la bozza di project charter, prima che la leggano i destinatari;
- [`phase-gate-review`](/pm-skills/it/skills/phase-gate-review/), per la bozza di revisione di fase, prima che la leggano i destinatari;
- [`status-report`](/pm-skills/it/skills/status-report/), quando prepari un report di avanzamento per lo steering committee o per il cliente.

L’agente lavora in sola lettura, soltanto sul materiale ricevuto: non interroga gli strumenti del progetto, non riscrive la bozza, non esprime giudizi sulle persone e non presenta ipotesi come fatti. Il modello predefinito è `opus`, perché questa revisione richiede di soppesare gli elementi disponibili, individuare le omissioni e valutare se una risposta è adeguata al rischio.

Leggi la definizione dell’agente in [agents/pm-critical-reviewer.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/pm-critical-reviewer.md).