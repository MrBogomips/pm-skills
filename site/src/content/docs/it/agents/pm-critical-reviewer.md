---
title: "L'agente pm-critical-reviewer"
description: "Esamina piani, stime e deliverable alla luce dei fatti disponibili e restituisce i rilievi in ordine di gravità."
---

L’agente `pm-critical-reviewer` verifica se i fatti sostengono quanto afferma una bozza e se i destinatari hanno le informazioni che servono per decidere o agire. Restituisce rilievi in ordine di gravità, motivati con un passaggio della bozza o un fatto, e per ciascuno indica una correzione o una domanda a cui rispondere.

[`risk-register`](/pm-skills/it/skills/risk-register/) lo richiama per esaminare le risposte ai rischi alti. [`change-request`](/pm-skills/it/skills/change-request/) gli sottopone ogni analisi d’impatto, mentre [`estimate`](/pm-skills/it/skills/estimate/) gli affida le stime destinate al cliente o a una richiesta di modifica. Interviene sulla bozza di project charter con [`project-charter`](/pm-skills/it/skills/project-charter/) e sulla bozza di revisione di fase con [`phase-gate-review`](/pm-skills/it/skills/phase-gate-review/), prima che la leggano i destinatari. Se prepari un report di avanzamento per lo steering committee o per il cliente, lo richiama anche [`status-report`](/pm-skills/it/skills/status-report/).

Il modello predefinito è `opus` perché il lavoro richiede di soppesare le evidenze, individuare le omissioni e valutare se una risposta è adeguata al rischio. Dai rilievi puoi capire quali punti bloccano l’invio, quali potrebbero sollevare obiezioni e quali sono secondari. L’agente indica anche quali parti sono sostenute dai fatti e quali informazioni gli sono mancate.

La revisione è in sola lettura e si basa sul materiale ricevuto. L’agente non interroga gli strumenti del progetto, non riscrive la bozza, non esprime giudizi sulle persone e non presenta ipotesi come fatti.

Leggi la definizione dell’agente in [agents/pm-critical-reviewer.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/pm-critical-reviewer.md).
