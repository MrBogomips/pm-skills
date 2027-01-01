---
source: "plugins/pm-skills/skills/assignment-advisor/README.md"
sourceHash: "617acf67a42b9ad9"
title: "Guida alla skill assignment-advisor"
description: "Suggerisce a chi affidare un'attività o la revisione di pull request o documenti, motivando in base al registro del team; assegna solo dopo conferma."
---

Propone fino a tre persone del registro del team per un'attività, oppure per la revisione di una pull request o di un documento, indicando per ciascuna le motivazioni: aree di competenza pertinenti, attività recente nei repository coinvolti e carico di lavoro aperto. Assegna l'attività o richiede una revisione solo dopo la tua conferma e solo tramite uno strumento che il progetto dichiara abilitato alla scrittura.

## Perché

La scelta di un revisore o di un assegnatario ricade spesso sulla prima persona che viene in mente, trascurando chi conosce davvero l'area. Questa skill basa invece la scelta sulle aree indicate nel registro del team e sull'attività recente. Esclude l'autore, chi ha già approvato e l'assegnatario attuale; se mancano dati, lo segnala.

## Casi d'uso

### Scegliere un revisore per una pull request

**Contesto:** Una pull request in `acme/web` è in attesa di revisione.

**Azione:** Chiedi "chi revisiona acme/web#42?".

**Risultato:** Fino a tre candidati con le rispettive aree, l'attività recente in `acme/web`, le revisioni in tutti i repository e il carico di lavoro aperto; l'autore e chi ha già approvato sono esclusi, con una nota che lo indica.

### Assegnare un'attività

**Contesto:** Una nuova issue (`ACME-123`) riguarda l'API dei pagamenti.

**Azione:** Chiedi "a chi assegno ACME-123?", poi "assegnala ad Ada".

**Risultato:** Un elenco ordinato di candidati; dopo la scelta, la skill mostra l'assegnazione e la esegue tramite lo strumento per le issue se in `TOOLS.md` è dichiarato come `write`, altrimenti indica i passaggi per farlo manualmente.

## Utilizzo

Fai una richiesta con parole tue oppure esegui `/pm-skills:assignment-advisor` indicando il lavoro (la chiave di una issue, una pull request, il percorso di un documento o una frase).

## Input e output

- Legge `PROJECT.md`, i registri del team, della capacità e degli strumenti; recupera i dettagli del lavoro tramite gli strumenti `issues` e `code` del progetto; avvia l'agente `project-activity-scout` per raccogliere i dati sull'attività recente.
- Non scrive alcun file. Scrive su uno strumento solo se è dichiarato con `Mode: write` e solo dopo che hai confermato la modifica esatta.

## Requisiti

- Un registro di progetto (`/pm-skills:project-setup`) e un registro del team (`/pm-skills:team-register`).
- Un registro degli strumenti con `issues` e `code` per i dati sull'attività; se mancano, la skill chiede i dettagli del lavoro e classifica i candidati basandosi solo sul registro del team.

## Limitazioni

- Considera solo i membri attivi del registro del team.
- Classifica i candidati in base alle aree e all'attività recente; il carico di lavoro aperto conta solo in caso di parità, mentre il carico di revisioni aperte non entra nel conteggio.
