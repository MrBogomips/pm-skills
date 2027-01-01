---
source: "plugins/pm-skills/skills/wbs-builder/README.md"
sourceHash: "33e437c87c14188f"
title: "Guida alla skill wbs-builder"
description: "Costruisce la WBS e il suo dizionario a partire dal project charter o dalla roadmap, verificandoli secondo la regola del 100%."
---

Scompone l'intero ambito del progetto in deliverable e work package, accompagnati da un dizionario con descrizioni, criteri di accettazione e ruoli responsabili. Mantiene stabili gli ID in modo che la matrice RACI e le stime possano farvi riferimento, e segnala quando una revisione li invalida.

## Perché

Una WBS disegnata una sola volta su una lavagna lascia fuori parti di ambito promesse nel project charter, ne aggiunge altre mai approvate e cambia numerazione nel tempo, impedendo agli altri documenti di farvi riferimento. Questa skill scompone il lavoro a partire dalla fonte approvata dell'ambito, verifica che ogni parte sia coperta senza aggiunte, segnala i punti che non ha potuto verificare e tratta ogni rinumerazione come una revisione maggiore, elencando i riferimenti invalidati.

## Casi d'uso

### Scomporre l'ambito in fase di pianificazione

**Contesto:** Il project charter di Acme Portal è stato emesso; lo strumento per le issue dichiarato in `TOOLS.md` contiene cinque epic.

**Azione:** Chiedi "costruisci la WBS".

**Risultato:** Una struttura gerarchica con ID in notazione puntata che mantiene le epic come livello, un dizionario per ogni work package, le esclusioni del project charter nella sezione Fuori ambito e i punti in cui non è stato possibile verificare la regola del 100%.

### Creare i work package nello strumento per le issue

**Contesto:** La WBS è approvata e Jira è dichiarato con Mode `write`.

**Azione:** Chiedi "crea i work package in Jira".

**Risultato:** Un elenco dettagliato degli elementi da creare: la skill crea solo quelli che confermi e ne inserisce le chiavi nel dizionario.

## Utilizzo

Chiedilo a parole tue ("WBS", "struttura di scomposizione del lavoro", "scomponi l'ambito") oppure esegui `/pm-skills:wbs-builder`.

## Input e output

- Legge `PROJECT.md`, `TAILORING.md`, `RACI.md`, `CHANGES.md`, il project charter, la roadmap, il piano di rilascio, le versioni precedenti della WBS e lo strumento per le issue tramite `TOOLS.md`.
- Scrive una WBS nella cartella della sezione Working documents del progetto, con il nome generato da `shared/scripts/doc_naming.py`, nel formato di [`shared/documents/wbs.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/wbs.md).
- Su richiesta, crea i work item tramite uno strumento per le issue dichiarato con Mode `write`, dopo che hai confermato l'elenco.

## Requisiti

È consigliato un registro di progetto (`/pm-skills:project-setup`) ed è necessaria una fonte per l'ambito: un project charter, una roadmap o una descrizione che fornisci tu.

## Limitazioni

- Si ferma ai work package: le attività vanno nel cronoprogramma, le storie nel backlog.
- Non modifica la matrice RACI né il cronoprogramma; indica di che cosa hanno bisogno.
- L'ambito non presente nella fonte è una richiesta di modifica, non un'aggiunta.
