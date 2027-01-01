---
source: "plugins/pm-skills/skills/meeting-prep/README.md"
sourceHash: "85aba0e2deac7e3c"
title: "Guida alla skill meeting-prep"
description: "Prepara steering committee, incontri col cliente o altri da registri e verbali passati, con scheda di preparazione della riunione e ordine del giorno."
---

Ti accompagna nella preparazione di una riunione, una domanda alla volta. Esamina nei registri gli elementi rilevanti per l'incontro (azioni in scadenza, decisioni in sospeso, rischi elevati, richieste di modifica, gate, questioni aperte), ti chiede obiettivo, partecipanti, punti all'ordine del giorno e materiali preliminari, poi scrive una scheda di preparazione della riunione.

## Perché

Le riunioni vanno male quando il project manager arriva senza sapere cosa è scaduto, cosa va deciso e cosa serve a ciascuno in anticipo. Le informazioni sono sparse tra i registri e gli ultimi verbali. Questa skill le raccoglie, ti chiede le poche scelte che puoi fare solo tu e ti consegna una scheda di preparazione della riunione in cui ogni punto riporta una decisione richiesta oppure è indicato come solo informativo. Non scrive in nessun registro: ciò che emerge passa ai custodi dei registri, mentre le tue attività di preparazione vanno nel registro delle azioni.

## Casi d'uso

### Preparare lo steering committee

**Contesto:** Lo steering committee di Acme Portal si riunisce giovedì; l'ultima volta sono rimaste aperte due azioni e una richiesta di modifica.

**Azione:** Chiedi "prepara lo steering committee".

**Risultato:** La skill mostra i punti aperti con i relativi ID, fa le domande su obiettivo, ordine del giorno e materiali preliminari e scrive una bozza della scheda di preparazione della riunione con una decisione richiesta per ciascun punto.

### Preparare una riunione con il cliente

**Contesto:** È in calendario una revisione con Acme Corp; il piano di comunicazione la prevede con cadenza mensile.

**Azione:** Chiedi "ordine del giorno per la riunione con il cliente".

**Risultato:** La skill propone come predefiniti la cadenza e i partecipanti previsti dal piano, riporta gli stakeholder coinvolti per ruolo e livello e scrive una scheda di preparazione della riunione con i materiali preliminari da inviare e le relative scadenze.

## Utilizzo

Chiedi con parole tue ("prepara la riunione", "scheda di preparazione della riunione", "materiale preliminare per lo steering") oppure esegui `/pm-skills:meeting-prep`, indicando il tipo e la data della riunione se li conosci.

## Input e output

- Legge `PROJECT.md`, i registri dichiarati al suo interno (azioni, decisioni, rischi, modifiche, gate, stakeholder), i verbali precedenti, il piano di comunicazione e `TAILORING.md`.
- Scrive una scheda di preparazione della riunione nella cartella della sezione Working documents del progetto, con il nome assegnato da `shared/scripts/doc_naming.py` e nel formato di [`shared/documents/meeting-brief.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/meeting-brief.md).
- Passa le nuove voci di registro e le tue attività di preparazione ai rispettivi custodi dei registri tramite handoff, dopo la tua conferma.

## Requisiti

Serve un registro di progetto (`/pm-skills:project-setup`). Gli altri registri e documenti sono facoltativi: la skill segnala nel report ciò che manca. Per le azioni aperte è necessario il registro delle azioni (`/pm-skills:action-log`).

## Limitazioni

- Non scrive in nessun registro: esegue l'handoff.
- Non invia i materiali preliminari: usa `/pm-skills:publish-deliverable`. La scheda contiene la tua posizione, quindi è a uso interno e non viene distribuita.
- Riporta ruoli e livelli degli stakeholder, mai i contatti.
