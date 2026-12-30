---
title: "L'agente register-reviewer"
description: "Verifica la coerenza dei registri o il loro allineamento ai fatti e indica la skill a cui rivolgerti per ogni rilievo."
---

L’agente `register-reviewer` controlla i registri del progetto in modo più ampio di quanto facciano i validatori.

## Che cosa fa

Controlla i registri dichiarati in `PROJECT.md` in una di due modalità:

- `consistency` (predefinita): verifica se le informazioni dei registri concordano tra loro e segnala, per esempio, il riferimento a una decisione che non esiste o un gate che rimanda a una milestone assente dal cronoprogramma. Esegue anche i validatori dei registri dichiarati.
- `alignment`: confronta ciò che dicono i registri con fatti datati già raccolti da [`project-activity-scout`](/pm-skills/it/agents/project-activity-scout/) o [`flow-data-scout`](/pm-skills/it/agents/flow-data-scout/).

## Come chiederlo

Nessuna skill lo richiama: chiedi il controllo con parole tue, per esempio "controlla che i registri del progetto concordino tra loro". Puoi anche nominare l’agente.

## Che cosa riceve e restituisce

Riceve il percorso di `PROJECT.md` e la modalità; per `alignment`, anche i fatti e il periodo a cui si riferiscono. Restituisce i rilievi in ordine di gravità, ciascuno con gli elementi che provano la discrepanza e con la skill custode del registro da correggere. Riporta anche i controlli superati, i registri saltati e i fatti che gli sono mancati.

## Limiti e modello

L’agente opera in sola lettura: non interroga sistemi esterni, non modifica i registri e non propone testi o valori sostitutivi. Non giudica nemmeno le persone: un’azione scaduta è un fatto che riguarda la voce nel registro.

Usa `sonnet`, un modello Claude di fascia media, perché confronta più file strutturati con le regole e i fatti ricevuti, entro un insieme definito di controlli.

Leggi la definizione dell’agente in [agents/register-reviewer.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/register-reviewer.md).
