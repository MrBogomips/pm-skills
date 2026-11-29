---
title: "L'agente register-reviewer"
description: "Verifica la coerenza dei registri o il loro allineamento ai fatti e indica la skill a cui rivolgerti per ogni rilievo."
---

L’agente `register-reviewer` verifica la coerenza tra i registri dichiarati in `PROJECT.md` oppure il loro allineamento ai fatti raccolti sul progetto. Restituisce i rilievi in ordine di gravità e per ciascuno ti indica la skill custode del registro da correggere.

Nessuna skill lo richiama: sei tu a chiedere un controllo dei registri quando ti serve una visione più ampia di quella dei validatori. Ha due modalità. Nella modalità predefinita, `consistency`, l’agente esegue i validatori dei registri dichiarati e confronta le informazioni che riportano. Può segnalare, per esempio, il riferimento a una decisione che non figura nel registro delle decisioni o a una milestone che manca nel cronoprogramma. La modalità `alignment` serve a verificare se i registri rispecchiano la situazione del progetto. Per usarla occorrono fatti già raccolti da `project-activity-scout` o `flow-data-scout`, con la data e il periodo a cui si riferiscono.

L’agente usa `sonnet` perché, per un insieme definito di controlli, deve confrontare più file strutturati con le regole e i fatti ricevuti. Nel riepilogo trovi anche i controlli superati, i registri che l’agente ha saltato e i fatti che gli mancavano. Ogni rilievo riporta i valori che non coincidono o il fatto che mostra la discrepanza.

L’agente opera in sola lettura, senza interrogare sistemi esterni, modificare file o proporre nuovi testi, ID o valori per i registri. Se segnala che un’azione è scaduta, il rilievo riguarda la voce nel registro. L’agente evita giudizi sulle persone e lascia esplicite le lacune nei fatti.

Leggi la definizione dell’agente in [agents/register-reviewer.md](https://github.com/MrBogomips/pm-skills/blob/main/agents/register-reviewer.md).
