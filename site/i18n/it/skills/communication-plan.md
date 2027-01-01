---
source: "plugins/pm-skills/skills/communication-plan/README.md"
sourceHash: "be292f1714947ef1"
title: "Guida alla skill communication-plan"
description: "Redige il piano di comunicazione a partire dal registro degli stakeholder, dalla matrice RACI e dalla cadenza di reporting."
---

Definisce il piano di comunicazione del progetto: i destinatari, cosa riceve ciascuno, quando e su quale canale, chi ne è l'owner e quale report o riunione produce ciascuna comunicazione, oltre alle riunioni e al percorso di escalation.

## Perché

Di solito i piani di comunicazione si scrivono una volta sola e non si verificano mai rispetto alle persone a cui sono destinati: lo sponsor riceve tre report sovrapposti, mentre l'ufficio sicurezza, la cui approvazione è necessaria per il go-live, non riceve nulla. Questa skill parte dal registro degli stakeholder e dalla matrice RACI, collega ogni comunicazione al documento che la produce e segnala chi è rimasto escluso.

## Casi d'uso

### Redigere il piano

**Contesto:** Acme Portal ha un registro degli stakeholder, una matrice RACI e una cadenza di reporting quindicinale.

**Azione:** Chiedi "redigi il piano di comunicazione".

**Risultato:** Il piano elenca i destinatari per ruolo con i relativi ID di registro, il report di avanzamento ogni due settimane allo steering committee, la Sprint Review per il Product Owner e gli utenti finali, le riunioni e il percorso di escalation, e include un avviso: l'ufficio sicurezza, indicato con `C` o `I` nella matrice RACI, non riceve nulla.

### Aggiornare il piano dopo una modifica al registro

**Contesto:** Dopo l'ultima riunione dello steering committee sono stati aggiunti due stakeholder.

**Azione:** Chiedi "aggiorna il piano di comunicazione" (la skill funziona anche in italiano).

**Risultato:** Prepara una nuova versione del piano con i destinatari aggiunti e te la mostra prima di scriverla.

## Utilizzo

Chiedilo con parole tue ("piano di comunicazione", "chi riceve quale report") oppure esegui `/pm-skills:communication-plan`.

## Input e output

- Legge `PROJECT.md`, `TAILORING.md`, `STAKEHOLDERS.md`, `RACI.md`, `GATES.md`, `TEAMS.md` (i ruoli), il project charter, il piano precedente e gli strumenti `publish` e `meetings` tramite `TOOLS.md`.
- Scrive un piano di comunicazione nella cartella indicata dalla sezione Working documents del progetto, con il nome generato da `shared/scripts/doc_naming.py`, nel formato di [`shared/documents/communication-plan.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/communication-plan.md).

## Requisiti

È consigliato un registro di progetto (`/pm-skills:project-setup`). Con un registro degli stakeholder il piano è completo.

## Limitazioni

- Non include contatti personali: i canali indicano il mezzo, mentre gli indirizzi restano nei sistemi che li gestiscono.
- Non modifica il registro degli stakeholder; suggerisce `/pm-skills:stakeholder-register` quando una voce lo richiede.
- Non invia nulla.
