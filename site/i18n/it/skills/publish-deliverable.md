---
source: "plugins/pm-skills/skills/publish-deliverable/README.md"
sourceHash: "cf5d3d34760dff6c"
title: "Guida alla skill publish-deliverable"
description: "Converte un deliverable Markdown in Word, PDF, slide, email o in un artefatto tramite il renderer dichiarato dal progetto."
---

Trasforma un deliverable Markdown (un report di avanzamento, un verbale di riunione o un project charter) nel formato di distribuzione richiesto dai lettori usando il renderer dichiarato nel registro degli strumenti del progetto, e lo consegna solo quando e dove indichi tu.

## Perché

I deliverable sono in Markdown su git, mentre i lettori vogliono file Word, PDF o un'email. I file convertiti a mano finiscono per divergere dal sorgente e vengono modificati a parte. Questa skill usa un unico renderer dichiarato per ciascun tipo di documento e formato, mantiene il nome del sorgente e rigenera il file invece di modificarlo. Rifiuta le bozze a meno che tu non confermi e non invia nulla all'esterno del progetto senza uno strumento abilitato alla scrittura e il tuo consenso. Quando il progetto non ha ancora un renderer, ne propone uno da riutilizzare e mostra la riga per `TOOLS.md` con il comando che la scrive, che esegui tu. Prima di generare o inviare un verbale di riunione, rimuove la sezione `Internal notes`.

## Casi d'uso

### Esportare il report di avanzamento in Word

**Contesto:** `ACME-SR-007.md` è stato emesso; `TOOLS.md` dichiara un renderer Word per `status-report → docx`.

**Azione:** Chiedi "esporta il report di avanzamento in Word".

**Risultato:** La skill genera `ACME-SR-007.docx` nella cartella dei materiali pubblicati con lo strumento dichiarato e verifica che il contenuto corrisponda al sorgente.

### Primo PDF senza ancora un renderer

**Contesto:** Il verbale di riunione va consegnato in PDF e nessuno strumento `publish` lo gestisce.

**Azione:** Chiedi "crea un PDF del verbale di riunione".

**Risultato:** La skill propone un renderer da riutilizzare (una skill di sessione, pandoc o uno script di progetto), fornisce la riga da aggiungere a `TOOLS.md` e genera il PDF non appena confermi.

## Utilizzo

Chiedi con parole tue ("esporta in Word", "crea un PDF", "pubblica il documento") oppure esegui `/pm-skills:publish-deliverable` con il percorso del documento e il formato.

## Input e output

- Legge il documento Markdown (con il frontmatter), `PROJECT.md`, `TOOLS.md` e la sezione `publish-deliverable` di `TAILORING.md`.
- Scrive il file generato, con lo stesso nome base del sorgente, dove indicato dalla sezione Working documents del progetto.
- Mostra la riga di un nuovo renderer con il comando `/pm-skills:project-setup` pronto da incollare: eseguilo, e quella skill scrive la riga in `TOOLS.md`.
- Rimuove sempre dai verbali di riunione generati o inviati la sezione delle note interne, in qualunque lingua sia il titolo (`Internal notes`, `Note interne`), e indica quale ha tolto; il sorgente Markdown la conserva.
- Invia o carica solo tramite uno strumento in Mode `write`, dopo che hai confermato cosa inviare e dove.

## Requisiti

Serve un renderer accessibile nella sessione: una skill, un server MCP, una CLI come pandoc, uno script o un renderer di artefatti del plugin `artifacts`. È consigliato un registro degli strumenti (`/pm-skills:project-setup`).

## Limitazioni

- Non crea renderer: se ne serve uno specifico per il progetto, vedi `/pm-skills:pm-tailoring`.
- Non modifica il contenuto: correggi il Markdown e rigenera.
