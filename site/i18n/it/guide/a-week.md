---
source: "docs/a-week.md"
sourceHash: "55ed457f2fad67fe"
title: "Una settimana con Acme Portal"
description: "Cinque giorni di un progetto inventato: che cosa scrive il project manager, quale skill parte, che cosa conferma e quale file cambia."
---

Acme Portal è un progetto inventato, nelle ultime settimane prima del rilascio. Seguiamo il project manager da lunedì a venerdì: che cosa scrive, che cosa conferma, che cosa trova su disco. Il progetto è già configurato; se il tuo non lo è, parti da [Installazione e primi passi](/pm-skills/start/).

| Giorno | Che cosa scrive | Skill | File che cambiano |
|---|---|---|---|
| Lunedì | "scrivi il verbale dello steering committee di oggi" | `meeting-minutes` | verbale, decisioni, rischi, modifiche, azioni |
| Martedì | "chi ha spostato il go-live, e perché?" | `decision-log` | nessuno |
| Mercoledì | "quando chiudiamo le 20 attività che restano?" | `delivery-forecast` | dati di flusso, se conferma |
| Giovedì | "valuta l'impatto di CR-002" | `change-request` | modifiche, decisioni |
| Venerdì | "il report di avanzamento" | `status-report` | report |

## Lunedì: il verbale

La riunione è finita. Il project manager incolla gli appunti e scrive:

> scrivi il verbale dello steering committee di oggi

`meeting-minutes` prepara la bozza e chiede ciò che manca, per esempio la scadenza di un'azione. Per la richiesta del cliente propone [quattro strade](/pm-skills/guide/meetings/): il project manager sceglie di registrarla e valutarla in seguito. Poi arrivano quattro proposte.

| Detto in riunione | Skill custode | ID |
|---|---|---|
| Il go-live passa al 15 gennaio | `decision-log` | D-004 |
| L'ambiente di prova dei pagamenti è instabile | `risk-register` | R-002 |
| I partner potrebbero entrare con il loro account | `change-request` | CR-002 |
| Chiedere al fornitore quando sarà stabile | `action-log` | AC-002 |

**Che cosa conferma.** Il testo della bozza; quali proposte passare ai registri; la scrittura del verbale; infine ogni voce, quando la skill custode la mostra. Per il rischio la skill propone anche probabilità, impatto, strategia, risposta e data di revisione, e chiede l'owner.

**Che cosa resta su disco.** `docs/ACME-MM-004.md`, con gli ID al loro posto, e quattro registri aggiornati. In `DECISIONS.md` c'è una voce in più:

```markdown
## D-004 Go-live il 15 gennaio

- Date: 2026-11-23
- Status: accepted
- Decided by: Steering committee
- Context: I test di accettazione richiedono più tempo.
- Decision: Il rilascio 2.0 va in produzione il 15 gennaio 2027 anziché il 18 dicembre.
- Source: `docs/ACME-MM-004.md`
```

## Martedì: una domanda

Uno sviluppatore chiede perché la data è cambiata. Il project manager gira la domanda:

> chi ha spostato il go-live, e perché?

`decision-log` risponde dal registro: lo steering committee, il 23 novembre, perché i test di accettazione richiedono più tempo (D-004). Se nel registro non ci fosse nulla, lo direbbe. **Nessun file cambia.**

## Mercoledì: una previsione

> quando chiudiamo le 20 attività che restano?

`delivery-forecast` prende la storia dei work item dallo strumento per le issue, con l'agente `flow-data-scout`, e fa calcolare a uno script tre date con la loro probabilità. Non dà mai una data sola.

**Che cosa conferma.** Se salvare i dati raccolti nella cartella `flow/`. La previsione resta nella conversazione.

## Giovedì: la richiesta del cliente

> valuta l'impatto di CR-002

`change-request` ricava gli effetti su ambito, tempi, costi e rischi. L'agente `pm-critical-reviewer` li mette in discussione e chiede chi garantisce la directory dei partner. Poiché la valutazione va allo steering committee, la skill avvisa che per questa revisione userà un modello più potente; si può rifiutare, e la revisione si fa con il modello abituale. Il comitato approva, e il project manager lo riferisce:

> CR-002 è approvata dallo steering committee, oggi

**Che cosa conferma.** La valutazione, prima che venga scritta. Dopo la risposta del comitato, lo stato `approved`; poi il passaggio a `decision-log` e la nuova decisione. D-005 porta il go-live al 29 gennaio e sostituisce D-004, che resta nel registro come `superseded`. L'ultima conferma aggiunge a CR-002 il rimando a D-005.

La skill propone inoltre il rischio che la modifica porta con sé e suggerisce di aggiornare project charter, WBS, cronoprogramma e budget, se il progetto li ha.

**Che cosa resta su disco.** In `CHANGES.md`, CR-002 ha stato `approved`, il costo, chi ha deciso e il rimando a D-005.

## Venerdì: il report

> il report di avanzamento

`status-report` rilegge i registri, prende da Jira e GitHub ciò che è stato chiuso e scrive la bozza. Rischi, decisioni e modifiche di lunedì e giovedì ci sono già, con i loro ID. In fondo, le fonti lette e quelle che non ha potuto leggere.

**Che cosa conferma.** Il report va allo steering committee, quindi la skill annuncia che per la revisione critica userà un modello più potente; si può rifiutare il modello, non la revisione. Poi la bozza, l'emissione e l'eventuale passaggio ai registri di ciò che il report ha fatto emergere. Per mandare il report in Word c'è `publish-deliverable`.

Prima di chiudere la settimana:

> che cosa devo fare?

`action-log` risponde con un solo elenco: la guida utente da inviare il 30 novembre, il fornitore da sentire entro il 1º dicembre, la revisione di fase dell'8 gennaio e, in fondo perché senza data, CR-002 da realizzare.

## Che cosa resta

Un verbale, un report, forse un file di dati, e quattro registri più ricchi di lunedì mattina. Ogni voce ha un solo posto in cui si aggiorna; gli altri documenti la citano con il suo ID.
