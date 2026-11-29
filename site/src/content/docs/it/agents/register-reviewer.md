---
title: "L'agente register-reviewer"
description: "Verifica la coerenza dei registri o il loro allineamento ai fatti e indica la skill a cui rivolgerti per ogni rilievo."
---

L’agente `register-reviewer` verifica la coerenza tra i registri dichiarati in `PROJECT.md` oppure il loro allineamento ai fatti raccolti sul progetto. Restituisce i rilievi in ordine di gravità e per ciascuno ti indica la skill custode del registro da correggere.

Nessuna skill lo richiama: sei tu ad avviarlo quando ti serve un controllo più ampio di quello dei validatori. Funziona in due modalità:

- `consistency` (predefinita): esegue i validatori dei registri dichiarati e incrocia le informazioni che riportano. Può segnalare, per esempio, il riferimento a una decisione che non figura nel registro delle decisioni o a una milestone che manca nel cronoprogramma.
- `alignment`: verifica se i registri rispecchiano la situazione del progetto. Per usarla servono fatti già raccolti da `project-activity-scout` o `flow-data-scout`, con la data e il periodo a cui si riferiscono.

Ogni rilievo riporta i valori che non coincidono o il fatto che evidenzia la discrepanza. Nel riepilogo trovi anche i controlli superati, i registri saltati e i fatti mancanti.

Opera in sola lettura: non interroga sistemi esterni, non modifica file e non propone nuovi testi, ID o valori per i registri. Non esprime giudizi sulle persone (se segnala un’azione scaduta, il rilievo riguarda la voce nel registro) e rende esplicite le lacune nei fatti.

L’agente usa `sonnet` perché applica un insieme definito di controlli e deve confrontare più file strutturati con le regole e i fatti ricevuti.

Leggi la definizione dell’agente in [agents/register-reviewer.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/register-reviewer.md).