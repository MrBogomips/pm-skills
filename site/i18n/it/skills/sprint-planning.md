---
source: "plugins/pm-skills/skills/sprint-planning/README.md"
sourceHash: "6f7ba588f3ff3876"
title: "Guida alla skill sprint-planning"
description: "Pianifica lo Sprint con Sprint Goal legato al Product Goal e work item verificati su capacità calcolata, throughput recente e stato di preparazione."
---

Il piano comprende lo Sprint Goal, i work item selezionati per raggiungerlo, la capacità del team per lo Sprint e i punti aperti (sovraccarico, work item non pronti, rischi per l'obiettivo). La capacità arriva dal registro della capacità, il throughput o la velocity dallo strumento per le issue, mentre la Definition of Done (DoD) serve a verificare se i work item sono pronti.

## Perché

Chi pianifica uno Sprint a intuito finisce per sovraccaricare il team proprio quando c'è una festività e a metà percorso scopre che un work item su due non era mai stato pronto. Questa skill calcola i giorni disponibili a partire dalle allocazioni e dal calendario di progetto, ricava la previsione dagli Sprint recenti, collega gli obiettivi candidati al Product Goal e segnala ciò che non rientra nella capacità prima che il team si impegni. Scrive lo Sprint nello strumento per le issue solo dopo che hai confermato un elenco dettagliato.

## Casi d'uso

### Pianificare uno Sprint con una festività

**Contesto:** Acme Portal lavora con Sprint di due settimane; nel prossimo cade la festività dell'8 dicembre, presente in calendario, e `bo-k` è allocato al 50%.

**Azione:** Chiedi "pianifica lo sprint 15".

**Risultato:** Ottieni una tabella della capacità che tiene conto della festività e dell'allocazione ridotta, una previsione riproporzionata sugli ultimi tre Sprint, gli obiettivi candidati tra cui scegliere e una selezione che si ferma alla previsione; tutto ciò che la supera viene segnalato come sovraccarico.

### Individuare i work item non pronti

**Contesto:** In cima al backlog ci sono due work item senza criteri di accettazione.

**Azione:** Chiedi "pianifica il prossimo sprint".

**Risultato:** I due work item compaiono nella sezione Punti aperti con la voce `Ready` che indica cosa manca, insieme al suggerimento di eseguire `/pm-skills:backlog-refinement`.

### Un team Kanban

**Contesto:** Il progetto dichiara `Agile framework: kanban`.

**Azione:** Chiedi "sprint planning".

**Risultato:** Ricevi una risposta breve che segnala l'assenza di Sprint e propone il riempimento della coda in base ai limiti di WIP della Definition of Workflow.

## Utilizzo

Chiedilo con parole tue ("pianifica il prossimo sprint", "obiettivo dello sprint") oppure esegui `/pm-skills:sprint-planning`. Se conosci già lo Sprint, indicalo; altrimenti la skill lo individua nello strumento per le issue o ne propone uno.

## Input e output

- Legge `PROJECT.md` (framework, durata dello Sprint, Definition of Done, convenzioni di denominazione, lingua, registri), `TAILORING.md`, `CAPACITY.md`, `TEAMS.md`, `RISKS.md`, l'ultima roadmap, i documenti degli Sprint precedenti e lo strumento per le issue tramite `TOOLS.md`.
- Scrive un piano nella cartella della sezione Working documents del progetto, con il nome generato da `shared/scripts/doc_naming.py`, nel formato di [`shared/documents/sprint-planning.md`](https://github.com/MrBogomips/pm-skills/blob/main/plugins/pm-skills/shared/documents/sprint-planning.md).
- Su richiesta, crea lo Sprint e aggiunge i relativi work item tramite uno strumento per le issue dichiarato con Mode `write`, dopo che hai confermato l'elenco dettagliato.

## Requisiti

Servono un registro di progetto (`/pm-skills:project-setup`) con `Sprint length` e un registro degli strumenti con uno strumento `issues`. Per calcolare la capacità, la skill legge il registro della capacità (`/pm-skills:capacity-register`); se manca, chiede i dati o pianifica senza.

## Limitazioni

- La previsione è una media semplice degli Sprint recenti, calcolata da uno script. Viene riproporzionata in base alla capacità solo quando il registro della capacità copre tutti quegli Sprint; altrimenti resta una media semplice, e la skill lo dice. Le previsioni probabilistiche sono compito di `delivery-forecast`.
- La skill verifica se i work item sono pronti confrontando ciò che mostra lo strumento per le issue con la Definition of Done; se manca il file della DoD, la portata del controllo si riduce.
- Non modifica mai il backlog, l'ordine o le stime.
