# Smart Runner Assistant – Guida per adattarlo a un altro magazzino

Questa guida serve quando lo script non funziona bene in un magazzino diverso da quello in cui è nato.
Prima vengono le cose che si sistemano **dalle Impostazioni, senza toccare il codice**. Poi c'è una tabella
**problema → causa → soluzione**. Alla fine ci sono le **modifiche al codice**, per chi sa aprire lo script in Tampermonkey.

Per capire **con quali servizi parla lo script** (POPS, FC Research, RoboScout…) e come provarli a mano, vedi [GUIDA_LOGICA.md](GUIDA_LOGICA.md).

> Versione dello script a cui si riferisce la guida: **2.4**.
> Nel codice i punti da cambiare si trovano con **Ctrl+F**, cercando il testo indicato.

---

## 1. Prima configurazione (finestra di benvenuto)

Alla prima apertura lo script mostra la finestra guidata. Ogni magazzino ha la sua configurazione.

| Passo | Cosa scegliere | Note |
|---|---|---|
| Lingua e magazzino | Il tuo FC dall'elenco | Se non c'è: **➕ Aggiungi magazzino…** e scrivi la sigla (es. `WRO5`) |
| Piani | 2 o 3 piani | Palletland si aggiunge sempre da sola, in fondo alla gerarchia |
| Turni | Numero di turni e ora di inizio di ognuno | |
| Nome scheda | Il nome della scheda del turno nel Quip o nell'Excel | Vuoto = `EARLY` / `LATE` / `NIGHT` in base all'orario. Maiuscole e minuscole non contano |
| Container | Il tote/cart del send runner per ogni turno, o uno solo per tutti | |

Per cambiare queste scelte in seguito: **Impostazioni → Riconfigura turni / container**.

---

## 2. Impostazioni da controllare

| Impostazione | Dove | A cosa serve |
|---|---|---|
| **Sorgente dati → Usa: Quip / SharePoint** | Impostazioni | Da dove legge e dove scrive le righe. Vale solo per il magazzino in cui sei |
| **Link del file SharePoint** | Impostazioni → Avanzate | Il link del file Excel (SharePoint o OneDrive). Meglio aprirlo sempre **dal browser**, non con Excel desktop |
| **Link del Quip e token** | Pannello "Da Quip" | Per leggere e scrivere sul Quip |
| **Scrittura** (Spenta / Simulazione / Attiva) | Pannello "Da Quip / Da SharePoint" | Con "Simulazione" lo script dice cosa scriverebbe senza scriverlo: utile per le prove |
| **Ordine dei piani** | Impostazioni | La gerarchia: si trascina |
| **Usa al massimo 2 piani** | Impostazioni (solo con 3 piani) | Con "Ottimizza bin" tiene tutte le righe su 2 piani (Palletland a parte) |
| **Cerca il bin mancante su FC Research** | Impostazioni | Cerca da solo il bin delle righe senza bin |

**Prove da fare subito, in un nuovo magazzino:**
1. **Leggi** nel pannello "Da Quip / Da SharePoint": in basso deve comparire **"Colonne riconosciute: …"** con almeno `fnsku`, `bin`, `mod`, `status`.
2. Solo con SharePoint: **Prova scrittura** su una cella vuota. Deve dire che ha scritto e verificato.
3. **Bin Lookup** su un bin qualsiasi: deve mostrare il piano.
4. Un **send runner** con la scrittura in **Simulazione**, poi guarda il registro.

---

## 3. Problema → causa → soluzione

| Cosa vedi | Causa probabile | Cosa fare |
|---|---|---|
| "Colonne riconosciute" non mostra alcune colonne, oppure "non trovo la colonna status" | Nel Quip o nell'Excel del PS le colonne si chiamano in modo diverso | Rinominare le intestazioni come nella tabella del punto 4.1, oppure aggiungere i nomi nello script (4.1) |
| "Letto da SharePoint, ma non trovo la scheda …" | La scheda del turno ha un altro nome | Mettere il nome giusto in **Riconfigura turni / container → Nome scheda** |
| La riga resta senza bin, "non in inventario (nessun bin P-)" | In quel FC i bin non iniziano con `P-` | Modifica 4.2 |
| Nella cella mod c'è **?** | RoboScout non dà il piano di quel bin | Passare il mouse sul **?** per leggere il motivo. Se è "piano di RoboScout non riconosciuto: …", modifica 4.4 |
| "Inventario FC Research: … non letto" | Login di FC Research scaduto, oppure FC Research diverso | Aprire FC Research in un'altra scheda e rientrare. Se continua, punto 4.3 |
| "POPS ha risposto 401/403" | Sessione di POPS scaduta | Riaprire POPS e rientrare |
| "Passo imprevisto (…)" durante il send runner | In quel FC le schermate di POPS sono diverse | Non si risolve dalle Impostazioni: vedi punto 5 |
| "File bloccato" su SharePoint | Qualcuno ha il file aperto in **Excel desktop** | Chiuderlo e aprirlo dal browser |
| "contextinfo: stato 403" | Non hai il permesso di modificare il file | Chiedere l'accesso in modifica a chi gestisce il sito SharePoint |
| Il magazzino non è nell'elenco | Non è tra quelli previsti | **➕ Aggiungi magazzino…** nella finestra di benvenuto, oppure modifica 4.5 |
| Testi in inglese invece che in polacco o ceco | Quelle lingue non ci sono | Modifica 4.7, oppure usare l'inglese |

---

## 4. Modifiche al codice

**Prima di cambiare qualcosa:** in Tampermonkey apri lo script, seleziona tutto il codice e salvalo in un file sul PC, così puoi tornare indietro.
Dopo ogni modifica: **Ctrl+S**, ricarica la pagina di SRA e rifai le prove del punto 2.

### 4.1 Nomi delle colonne del Quip / Excel
Cerca: `var QP_COLS`

```js
var QP_COLS = {
    cpt: ['cpt'], chute: ['chute'], fnsku: ['fnsku'], title: ['title'],
    qty: ['qtn', 'quantita', 'quantità', 'qty'], ora: ['ora'], note: ['note'],
    bin: ['bin'], mod: ['mod'], login: ['login'], status: ['status', 'move'],
    ...
};
```

Ogni voce elenca i nomi di intestazione accettati per quella colonna, **scritti in minuscolo** e senza spazi
in più. Per aggiungerne uno, mettilo nella lista. Esempio per un foglio tedesco con "Menge" e "Lagerplatz":

```js
qty: ['qtn', 'quantita', 'quantità', 'qty', 'menge'],
bin: ['bin', 'lagerplatz'],
```

Regole: l'intestazione deve stare entro le **prime 8 righe** del foglio, e devono essere riconosciute almeno
**4 colonne, tra cui `fnsku`**.

### 4.2 Forma dei bin
Cerca: `function isBin`

```js
function isBin(x) { return /^P-\d+-[A-Z0-9]+$/i.test(String(x || '').trim()); }
```

Accetta bin come `P-2-B261A570`. Se nel tuo FC sono diversi, per esempio `P-2-B261-A570` con un trattino
in più, la regola diventa:

```js
function isBin(x) { return /^P-\d+-[A-Z0-9-]+$/i.test(String(x || '').trim()); }
```

Attenzione: anche FC Research cerca solo i bin che iniziano con `P-`. Se il prefisso è diverso, cerca anche
`if (!/^P-/i.test(cont))` e cambia `P-` nello stesso modo.

### 4.3 Colonne di FC Research
Cerca: `var iC = col(`

Qui ci sono i nomi delle colonne dell'inventario in varie lingue: container, quantità, disposition,
owner, LPN. Se FC Research mostra un nome che non c'è, aggiungilo nella lista giusta, in minuscolo.
Container, disposition e owner vengono comunque riconosciuti anche dai valori: `P-…`, `SELLABLE`,
`UNOWNED` / `CUSTOMER_SHIPMENT`.

Per la descrizione (riga "Titolo") cerca: `titolo|title|titel`.

### 4.4 Piano letto da RoboScout
Cerca: `function floorNum`

Trasforma il piano che manda RoboScout in un numero. Oggi capisce forme come `paKivaA03`, `3`, `A3` e
"pallet". Se il **?** nella cella mod dice per esempio *piano di RoboScout non riconosciuto: "Level-3"*,
aggiungi prima di `return null;`:

```js
var m2 = /level[-\s]?(\d)/i.exec(t); if (m2) { return parseInt(m2[1], 10); }
```

### 4.5 Aggiungere un magazzino all'elenco fisso
Cerca: `var SITES = {`

Copia una riga e cambia sigla e piani:

```js
WRO5: { name: 'WRO5', building: 'WRO5', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
```

- `floors`: la gerarchia di partenza. `1` è Palletland. Con 2 piani: `[2, 3, 1]`.
- `carts`: i container di partenza per turno, che si possono cambiare anche dalla finestra guidata.

### 4.6 Indirizzi dei server
In cima allo script ci sono le righe `// @connect` e, poco sotto, `var POPS = …` e `var FCR = …`.
Oggi sono quelli europei: `aft-pops-dub`, `fcresearch-eu`. Funzionano per i magazzini serviti da Dublino.
Se in un FC si usa un altro indirizzo, cambia **sia** la riga `var …` **sia** la riga `// @connect`
corrispondente, altrimenti Tampermonkey blocca la richiesta.

### 4.7 Aggiungere una lingua (es. polacco)
Cerca: `var LANGS =` e aggiungi `['pl','Polski']`.
Le traduzioni stanno in `var I18N =`, che è un'unica riga molto lunga: servirebbe aggiungere un blocco `"pl": {…}`
con tutte le frasi. È un lavoro lungo: conviene chiederlo a chi mantiene lo script.

---

## 5. Cosa mandare se non si risolve

Per sistemare un problema serve sapere:
1. **Magazzino** e **versione** dello script (si vede nell'elenco degli script di Tampermonkey, colonna Versione).
2. **Le righe del registro** intorno al problema (la casella in basso nella Dashboard).
3. Se il problema è nella lettura: cosa compare in **"Colonne riconosciute"** e il nome della scheda.
4. Se il problema è nel send runner: il messaggio esatto, per esempio *Passo imprevisto (scansione bin): …*.
   Per i problemi con POPS c'è anche **Impostazioni → Registra POPS (per analizzare un problema)**:
   premi **Avvia registrazione**, fai un send runner, premi **Ferma registrazione** e scarica il file.

**Non mandare** token, password o link privati. Il file della registrazione POPS può contenere codici
di articoli e login: va condiviso solo con chi mantiene lo script.
