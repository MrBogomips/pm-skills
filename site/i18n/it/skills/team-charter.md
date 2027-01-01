---
source: "plugins/pm-skills/skills/team-charter/README.md"
sourceHash: "e30381a0616d4b6a"
title: "Guida alla skill team-charter"
description: "Prepara un workshop per la carta del team con una bozza e le questioni aperte, poi registra gli accordi del team senza mai riferirsi a singole persone."
---

La skill prepara e registra la carta del team: lo scopo, i valori e gli accordi di lavoro del team su comunicazione, riunioni e orari, decisioni, revisioni e qualità, strumenti e gestione dei disaccordi. Imposta il workshop con una bozza e le questioni aperte, poi registra quanto il team ha concordato senza mai fare riferimento a singole persone.

## Perché

Una carta del team ha valore solo se è il team a scriverla. La skill si occupa della preparazione (raccogliendo ciò che è già definito dal progetto e gli accordi presi nelle retrospettive) e lascia le decisioni al workshop, sotto forma di questioni aperte. Dopo il workshop, registra gli accordi così come il team li ha formulati, senza associarli a nessun nome, e lascia aperte le questioni rimaste senza risposta invece di inventarne una.

## Casi d'uso

### Preparare il workshop

**Contesto:** Il team di Acme Portal è passato da tre a sei persone e vuole ridefinire il modo di lavorare.

**Azione:** Chiedi "prepara il workshop per la carta del team".

**Risultato:** Una bozza con lo scopo ripreso dal project charter, il collegamento alla Definition of Done, due accordi tratti dalle retrospettive recenti e le questioni aperte sotto ogni sezione.

### Registrare i risultati

**Contesto:** Dopo il workshop, incolli gli appunti presi sulla lavagna.

**Azione:** Chiedi "registra la carta del team".

**Risultato:** Una carta del team con gli accordi riformulati per descrivere ciò che il team fa concretamente, i valori accompagnati dal loro significato pratico, nomi e voti rimossi e una data di revisione; le questioni ancora aperte non entrano nella carta: ti vengono elencate a parte.

## Utilizzo

Fai la richiesta con parole tue ("carta del team", "accordi di lavoro del team", "regole del team") oppure esegui `/pm-skills:team-charter`. Specifica se stai preparando il workshop o registrando i risultati; se non è chiaro, la skill te lo chiede.

## Input e output

- Legge `PROJECT.md`, `TAILORING.md`, `TEAMS.md` (solo i ruoli), il project charter, la versione precedente della carta del team, le retrospettive recenti e lo strumento per le riunioni da `TOOLS.md`.
- Scrive una carta del team nella cartella della sezione Working documents del progetto, con il nome assegnato da `shared/scripts/doc_naming.py` e nel formato di [`shared/documents/team-charter.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/team-charter.md).

## Requisiti

È consigliato un registro di progetto (`/pm-skills:project-setup`); se manca, la skill lavora nella sessione.

## Limitazioni

- Non conduce il workshop; si limita a prepararlo e a registrarne i risultati.
- Non registra mai chi ha detto cosa e non riporta mai circostanze personali, nemmeno per motivare un accordo sugli orari di lavoro.
