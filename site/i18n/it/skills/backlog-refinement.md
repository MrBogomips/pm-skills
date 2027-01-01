---
source: "plugins/pm-skills/skills/backlog-refinement/README.md"
sourceHash: "7bca93de3694ec53"
title: "Guida alla skill backlog-refinement"
description: "Verifica che gli elementi in cima al backlog siano pronti, propone come suddividerli, suggerisce un ordine motivato e segnala quelli obsoleti o duplicati."
---

Esamina la parte alta del Product Backlog nello strumento per le issue del progetto. Controlla se ogni elemento è pronto per essere pianificato, indica come suddividere quelli troppo grandi, propone un ordine motivando ogni posizione e individua gli elementi fermi da troppo tempo o presenti due volte.

## Perché

Il refinement tende a perdere efficacia nel tempo: gli elementi arrivano allo Sprint Planning senza criteri di accettazione, le epiche restano in cima per mesi e la stessa richiesta viene inserita due volte. Questa skill legge il backlog, la Definition of Ready del progetto (se presente), la roadmap e i registri per fornire al Product Owner un elenco breve e motivato di ciò che va sistemato prima della pianificazione. Si limita a proporre: la decisione sull'ordine resta al Product Owner e non modifica nulla nello strumento per le issue senza la tua conferma.

## Casi d'uso

### Preparare il backlog per lo Sprint Planning

**Contesto:** Lo Sprint Planning è fissato per lunedì e l'ultimo refinement della parte alta del backlog risale a un mese fa.

**Azione:** Chiedi "il backlog è pronto per i prossimi due Sprint?".

**Risultato:** Una tabella dei primi elementi classificati come pronti, quasi pronti o non pronti: per ciascuno indica cosa manca e, per quelli senza criteri di accettazione, propone una bozza da confermare.

### Suddividere un'epica che non entra in uno Sprint

**Contesto:** Un'epica sull'onboarding degli utenti è in cima al backlog senza una dimensione stimata.

**Azione:** Chiedi "suddividi ACME-412".

**Risultato:** Le parti proposte, ciascuna con risultato atteso e criteri di accettazione, insieme all'approccio di suddivisione scelto e alla motivazione. Una volta confermato l'elenco dettagliato, la skill le crea nello strumento per le issue, se questo consente la scrittura.

### Ripulire gli elementi obsoleti e duplicati

**Contesto:** Il backlog ha superato i duecento elementi.

**Azione:** Chiedi "fai il refinement del backlog: quali elementi sono obsoleti o duplicati?".

**Risultato:** Gli elementi fermi da tempo, quelli superati da una decisione o da un rilascio e quelli che si sovrappongono ad altri, ciascuno con la proposta motivata di mantenerlo, unirlo o chiuderlo. Nessun elemento viene chiuso in automatico.

## Utilizzo

Chiedi con parole tue ("fai il refinement del backlog", "proponi un ordine per i primi elementi", "backlog pronto?") oppure esegui `/pm-skills:backlog-refinement`.

## Input e output

- Legge `PROJECT.md` (dichiarato in `AGENTS.md` o `CLAUDE.md`), la sezione `backlog-refinement` di `TAILORING.md` (ad esempio la Definition of Ready), il registro delle decisioni, il registro dei rischi, il registro delle modifiche e la roadmap di prodotto, oltre al backlog tramite la funzionalità per le issue in `TOOLS.md`.
- Restituisce la tabella dello stato di preparazione, le suddivisioni, l'ordine proposto, gli elementi obsoleti o duplicati e le fonti consultate.
- Scrive nello strumento per le issue solo tramite uno strumento dichiarato con Mode `write`, dopo che hai confermato ogni singola modifica o un elenco dettagliato.

## Requisiti

Un registro di progetto (`/pm-skills:project-setup`) e uno strumento per le issue in `TOOLS.md`. Senza questo strumento, la skill lavora sugli elementi che incolli direttamente.

## Limitazioni

- Non fa stime al posto del team: qualsiasi stima richiesta è una proposta per il team.
- Senza una Definition of Ready nel registro di tailoring, verifica se gli elementi sono pronti in base a criteri generali.
- Esamina la parte alta del backlog, non l'intero backlog in una sola volta.
