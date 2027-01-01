---
source: "plugins/pm-skills/skills/inbox-triage/README.md"
sourceHash: "aca0cafc000259e9"
title: "Guida alla skill inbox-triage"
description: "Smista i file che arrivano nella cartella inbox del progetto, identifica cos'è ciascuno e indica quale skill deve occuparsene."
---

Legge i file in attesa nell'inbox del progetto (verbali scritti da altri, trascrizioni da strumenti esterni, email salvate, richieste, documenti), classifica ogni file, propone la skill a cui affidarlo e, dopo la tua conferma, lo sposta nella destinazione finale e avvia l'handoff verso quella skill, un file alla volta.

## Perché

Il materiale arriva più velocemente di quanto un project manager riesca a smistarlo: una trascrizione qui, la richiesta di un cliente là, il verbale di un collega. Senza una routine tutto resta fermo in una cartella e le decisioni, i rischi e le azioni contenuti in quei file non arrivano mai nei registri. Questa skill rende il primo passaggio poco impegnativo e sicuro: una sola tabella indica cos'è ogni file e dove deve andare, decidi tu per ogni riga e nessun registro viene toccato se non tramite il rispettivo custode.

## Casi d'uso

### Inbox del lunedì mattina

**Contesto:** Durante la settimana sono arrivati cinque file in `inbox/`: la trascrizione dello steering committee di Acme Portal, l'email di un cliente che chiede la modalità scura, un contratto firmato, uno screenshot e una registrazione.

**Azione:** Chiedi "smista l'inbox".

**Risultato:** La skill mostra una tabella con l'instradamento di ciascun file (`meeting-minutes`, `change-request`, solo archiviazione, lascia nell'inbox, richiede uno strumento di trascrizione esterno); dopo la conferma, sposta i file; poi esegue l'handoff di ogni file alla sua skill, uno alla volta, quando acconsenti per quel file.

### Inbox senza cartella dichiarata

**Contesto:** Il file di istruzioni del progetto non contiene la sezione Working documents.

**Azione:** Chiedi "cosa c'è nell'inbox".

**Risultato:** La skill chiede una sola volta dove arriva il materiale in ingresso, suggerisce di annotarlo ed elenca il contenuto di quella cartella; non ne crea mai una.

## Utilizzo

Chiedi a parole tue ("smista l'inbox", "elabora l'inbox", "ordina i documenti in arrivo") oppure esegui `/pm-skills:inbox-triage`.

## Input e output

- Legge `PROJECT.md` (registri dichiarati), la sezione Working documents del file di istruzioni del progetto (inbox e destinazioni), la sezione `inbox-triage` di `TAILORING.md` e i file presenti nell'inbox.
- Sposta i file confermati nelle rispettive destinazioni e ne avvia l'handoff secondo [`shared/handoff.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/handoff.md); nei registri scrivono solo i rispettivi custodi.

## Requisiti

Serve un registro di progetto (`/pm-skills:project-setup`) per sapere quali instradamenti esistono; se manca, la skill classifica comunque i file. La cartella inbox è quella del progetto. I file audio e video richiedono uno strumento di trascrizione esterno.

## Limitazioni

- Si limita a instradare i file: non estrae contenuti, non trascrive e non traduce, perché queste attività spettano agli strumenti o alle skill dichiarati dal progetto.
- Non elimina mai i file e non sovrascrive quelli già presenti nella destinazione.
- Legge ogni file solo quanto basta per classificarlo; quelli poco chiari restano nell'inbox con l'indicazione del motivo.
