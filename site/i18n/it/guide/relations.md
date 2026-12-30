---
source: "docs/relations.md"
sourceHash: "c50ff1c651edcedf"
title: "Registri e skill, chi lavora con chi"
description: "Per ogni registro, skill e agente di pm-skills, chi scrive e chi legge che cosa, a chi passano le voci, quali skill sono suggerite e quali agenti partono."
---

Scegli un registro, una skill o un agente per vedere con chi lavora. Ogni scelta ha un indirizzo suo, che puoi salvare o mandare a qualcuno.

<!-- site: Relations -->

## Come leggere le righe

| Riga | Che cosa vuol dire |
|---|---|
| Tiene | è la skill custode: scrive quel registro, dopo la tua conferma |
| Legge | consulta il registro, se il progetto lo dichiara, senza cambiarlo |
| Propone voci a | prepara una proposta che la skill custode controlla e ti mostra |
| Suggerisce | ti indica una skill utile, come passo successivo o quando manca qualcosa |
| Avvia | fa lavorare un agente in sola lettura |

Le altre righe mostrano gli stessi legami visti dall'altra parte. *Scrive* è ciò che una skill produce oltre ai registri, e *Lo leggono* elenca solo skill.

Ogni skill legge `PROJECT.md`, quando c'è. L'agente `register-reviewer` legge tutti i registri dichiarati e `pm-coach` quelli che servono alla tua domanda.
