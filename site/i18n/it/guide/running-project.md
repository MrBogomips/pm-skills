---
source: "docs/running-project.md"
sourceHash: "5ac8fc3d53924a1b"
title: "Progetto già in corso"
description: "Come iniziare a usare pm-skills in un progetto avviato da tempo, o in cui subentri: che cosa fare subito, che cosa dopo e che cosa saltare."
---

Non serve ricostruire tutta la storia. In un progetto avviato, o in cui subentri, bastano pochi registri per cominciare; gli altri nascono quando servono.

## Il primo giorno

1. **Installa il plugin** e apri Claude Code nella cartella del progetto: [Installazione e primi passi](/pm-skills/start/).
2. **Esegui `/pm-skills:project-setup`.** Legge ciò che c'è già, come README, repository remoti e strumenti raggiungibili, e propone `PROJECT.md` e `TOOLS.md`. Puoi fermarti dopo ogni sezione e riprendere un altro giorno.
3. **Chiedi "configura il registro del team".** Se esiste già un elenco delle persone, `team-register` lo importa. Poi, se `TOOLS.md` dichiara gli strumenti per codice e issue, si offre di confrontarlo con l'attività recente e segnala chi manca e chi non risulta più attivo.

## La prima settimana

| Per sapere… | Chiedi | Skill |
|---|---|---|
| che cosa può andare storto | "cerca i rischi del progetto" | `risk-register` parte da decisioni, issue bloccate, incidenti, fornitori e rilasci; scrive solo i rischi che accetti |
| chi decide e chi va coinvolto | "individua gli stakeholder" | `stakeholder-register` li ricava da decisioni, verbali e documenti |
| che cosa è già stato deciso | "importa questo verbale", per quelli che contano | `meeting-minutes` ne ricava le decisioni e le propone a `decision-log` |
| se siete in ritardo | "siamo in ritardo?" | `schedule-check` legge il piano da uno strumento dichiarato o dal suo registro; se manca, si offre di costruirlo |
| che cosa scade | "che cosa devo fare" | `action-log` riunisce le scadenze dei registri |

Hai una cartella di documenti ricevuti da chi c'era prima? Mettili nell'inbox e chiedi "smista l'inbox": vedi [L'inbox](/pm-skills/guide/inbox/).

## Che cosa puoi saltare

- **La storia completa.** Registra le decisioni ancora in vigore, non tutte quelle passate.
- **Il project charter e la WBS**, se l'ambito è già concordato altrove. Le skill che li leggono lavorano anche senza e dicono che cosa non hanno trovato.
- **I registri che non userai.** Nessuna skill pretende che ci siano tutti: quando ne manca uno, lo dice e propone di crearlo o prosegue.

## Se usavi già pm-skills 0.x

Esegui di nuovo `/pm-skills:project-setup`: propone la migrazione in un solo passaggio, e tu la confermi.

## Dopo un mese

Chiedi "controlla che i registri del progetto concordino tra loro": l'agente `register-reviewer` elenca ciò che non torna, dal più grave. È un modo rapido per trovare voci scadute e rimandi che non portano a nulla.
