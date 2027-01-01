---
source: "plugins/pm-skills/skills/actionable-message/README.md"
sourceHash: "a5ffaf3838c36cc1"
title: "Guida alla skill actionable-message"
description: "Scrive o riscrive email e messaggi di chat in cui ogni richiesta indica owner, azione, scadenza, riferimenti e contatto; invia solo dopo conferma."
---

Scrive un'email o un messaggio di chat, oppure riscrive una bozza, in modo che il destinatario possa agire senza chiedere chiarimenti. Ogni richiesta specifica l'owner, cosa fare e cosa si intende per "fatto", la scadenza, i riferimenti su cui intervenire e chi contattare in caso di domande. Invia il messaggio solo se glielo chiedi e dopo la tua conferma.

## Perché

Messaggi come "qualcuno può dare un'occhiata al runbook a breve?" costringono chi legge a indovinare chi deve intervenire, cosa fare ed entro quando, e il lavoro resta fermo finché qualcuno non invia un sollecito. La skill individua gli owner dal registro del team, dalla matrice RACI e dal registro degli stakeholder, e trasforma "a breve" in una data che scegli tu. Cita decisioni, modifiche, rischi e work item con il loro ID dopo averne verificato l'esistenza e ti avvisa se il registro della capacità segnala che l'owner è assente prima della scadenza. Chiede i dati mancanti anziché inventarli ed elenca ciò che ha dedotto, così puoi correggerlo.

## Casi d'uso

### Chiedere una revisione con una scadenza

**Contesto:** Il runbook di go-live va revisionato in seguito alla decisione D-002.

**Azione:** Chiedi "scrivi un messaggio ad Ada per farle revisionare il runbook di go-live entro il 2026-11-30, come da D-002".

**Risultato:** Un messaggio che apre con la richiesta: Ada come owner, cosa deve produrre la revisione, la data, D-002 come riferimento, un segnaposto per il contatto e uno per il link al runbook, che non è stato trovato; in più, i destinatari in Cc proposti dalla matrice RACI (da confermare) e una nota che segnala l'assenza di Ada dal giorno successivo.

### Rendere operativa una tua bozza

**Contesto:** Hai scritto "dobbiamo sistemare il runbook a breve, qualcuno può darci un'occhiata?".

**Azione:** Chiedi "rendi operativo il messaggio in drafts/runbook-mail.md".

**Risultato:** Lo stesso messaggio nel tuo stile, un blocco per ogni owner proposto dalla matrice RACI e le domande su date, nomi e contatto.

### Inviare il messaggio sul canale del team

**Contesto:** Il progetto dichiara uno strumento di chat con Purpose `messages`, Mode `write` e il canale del team nel suo Scope.

**Azione:** Chiedi di scrivere il messaggio e inviarlo sul canale.

**Risultato:** La skill mostra prima il canale, i destinatari e il testo; invia il messaggio solo dopo la tua conferma.

## Utilizzo

Esprimi la richiesta con parole tue ("scrivi una mail a", "messaggio di sollecito", "invia un sollecito") oppure esegui la skill indicando cosa ti serve, incollando una bozza o passando un file:

```text
/pm-skills:actionable-message write a message asking Ada to review the go-live runbook by 2026-11-30, per D-002
```

La skill sceglie uno di due formati: `friendly`, poche frasi discorsive per una richiesta semplice a un collega, oppure `strong`, con le sezioni Richieste e Contesto, per più owner, un cliente o un sollecito formale. Puoi indicare tu il formato, aggiungere indicatori emoji con `+emoji` oppure rimuovere la formattazione con `-formatting` (grassetto, corsivo, elenchi e tabelle in strong, grassetto in friendly; i link restano):

```text
/pm-skills:actionable-message strong +emoji remind Ada, Bo and Cy of their go-live tasks for 2026-12-05
/pm-skills:actionable-message friendly ask Bo to book the rollback window by 2026-12-01
```

Un progetto può impostare il formato predefinito per ogni destinatario e attivare le emoji con una regola `format` in `TAILORING.md`.

Una volta approvata la bozza, chiedila "per Outlook" o "per la chat": la skill la formatta per quella destinazione. Chiedi di copiarla negli appunti se li preferisci a un file.

## Input e output

- Legge `PROJECT.md` e i registri che questo dichiara (team, RACI, stakeholder, capacità, decisioni, modifiche, rischi, tailoring); verifica i riferimenti a work item e pull request con gli strumenti `issues` e `code`.
- Non scrive file di progetto: il messaggio è una bozza Markdown nella conversazione, con i riferimenti come link. Su richiesta lo salva nel percorso indicato; un'eventuale copia all'interno del progetto omette gli indirizzi forniti.
- Una volta approvata la bozza, genera l'output per la destinazione: per un client email (Outlook, Mail), un file HTML nella cartella temporanea da aprire nel browser e copiare; per una chat, testo semplice nella conversazione. Su richiesta lo copia invece negli appunti.
- Invia solo tramite uno strumento dichiarato con Purpose `messages`, Mode `write` e uno Scope che copre la destinazione, e solo dopo la tua conferma.

## Requisiti

È consigliato un registro di progetto (`/pm-skills:project-setup`); se manca, la skill ti chiede di indicare owner, riferimenti e contatti. Il registro del team e la matrice RACI permettono di proporre gli owner e i destinatari in Cc, mentre il registro della capacità serve a segnalare le assenze.

Per il rendering del messaggio serve Python 3.

## Limitazioni

- Scrive un messaggio alla volta, che può contenere più richieste per owner diversi.
- Non conserva i contatti: un indirizzo compare nel messaggio solo quando lo fornisci.
- Non modifica i registri: se una persona non è presente, propone un handoff a `/pm-skills:team-register` o `/pm-skills:stakeholder-register`.
- Non traccia le risposte: quando serve, usa la skill per scrivere un sollecito.
- Non invia documenti: per distribuire un report o un verbale, usa `/pm-skills:publish-deliverable`.
- Il client email applica il proprio font al messaggio incollato; gli elenchi hanno un solo livello e non sono mai annidati.
- Se incolli il testo manualmente in una chat, grassetto e corsivo vanno persi; i link restano URL completi.
