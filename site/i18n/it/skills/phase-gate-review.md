---
source: "plugins/pm-skills/skills/phase-gate-review/README.md"
sourceHash: "a4633a744fe92d50"
title: "Guida alla skill phase-gate-review"
description: "Gestisce GATES.md, prepara le revisioni dei gate valutando ogni criterio in base alle evidenze e registra l'esito solo dopo che chi decide si è espresso."
---

Gestisce il registro dei gate del progetto e prepara la revisione di un gate di fase o della chiusura del progetto. Valuta ogni criterio in base alle evidenze nei registri e negli strumenti, verifica le condizioni poste negli esiti precedenti e sottopone la bozza a una revisione critica prima che la legga chi deve decidere. Registra l'esito solo a decisione presa.

## Perché

Le revisioni dei gate si riducono spesso a una slide che indica "verde" senza alcuna evidenza, e le condizioni di un "go" vengono dimenticate appena finisce la riunione. Questa skill tiene in un unico registro i criteri, ogni esito e le relative condizioni; valuta ciascun criterio indicandone la fonte, oppure lo contrassegna come `no evidence`, e ripropone le condizioni aperte alla revisione successiva. Non decide mai l'esito del gate: registra la decisione dello steering committee o dello sponsor.

## Casi d'uso

### Preparare una revisione per il go-live

**Contesto:** Il gate G-002 "Go-live readiness" di Acme Portal è previsto per venerdì; manca ancora l'approvazione della sicurezza.

**Azione:** Chiedi "prepara la revisione del gate per G-002".

**Risultato:** Una bozza che riporta ogni criterio classificato come `met`, `partly met`, `not met` o `no evidence` con la relativa fonte, i rischi aperti che incidono sulla decisione, una raccomandazione e i rilievi del revisore critico. Poiché la decisione spetta allo steering committee, la revisione usa un modello più potente: la skill lo dice prima, e puoi rifiutare.

### Registrare la decisione

**Contesto:** Lo steering committee ha deciso "go con condizioni": correzioni del pen test entro l'11 dicembre.

**Azione:** Chiedi "registra l'esito del gate G-002" e indica chi ha deciso e in quale data.

**Risultato:** La skill aggiunge l'esito a `GATES.md`, contrassegna il gate come `passed` e compila la sezione Decisione nella revisione; alla successiva revisione del gate ripropone la condizione con il suo stato.

## Utilizzo

Formula la richiesta con parole tue ("gate di fase", "go/no-go", "possiamo chiudere?") oppure esegui `/pm-skills:phase-gate-review`. Indica se vuoi definire dei gate, revisionarne uno o registrare una decisione; se non è chiaro, la skill te lo chiederà.

## Input e output

- Legge `PROJECT.md`, `TAILORING.md`, `GATES.md`, il registro dei rischi, il registro delle modifiche, il registro delle decisioni, il cronoprogramma, il registro del budget, la matrice RACI, il project charter, il piano di rilascio, le revisioni precedenti e gli strumenti `ci`, `releases`, `issues` e `incidents` tramite `TOOLS.md`.
- Scrive `GATES.md` nel formato di [`shared/registers/gates.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/registers/gates.md), convalidato da `shared/scripts/gates_register.py`, e le revisioni di fase nel formato di [`shared/documents/phase-gate-review.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/phase-gate-review.md).
- Salva i documenti di revisione nella cartella della sezione Working documents del progetto, come bozze fino all'emissione.
- Riceve in handoff le modifiche da altre skill (ad esempio da `/pm-skills:project-charter`), le verifica rispetto alle proprie regole e riporta gli ID dei gate e degli esiti che ha assegnato.

## Requisiti

Si consiglia un registro di progetto (`/pm-skills:project-setup`). Per raccogliere le evidenze dagli strumenti serve un registro degli strumenti.

## Limitazioni

- Non registra mai un esito che non hai comunicato né trasforma la propria raccomandazione in una decisione.
- I criteri di un gate che ha già un esito sono congelati; un gate modificato diventa un nuovo gate.
- Non verifica che una `Milestone` esista nel cronoprogramma.
