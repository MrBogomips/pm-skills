---
source: "docs/actions.md"
sourceHash: "b9a91679c8bd2cb8"
title: "Azioni e backlog del PM"
description: "Che cosa va nel registro delle azioni, che cosa resta altrove e come ottenere in un solo elenco tutto ciò che il project manager ha da fare."
---

`action-log` fa due cose: tiene il registro delle azioni, `ACTIONS.md`, e ti mostra il **backlog del PM**, cioè le azioni aperte insieme a ciò che scade negli altri registri.

## Che cosa va nel registro

Le azioni che non hanno un altro posto: quelle decise in riunione, i solleciti, le richieste che ricevi, i passi che una skill ti consiglia. Ognuna ha un owner, una scadenza, una fonte e uno stato: `open`, `done` o `dropped`. «Noi» non è un owner, e «la settimana prossima» diventa un giorno preciso da confermare.

## Che cosa resta altrove

| Che cosa | Dove vive |
|---|---|
| revisione di un rischio o di uno stakeholder | il rispettivo registro |
| richiesta di modifica da valutare o realizzare | registro delle modifiche |
| date e condizioni dei gate | registro dei gate |
| lavoro di sviluppo | strumento per le issue o cronoprogramma |
| azioni di una retrospettiva | il documento della retrospettiva |

Così ogni cosa sta in un posto solo e non ci sono due date da tenere allineate.

## Il backlog del PM

Chiedi "che cosa devo fare". Uno script riunisce le scadenze e le ordina per data: le tue azioni, i rischi e gli stakeholder che spetta a te rivedere, le richieste da valutare o realizzare, i gate. Puoi fissare un orizzonte, per esempio i prossimi sette giorni: restano visibili anche le voci scadute e quelle senza data.

## Quando un'azione diventa lavoro da sviluppare

Puoi chiedere di creare un work item. Serve uno strumento per le issue dichiarato in scrittura; altrimenti la skill ti dà il testo da copiare. Da quel momento lo stato si legge dallo strumento, e il registro si allinea dopo la tua conferma.
