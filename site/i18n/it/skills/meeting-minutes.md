---
source: "plugins/pm-skills/skills/meeting-minutes/README.md"
sourceHash: "55ac0dba8f046c7d"
title: "Guida alla skill meeting-minutes"
description: "Crea verbali di riunione da note, trascrizioni o verbali importati; propone ai custodi dei registri decisioni, azioni, rischi e richieste di modifica."
---

Scrive il verbale di una riunione usando appunti, un file di trascrizione, un file nella inbox, testo incollato o lo strumento per le riunioni del progetto; in alternativa, importa un verbale scritto da altri senza riscriverlo. Estrae decisioni, azioni con owner e scadenza, rischi e richieste di modifica, e li passa ai custodi dei registri.

## Perché

I verbali di riunione si scrivono in ritardo, si leggono di rado e hanno ancora meno seguito; intanto le decisioni che contengono non arrivano mai al registro delle decisioni. Questa skill condensa la riunione in ciò che serve a chi non era presente, richiede un owner e una data per ogni azione e chiude il cerchio: ciò che accetti passa al custode del registro, che restituisce l'ID da riportare nel verbale. Il verbale di riunione non è un registro a sé stante: sono i custodi a scrivere nei registri.

## Casi d'uso

### Verbale di riunione di uno steering committee da una trascrizione

**Contesto:** Lo steering committee di Acme Portal si è riunito questa mattina; la trascrizione è nello strumento per le riunioni.

**Azione:** Chiedi: "Scrivi il verbale dello steering committee di oggi".

**Risultato:** Ottieni una bozza nel formato e nella lingua del progetto, con gli owner dedotti contrassegnati per la conferma; dopo l'approvazione, ricevi un elenco numerato di voci proposte per il registro delle decisioni e di righe per i rischi, oltre al verbale di riunione completato con i relativi ID.

### Richieste di modifica emerse in una riunione

**Contesto:** Durante la riunione il cliente ha chiesto due modifiche; il project manager vuole che una sia valutata in seguito e l'altra conservata solo come riferimento interno.

**Azione:** Chiedi: "Scrivi il verbale della riunione con il cliente".

**Risultato:** Per ogni richiesta di modifica puoi scegliere se passarla con stato `proposed` per valutarla in seguito, valutarla subito, registrarla e rifiutarla, oppure conservarla solo nella sezione Note interne, che `/pm-skills:publish-deliverable` rimuove prima della diffusione del verbale.

## Utilizzo

Chiedilo con parole tue ("scrivi il verbale", "verbale della riunione di ieri", "azioni della riunione") oppure esegui `/pm-skills:meeting-minutes` con gli appunti incollati, il percorso di un file o il nome della riunione. Se hai preparato l'incontro con `/pm-skills:meeting-prep`, la skill recupera la scheda di preparazione della riunione.

## Input e output

- Legge `PROJECT.md` (nomenclatura, lingua, registri), la sezione `meeting-minutes` di `TAILORING.md`, la scheda di preparazione della riunione se presente e la fonte: testo incollato, un file (anche nella inbox) o uno strumento con Purpose `meetings` in `TOOLS.md`.
- Scrive il verbale di riunione nella cartella della sezione Working documents del progetto, con il nome generato da `shared/scripts/doc_naming.py` e nel formato di [`shared/documents/meeting-minutes.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/meeting-minutes.md), con `Internal notes` alla fine.
- Non scrive in nessun registro: propone decisioni, rischi, richieste di modifica e azioni ai rispettivi custodi e ne registra gli ID.

## Requisiti

Serve un registro di progetto (`/pm-skills:project-setup`); se manca, la skill può comunque preparare una bozza di verbale nella sessione. I registri sono facoltativi: per quelli non dichiarati la skill non propone handoff e li segnala nel resoconto.

## Limitazioni

- Non trascrive, non traduce e non estrae trascrizioni: questo compito spetta agli strumenti o alle skill registrati, il cui output serve da fonte.
- Non crea work item: se ne occupa `/pm-skills:action-log` quando uno strumento per le issue è dichiarato in modalità di scrittura.
- Non invia il verbale di riunione: per farlo usa `/pm-skills:publish-deliverable`.
- Tralascia questioni personali e opinioni sulle persone, anche quando sono presenti nella trascrizione.
