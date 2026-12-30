---
source: "docs/meetings.md"
sourceHash: "0ac4ba72358b63f0"
title: "Le riunioni, dalla scheda al verbale"
description: "Preparare una riunione, scriverne il verbale, passare decisioni, rischi e azioni ai registri e distribuire il documento senza le note interne."
---

Una riunione ha quattro passi: prepararla, tenerla, verbalizzarla, distribuire il verbale. Il plugin aiuta nel primo e negli ultimi due.

<!-- site: MeetingDiagram -->

## 1. Preparare

Chiedi "prepara lo steering committee del 23 novembre". `meeting-prep` rilegge ciò che è aperto nei registri: azioni in scadenza, decisioni in sospeso, rischi alti, richieste da decidere, gate vicini, questioni rimaste aperte. Poi ti fa una domanda alla volta su obiettivo, partecipanti e ordine del giorno.

Il risultato è una **scheda di preparazione**, che serve solo a te: può contenere la tua posizione e le obiezioni che ti aspetti. Ai partecipanti vanno soltanto i materiali preliminari.

## 2. Tenere la riunione

Prendi appunti, o lascia registrare a uno strumento. Il plugin non trascrive e non traduce: parte da ciò che gli dai.

## 3. Verbalizzare

Dai a `meeting-minutes` appunti, una trascrizione, un file dell'inbox o un verbale scritto da altri. In quest'ultimo caso il testo resta com'è, e la skill ne ricava decisioni e azioni.

Ogni azione deve avere un owner e una scadenza: se mancano, la skill li chiede o sposta il punto tra le questioni aperte. Quando il contenuto ti va bene, propone che cosa passare ai registri che il progetto dichiara:

| Emerso in riunione | Va a |
|---|---|
| una decisione | `decision-log` |
| un rischio, nuovo o cambiato | `risk-register` |
| una richiesta di modifica | `change-request` |
| un'azione | `action-log` |

Il verbale viene scritto prima come bozza, perché i registri lo citano come fonte. Poi riceve gli ID e diventa `issued`.

### Una richiesta di modifica in riunione

Per ciascuna scegli una di quattro strade:

1. **Registrarla** come proposta, da valutare in seguito.
2. **Valutarla subito**, con `change-request`.
3. **Registrarla e respingerla subito**: la skill chiede chi ha l'autorità per farlo.
4. **Non registrarla**: ne resta traccia solo nelle note interne.

### Le note interne

Sono l'ultima parte del verbale: una riserva, un contesto che il cliente non deve leggere. Tutto ciò che le precede è scritto per essere distribuito.

## 4. Distribuire

Chiedi "esporta il verbale in Word" o "manda il verbale". `publish-deliverable` toglie sempre le note interne, e usa il renderer dichiarato in `TOOLS.md`; se manca, ne propone uno. Invia solo con uno strumento dichiarato in scrittura, dopo che hai confermato che cosa va dove. Senza, ti consegna il file e dice che non è stato inviato.
