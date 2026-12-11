# Smart Runner Assistant – Come funziona e cosa controllare in un altro magazzino

Questa guida spiega **con quali servizi parla lo script**, **a cosa serve ognuno**, **cosa cambia da un
magazzino all'altro** e **come capire quale non funziona**. Per le modifiche pratiche al codice vedi
[GUIDA_ADATTAMENTO.md](GUIDA_ADATTAMENTO.md).

> Versione dello script a cui si riferisce la guida: **2.4**.

---

## 1. Il principio

Lo script non ha un server suo. Gira nel browser, sulla pagina `https://rodeo-dub.amazon.com/null/sra`,
e fa le stesse richieste che faresti tu aprendo POPS, FC Research o RoboScout. Usa **i tuoi login**:
i cookie del browser, inviati da Tampermonkey con `GM_xmlhttpRequest`.

Quindi:
- **se tu, da quel PC, apri a mano un servizio e funziona, funziona anche per lo script**;
- se un servizio a mano non si apre, perché non hai accesso o perché l'indirizzo è un altro, lo script non può farci niente.

Il codice del magazzino scelto all'inizio (es. `MXP6`, `BGY1`) è la variabile `BUILDING`. Lo script lo mette
da solo negli indirizzi che ne hanno bisogno. **Non va cambiato niente nel codice per passare da un FC all'altro.**

---

## 2. I servizi, uno per uno

| Servizio | Indirizzo usato dallo script | A cosa serve | Il magazzino è nell'indirizzo? |
|---|---|---|---|
| **POPS** | `https://aft-pops-dub.aka.amazon.com` (`/wf/start`, `/wf/next`) | Lista dei send runner e il send runner vero e proprio: articolo → bin → scan → cart | **No**: POPS usa il magazzino della tua sessione |
| **FC Research** | `https://fcresearch-eu.aka.amazon.com/<FC>/results/inventory?s=<codice>` e `…/results/product?s=<codice>` | Inventario (bin, pezzi, owner) e descrizione degli articoli | **Sì** (`<FC>` = `BUILDING`) |
| **RoboScout** | `https://roboscout.amazon.com/ipa/kpps/get_neighboring_bins/?bin_id=<bin>&building=<FC>` | Piano (mod) di un bin | **Sì** (`building=`) |
| **Vantage** | `https://vantage.amazon.com/http-api/eu-west-1/…/arpodportal-getpoddetails` | Solo per **Bin Lookup**: faccia e lettera del bin nel pod | **Sì** (`warehouse` nella richiesta) |
| **Quip** | `https://platform.quip-amazon.com` / `https://quip-amazon.com` | Leggere e scrivere il documento del turno | No: dipende dal link del documento |
| **SharePoint / OneDrive** | Il link del file Excel che incolli in Impostazioni | Leggere e scrivere il file del turno | No: dipende dal link del file |
| **jsDelivr** | `https://cdn.jsdelivr.net/npm/…` | Librerie per leggere e scrivere l'Excel e per disegnare l'Aztec | No |

Ogni indirizzo deve stare anche in cima allo script, in una riga `// @connect`. Senza quella riga
Tampermonkey blocca la richiesta.

---

## 3. Cosa succede quando lavora (in ordine)

1. **Legge le righe** dal Quip o dal file SharePoint: la scheda del turno, con le colonne riconosciute.
2. **Legge la lista di POPS** (`/wf/start` con `SEND_RUNNER_BUTTON`): gli articoli da mandare, con il loro bin.
3. **Abbina** le righe agli articoli di POPS, per descrizione o codice.
4. Per le righe **senza bin**: chiede l'**inventario a FC Research**. Sceglie un bin UNOWNED SELLABLE, sul piano migliore e con più pezzi.
5. Per ogni bin chiede il **piano a RoboScout** e lo mette in mod.
6. **Send runner** su POPS (`/wf/next`, passo per passo): apre l'articolo, sceglie il bin tra quelli che POPS offre, scansiona bin, articolo e cart.
7. **Scrive** nel Quip o in SharePoint: bin, mod, status e, se serve, login e note.

"Ottimizza bin" rifà il punto 4 anche per le righe che hanno già un bin, per cercare un piano migliore o un bin UNOWNED.

---

## 4. Come capire quale servizio non funziona

Per ogni servizio c'è una prova **a mano, nel browser**, sullo stesso PC dove gira lo script.
Sostituisci `BGY1` con il tuo FC e i codici con uno vero.

| Servizio | Prova a mano | Se funziona vedi | Messaggio dello script se non va |
|---|---|---|---|
| **POPS** | Apri POPS e avvia un send runner come fai di solito | La lista degli articoli **del tuo FC** | *POPS ha risposto 401/403…*, *Errore di rete verso POPS*, *Passo imprevisto (…)* |
| **FC Research** | `https://fcresearch-eu.aka.amazon.com/BGY1/results/inventory?s=X00ABCDEFG` | La tabella dell'inventario dell'articolo | *Inventario FC Research: … non letto (HTTP …)* |
| **RoboScout** | `https://roboscout.amazon.com/ipa/kpps/get_neighboring_bins/?bin_id=P-2-B261A570&building=BGY1` | Un testo JSON con il bin e `"floor"` | **?** nella cella mod, con il motivo |
| **Vantage** | Usa **Bin Lookup** nello script | Faccia e lettera del bin | Errore nel riquadro di Bin Lookup |
| **Quip** | Apri il documento dal link | Il documento | *Quip ha risposto …*, *Il token non funziona più* |
| **SharePoint** | Apri il file dal link, **nel browser** | Il file Excel | *contextinfo: stato 403*, *file bloccato*, *foglio … non trovato nel file* |

Come leggere il risultato:
- **A mano non funziona** → è un problema di accesso, di login o di indirizzo, non dello script. Va chiesto l'accesso, oppure va trovato l'indirizzo giusto (punto 5).
- **A mano funziona, ma lo script no** → probabilmente manca la riga `// @connect`, oppure la pagina ha una forma diversa (colonne, piano). Vedi GUIDA_ADATTAMENTO.md.

---

## 5. Se un indirizzo è diverso nel tuo FC

Gli indirizzi `…-dub…` (POPS) e `…-eu…` (FC Research) sono quelli **europei**. Dovrebbero valere per tutti i
FC europei, Italia compresa. Se in un FC si usa un indirizzo diverso:

1. Apri il servizio **come lo apri di solito** in quel FC (preferiti, link della intranet).
2. Copia **la parte iniziale** dell'indirizzo, fino a `.com`. Esempio: `https://aft-pops-xxx.aka.amazon.com`.
3. Nello script cambia la riga corrispondente:
   - POPS: `var POPS = 'https://aft-pops-dub.aka.amazon.com';`
   - FC Research: `var FCR = 'https://fcresearch-eu.aka.amazon.com';`
4. Aggiungi o cambia la riga in cima: `// @connect aft-pops-xxx.aka.amazon.com` (solo il nome, senza `https://`).
5. Salva. Tampermonkey può chiedere il permesso per il nuovo indirizzo: **Consenti sempre**.

Se lo script deve girare su una pagina diversa da `rodeo-dub`, va cambiata anche la riga `// @match` in cima.

---

## 6. Il caso concreto: da MXP6 a BGY1

A MXP6 funziona tutto. A BGY1, con gli stessi indirizzi europei, **dovrebbe funzionare uguale**, se valgono queste condizioni:

| Condizione | Perché |
|---|---|
| Nella finestra di benvenuto è scelto **BGY1** | Così FC Research, RoboScout e Vantage usano `BGY1` |
| **POPS è aperto sulla sessione di BGY1** | POPS non riceve il codice del magazzino: usa quello della tua sessione |
| Hai accesso a **FC Research per BGY1** | Le prove del punto 4 lo confermano |
| **RoboScout conosce i bin di BGY1** | RoboScout serve per i piani. Se a mano non risponde per i bin di BGY1, i mod restano col **?** e la gerarchia dei piani non può funzionare |
| Nel Quip o Excel di BGY1 le **colonne** hanno nomi riconosciuti | Lo vedi in "Colonne riconosciute" |
| I bin sono del tipo **P-numero-codice** | Altrimenti vedi GUIDA_ADATTAMENTO.md, punto 4.2 |
| Piani, turni e nome delle schede sono impostati per BGY1 | Finestra di benvenuto e Riconfigura turni / container |

Se una di queste non vale, le prove del punto 4 dicono subito quale. Il punto debole più probabile in un FC
diverso è **RoboScout**: lo script lo usa per tutti i piani. Se un FC non ci fosse, servirebbe un'altra
fonte per il piano.
