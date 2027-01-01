---
source: "plugins/pm-skills/skills/stakeholder-register/README.md"
sourceHash: "0169cff318eb4631"
title: "Guida alla skill stakeholder-register"
description: "Gestisce STAKEHOLDERS.md, il registro degli stakeholder intesi come ruoli e gruppi, con i livelli di interesse, influenza e coinvolgimento che definisci."
---

La skill gestisce `STAKEHOLDERS.md`, il registro degli stakeholder del progetto. Individua gli stakeholder nei documenti di progetto, nei verbali di riunione e nel registro delle decisioni; per ciascuno propone i livelli di interesse, influenza e coinvolgimento sulla base dei fatti. Pianifica inoltre le azioni del progetto quando il coinvolgimento è insufficiente e riesamina il registro alla scadenza delle voci.

## Perché

Un registro degli stakeholder compilato una sola volta al kick-off perde di vista il team operativo che dovrà gestire il prodotto e lo sponsor che ha smesso di partecipare alle revisioni. Questa skill rileva chi decide, approva, richiede modifiche e riceve i deliverable, propone ogni stakeholder con una motivazione verificabile e segnala le voci che hanno superato la data di revisione. Registra ruoli e livelli, mai opinioni sulle persone, perché il file si trova in un repository letto anche da altri.

## Casi d'uso

### Costruire il registro dalle informazioni già presenti nel progetto

**Contesto:** Acme Portal ha un registro delle decisioni e sei mesi di verbali di riunione, ma nessun registro degli stakeholder.

**Azione:** Chiedi "identifica gli stakeholder".

**Risultato:** Ottieni un elenco di potenziali stakeholder come ruoli e gruppi (sponsor, steering committee, utenti finali, operations IT del cliente), ciascuno accompagnato dal fatto da cui emerge e dai livelli proposti con le relative motivazioni; quelli che accetti entrano nel registro con un approccio, un owner e una data di revisione.

### Riesaminare il registro prima di un rilascio

**Contesto:** La sessione si apre con "2 past their review date" (2 oltre la data di revisione) per il registro degli stakeholder.

**Azione:** Chiedi "rivedi gli stakeholder".

**Risultato:** La skill presenta prima le voci scadute, poi gli stakeholder influenti con un coinvolgimento inferiore a quello desiderato, ciascuno con una proposta di modifica del livello, dell'approccio o della data di revisione; una volta riesaminato l'intero registro, aggiorna `Last reviewed` alla data di oggi.

### Escludere un'osservazione personale dal file

**Contesto:** Descrivi il responsabile acquisti del cliente come una persona difficile.

**Azione:** Chiedi di aggiungerlo al registro.

**Risultato:** La voce registrata è "Acquisti del cliente", con i relativi livelli e un approccio; la skill ti avvisa che non include l'osservazione e ne spiega il motivo.

## Utilizzo

Fai la richiesta con parole tue ("registro degli stakeholder", "mappa degli stakeholder") oppure esegui `/pm-skills:stakeholder-register`. Se il registro non esiste, per prima cosa la skill ne configura uno e ti avvisa che il file potrebbe essere condiviso.

## Input e output

- Legge `PROJECT.md` (dichiarato in `AGENTS.md` o `CLAUDE.md`), la sezione `stakeholder-register` di `TAILORING.md`, il registro delle decisioni, il registro del team, il registro delle modifiche, i verbali di riunione e i documenti di progetto, oltre agli strumenti di progetto elencati in `TOOLS.md` per funzionalità (documenti, riunioni).
- Scrive `STAKEHOLDERS.md` nel formato definito in [`shared/registers/stakeholders.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/stakeholders.md) e, una sola volta e con il tuo consenso, la riga `Stakeholder register` in `PROJECT.md`.
- Riceve in handoff le modifiche da altre skill (ad esempio da `/pm-skills:project-charter`), le verifica secondo le proprie regole e restituisce gli ID assegnati.

## Requisiti

Un registro di progetto (`/pm-skills:project-setup`). Il registro degli strumenti è facoltativo: se manca, la skill usa i registri, i file presenti nel progetto e le informazioni che le fornisci, e indica quali fonti non ha potuto leggere.

## Limitazioni

- Le valutazioni si esprimono solo tramite livelli; il registro non prevede commenti liberi sugli stakeholder.
- I nomi sono facoltativi e il registro non salva mai i contatti: non è una rubrica.
- I canali e la frequenza delle comunicazioni non si pianificano qui.
