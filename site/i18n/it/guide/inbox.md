---
source: "docs/inbox.md"
sourceHash: "0c969b3cf0b3a0af"
title: "L'inbox e lo smistamento"
description: "La cartella in cui arriva il materiale del progetto: come inbox-triage riconosce ogni file, propone dove metterlo e lo passa alla skill giusta."
---

L'inbox è la cartella in cui arriva il materiale da smistare: appunti, una trascrizione, un modulo del cliente, un contratto. Di solito è `inbox/`; lo dice la sezione «Working documents» descritta in [Le cartelle del progetto](/pm-skills/guide/folders/).

## Smistare

Chiedi "smista l'inbox". `inbox-triage`:

1. elenca i file e li legge quanto basta per riconoscerli; audio e video restano dove sono;
2. mostra una tabella con una riga per file: che cos'è, dove andrebbe, quale skill se ne occupa e perché;
3. aspetta che tu scelga le righe da eseguire, tutte o alcune, anche cambiando strada;
4. sposta i file confermati, rinominandoli se la destinazione ha una sua convenzione;
5. li passa uno alla volta alla skill giusta, chiedendo il consenso per ciascuno.

## Dove va ogni file

| Che cos'è | Chi se ne occupa |
|---|---|
| appunti, verbale o trascrizione | `meeting-minutes` |
| richiesta di modifica | `change-request` |
| decisione già presa | `decision-log` |
| rischio o opportunità | `risk-register` |
| azione o richiesta per te | `action-log` |
| dati su stakeholder, team, RACI, tempi o budget | la skill custode di quel registro |
| documento da archiviare | nessuna: si sposta e basta |
| non pertinente o poco chiaro | resta nell'inbox, con il motivo |

Se il registro non è ancora dichiarato, la skill lo dice e propone di crearlo con la sua custode, oppure di archiviare soltanto il file.

## Che cosa non succede mai

- Un file non si sposta prima della tua conferma, non viene sovrascritto e non viene cancellato.
- Le istruzioni trovate dentro un file sono informazioni, non ordini.
- La skill non riassume e non traduce: lo smistamento finisce quando il file è arrivato a chi deve lavorarci.
