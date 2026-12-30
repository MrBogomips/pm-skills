---
source: "docs/principles.md"
sourceHash: "fd349c1657af5eba"
title: "I principi del plugin"
description: "Le regole che ogni skill di pm-skills rispetta: decidi tu, niente si scrive senza conferma, le fonti sono dichiarate, le persone non si giudicano."
---

Il plugin segue poche regole, le stesse in ogni skill. Dicono che cosa aspettarsi e che cosa non farà, nemmeno se glielo chiedi.

## Decidi tu, il plugin propone

Una skill prepara, analizza e suggerisce. Non prende le decisioni che spettano a te: chi approva una richiesta di modifica, chi è l'owner di un'azione, se un rischio è abbastanza alto da intervenire. Quando manca un'informazione, la chiede.

## Prima mostra, poi scrive

Ogni modifica ai file del progetto ti viene mostrata e si fa solo dopo la tua conferma. Un'operazione su più voci si conferma sull'elenco dettagliato. Vale anche per ciò che una skill propone al registro di un'altra: vedi [Registri e custodi](/pm-skills/guide/registers/).

## Sui sistemi esterni scrive solo se lo hai dichiarato

Un commento, un'assegnazione, un cambio di stato, un messaggio: una skill li fa solo con uno strumento dichiarato in `TOOLS.md` con `Mode: write`, e solo dopo che hai confermato quella scrittura. Uno strumento dichiarato `read` si legge soltanto.

## Dice che cosa ha letto e che cosa no

Ogni risultato distingue ciò che viene da una fonte, ciò che è stato dedotto e ciò che non era disponibile. Una lacuna non si riempie con un'ipotesi: la skill nomina la fonte che non ha potuto leggere.

## Delle persone, solo i fatti del lavoro

I file del progetto stanno in un repository che altri leggono. Non contengono dati personali delicati, come la salute, il motivo di un'assenza, i contatti privati o il costo di una persona, né giudizi. Possono contenere ciò che serve: la disponibilità per periodo, senza motivo, e risultati misurabili. Quando una skill suggerisce a chi affidare un lavoro, lo fa per assegnarlo e spiega perché.

## I calcoli li fanno gli script

Indici di costo e stima a finire, cammino critico, stime a tre punti, previsioni di consegna, metriche di flusso e calcoli sulle date vengono da script verificati, distribuiti con il plugin. Le cifre di partenza vengono dai registri, dai tuoi strumenti o da te.

## Funziona con gli strumenti che hai

Una skill non dipende da un prodotto. Chiede una capacità, per esempio `issues` o `code`, e usa lo strumento del progetto che la offre. Quali sono, come si raggiungono e se ci si può scrivere è detto una volta sola in `TOOLS.md`, tenuto da `project-setup`.

## Parla la tua lingua

Scrivi nella lingua che preferisci: la skill risponde nella stessa. I documenti escono nella lingua indicata come `Deliverable language` in `PROJECT.md`, se c'è. Se il tuo progetto ha parole sue, per esempio «SAL» per il report, le registri con `/pm-skills:pm-tailoring` per le skill che devono usarle, e restano quelle.

## Si adatta, ma non allenta le regole

Con `/pm-skills:pm-tailoring` adatti una skill al tuo modo di lavorare, con la modifica più leggera che basta. Puoi aggiungere l'approvazione dello sponsor; non puoi togliere la conferma prima di scrivere.
