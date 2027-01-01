---
source: "plugins/pm-skills/skills/lessons-learned/README.md"
sourceHash: "6331b5d3e02ffc65"
title: "Guida alla skill lessons-learned"
description: "Scrive le lezioni apprese di un progetto o di una fase da retrospettive, gate, decisioni e rischi; sono basate su fatti, mai riferite alle persone."
---

Documenta ciò che un progetto o una fase ha insegnato: il contesto ricostruito sui fatti, cosa ha funzionato, cosa non ha funzionato, le raccomandazioni per la fase successiva, per un altro progetto o per l'organizzazione, oltre alle azioni che il progetto stesso avvierà.

## Perché

Le sessioni sulle lezioni apprese a fine progetto si affidano alla memoria: finiscono così per ripetere le frustrazioni dell'ultimo mese, dimenticano ciò che è successo un anno prima e si trasformano facilmente in un elenco di chi ha sbagliato. Questa skill legge le tracce già lasciate dal progetto (retrospettive, esiti dei gate, decisioni, modifiche, rischi), fonda ogni punto su un fatto e mantiene il documento centrato sul modo di lavorare.

## Casi d'uso

### Chiudere il progetto

**Contesto:** Il gate di chiusura di Acme Portal è stato superato; il progetto è durato 24 Sprint.

**Azione:** Chiedi "scrivi le lezioni apprese".

**Risultato:** Un documento che confronta gli obiettivi con i risultati e riporta il gate sospeso una volta con il motivo della sospensione, i temi ricorrenti in più retrospettive, le raccomandazioni per l'organizzazione e le azioni conseguenti con owner e date.

### Imparare da una fase

**Contesto:** La fase di discovery si è conclusa con il gate G-001.

**Azione:** Chiedi "lezioni apprese della fase di discovery".

**Risultato:** Lo stesso documento circoscritto alla fase, con `gate: G-001`.

## Utilizzo

Chiedi con parole tue ("lezioni apprese", "cosa abbiamo imparato") oppure esegui `/pm-skills:lessons-learned`.

## Input e output

- Legge `PROJECT.md`, `TAILORING.md`, i registri dei gate, delle decisioni, delle modifiche, dei rischi, del budget e del team, il cronoprogramma, le retrospettive, le revisioni di fase e i report di avanzamento del periodo, oltre agli strumenti del progetto tramite `TOOLS.md`.
- Scrive un documento di lezioni apprese nella cartella della sezione Working documents del progetto; assegna il nome tramite `shared/scripts/doc_naming.py` e usa il formato di [`shared/documents/lessons-learned.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/lessons-learned.md).

## Requisiti

È consigliabile avere un registro di progetto (`/pm-skills:project-setup`); se manca, la skill lavora all'interno della sessione. Più sono ricche le tracce lasciate da retrospettive e revisioni di fase, più elementi conterrà il documento.

## Limitazioni

- Non attribuisce mai un punto a una persona ed elimina o riformula quelli che riguardano qualcuno.
- Non scrive in nessun registro né strumento: le azioni conseguenti che accetti vanno a `/pm-skills:action-log`; passa i rischi e le decisioni individuati come proposte ai custodi dei rispettivi registri.
