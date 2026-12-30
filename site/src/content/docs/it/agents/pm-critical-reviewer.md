---
title: "L'agente pm-critical-reviewer"
description: "Esamina piani, stime e deliverable alla luce dei fatti disponibili e restituisce i rilievi in ordine di gravità."
---

L’agente `pm-critical-reviewer` mette in discussione una bozza prima che esca: un piano, una stima, una risposta a un rischio, un’analisi d’impatto o un deliverable.

## Che cosa fa

Verifica se la bozza poggia sui fatti e se dà ai destinatari le informazioni necessarie per decidere o agire. Cerca ciò che manca, ciò che è incoerente, ciò che è ottimistico e ciò che i fatti non sostengono.

## Chi lo chiama

Lo richiamano sei skill.

| Skill | Che cosa esamina l’agente |
| --- | --- |
| [`risk-register`](/pm-skills/it/skills/risk-register/) | Le risposte ai rischi alti |
| [`change-request`](/pm-skills/it/skills/change-request/) | Ogni analisi d’impatto |
| [`estimate`](/pm-skills/it/skills/estimate/) | Una stima prima che vada al cliente o in una richiesta di modifica |
| [`project-charter`](/pm-skills/it/skills/project-charter/) | La bozza di project charter |
| [`phase-gate-review`](/pm-skills/it/skills/phase-gate-review/) | La bozza di revisione di fase, prima che la legga chi decide |
| [`status-report`](/pm-skills/it/skills/status-report/) | I report di avanzamento destinati a uno steering committee o a un cliente |

## Che cosa riceve e restituisce

Riceve la bozza, il suo scopo e i suoi destinatari, i percorsi dei registri che la riguardano e i fatti già raccolti dagli strumenti. Restituisce i rilievi in ordine di gravità, distinguendo ciò che non dovrebbe uscire così com’è da ciò che un lettore potrebbe contestare e da ciò che è secondario. Ogni rilievo cita un passaggio della bozza o un fatto ed è accompagnato da una domanda o da una correzione concreta. L’agente segnala anche quali parti reggono alla revisione e quali fatti gli sono mancati.

## Limiti e modello

La revisione è in sola lettura e si limita al materiale ricevuto. L’agente non interroga gli strumenti del progetto, non riscrive la bozza, non presenta ipotesi come fatti e non giudica mai le prestazioni, la competenza o la condotta di nessuno.

Usa `opus`, un modello Claude adatto ai ragionamenti impegnativi, perché questa revisione richiede di soppesare le affermazioni rispetto ai fatti, individuare le omissioni e valutare se una risposta è adeguata al rischio. Quando il testo è destinato a uno steering committee o a un cliente, la skill che lo chiama passa la revisione a `fable`, un modello più potente. [`change-request`](/pm-skills/it/skills/change-request/) lo fa anche quando una modifica ha tre o più impatti. La skill ti avvisa prima di avviare la revisione, e puoi rifiutare: in quel caso la revisione usa `opus`.

Leggi la definizione dell’agente in [agents/pm-critical-reviewer.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/pm-critical-reviewer.md).
