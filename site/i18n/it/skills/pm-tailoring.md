---
source: "skills/pm-tailoring/README.md"
sourceHash: "dc1e4d115d5e7efe"
title: "Guida alla skill pm-tailoring"
description: "Adatta pm-skills al modo di lavorare del progetto con la modifica più leggera che basti allo scopo."
---

Parte da un'esigenza del progetto, come l'approvazione dello sponsor oltre una certa soglia o un nome personalizzato per un documento, e individua la soluzione più leggera per soddisfarla: una chiave di Profile, una regola su un punto di estensione di una skill, un formato di progetto, uno strumento o un renderer, oppure (solo quando nessun'altra opzione è sufficiente) una skill di progetto. Mostra la modifica e la scrive dopo la conferma.

## Perché

Ogni progetto adatta un po' lo standard: un cliente chiede una sezione in ogni report, uno steering committee vuole vedere i rischi sopra un certo punteggio, un team usa il termine "highlight report". Modificare direttamente le skill crea problemi al primo aggiornamento; annotare queste indicazioni in appunti sparsi significa che le skill le ignoreranno. Questa skill colloca ogni esigenza dove le skill del plugin la leggono, la convalida e rifiuta qualsiasi regola che allenti un guardrail, come saltare la conferma prima di scrivere.

## Casi d'uso

### Aggiungere un'approvazione alle richieste di modifica

**Contesto:** Il cliente richiede l'approvazione dello sponsor per qualsiasi modifica con più di 10 giorni di impatto.

**Azione:** Esegui `/pm-skills:pm-tailoring` e scrivi "le modifiche con oltre 10 giorni di impatto richiedono l'approvazione dello sponsor".

**Risultato:** Una voce `rules` sotto `change-request` in `TAILORING.md`, mostrata in anteprima, scritta dopo la conferma e convalidata.

### Usare il nome scelto dal progetto per un documento

**Contesto:** Il team chiama il report di avanzamento "highlight report".

**Azione:** Scrivi "chiama il report di avanzamento highlight report".

**Risultato:** Una regola `terms` sotto `status-report`; la skill segnala anche che il codice del documento si può impostare nella sezione Conventions di `PROJECT.md` tramite `/pm-skills:project-setup`.

### Pubblicare nel formato Word dell'organizzazione

**Contesto:** I deliverable devono essere prodotti nel template Word dell'organizzazione e non c'è alcun renderer dichiarato.

**Azione:** Scrivi "ci servono i report di avanzamento nel nostro template Word".

**Risultato:** Prima la verifica sulla scala di riutilizzo (una skill disponibile, una CLI come un convertitore, uno script); solo se nessuna opzione è adatta, un brief per una skill di progetto conforme al contratto di integrazione e registrata in `TOOLS.md` come strumento `publish`.

## Utilizzo

Esegui `/pm-skills:pm-tailoring` e descrivi l'esigenza. La skill si attiva solo su richiesta esplicita.

## Input e output

- Legge `PROJECT.md` (indicato in `AGENTS.md` o `CLAUDE.md`), `TAILORING.md`, `TOOLS.md`, la sezione Working documents e i punti di estensione dichiarati da ciascuna skill.
- Sempre dopo la conferma, scrive le regole in `TAILORING.md` nel formato di [`shared/registers/tailoring.md`](https://github.com/MrBogomips/pm-skills/blob/main/shared/registers/tailoring.md), passa le righe degli strumenti a `/pm-skills:project-setup` (custode di `TOOLS.md`), salva i formati di progetto come template nel progetto e scrive le skill di progetto in `.claude/skills/` secondo [`shared/integration-contract.md`](https://github.com/MrBogomips/pm-skills/blob/main/shared/integration-contract.md).
- Riceve in handoff le modifiche da altre skill (ad esempio da un verbale di riunione), le verifica rispetto alle proprie regole e riporta gli ID assegnati.

## Requisiti

Un registro di progetto (`/pm-skills:project-setup`).

## Limitazioni

- Una regola si può associare solo a un punto di estensione dichiarato dalla skill; un'esigenza fuori da questi punti risale la scala delle opzioni.
- Le chiavi di Profile e le convenzioni passano da `/pm-skills:project-setup`; in `PROJECT.md` questa skill aggiunge solo la riga `Tailoring register` quando crea il registro.
- Nessuna regola può allentare un guardrail: la skill rifiuta richieste di questo tipo e ne indica il motivo.
