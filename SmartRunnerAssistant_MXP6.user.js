// Smart Runner Assistant (MXP6) v4.32 - script ospitato su Drive (cartella SmartRunnerAssistant). Pagina: https://rodeo-dub.amazon.com/null/sra
// Autore: pregnm
// Va caricato dal loader SmartRunnerAssistant_loader.js (i @grant e @connect stanno nel loader).

(function () {
    'use strict';
    var SR_VERSION = '4.32';
    var SRA_CAMEL = 'data:image/png;base64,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';   // sorpresa: triplo clic sul logo
    // logo SRA (squaletto, PNG 92x64 dentro lo script)
    var SRA_LOGO = 'data:image/png;base64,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';   // tenere uguale al numero nella prima riga

    var POPS = 'https://aft-pops-dub.aka.amazon.com';
    var FCR = 'https://fcresearch-eu.aka.amazon.com';
    var CARTS = { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' };
    var BUILDING = 'MXP6';
    var DEFAULT_PRIO = [3, 4, 2, 1];
    var binSearchOn = true;              // v2.90: cerca il bin mancante su FC Research (attivo di default dalla v2.98)
    var puliziaOn = false;               // v2.92: scheda Pulizia SR (off di default, si accende in Impostazioni)
    var prio = DEFAULT_PRIO.slice();     // gerarchia dei piani (si cambia con l'ingranaggio): 3, 4, 2, poi Palletland (1)
    var pollMs = 5000;                   // pausa tra un controllo e l'altro in modalita' Auto (si cambia in Impostazioni)

    // ------------------------------------------------------------ registratore POPS (v2.71)
    // Si accende solo a mano (Impostazioni > Avanzate); non resta acceso dopo aver ricaricato la pagina.
    var rec = { on: false, data: [], max: 4000 };
    function recAdd(path, body, status, text) {
        if (!rec.on) { return; }
        var req = body, res = text;
        try { req = JSON.parse(body); } catch (e) { /* testo semplice, es. SEND_RUNNER_BUTTON */ }
        try { res = JSON.parse(text); } catch (e) { /* lascia il testo */ }
        rec.data.push({ t: new Date().toISOString(), path: path, req: req, status: status, res: res });
        if (rec.data.length > rec.max) { rec.data.shift(); }
        if (el.recInfo) { recUI(); }
    }

    // ------------------------------------------------------------ rete
    function post(path, body) {
        return new Promise(function (resolve, reject) {
            GM_xmlhttpRequest({
                method: 'POST',
                url: POPS + path,
                data: body,
                timeout: 25000,
                headers: {
                    'Accept': 'application/json, text/javascript',
                    'Content-Type': 'application/json; charset=UTF-8',
                    'Cache-Control': 'no-cache'
                },
                onload: function (r) {
                    recAdd(path, body, r.status, r.responseText);
                    if (r.status !== 200) { reject(new Error('POPS ha risposto ' + r.status + ' su ' + path + (r.status === 401 || r.status === 403 ? ' (sessione scaduta? riapri POPS)' : ''))); return; }
                    try { resolve(JSON.parse(r.responseText)); }
                    catch (e) { reject(new Error('Risposta di POPS non valida su ' + path)); }
                },
                onerror: function () { recAdd(path, body, 0, 'errore di rete'); reject(new Error('Errore di rete verso POPS')); },
                ontimeout: function () { recAdd(path, body, 0, 'timeout'); reject(new Error('POPS non risponde (timeout)')); }
            });
        });
    }

    // ------------------------------------------------------------ lettura risposte POPS
    function comp(res, type) {
        var l = res.componentDataList || [];
        for (var i = 0; i < l.length; i++) { if (l[i].componentType === type) { return l[i]; } }
        return null;
    }
    function lmsKeys(res) {
        return (res.componentDataList || []).map(function (c) { return c.textLmsKey; }).filter(Boolean);
    }
    function alertOf(res) {
        var l = res.componentDataList || [];
        for (var i = 0; i < l.length; i++) {
            if (l[i].textLmsKey === 'SkuDoesNotMatchWarning') { return { key: l[i].textLmsKey, values: l[i].values || [] }; }
            if (l[i].componentType === 'type-alert') {
                var t = l[i].textComponentData || {};
                return { key: t.textLmsKey || 'alert', values: t.values || [] };
            }
        }
        return null;
    }
    function errText(res) {
        if (!res.error) { return ''; }
        return typeof res.error === 'string' ? res.error : JSON.stringify(res.error);
    }
    function listOf(res) {
        var c = comp(res, 'type-send-runner-list');
        if (!c) { return lmsKeys(res).indexOf('NoSendRunnersMessage') >= 0 ? [] : null; }
        var out = [];
        (c.sendRunnerAreas || []).forEach(function (a) {
            (a.items || []).forEach(function (i) {
                out.push({ uuid: i.userActionUUID, location: i.location, title: i.title });
            });
        });
        return out;
    }
    function unexpected(res, where) {
        return new Error('Passo imprevisto (' + where + '): ' + (lmsKeys(res).join(', ') || 'nessun testo') +
            (errText(res) ? ' - ' + errText(res) : ''));
    }
    function biz(msg) { var e = new Error(msg); e.biz = true; return e; }
    function waitErr(msg) { var e = new Error(msg); e.wait = true; return e; }

    function makeApi() {
        var ref = null, inst = null;
        function keep(res) {
            if (res.workflowReferenceId) { ref = res.workflowReferenceId; }
            if (res.workflowInstanceId) { inst = res.workflowInstanceId; }
            return res;
        }
        return {
            start: function () { return post('/wf/start', 'SEND_RUNNER_BUTTON').then(keep); },
            next: function (field, value) {
                return post('/wf/next', JSON.stringify({
                    workflowReferenceId: ref,
                    workflowInstanceId: inst,
                    responses: [{ fieldName: field, values: [value] }]
                })).then(keep);
            }
        };
    }
    var api = makeApi();

    // ------------------------------------------------------------ dati
    var rows = [];
    var lastList = [];
    var titleCodes = {};          // titolo normalizzato -> { asin, sub } (per distinguere articoli con titolo simile)
    var qworked = {};   // righe del Quip gia' lavorate: non tornano dopo Svuota tutto (chiave thread|scheda|id riga)
    var running = false, mode = '', stopFlag = false, needSync = true, nextId = 1;
    var cartMode = 'auto', dedupe = true, copyMenuOn = false;
    var el = {};
    var floorCache = {}, floorPending = {}, floorFail = {}, rsActive = 0, rsWait = [];
    var clean = [], cleanId = 1, cleanOnlyId = 0, view = 'quip', ignoredCount = 0;   // tabella "Pulizia SR"
    var held = {};   // articoli aperti che non avevano un bin valido: esclusi fino al prossimo controllo della lista

    function load() {
        try {
            var s = GM_getValue('sra_rows', '');
            if (s) { rows = JSON.parse(s); }
            var cm = GM_getValue('sra_cart', 'auto');
            if (cm === 'auto' || CARTS[cm]) { cartMode = cm; }
            dedupe = GM_getValue('sra_dedupe', true) !== false;
            copyMenuOn = GM_getValue('sra_copy_menu', false) === true;
            var cs = JSON.parse(GM_getValue('sra_clean', '[]'));
            if (Array.isArray(cs)) {
                clean = cs.map(function (e) { e.state = 'done'; e.sel = false; e.err = ''; e.status = 'm'; e.lpn = e.lpn || ''; if (e.id >= cleanId) { cleanId = e.id + 1; } return e; });
            }
            var qwk = JSON.parse(GM_getValue('sra_qworked', '{}'));
            if (qwk && typeof qwk === 'object') { qworked = qwk; }
            var tcs = JSON.parse(GM_getValue('sra_tcodes', '{}'));
            if (tcs && typeof tcs === 'object') { titleCodes = tcs; }
            var pl = parseInt(GM_getValue('sra_poll', 5), 10);
            if (pl >= 2 && pl <= 120) { pollMs = pl * 1000; }
            var pr = JSON.parse(GM_getValue('sra_prio', 'null'));
            if (Array.isArray(pr) && pr.length === DEFAULT_PRIO.length && pr.every(function (f) { return DEFAULT_PRIO.indexOf(f) >= 0; })) { prio = pr; }
        } catch (e) { rows = []; }
        // v2.12: le scritture fatte prima del controllo non erano verificate: si rifanno
        var qwFix = false; try { qwFix = GM_getValue('sra_quip_qwfix', 0) === 2; } catch (e) { qwFix = true; }
        if (!qwFix) { rows.forEach(function (r) { r.qw = null; r.qskip = ''; }); try { GM_setValue('sra_quip_qwfix', 2); } catch (e) { /* niente */ } }
        try { binSearchOn = GM_getValue('sra_bin_search', true) === true; } catch (e) { binSearchOn = false; }
        try { puliziaOn = GM_getValue('sra_pulizia', false) === true; } catch (e) { puliziaOn = false; }
        rows.forEach(function (r) {
            r.state = 'wait'; r.err = ''; r.blocked = false; r.claims = []; r.cands = []; r.ambiguous = false; r.modFound = !!r.modFound; r.lpns = r.lpns || [];
            r.bins = r.bins || []; r.pianos = r.pianos || []; r.done = r.done || 0;
            if (r.id >= nextId) { nextId = r.id + 1; }
        });
    }
    function save() {
        try {
            GM_setValue('sra_rows', JSON.stringify(rows.map(function (r) {
                return { id: r.id, cpt: r.cpt, chute: r.chute, fnsku: r.fnsku, title: r.title, qtn: r.qtn, qty: r.qty,
                    ora: r.ora, note: r.note, bin: r.bin, mod: r.mod, done: r.done, bins: r.bins, pianos: r.pianos,
                    status: r.status || '', login: r.login || '', forced: !!r.forced, swap: r.swap || null, swapClearedLogin: !!r.swapClearedLogin, modFound: !!r.modFound, lpns: r.lpns || [], q: r.q || null, qw: r.qw || null, qskip: r.qskip || '', tfc: !!r.tfc, tfr: !!r.tfr, tman: !!r.tman, preOwner: r.preOwner || '', notInInv: !!r.notInInv, binTried: false, foundVia: r.foundVia || '', preBins: r.preBins || [], invShort: r.invShort || null, optTried: !!r.optTried, optimized: !!r.optimized, onlyCust: !!r.onlyCust, invLpn: r.invLpn || '' };
            })));
            var nowT = Date.now();
            rows.forEach(function (r) { if (r.q && (r.done > 0 || r.bins.length)) { var wk = r.q.thread + '|' + r.q.sheet + '|' + r.q.rid; if (!qworked[wk]) { qworked[wk] = nowT; } } });
            Object.keys(qworked).forEach(function (k) { if (nowT - qworked[k] > 2 * 3600000) { delete qworked[k]; } });
            GM_setValue('sra_qworked', JSON.stringify(qworked));
            var tk = Object.keys(titleCodes);
            if (tk.length > 1500) { tk.slice(0, tk.length - 1500).forEach(function (k) { delete titleCodes[k]; }); }
            GM_setValue('sra_tcodes', JSON.stringify(titleCodes));
        } catch (e) { /* niente */ }
    }

    // ------------------------------------------------------------ cart in base al turno
    function cartAuto() {
        var d = new Date(), m = d.getHours() * 60 + d.getMinutes();
        if (m >= 390 && m <= 870) { return CARTS.Early; }     // 6:30 - 14:30
        if (m >= 871 && m <= 1350) { return CARTS.Late; }     // 14:31 - 22:30
        return CARTS.Night;                                   // 22:31 - 6:29
    }
    function shiftNow() {
        var d = new Date(), m = d.getHours() * 60 + d.getMinutes();
        if (m >= 390 && m <= 870) { return 'EARLY'; }
        if (m >= 871 && m <= 1350) { return 'LATE'; }
        return 'NIGHT';
    }
    function currentCart() { return cartMode === 'auto' ? cartAuto() : CARTS[cartMode]; }

    // ------------------------------------------------------------ match righe <-> lista POPS
    // le descrizioni possono arrivare con & codificato (&amp;, &ugrave;, &#39;...): si decodificano sempre,
    // e un codice tagliato a meta' dai puntini (es. "Pi&ugr...") si toglie
    var decEl = document.createElement('textarea');
    function decodeEnt(s) {
        s = String(s || '');
        if (s.indexOf('&') < 0) { return s; }
        s = s.replace(/&[a-z0-9#]*$/i, '');
        for (var i = 0; i < 2 && /&[a-z0-9#]+;/i.test(s); i++) { decEl.innerHTML = s; s = decEl.value; }   // anche &amp;amp;
        return s;
    }
    function normTitle(s) {
        var t = String(s || '').replace(/[\u200b\u200c\u200d\ufeff\u00a0]/g, ' ').replace(/\s*(\u2026|\.{2,})\s*$/, '');   // via i caratteri invisibili del Quip, poi taglio l'ellissi finale
        t = decodeEnt(t).replace(/[\u200b\u200c\u200d\ufeff\u00a0]/g, ' ').replace(/\s*(\u2026|\.{2,})\s*$/, '');
        try { t = t.normalize('NFC'); } catch (e) { /* niente */ }
        return t.replace(/\s+/g, ' ').trim().toLowerCase();
    }
    // per il confronto Quip <-> POPS: solo lettere e numeri (& ' - , spazi ecc. non contano)
    function looseTitle(s) {
        var t = normTitle(s), l = t;
        try { l = t.replace(/[^\p{L}\p{N}]+/gu, ''); } catch (e) { l = t.replace(/[\s&;:,.'"`\-_/\\()+]+/g, ''); }
        return l || t;
    }
    // un bin ha la forma P-<numero>-<codice>; qualsiasi altro container (cart tsXFP..., ecc.) va ignorato
    function isBin(x) { return /^P-\d+-[A-Z0-9]+$/i.test(String(x || '').trim()); }
    // codice "normale": ASIN (B0...), ZZ..., X00... o ISBN; qualsiasi altro codice dell'articolo e' considerato un LPN
    function isStdCode(c) {
        c = String(c || '').trim().toUpperCase();
        return /^B0[A-Z0-9]{8}$/.test(c) || /^ZZ[A-Z0-9]{8}$/.test(c) || /^X00[A-Z0-9]{7}$/.test(c) || /^[0-9]{9}[0-9X]$/.test(c);
    }
    function isLpnCode(c) { return !!String(c || '').trim() && !isStdCode(c); }
    // ordine in cui provare i codici allo step "scansiona articolo" del send runner.
    // Articolo gestito a LPN (POPS fornisce un subItemIdentifier "LPN..."): POPS accetta solo l'LPN,
    // quindi lo provo per PRIMO (niente errore al primo tentativo). Articolo normale: codici standard prima, LPN come fallback.
    function orderItemCodes(row, item) {
        var noteLpn = /LPN[A-Z0-9]{6,}/i.exec((row && row.note) || '');
        var firstCodes = [row && row.fnsku, item && item.asin, item && item.subItemIdentifier, noteLpn ? noteLpn[0] : '']
            .map(function (x) { return String(x || '').trim(); }).filter(Boolean);
        var std = firstCodes.filter(isStdCode), lpn = firstCodes.filter(isLpnCode);
        var lpnItem = /^LPN/i.test(String((item && item.subItemIdentifier) || '').trim());
        return lpnItem ? lpn.concat(std) : std.concat(lpn);
    }
    // Note mostrata in tabella: la Note vera piu' container strano e avviso di check-in (l'avviso non viene mai copiato nel Quip)
    function noteView(r) {
        var n = noteText(r);
        if (r.otherCont && r.otherCont.length) { n = (n ? n + ' | ' : '') + 'container: ' + r.otherCont.join(', '); }
        return r.waitCheckin ? (n ? n + ' | ' : '') + 'in attesa di check-in' : n;
    }
    function noteTd(r) {
        var base = noteView(r);
        // segnalazioni dalla ricerca su FC Research (solo nella Dashboard, finche' la riga non e' completata):
        //  - LPN del bin trovato -> Note con "LPN: ..." (giallo se Customer Shipment, marrone se UNOWNED)
        //  - solo Customer Shipment senza LPN -> "CS" giallo
        var active = r.done < r.qty;
        var lpnTxt = (active && r.invLpn) ? ('LPN: ' + String(r.invLpn)) : '';
        var cs = active && !!r.onlyCust;
        if (r.notInInv) { var t0 = base ? base + ' | Not in inv.' : 'Not in inv.'; if (lpnTxt) { t0 += ' | ' + lpnTxt; } else if (cs) { t0 += ' | CS'; } return h('td', { class: 'notinvcell', text: t0 }); }
        if (r.invShort && r.invShort.need > r.invShort.found) {
            var msg = 'Solo ' + r.invShort.found + ' in inventario (servono ' + r.invShort.need + ')';
            var t1 = base ? base + ' | ' + msg : msg; if (lpnTxt) { t1 += ' | ' + lpnTxt; } else if (cs) { t1 += ' | CS'; }
            return h('td', { class: 'notinvcell', text: t1 });   // rosso: la carenza pezzi e' piu' urgente, ma segnalo anche LPN/CS
        }
        if (lpnTxt) {
            var cls = (r.preOwner === 'cust') ? 'cscell' : 'lpncell';   // Customer -> giallo, UNOWNED -> marrone
            return h('td', { class: cls, text: base ? base + ' | ' + lpnTxt : lpnTxt });
        }
        if (cs) { return h('td', { class: 'cscell', text: base ? base + ' | CS' : 'CS' }); }
        return h('td', { text: base });
    }
    // FNSku: in alto il codice di PS / quello incollato, e sotto (evidenziato) il codice con cui ho trovato il bin in inventario
    function fnskuTd(r) {
        if (!r.foundVia) { return h('td', { class: 'mono', text: r.fnsku }); }
        return h('td', { class: 'mono' }, [document.createTextNode(r.fnsku || ''),
            h('span', { class: 'foundvia fvalt', text: r.foundVia, title: 'Bin trovato in inventario con questo codice' })]);
    }
    function noteText(r) {
        var base = r.note || '';
        var l = (r.lpns || []).filter(function (x) { return x && base.toUpperCase().indexOf(String(x).toUpperCase()) < 0; });
        return base + (l.length ? ((base ? ' ' : '') + 'LPN: ' + l.join(', ')) : '');
    }
    function rowMatchesAny(r, it) {
        var a = normTitle(r.title), b = normTitle(it.title);
        if (!a) {
            var tc0 = titleCodes[b];
            if (tc0 && r.fnsku) { return codeOk(tc0, r.fnsku); }   // codici gia' noti: vale il codice
            return !!r.bin && it.location.toUpperCase() === r.bin.toUpperCase();
        }
        if (b) {
            if (b.indexOf(a) === 0 || a.indexOf(b) === 0) { return true; }
            var la = looseTitle(r.title), lb = looseTitle(it.title);
            if (!!la && !!lb && (lb.indexOf(la) === 0 || la.indexOf(lb) === 0)) { return true; }
        }
        // rete di sicurezza: titolo diverso/abbreviato ma codice noto dell'articolo uguale -> vale il codice
        var tc = titleCodes[b];
        return !!(tc && r.fnsku && codeOk(tc, r.fnsku));
    }
    function rowMatches(r, it) {
        return rowMatchesAny(r, it) && isBin(it.location) && !held[it.uuid];
    }
    function candidatesFor(r) {
        var c = lastList.filter(function (it) { return rowMatches(r, it); });
        var bin = (r.bin || '').toUpperCase();
        var same = c.filter(function (it) { return it.location.toUpperCase() === bin; });
        var other = c.filter(function (it) { return it.location.toUpperCase() !== bin; });
        return same.concat(other);
    }
    function computeClaims() { computeClaims0(); markCheckin(); soundCheck(); }
    // riga con ok / okx2 / okx3... nel Quip: l'utente l'ha confermata completata -> non si cerca, non si lavora, niente check-in
    function isQok(r) { return !!(r && r.q && /^ok(x\d*)?$/i.test(String(r.q.qst || '').trim())); }
    // il send runner dell'articolo c'e' ma e' ancora nel cart (es. tsXFPEarly): il PS deve fare il check-in
    function markCheckin() {
        rows.forEach(function (r) {
            // articolo in un container che inizia con tsX e non e' un cart Early/Late/Night: lo mostro in Note
            var oc = [];
            if (!isQok(r) && r.done < r.qty && !r.claims.length) {
                lastList.forEach(function (it) {
                    var loc = String(it.location || '').trim();
                    if (loc && rowMatchesAny(r, it) && /^tsX/i.test(loc) && !isBin(loc) && !/^tsXFP(Early|Late|Night)$/i.test(loc) && oc.indexOf(loc) < 0) { oc.push(loc); }
                });
            }
            r.otherCont = oc;
            r.waitCheckin = !isQok(r) && r.done < r.qty && !r.claims.length && (groupStarted(r) || lastList.some(function (it) {
                return rowMatchesAny(r, it) && /^tsXFP(Early|Late|Night)$/i.test(String(it.location || "").trim());
            }));
        });
    }
    // ------------------------------------------------------------ FC Research: descrizione delle righe che non ce l'hanno
    // Pagina prodotto di FC Research (come Ovrst): .../MXP6/results/product?s=CODICE -> riga "Titolo" (o "Title").
    // Il titolo trovato si ricorda (fino a 1000 codici); se FC Research non risponde resta il metodo con POPS.
    var FCR_PRODUCT = FCR + '/MXP6/results/product?s=';
    var fcrCache = {};   // CODICE -> { t: titolo ('' = non trovato), at: quando }
    try { fcrCache = JSON.parse(GM_getValue('sra_fcr_titles', '{}')) || {}; } catch (e) { fcrCache = {}; }
    var fcrBusy = false, fcrFail = {};
    function fcrSave() {
        var ks = Object.keys(fcrCache);
        if (ks.length > 1000) {
            ks.sort(function (a, b) { return (fcrCache[a].at || 0) - (fcrCache[b].at || 0); });
            ks.slice(0, ks.length - 1000).forEach(function (k) { delete fcrCache[k]; });
        }
        try { GM_setValue('sra_fcr_titles', JSON.stringify(fcrCache)); } catch (e) { /* niente */ }
    }
    function fcrGetTitle(code) {
        return new Promise(function (resolve) {
            var tries = 0;
            (function go() {
                tries++;
                GM_xmlhttpRequest({
                    method: 'GET', url: FCR_PRODUCT + encodeURIComponent(code), timeout: 20000,
                    onload: function (r) {
                        if (r.status !== 200) { if (tries < 2) { setTimeout(go, 800); } else { resolve({ ok: false, err: 'HTTP ' + r.status }); } return; }
                        try {
                            var doc = new DOMParser().parseFromString(r.responseText || '', 'text/html');
                            var ths = Array.prototype.slice.call(doc.querySelectorAll('table th'));
                            var th = ths.filter(function (x) { return /^(titolo|title|titel|titre|t[ií]tulo|tytu[lł]|n[aá]zev|n[aá]zov|teitl)$/i.test(String(x.textContent || '').replace(/\s+/g, ' ').trim()); })[0];
                            var td = th ? (th.nextElementSibling || (th.parentNode && th.parentNode.querySelector('td'))) : null;
                            var t = td ? String(td.textContent || '').replace(/\s+/g, ' ').trim() : '';
                            resolve({ ok: true, title: t });
                        } catch (e) { resolve({ ok: false, err: e.message }); }
                    },
                    onerror: function () { if (tries < 2) { setTimeout(go, 800); } else { resolve({ ok: false, err: 'rete' }); } },
                    ontimeout: function () { resolve({ ok: false, err: 'timeout' }); }
                });
            })();
        });
    }
    // applica i titoli gia' trovati (senza richieste)
    // v2.95: altri codici dell'articolo (ASIN, FcSku) dalla pagina prodotto, per cercare il bin anche con quelli
    function fcrAltCodes(code) {
        return new Promise(function (resolve0) {
            var fin = false, wd = setTimeout(function () { resolve([]); }, 25000);   // v4.25: se la richiesta resta appesa (nessuna risposta, nessun timeout) non blocco la ricerca bin
            function resolve(v) { if (fin) { return; } fin = true; clearTimeout(wd); resolve0(v); }
            GM_xmlhttpRequest({
                method: 'GET', url: FCR_PRODUCT + encodeURIComponent(code), timeout: 20000,
                onload: function (r) {
                    var out = [];
                    try {
                        if (r.status === 200) {
                            var doc = new DOMParser().parseFromString(r.responseText || '', 'text/html');
                            Array.prototype.slice.call(doc.querySelectorAll('table th')).forEach(function (th) {
                                var lab = String(th.textContent || '').replace(/\s+/g, ' ').trim();
                                if (/^(asin|fcsku|fnsku)$/i.test(lab)) {
                                    var td = th.nextElementSibling || (th.parentNode && th.parentNode.querySelector('td'));
                                    var v = td ? String(td.textContent || '').replace(/\s+/g, ' ').trim().toUpperCase() : '';
                                    if (/^[A-Z0-9]{8,16}$/.test(v) && out.indexOf(v) < 0) { out.push(v); }
                                }
                            });
                        }
                    } catch (e) { /* niente */ }
                    resolve(out);
                },
                onerror: function () { resolve([]); },
                ontimeout: function () { resolve([]); }
            });
        });
    }
    function fcrApply() {
        var n = 0;
        rows.forEach(function (r) {
            if (r.title || !r.fnsku || r.done >= r.qty) { return; }
            var c = fcrCache[String(r.fnsku).toUpperCase()];
            if (c && c.t) { r.title = c.t; r.tfr = true; n++; }
        });
        return n;
    }
    // cerca su FC Research i titoli che mancano (uno alla volta, in background)
    async function fcrKick() {
        if (fcrBusy) { return; }
        fcrBusy = true;
        try {
            for (var guard = 0; guard < 30; guard++) {
                var r = rows.filter(function (x) {
                    var k = String(x.fnsku || '').toUpperCase();
                    var c = fcrCache[k];   // 'non trovato' si riprova dopo 6 ore
                    return !x.title && k && x.done < x.qty && (!c || (!c.t && Date.now() - (c.at || 0) > 21600000)) && (fcrFail[k] || 0) < 2;
                })[0];
                if (!r) { break; }
                var code = String(r.fnsku).toUpperCase();
                var res = await fcrGetTitle(code);
                if (!res.ok) {
                    fcrFail[code] = (fcrFail[code] || 0) + 1;
                    if (fcrFail[code] === 1) { addLog('FC Research: ' + code + ' non letto (' + res.err + ')'); }
                    continue;
                }
                fcrCache[code] = { t: res.title || '', at: Date.now() };
                fcrSave();
                if (res.title) {
                    var n = fcrApply();
                    addLog('FC Research: descrizione trovata per ' + code);
                    if (n) { save(); computeClaims(); renderTable(); }
                }
            }
        } finally { fcrBusy = false; }
    }

    // ---- v2.90: bin mancante da FC Research (inventario) ----
    var FCR_INV = FCR + '/MXP6/results/inventory?s=';
    var binBusy = false, binBusyAt = 0, binWaitLog = 0;
    var optBusy = false;   // "Ottimizza bin" in corso
    var optEverRun = false;   // true dopo la prima ricerca di "Ottimizza bin" (serve per il colore verde)
    var optPausedAuto = false;   // true se Ottimizza ha messo in pausa l'Auto e deve riprenderlo a fine ricerca (Stop lo annulla)
    function invClean(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
    function fcrInv(code) {
        return new Promise(function (resolve0) {
            var fin = false, wd = setTimeout(function () { resolve({ ok: false, err: 'timeout' }); }, 50000);   // v4.25: se la richiesta resta appesa (nessuna risposta, nessun timeout) non blocco la ricerca bin
            function resolve(v) { if (fin) { return; } fin = true; clearTimeout(wd); resolve0(v); }
            var tries = 0;
            (function go() {
                tries++;
                GM_xmlhttpRequest({
                    method: 'GET', url: FCR_INV + encodeURIComponent(code), timeout: 20000,
                    onload: function (r) {
                        fcrInvDbg = { code: code, http: r.status, url: String(r.finalUrl || '').slice(0, 90), len: String(r.responseText || '').length }; fcrInvRaw = String(r.responseText || '');
                        if (r.status !== 200) { if (tries < 2) { setTimeout(go, 800); } else { resolve({ ok: false, err: 'HTTP ' + r.status }); } return; }
                        try {
                            var doc = new DOMParser().parseFromString(r.responseText || '', 'text/html');
                            var table = doc.querySelector('table#table-inventory');
                            fcrInvDbg.title = String(doc.title || '').slice(0, 60); fcrInvDbg.table = !!table; fcrInvDbg.tables = doc.querySelectorAll('table').length;
                            fcrInvDbg.ids = Array.prototype.map.call(doc.querySelectorAll('table[id]'), function (x) { return x.id; }).join(',').slice(0, 80);
                            if (!table) { resolve({ ok: true, bins: [] }); return; }
                            var hs = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) { return invClean(th.textContent); });
                            function col(re, fb) { var i = hs.findIndex(function (h) { return re.test(h); }); return i >= 0 ? i : fb; }
                            var iC = col(/^(container|contenitore)/i, 0), iQ = col(/^(quantit|qty|quantity|units?)/i, 5), iD = col(/^dispos/i, 6), iO = col(/^(owner|propriet|cliente)/i, 7);
                            var iL = col(/^(lpn|licen|targa)/i, 4);
                            var trs = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
                            if (!trs.length) { trs = Array.prototype.slice.call(table.querySelectorAll('tr')).filter(function (tr) { return tr.querySelector('td'); }); }
                            fcrInvDbg.hs = hs.join(' | ').slice(0, 200); fcrInvDbg.n = trs.length; fcrInvDbg.idx = [iC, iQ, iD, iO, iL].join(',');
                            fcrInvDbg.first = trs[0] ? Array.prototype.map.call(trs[0].querySelectorAll('td'), function (td) { return invClean(td.textContent).slice(0, 25); }).join(' | ').slice(0, 220) : '';
                            var out = [], skip = [];   // righe scartate: perche' (per il log)
                            trs.forEach(function (tr) {
                                var c = Array.prototype.map.call(tr.querySelectorAll('td'), function (td) { return invClean(td.textContent); });
                                if (!c.length) { return; }
                                var cont = c[iC] || '', disp = String(c[iD] || '').toUpperCase(), own = String(c[iO] || '').toUpperCase();
                                var qty = parseInt(String(c[iQ] || '1').replace(/[^\d]/g, ''), 10) || 1;   // pezzi in quel bin
                                var lpn = String(c[iL] || '').trim();                                      // LPN del pezzo (se presente)
                                if (!/^P-/i.test(cont)) { skip.push(cont + ' (non P-)'); return; }           // solo bin veri P-
                                if (disp !== 'SELLABLE') { skip.push(cont + ' ' + disp); return; }           // solo SELLABLE
                                if (own !== 'UNOWNED' && own !== 'CUSTOMER_SHIPMENT') { skip.push(cont + ' ' + own); return; }
                                out.push({ bin: cont.toUpperCase(), owner: own === 'UNOWNED' ? 'unow' : 'cust', qty: qty, lpn: lpn });
                            });
                            // bin unici PER OWNER, sommando le quantita' e raccogliendo gli LPN.
                            // v4.23: prima un bin con pezzi sia UNOWNED sia CUSTOMER_SHIPMENT prendeva l'owner della prima riga
                            // e sommava tutti i pezzi: i pezzi UNOWNED potevano finire come Customer Shipment (e viceversa).
                            var seen = {}, uniq = [];
                            out.forEach(function (b) {
                                var key = b.bin + '|' + b.owner;
                                if (!seen[key]) { seen[key] = { bin: b.bin, owner: b.owner, qty: 0, lpns: [] }; uniq.push(seen[key]); }
                                seen[key].qty += b.qty;
                                if (b.lpn && seen[key].lpns.indexOf(b.lpn) < 0) { seen[key].lpns.push(b.lpn); }
                            });
                            fcrInvDbg.rows = out.length; fcrInvDbg.bins = uniq.length;
                            resolve({ ok: true, bins: uniq, skip: skip, nrows: trs.length });
                        } catch (e) { resolve({ ok: false, err: e.message }); }
                    },
                    onerror: function () { fcrInvDbg = { code: code, err: 'rete (onerror)' }; if (tries < 2) { setTimeout(go, 800); } else { resolve({ ok: false, err: 'rete' }); } },
                    ontimeout: function () { fcrInvDbg = { code: code, err: 'timeout' }; resolve({ ok: false, err: 'timeout' }); }
                });
            })();
        });
    }
    async function pickBestBin(bins) {
        if (bins.length === 1) { return bins[0]; }
        await ensureFloors(bins.map(function (b) { return b.bin; }), 8000);
        return bins.slice().sort(function (a, b) {
            return prioRank(floorCache[a.bin] === undefined ? 99 : floorCache[a.bin]) - prioRank(floorCache[b.bin] === undefined ? 99 : floorCache[b.bin]);
        })[0];
    }
    function sumQ(list) { var s = 0; list.forEach(function (b) { s += (b.qty || 1); }); return s; }
    function needsBin(x) { return x.fnsku && !x.bin && !x.notInInv && (!x.binTried || Date.now() - (x.binTriedAt || 0) > 120000) && x.done < x.qty && !(x.bins && x.bins.length) && !isQok(x) && !(x.preBins && x.preBins.length); }
    // Diagnosi (Impostazioni): scrive nel log lo stato della ricerca bin e cosa risponde FC Research per un articolo
    var fcrInvDbg = null, fcrInvRaw = '';
    async function binDiag() {
        var lines = [];
        function D(m) { addLog('DIAG ' + m); lines.push(m); }
        D('v' + SR_VERSION + ' ' + BUILDING + ' cerca=' + binSearchOn + ' binBusy=' + binBusy + (binBusy ? ' (da ' + Math.round((Date.now() - binBusyAt) / 1000) + 's)' : '') + ' running=' + running + ' mode=' + (mode || '-') + ' optBusy=' + optBusy);
        var nb = rows.filter(function (r) { return r.fnsku && !r.bin && r.done < r.qty; });
        D('righe senza bin: ' + nb.length + ' | pronte per la ricerca: ' + rows.filter(needsBin).length);
        nb.slice(0, 4).forEach(function (r) {
            var w = ['notInInv', 'binTried', 'binSearching'].filter(function (k) { return r[k]; });
            if (isQok(r)) { w.push('ok'); } if ((r.preBins || []).length) { w.push('preBins'); } if ((r.bins || []).length) { w.push('bins'); }
            D(r.fnsku + ' qty=' + r.qty + ' done=' + r.done + ' ' + (w.join(',') || 'libera'));
        });
        var code = window.prompt('FNSku da provare su FC Research', nb[0] ? nb[0].fnsku : '');
        if (!code) { return; }
        code = String(code).trim().toUpperCase();
        D('leggo FC Research per ' + code + ' (' + FCR_INV + code + ')');
        fcrInvDbg = null; fcrInvRaw = '';
        var res = await fcrInv(code);
        D('risultato: ' + (res.ok ? 'ok, bin ' + res.bins.map(function (b) { return b.bin + ' ' + b.owner + ' x' + b.qty; }).join(', ') : 'ERRORE ' + res.err));
        if (res.skip && res.skip.length) { D('scartate ' + res.skip.length + ': ' + res.skip.slice(0, 10).join(', ')); }
        var g = fcrInvDbg || {};
        D('http=' + g.http + ' lung=' + g.len + ' url=' + (g.url || '-') + (g.err ? ' err=' + g.err : ''));
        D('pagina="' + (g.title || '') + '" tabelle=' + g.tables + ' id=' + (g.ids || '-') + ' table-inventory=' + g.table);
        if (g.table) {
            D('colonne: ' + g.hs);
            D('righe=' + g.n + ' indici C,Q,D,O,L=' + g.idx + ' utili=' + g.rows + ' bin=' + g.bins);
            D('prima riga: ' + g.first);
        }
        // file da scaricare: righe DIAG + pagina di FC Research cosi' come l'ha ricevuta lo script
        var txt = 'SRA diagnosi ricerca bin - ' + new Date().toString() + '\n\n' + lines.join('\n') + '\n\n===== PAGINA RICEVUTA DA FC RESEARCH (' + code + ') =====\n' + (fcrInvRaw || '(niente)');
        var blob = new Blob([txt], { type: 'text/plain' }), a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = 'sra_diagnosi_' + code + '_' + new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19) + '.txt';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
        D('file scaricato: ' + a.download);
    }
    async function binKick(force) {   // force: da Ottimizza bin, cerca anche se "Cerca il bin mancante" e' spento
        if (binBusy && Date.now() - binBusyAt > 180000) { binBusy = false; addLog('Inventario FC Research: ricerca bloccata da 3 minuti, riparto'); }   // v4.25: mai bloccata per sempre
        if ((binBusy || running) && (binSearchOn || force) && rows.some(needsBin) && Date.now() - binWaitLog > 60000) {   // diagnostica: perche' non cerca
            binWaitLog = Date.now();
            addLog('Inventario: ricerca bin in attesa (' + (binBusy ? 'ricerca precedente ancora in corso' : ('operazione in corso: ' + mode)) + ')');
        }
        if ((!binSearchOn && !force) || binBusy || running) { return; }
        binBusy = true; binBusyAt = Date.now();
        try {
            for (var guard = 0; guard < 20; guard++) {
                if (!binSearchOn && !force) { break; }
                var r = rows.filter(needsBin)[0];
                if (!r) { break; }
                var startCode = String(r.fnsku).toUpperCase();
                // GRUPPO: tutte le righe uguali (stesso fnsku) che cercano un bin -> domanda totale da coprire
                var group = rows.filter(function (x) { return needsBin(x) && String(x.fnsku).toUpperCase() === startCode; });
                group.forEach(function (x) { x.binTried = true; x.binTriedAt = Date.now(); x.binSearching = true; });   // se resta senza bin e senza esito, si riprova dopo 2 minuti
                renderTable();
                var demand = 0; group.forEach(function (x) { demand += Math.max(0, x.qty - x.done); });

                addLog('Inventario: cerco il bin di ' + startCode + ' su FC Research');
                var res = await fcrInv(startCode);
                if (!res.ok) { group.forEach(function (x) { x.binTried = false; x.binSearching = false; }); renderTable(); addLog('Inventario FC Research: ' + startCode + ' non letto (' + res.err + ')'); break; }

                // candidati per coprire la domanda: UNOWNED prima (ZZ, poi altri ASIN se non bastano), poi CUSTOMER_SHIPMENT (ZZ, o altri ASIN se lo ZZ non c'e')
                var unow = res.bins.filter(function (b) { return b.owner === 'unow'; }).map(function (b) { return { bin: b.bin, owner: 'unow', qty: b.qty, via: '', lpns: b.lpns || [] }; });
                var cust = res.bins.filter(function (b) { return b.owner === 'cust'; }).map(function (b) { return { bin: b.bin, owner: 'cust', qty: b.qty, via: '', lpns: b.lpns || [] }; });
                var zzInInv = res.bins.length > 0;
                if (sumQ(unow) < demand) {
                    var alt = await fcrAltCodes(startCode), tried = [startCode];
                    for (var ai = 0; ai < alt.length; ai++) {
                        if (tried.indexOf(alt[ai]) >= 0) { continue; }
                        tried.push(alt[ai]);
                        var r2 = await fcrInv(alt[ai]);
                        if (!r2.ok) { continue; }
                        r2.bins.filter(function (b) { return b.owner === 'unow'; }).forEach(function (b) { unow.push({ bin: b.bin, owner: 'unow', qty: b.qty, via: alt[ai], lpns: b.lpns || [] }); });
                        if (!zzInInv) { r2.bins.filter(function (b) { return b.owner === 'cust'; }).forEach(function (b) { cust.push({ bin: b.bin, owner: 'cust', qty: b.qty, via: alt[ai], lpns: b.lpns || [] }); }); }
                        if (sumQ(unow) >= demand) { break; }
                    }
                }
                await ensureFloors(unow.concat(cust).map(function (b) { return b.bin; }), 8000);
                function byFloor(a, b) { return (prioRank(floorCache[a.bin] === undefined ? 99 : floorCache[a.bin]) - prioRank(floorCache[b.bin] === undefined ? 99 : floorCache[b.bin])) || ((b.qty || 1) - (a.qty || 1)); }   // v4.23: stesso piano -> prima il bin con piu' pezzi
                unow.sort(byFloor); cust.sort(byFloor);
                // pezzi gia' prenotati da righe dello stesso articolo assegnate in un giro precedente e non ancora prelevate:
                // vanno sottratti, cosi' una riga aggiunta dopo non riceve lo stesso bin se il pezzo e' uno solo.
                var reserved = {};
                rows.forEach(function (x) {
                    if (String(x.fnsku).toUpperCase() !== startCode) { return; }
                    if (group.indexOf(x) >= 0) { return; }                // la riga e' nel gruppo che sto allocando ora
                    if (x.done >= x.qty || (x.bins && x.bins.length)) { return; }   // gia' fatta o gia' send-run
                    (x.preBins || []).forEach(function (pb) { var rk = pb.bin + '|' + (pb.owner || 'unow'); reserved[rk] = (reserved[rk] || 0) + (pb.n || 1); });
                });
                var anyInInv = (unow.length + cust.length) > 0;   // l'articolo e' in inventario (anche se tutto prenotato)
                var onlyCust = (unow.length === 0 && cust.length > 0);   // solo Customer Shipment: nessun UNOWNED disponibile
                var binLpn = {};   // bin -> LPN trovati in inventario
                unow.concat(cust).forEach(function (b) { if (b.lpns && b.lpns.length) { binLpn[b.bin] = (binLpn[b.bin] || []).concat(b.lpns.filter(function (x) { return (binLpn[b.bin] || []).indexOf(x) < 0; })); } });
                var pool = unow.concat(cust).map(function (b) { return { bin: b.bin, owner: b.owner, via: b.via, left: Math.max(0, b.qty - (reserved[b.bin + '|' + b.owner] || 0)) }; });

                // alloca ai membri del gruppo, senza mai riusare un bin oltre i pezzi che ha
                for (var gi = 0; gi < group.length; gi++) {
                    var row = group[gi];
                    var need0 = Math.max(0, row.qty - row.done), need = need0;
                    var pbins = [], pvia = '';
                    for (var pk = 0; pk < pool.length && need > 0; pk++) {
                        if (pool[pk].left <= 0) { continue; }
                        var take = Math.min(pool[pk].left, need);
                        pool[pk].left -= take; need -= take;
                        var ex = pbins.filter(function (x) { return x.bin === pool[pk].bin && x.owner === pool[pk].owner; })[0];
                        if (ex) { ex.n += take; } else { pbins.push({ bin: pool[pk].bin, owner: pool[pk].owner, n: take }); }
                        if (pool[pk].via && !pvia) { pvia = pool[pk].via; }
                    }
                    row.binSearching = false;
                    if (pbins.length) {
                        row.preBins = pbins;
                        row.bin = pbins[0].bin; row.preOwner = pbins[0].owner; row.notInInv = false; row.foundVia = pvia || '';
                        row.onlyCust = onlyCust;   // CS in Note se l'articolo e' solo Customer Shipment
                        row.invLpn = (binLpn[pbins[0].bin] || []).join(', ');   // LPN del bin scelto (se presente in inventario)
                        row.invShort = (need > 0) ? { found: need0 - need, need: need0 } : null;   // coperta solo in parte (es. 2 su 3)
                        (function (rr) { lookupFloor(rr.bin).then(function (f) { if (f !== null) { rr.mod = pianoFromFloor(f, 'A'); rr.modFound = true; save(); renderTable(); } }); })(row);
                        addLog('Inventario: ' + pbins.map(function (b) { return b.bin; }).join(', ') + ' per ' + (row.title || row.fnsku) + (pvia ? ' (via ' + pvia + ')' : '') + (need > 0 ? ' [solo ' + (need0 - need) + '/' + need0 + ' in inventario]' : ''));
                    } else {
                        // nessun pezzo per questa riga: o l'articolo non c'e' (0 bin), o i pezzi non bastano per tutte le righe -> Not in inv.
                        row.notInInv = true; row.preBins = []; row.foundVia = ''; row.invShort = null; row.onlyCust = onlyCust; row.invLpn = '';
                        addLog('Inventario: ' + startCode + (anyInInv ? ' pezzi insufficienti: riga marcata Not in inv.' : ' non in inventario (nessun bin P-)') + (!anyInInv && res.skip && res.skip.length ? ' \u2014 ' + res.skip.length + ' righe in FC Research scartate: ' + res.skip.slice(0, 6).join(', ') : ''));
                    }
                }
                save(); computeClaims(); renderTable();
            }
        } catch (e) { addLog('Inventario: errore nella ricerca bin (' + ((e && e.message) || e) + ')'); }   // prima un errore qui non lasciava traccia
        finally { binBusy = false; rows.forEach(function (x) { x.binSearching = false; }); renderTable(); }
    }

    // "Ottimizza bin": a comando, sostituisce i bin messi da PS con un bin UNOWNED di piano migliore (in gerarchia),
    // quando disponibile. Non tocca: send runner che fara' SRA (claims), righe fatte, con login, con "Bin di default",
    // o gia' sul piano piu' alto. Scambia solo se la quantita' e' coperta tutta su piano migliore (anche su piu' bin).
    function optTargets() {
        return rows.filter(function (r) {
            return r.bin && r.done < r.qty && !isQok(r) && !(r.claims && r.claims.length) && !r.login && !r.forced && !r.optTried;
        });
    }
    async function optimizeBins() {
        if (optBusy) { return; }
        optPausedAuto = false;
        // righe senza bin (es. incollato solo l'FNSku): prima cerco il bin su FC Research, anche se la ricerca automatica e' spenta
        var noBin = rows.filter(function (r) { return r.fnsku && !r.bin && r.done < r.qty && !(r.bins && r.bins.length) && !isQok(r) && !(r.preBins && r.preBins.length); });
        if (noBin.length && !running) {
            if (binBusy) { setMsg('work', 'Ottimizza bin', 'Ricerca dei bin su FC Research gia\' in corso, aspetta'); return; }
            noBin.forEach(function (r) { r.binTried = false; r.notInInv = false; });
            setMsg('work', 'Ottimizza bin', noBin.length + ' righe senza bin: le cerco su FC Research');
            await binKick(true);
            var got = noBin.filter(function (r) { return r.bin; }).length;
            if (!optTargets().length) { setMsg(got ? 'ok' : 'bad', 'Ottimizza bin', 'Bin trovato per ' + got + ' righe su ' + noBin.length); return; }
        }
        if (!optTargets().length) { setMsg('idle', 'Ottimizza bin', running ? 'Niente da ottimizzare (Auto resta acceso)' : 'Nessuna riga da ottimizzare'); return; }
        if (running) {
            // se e' acceso l'Auto: lo metto in pausa (lasciando finire il send runner in corso), poi ottimizzo e lo riprendo.
            if (mode !== 'auto') { setMsg('idle', 'Ottimizza bin', 'Aspetta che finisca l\'operazione in corso'); return; }
            optPausedAuto = true;
            setMsg('work', 'Ottimizza bin', 'Metto in pausa Auto (finisco il send runner in corso)...');
            stopFlag = true;   // chiedo all'Auto di fermarsi dopo il send runner in corso (come il tasto Stop "dopo questo")
            var waited = 0;
            while (running && waited < 30000) { await qwSleep(200); waited += 200; }
            if (running) {   // non si e' fermato in tempo: annullo, non rischio di sovrapporre
                optPausedAuto = false; setMsg('bad', 'Ottimizza bin', 'Auto non si e\' fermato in tempo, riprova'); return;
            }
            clearTimeout(netRetryT); netRetryT = 0;   // niente riavvii automatici dell'Auto mentre ottimizzo
            if (!optPausedAuto) {   // l'utente ha premuto Stop durante la pausa: rispetto lo Stop, non ottimizzo e non riprendo
                setMsg('idle', 'Ottimizza bin', 'Fermato'); return;
            }
        }
        optBusy = true; updateOptBtn();   // feedback immediato: il pulsante mostra "Search..."
        try {
            var targets = optTargets();   // ricalcolo dopo la pausa: l'ultimo send runner puo' aver cambiato qualche riga
            if (!targets.length) { setMsg('idle', 'Ottimizza bin', 'Niente da ottimizzare'); return; }
            await ensureFloors(targets.map(function (r) { return r.bin; }), 8000);
            var reserved = {}, moved = 0, checked = 0;
            for (var i = 0; i < targets.length; i++) {
                var r = targets[i];
                if (r.done >= r.qty || isQok(r) || (r.claims && r.claims.length) || r.login || r.forced || !r.bin) { continue; }   // cambiata durante la pausa dell'Auto
                var curFloor = floorCache[String(r.bin).toUpperCase()];
                // v4.23: anche col piano ignoto o gia' in cima controllo l'inventario, perche' un bin Customer Shipment
                // si cambia sempre con un UNOWNED (lo so solo dopo aver letto FC Research)
                checked++;
                setMsg('work', 'Ottimizza bin...', (i + 1) + ' / ' + targets.length + '  |  ' + (r.title || r.fnsku));
                // inventario UNOWNED dell'articolo (+ codici alternativi, come fa l'inventario normale)
                var startCode = String(r.fnsku).toUpperCase(), unow = [], tried = [startCode], custSeen = false;
                var binLpn = {}, binOwner = {};   // bin -> LPN / owner trovati in inventario (per segnarli in Note)
                function soakBins(bb) {
                    bb.forEach(function (b) {
                        var k = b.bin.toUpperCase();
                        if (b.owner && binOwner[k] !== 'unow') { binOwner[k] = b.owner; }   // bin misto: vale UNOWNED
                        if (b.lpns && b.lpns.length) { binLpn[k] = (binLpn[k] || []).concat(b.lpns.filter(function (x) { return (binLpn[k] || []).indexOf(x) < 0; })); }
                    });
                }
                function lpnOf(bin) { return (binLpn[String(bin).toUpperCase()] || []).join(', '); }
                var res = await fcrInv(startCode);
                if (res.ok) { soakBins(res.bins); res.bins.filter(function (b) { return b.owner === 'unow'; }).forEach(function (b) { unow.push({ bin: b.bin, qty: b.qty, via: '' }); }); if (res.bins.some(function (b) { return b.owner === 'cust'; })) { custSeen = true; } }
                var alt = await fcrAltCodes(startCode);
                for (var ai = 0; ai < alt.length; ai++) {
                    if (tried.indexOf(alt[ai]) >= 0) { continue; }
                    tried.push(alt[ai]);
                    var r2 = await fcrInv(alt[ai]);
                    if (r2.ok) { soakBins(r2.bins); r2.bins.filter(function (b) { return b.owner === 'unow'; }).forEach(function (b) { unow.push({ bin: b.bin, qty: b.qty, via: alt[ai] }); }); if (r2.bins.some(function (b) { return b.owner === 'cust'; })) { custSeen = true; } }
                }
                r.optTried = true;   // riga gia' cercata: ai prossimi clic non la ricontrolla (le righe nuove non hanno questo flag)
                // nessun UNOWNED: se esistono solo bin Customer Shipment, segno CS in Note (resta il bin di PS). Se il bin di PS ha un LPN, lo segno.
                if (!unow.length) {
                    r.onlyCust = custSeen; r.invLpn = lpnOf(r.bin);
                    if (binOwner[String(r.bin).toUpperCase()]) { r.preOwner = binOwner[String(r.bin).toUpperCase()]; }
                    continue;
                }
                r.onlyCust = false;   // esistono UNOWNED: non e' "solo CS"
                await ensureFloors(unow.map(function (b) { return b.bin; }), 8000);
                // bin attuale Customer Shipment (e non anche UNOWNED): va bene qualsiasi UNOWNED, su qualsiasi piano.
                // Altrimenti solo UNOWNED su piano MIGLIORE del bin attuale. Ordinati per piano e, a parita', per pezzi.
                var wasCust = binOwner[String(r.bin).toUpperCase()] === 'cust';
                var better = unow.filter(function (b) {
                    if (b.bin.toUpperCase() === String(r.bin).toUpperCase()) { return false; }
                    if (wasCust) { return true; }
                    var f = floorCache[b.bin.toUpperCase()];
                    return curFloor !== undefined && f !== undefined && prioRank(f) < prioRank(curFloor);
                });
                function rk(b) { var f = floorCache[b.bin.toUpperCase()]; return f === undefined ? 999 : prioRank(f); }
                better.sort(function (a, b) { return (rk(a) - rk(b)) || ((b.qty || 1) - (a.qty || 1)); });
                if (!better.length) { r.invLpn = lpnOf(r.bin); if (binOwner[String(r.bin).toUpperCase()]) { r.preOwner = binOwner[String(r.bin).toUpperCase()]; } continue; }
                // alloca per coprire TUTTA la quantita', senza riusare un bin oltre il disponibile
                var need = Math.max(0, r.qty - r.done), pbins = [], pvia = '', local = [];
                for (var pk = 0; pk < better.length && need > 0; pk++) {
                    var key = better[pk].bin.toUpperCase();
                    var avail = Math.max(0, better[pk].qty - (reserved[key] || 0));
                    if (avail <= 0) { continue; }
                    var take = Math.min(avail, need);
                    reserved[key] = (reserved[key] || 0) + take; local.push({ key: key, n: take });
                    need -= take;
                    pbins.push({ bin: better[pk].bin, owner: 'unow', n: take });
                    if (better[pk].via && !pvia) { pvia = better[pk].via; }
                }
                if (need > 0 || !pbins.length) {   // non coperto tutto su piano migliore: lascio il bin di PS
                    local.forEach(function (x) { reserved[x.key] -= x.n; });
                    r.invLpn = lpnOf(r.bin); if (binOwner[String(r.bin).toUpperCase()]) { r.preOwner = binOwner[String(r.bin).toUpperCase()]; }
                    continue;
                }
                // SCAMBIO: metto i bin di piano migliore (impilati, come l'inventario), aggiorno il mod
                r.preBins = pbins; r.bin = pbins[0].bin; r.preOwner = 'unow'; r.notInInv = false; r.foundVia = pvia || '';
                r.invLpn = lpnOf(pbins[0].bin);   // LPN del nuovo bin UNOWNED (se presente) -> Note marrone
                r.optimized = true;   // bin cambiato da Ottimizza bin: la scrittura sul Quip lo riporta al posto di quello di PS
                var nf = floorCache[pbins[0].bin.toUpperCase()];
                if (nf !== undefined) { r.mod = pianoFromFloor(nf, 'A'); r.modFound = true; }
                else {
                    // v4.23: piano del nuovo bin non ancora noto: tolgo il mod del bin di PS (sarebbe sbagliato) e lo cerco.
                    // Finche' manca il mod il bin non si scrive nel Quip.
                    r.mod = ''; r.modFound = false;
                    (function (rr, bb) { lookupFloor(bb).then(function (f) { if (f !== null && rr.bin === bb) { rr.mod = pianoFromFloor(f, 'A'); rr.modFound = true; save(); renderTable(); } }); })(r, r.bin);
                }
                addLog('Ottimizza bin: ' + (r.title || r.fnsku) + ' su ' + pbins.map(function (b) { return b.bin; }).join(', ') + (wasCust ? ' (al posto di un Customer Shipment)' : ' (piano migliore)') + (pvia ? ' [via ' + pvia + ']' : ''));
                moved++;
            }
            save(); computeClaims(); renderTable();
            setMsg(moved ? 'ok' : 'idle', 'Ottimizza bin', moved + (moved === 1 ? ' riga spostata' : ' righe spostate') + (checked ? ' (su ' + checked + ' controllate)' : ''));
            optEverRun = true;   // da qui il pulsante puo' diventare verde (finche' non arrivano righe nuove)
        } catch (e) {
            addLog('Ottimizza bin: errore ' + (e && e.message ? e.message : e)); setMsg('bad', 'Ottimizza bin', 'Errore durante la ricerca');
        } finally {
            optBusy = false; renderTable();
            // riprendo l'Auto se l'avevo messo in pausa io e l'utente non ha premuto Stop nel frattempo
            if (optPausedAuto) {
                optPausedAuto = false;
                if (!running) { setMsg('work', 'Ottimizza bin', 'Riprendo Auto...'); engine('auto'); }
            }
        }
    }

    // riga senza descrizione: se un articolo della lista ha gia' il suo codice (FNSku/ASIN), ne prende il titolo
    function resolveTitleless() {
        if (fcrApply()) { save(); }
        var keys = null, n = 0;
        rows.forEach(function (r) {
            if (r.title || !r.fnsku || r.done >= r.qty) { return; }
            keys = keys || Object.keys(titleCodes);
            for (var i = 0; i < keys.length; i++) {
                var tc = titleCodes[keys[i]];
                if (tc && tc.title && codeOk(tc, r.fnsku)) { r.title = tc.title; r.tfc = true; n++; break; }
            }
        });
        if (n) { save(); }
        return n;
    }
    // una riga "da risolvere per codice": senza descrizione, oppure con descrizione ma non ancora abbinata (titolo diverso/abbreviato rispetto a POPS)
    function needsCodeProbe(r) {
        return r.done < r.qty && r.fnsku && !isQok(r) && (!r.title || !(r.claims && r.claims.length));
    }
    // apre (e richiude) gli articoli della lista di cui non si conosce ancora il codice, per abbinare le righe senza descrizione o col titolo diverso
    async function probeTitleless(maxN) {
        var need = rows.filter(needsCodeProbe);
        if (!need.length) { return 0; }
        resolveTitleless();
        need = rows.filter(needsCodeProbe);
        if (!need.length) { return 0; }
        var seen = {}, cand = [], bins = {};
        need.forEach(function (r) { if (r.bin) { bins[r.bin.toUpperCase()] = 1; } });
        var taken = {};   // articoli gia' assegnati a una riga con descrizione: non serve aprirli (gli altri si, anche se hanno lo stesso titolo)
        rows.forEach(function (r) { if (r.title && r.done < r.qty) { r.claims.forEach(function (it) { taken[it.uuid] = 1; }); } });
        lastList.forEach(function (it) {
            var k = normTitle(it.title);
            if (!isBin(it.location) || held[it.uuid] || !k || titleCodes[k] || seen[k]) { return; }
            if (taken[it.uuid]) { return; }
            seen[k] = 1; cand.push(it);
        });
        cand.sort(function (a, b) { return (bins[b.location.toUpperCase()] ? 1 : 0) - (bins[a.location.toUpperCase()] ? 1 : 0); });
        var n = 0;
        for (var i = 0; i < cand.length && n < maxN && !stopFlag; i++) {
            var it = cand[i];
            try {
                setMsg('work', 'Cerco gli articoli senza descrizione...', (i + 1) + ' / ' + cand.length + ' articoli da controllare');
                var res = await api.next('selectedItemFieldName', it.uuid);
                var item = comp(res, 'type-item');
                if (item) { titleCodes[normTitle(it.title)] = { asin: item.asin, sub: item.subItemIdentifier, title: it.title }; }
                await cancelToList();
                n++;
            } catch (err) { addLog('Ricerca per codice: ' + err.message); break; }
            resolveTitleless();
            if (!rows.some(needsCodeProbe)) { break; }
        }
        if (n) { save(); }
        return n;
    }
    function computeClaims0() {
        var used = {};
        resolveTitleless();
        rows.forEach(function (r) {
            r.claims = []; r.cands = []; r.ambiguous = false; r.noBin = false;
            var need = r.qty - r.done;
            if (need <= 0) { return; }
            var c = candidatesFor(r).filter(function (it) { return !used[it.uuid]; });
            r.noBin = !candidatesFor(r).length && lastList.some(function (it) { return rowMatchesAny(r, it) && !isBin(it.location); });
            var titles = {};
            c.forEach(function (it) { titles[normTitle(it.title)] = 1; });
            // Ambigua (serve il codice) solo se: piu' descrizioni diverse combaciano, oppure non c'e' descrizione.
            // La descrizione creata dalla Dashboard (FC Research) vale come quella scritta a mano: se indica un solo
            // articolo si fa il send runner per descrizione, senza dare errore "titolo ambiguo".
            r.ambiguous = Object.keys(titles).length > 1 || (!r.title && !!r.fnsku && c.length > 0);
            r.cands = c;
            c.slice(0, need).forEach(function (it) { used[it.uuid] = 1; r.claims.push(it); });
        });
    }
    function codeOk(codes, code) {
        var c = String(code || '').toUpperCase();
        return !!c && ((codes.asin || '').toUpperCase() === c || (codes.sub || '').toUpperCase() === c);
    }

    // ------------------------------------------------------------ piani
    function pianoName(floor, mod) {
        if (floor === 1) { return 'Palletland'; }
        if (floor >= 2 && floor <= 9) { return (mod || 'A') + '0' + floor; }
        return '';
    }
    function pianoFromFloor(floor, mod) {
        return pianoName(floor, mod) || ('Floor ' + floor);
    }
    function labelFloor(f) { return f === 1 ? 'PL' : 'A0' + f; }
    function prioRank(f) { var i = prio.indexOf(f); return i < 0 ? 99 : i; }
    function savePrio() { try { GM_setValue('sra_prio', JSON.stringify(prio)); } catch (e) { /* niente */ } }
    function parseAcc(acc) {
        var out = [];
        (acc.accordionEntries || []).forEach(function (e) {
            var dv = e.displayValue || '';
            var fm = /Floor:\s*\[\s*([^\]\s]+)\s*\]/i.exec(dv), mm = /Mod:\s*\[\s*([^\]\s]+)\s*\]/i.exec(dv);
            var floor = fm ? parseInt(fm[1], 10) : NaN;
            (e.selectionEntries || []).forEach(function (s) {
                out.push({ bin: String(s.identifier || '').toUpperCase(), floor: floor, mod: mm ? mm[1] : '' });
            });
        });
        return out;
    }
    // Sceglie il bin: la gerarchia dei piani vince sempre; dentro il piano preferisce, per piu' articoli,
    // il bin gia' usato dalla riga e quello con piu' articoli; poi il bin incollato.
    function chooseBin(opts, row, countByBin, remaining) {
        var mine = (row.bin || '').toUpperCase();
        if (row.forced) {
            for (var k = 0; k < opts.length; k++) { if (opts[k].bin === mine) { return opts[k]; } }
        }   // se quel bin non e' offerto si usa la gerarchia dei piani
        var last = row.bins.length ? String(row.bins[row.bins.length - 1]).toUpperCase() : '';
        var dec = opts.map(function (o, i) { return { o: o, i: i }; });
        dec.sort(function (a, b) {
            var ra = prioRank(a.o.floor), rb = prioRank(b.o.floor);
            if (ra !== rb) { return ra - rb; }
            if (remaining > 1) {
                if ((a.o.bin === last) !== (b.o.bin === last)) { return a.o.bin === last ? -1 : 1; }
                var ca = countByBin[a.o.bin] || 0, cb = countByBin[b.o.bin] || 0;
                if (ca !== cb) { return cb - ca; }
            }
            if ((a.o.bin === mine) !== (b.o.bin === mine)) { return a.o.bin === mine ? -1 : 1; }
            return a.i - b.i;
        });
        return dec.length ? dec[0].o : null;
    }

    // ------------------------------------------------------------ piano di un bin da RoboScout
    function rsRun(task) {
        return new Promise(function (resolve) {
            function go() {
                rsActive++;
                task(function (v) { rsActive--; resolve(v); if (rsWait.length) { rsWait.shift()(); } });
            }
            if (rsActive < 3) { go(); } else { rsWait.push(go); }
        });
    }
    // RoboScout da' il piano come testo (es. "paKivaA03"): ne ricavo il numero (A03 -> 3); accetta anche un numero semplice
    function floorNum(v) {
        if (v === undefined || v === null) { return null; }
        var t = String(v).trim();
        if (/^\d+$/.test(t)) { return parseInt(t, 10); }
        var m = /A0?(\d)\s*$/i.exec(t) || /(\d)\s*$/.exec(t);
        if (m) { return parseInt(m[1], 10); }
        if (/pallet|PL\s*$/i.test(t)) { return 1; }
        return null;
    }
    function lookupFloor(bin) {
        bin = String(bin || '').toUpperCase().trim();
        if (!bin || !isBin(bin)) { return Promise.resolve(null); }
        if (floorCache[bin] !== undefined) { return Promise.resolve(floorCache[bin]); }
        if (floorPending[bin]) { return floorPending[bin]; }
        if (floorFail[bin] && Date.now() - floorFail[bin] < 7000) { return Promise.resolve(null); }
        var p = rsRun(function (done) {
            GM_xmlhttpRequest({
                method: 'GET', timeout: 15000,
                url: 'https://roboscout.amazon.com/ipa/kpps/get_neighboring_bins/?bin_id=' + encodeURIComponent(bin) + '&building=' + BUILDING,
                onload: function (r) {
                    var f = null;
                    try {
                        if (r.status === 200) {
                            var j = JSON.parse(r.responseText);
                            var k = Object.keys(j).filter(function (x) { return x.toUpperCase() === bin; })[0];
                            if (k && j[k] && j[k].floor !== undefined && j[k].floor !== null) {
                                f = floorNum(j[k].floor);
                            }
                        }
                    } catch (e) { f = null; }
                    done(f);
                },
                onerror: function () { done(null); },
                ontimeout: function () { done(null); }
            });
        }).then(function (f) {
            delete floorPending[bin];
            if (f === null) { floorFail[bin] = Date.now(); } else { floorCache[bin] = f; }
            return f;
        });
        floorPending[bin] = p;
        return p;
    }
    async function ensureFloors(locs, ms) {
        var uniq = locs.filter(function (l, i) { return l && locs.indexOf(l) === i; });
        if (!uniq.length) { return; }
        await Promise.race([
            Promise.all(uniq.map(lookupFloor)),
            new Promise(function (res) { setTimeout(res, ms); })
        ]);
    }
    // bin incollato senza mod: cerca il piano e lo scrive (in corsivo)
    function fillMods() {
        rows.forEach(function (r) {
            // righe gia' fatte rimaste con "piano?": ricerco il piano dei bin usati
            (r.bins || []).forEach(function (b, i) {
                if (r.pianos[i]) { return; }
                lookupFloor(b).then(function (f) {
                    if (f !== null && !r.pianos[i]) { r.pianos[i] = pianoFromFloor(f, 'A'); save(); renderTable(); }
                });
            });
            // bin senza mod: chiedo il piano a RoboScout. Non segno "gia' tentato": se RoboScout non risponde
            // (o il piano non arriva) il tentativo verra' rifatto dal timer, finche' il mod non si riempie.
            if (r.bin && !r.mod && r.done < r.qty) {
                lookupFloor(r.bin).then(function (f) {
                    if (f !== null && !r.mod) { r.mod = pianoFromFloor(f, 'A'); r.modFound = true; save(); renderTable(); }
                });
            }
        });
    }

    // v2.89: bin ripetuti (quantita' multipla dallo stesso bin) mostrati una volta sola; bin diversi tutti
    function uBins(r) {
        var bs = [], ps = [], seen = {};
        (r.bins || []).forEach(function (b, i) { var k = String(b).toUpperCase(); if (seen[k]) { return; } seen[k] = 1; bs.push(b); ps.push((r.pianos || [])[i] || ''); });
        return { bins: bs, pianos: ps };
    }
    function pianoCell(r) {
        var u = uBins(r);
        if (!u.bins.length) { return ''; }
        var p = u.pianos;
        if (p.every(function (x) { return !x; })) { return ''; }
        var uniq = p.filter(function (x, i) { return p.indexOf(x) === i; });
        if (uniq.length === 1) { return uniq[0]; }
        return p.map(function (x) { return x || '?'; }).join('\n');   // un piano per riga, allineato ai bin
    }

    // ------------------------------------------------------------ il send runner di una riga
    async function cancelToList() {
        var l = null;
        try { l = listOf(await api.next('eventsField', 'Cancel')); } catch (err) { l = null; }
        if (!l) {   // "Indietro" non ha dato la lista: si riparte con una lista nuova
            l = listOf(await api.start());
            if (!l) { throw new Error('Non riesco a tornare alla lista: controlla POPS'); }
        }
        lastList = l;
    }

    function orderCandidates(row, rejected) {
        var list = lastList.filter(function (x) { return rowMatches(row, x) && !rejected[normTitle(x.title)]; });
        var counts = {};
        list.forEach(function (x) {
            var k = normTitle(x.title) + '\u0001' + x.location.toUpperCase();
            counts[k] = (counts[k] || 0) + 1;
        });
        var remaining = row.qty - row.done, mine = (row.bin || '').toUpperCase();
        var last = row.bins.length ? String(row.bins[row.bins.length - 1]).toUpperCase() : '';
        function rank(x) {
            var f = floorCache[x.location.toUpperCase()];
            return f === undefined ? 50 : prioRank(f);
        }
        var dec = list.map(function (x, i) { return { x: x, i: i }; });
        dec.sort(function (a, b) {
            var ra = rank(a.x), rb = rank(b.x);
            if (ra !== rb) { return ra - rb; }
            var la = a.x.location.toUpperCase(), lb = b.x.location.toUpperCase();
            if (remaining > 1) {
                if ((la === last) !== (lb === last)) { return la === last ? -1 : 1; }
                var ca = counts[normTitle(a.x.title) + '\u0001' + la], cb = counts[normTitle(b.x.title) + '\u0001' + lb];
                if (ca !== cb) { return cb - ca; }
            }
            if ((la === mine) !== (lb === mine)) { return la === mine ? -1 : 1; }
            return a.i - b.i;
        });
        return { list: dec.map(function (d) { return d.x; }), counts: counts };
    }

    async function execRow(row, progress) {
        var cart = currentCart();
        row._committing = null;   // riconciliazione: diventa l'uuid in lavorazione solo nell'attimo dello scan cart
        var rejected = {}, res = null, item = null, chosen = null, counts = {};

        progress('Apro l\'articolo...');
        var pre = lastList.filter(function (x) { return rowMatches(row, x); })
            .map(function (x) { return x.location.toUpperCase(); });
        if (pre.filter(function (l, i) { return pre.indexOf(l) === i; }).length > 1) { await ensureFloors(pre, 4000); }
        while (!chosen) {
            var oc = orderCandidates(row, rejected);
            counts = oc.counts;
            var list = oc.list;
            var c = null;
            for (var i = 0; i < list.length; i++) {
                var key = normTitle(list[i].title);
                var cc = titleCodes[key];
                if (row.ambiguous && cc && !codeOk(cc, row.fnsku)) { rejected[key] = true; continue; }
                c = list[i]; break;
            }
            if (!c) {
                if (row.ambiguous) { throw biz('titolo ambiguo: nessun codice combacia con ' + row.fnsku); }
                throw biz('articolo non piu\' in lista');
            }
            res = await api.next('selectedItemFieldName', c.uuid);
            item = comp(res, 'type-item');
            if (!item) { throw unexpected(res, 'scelta articolo'); }
            titleCodes[normTitle(c.title)] = { asin: item.asin, sub: item.subItemIdentifier, title: c.title };
            if (row.ambiguous && !codeOk(titleCodes[normTitle(c.title)], row.fnsku)) {
                rejected[normTitle(c.title)] = true;
                await cancelToList();
                continue;
            }
            chosen = c;
        }
        var titleKey = normTitle(chosen.title), countByBin = {};
        Object.keys(counts).forEach(function (k) {
            var p = k.split('\u0001');
            if (p[0] === titleKey) { countByBin[p[1]] = counts[k]; }
        });

        // --- bin e piano
        var acc = comp(res, 'type-accordion-selection');
        var bin, piano = '';
        if (acc) {
            var allOpts = parseAcc(acc);
            if (!allOpts.length) { throw new Error('Nessuna posizione disponibile per questo articolo'); }
            var opts = allOpts.filter(function (o) { return isBin(o.bin); });
            if (!opts.length) {
                await cancelToList();
                held[chosen.uuid] = true;
                throw waitErr('nessun bin valido (POPS offre solo ' + allOpts.map(function (o) { return o.bin; }).join(', ') + ')');
            }
            opts.forEach(function (o) { if (!isNaN(o.floor)) { floorCache[o.bin] = o.floor; } });
            var pick = chooseBin(opts, row, countByBin, row.qty - row.done);
            bin = pick.bin;
            if (row.forced && bin !== (row.bin || '').toUpperCase()) { addLog('Bin di default: ' + (row.bin || '(vuoto)') + ' non disponibile, uso ' + bin); }
            piano = isNaN(pick.floor) ? '' : pianoFromFloor(pick.floor, pick.mod);
            progress('Bin ' + bin + (piano ? ' (' + piano + ')' : '') + '...');
            var r1 = await api.next('inputField', bin);
            if (lmsKeys(r1).indexOf('ScanPickBin') < 0) { throw unexpected(r1, 'selezione posizione'); }
        } else {
            var box = comp(res, 'type-box-text');
            if (!box || lmsKeys(res).indexOf('ScanPickBin') < 0) { throw unexpected(res, 'scelta articolo'); }
            bin = String(box.boxText || '').toUpperCase();
            if (!isBin(bin)) {
                await cancelToList();
                held[chosen.uuid] = true;
                throw waitErr('POPS indica ' + bin + ', non un bin');
            }
            var mineBin = (row.bin || '').toUpperCase();
            if (row.forced && bin !== mineBin) { addLog('Bin di default: ' + (row.bin || '(vuoto)') + ' non disponibile, uso ' + bin); }
            piano = (row.mod && bin === mineBin) ? row.mod : '';
            if (!piano && floorCache[bin] !== undefined) { piano = pianoFromFloor(floorCache[bin], 'A'); }
            progress('Bin ' + bin + (piano ? ' (' + piano + ')' : '') + '...');
        }
        var r2 = await api.next('inputField', bin);
        if (lmsKeys(r2).indexOf('ScanItemSubtitle') < 0) { throw unexpected(r2, 'scansione bin'); }

        // --- articolo: prova il codice incollato, poi ASIN, poi ZZ, poi quelli suggeriti da POPS
        progress('Articolo...');
        var queue = [], seen = {};
        function add(v) {
            v = String(v || '').trim();
            if (v && !seen[v.toUpperCase()]) { seen[v.toUpperCase()] = true; queue.push(v); }
        }
        orderItemCodes(row, item).forEach(add);
        var tried = [], ok = false, r, usedCode = '';
        while (queue.length) {
            var t = queue.shift();
            tried.push(t);
            r = await api.next('inputField', t);
            var al = alertOf(r);
            if (!al && lmsKeys(r).indexOf('ScanCollectionToteSubtitle') >= 0) { ok = true; usedCode = t; break; }
            if (al && al.key === 'SkuDoesNotMatchWarning') {
                al.values.forEach(add);
                continue;
            }
            throw unexpected(r, 'scansione articolo' + (al ? ' [' + al.key + ']' : ''));
        }
        if (!ok) { throw new Error('Articolo non accettato (provati: ' + tried.join(', ') + ')'); }

        // --- cart: il move
        progress('Cart ' + cart + '...');
        row._committing = chosen.uuid; row._cbin = bin; row._cpiano = piano;   // da qui POPS puo' aver gia' registrato il move
        r = await api.next('inputField', cart);
        var al2 = alertOf(r);
        if (al2 || lmsKeys(r).indexOf('ItemCollected') < 0) { row._committing = null; throw unexpected(r, 'scansione cart' + (al2 ? ' [' + al2.key + ']' : '')); }
        row._committing = null;   // conferma ricevuta: l'unita' viene contata dal percorso normale

        try {
            var fin = await api.next('eventsField', 'Continue');
            var l2 = listOf(fin);
            if (l2) { lastList = l2; } else { needSync = true; }
        } catch (e) { needSync = true; /* il move e' gia' registrato */ }
        return { bin: bin, piano: piano, title: item.title, lpn: isLpnCode(usedCode) ? usedCode : '' };
    }

    // ------------------------------------------------------------ motore
    function sleepStop(ms) {
        return new Promise(function (resolve) {
            var t = 0;
            var iv = setInterval(function () {
                t += 250;
                if (stopFlag || t >= ms) { clearInterval(iv); resolve(); }
            }, 250);
        });
    }
    function allDone() {
        return rows.length > 0 && rows.every(function (r) { return r.done >= r.qty; });
    }
    function pickTarget(onlyId) {
        for (var i = 0; i < rows.length; i++) {
            var r = rows[i];
            if (isQok(r) || r.done >= r.qty || !r.claims.length) { continue; }   // ok nel Quip = completata: non la lavoro
            if (onlyId) { if (r.id === onlyId) { return r; } continue; }
            if (!r.blocked) { return r; }
        }
        return null;
    }

    // Verifica un move rimasto "in forse" (connessione persa sulla conferma del cart).
    // Rilegge la lista POPS: se l'uuid lavorato e' sparito -> il move e' passato, conta l'unita'.
    // Ritorna 'done' (contato), 'open' (non committato, si rifara'), 'unknown' (non ho potuto rileggere).
    async function reconcileCommit(row) {
        var cuuid = row._committing, cbin = row._cbin || '', cpiano = row._cpiano || '';
        if (!cuuid) { return 'open'; }
        try { needSync = true; await syncList(); } catch (e2) { return 'unknown'; }
        if (lastList.some(function (x) { return x.uuid === cuuid; })) { row._committing = null; return 'open'; }
        row._committing = null;
        row.done++;
        row.bins.push(cbin); row.pianos.push(cpiano);
        row.preOwner = ''; row.notInInv = false; row.preBins = []; row.invShort = null;
        if (!cpiano && cbin) { var pidx0 = row.bins.length - 1; lookupFloor(cbin).then(function (f) { if (f !== null) { row.pianos[pidx0] = pianoFromFloor(f, 'A'); save(); } renderTable(); }); }
        row.status = row.qty > 1 ? 'mx' + row.done : 'm';
        row.state = 'wait'; row.err = ''; row.blocked = false; row.errTech = false;
        save(); qwSoon();
        addLog('RICONCILIATO: il move era passato (connessione persa sulla conferma)' + (cbin ? ' da ' + cbin : '') + ' | ' + shortTitle(row));
        return 'done';
    }

    async function doTarget(row) {
        // un tentativo precedente ha lasciato un move "in forse"? lo verifico prima di rifare qualcosa
        if (row._committing) {
            var pre = await reconcileCommit(row);
            if (pre !== 'open') { return; }   // 'done' = contato; 'unknown' = rete ancora giu', riprovo al prossimo giro
        }
        row.state = 'work';
        renderTable();
        var t0 = Date.now();
        try {
            var out = await execRow(row, function (m) { setMsg('work', 'In corso...', m + '  |  ' + shortTitle(row)); });
            row.done++;
            row.bins.push(out.bin); row.pianos.push(out.piano);
            row.preOwner = ''; row.notInInv = false; row.preBins = []; row.invShort = null;   // bin provvisorio sostituito da quello vero
            if (out.lpn) { row.lpns = row.lpns || []; if (row.lpns.indexOf(out.lpn) < 0) { row.lpns.push(out.lpn); } }
            if (!out.piano) {
                var pidx = row.bins.length - 1;
                lookupFloor(out.bin).then(function (f) {
                    if (f !== null) { row.pianos[pidx] = pianoFromFloor(f, 'A'); save(); }
                    renderTable();
                });
            }
            row.status = row.qty > 1 ? 'mx' + row.done : 'm';
            row.state = 'wait';
            // v2.80: bin di default (chiamato) non disponibile: avviso e cella del bin evidenziata finche' non rifai l'Aztec
            if (row.forced && row.bin && isBin(row.bin) && out.bin.toUpperCase() !== String(row.bin).toUpperCase()) {
                row.swap = row.swap && !row.swap.az ? row.swap : { called: row.bin, used: [], az: false };
                row.swap.used.push(out.bin);
                playSound('swap');
                addLog('ATTENZIONE: ' + row.bin + ' non disponibile, send runner fatto da ' + out.bin + ' | ' + shortTitle(row) + ' - chiama ' + out.bin);
                // v4.22: bin di default sostituito -> tolgo il login (anche dal Quip) cosi' lo swap si nota. L'Aztec del bin nuovo lo riscrivera'.
                var hadLogin = (row.q && row.q.login) || row.login;
                if (hadLogin) {
                    if (row.q) { row.q.login = ''; row.swapClearedLogin = true; }
                    row.login = '';
                    addLog('Login rimosso per lo swap (era ' + hadLogin + '): rifai l\'Aztec sul bin ' + out.bin + ' per riscriverlo.');
                }
            }
            save(); qwSoon();
            addLog('OK ' + out.bin + (out.piano ? ' (' + out.piano + ')' : '') + (out.lpn ? ' [LPN ' + out.lpn + ']' : '') + ' | ' + shortTitle(row) + ' | ' + ((Date.now() - t0) / 1000).toFixed(1) + 's');
        } catch (e) {
            if (e.wait) {
                row.state = 'wait';
                addLog('In attesa del bin: ' + shortTitle(row) + ' - ' + e.message);
                return;
            }
            // RICONCILIAZIONE: connessione persa proprio durante lo scan cart (la conferma del move).
            if (isNetErr(e) && row._committing) {
                var rc = await reconcileCommit(row);
                if (rc === 'done') { return; }   // il move era passato: contato, niente errore
                // 'open' = non committato (_committing azzerato); 'unknown' = rete ancora giu' (_committing resta, si riconcilia dopo)
            } else {
                row._committing = null;
            }
            row.err = e.message; row.blocked = true; row.state = 'err';
            addLog('ERRORE riga ' + shortTitle(row) + ': ' + e.message);
            playSound('err');
            if (!e.biz) {
                row.errTech = true; needSync = true;
                await syncList();   // se non riesce a rileggere la lista (rete o sessione) si ferma; altrimenti prosegue con le altre
            }
        }
    }

    // v2.72: Da Quip e Auto restano accesi dopo aver ricaricato la pagina e ripartono da soli se cade la connessione
    var autoWanted = false, netRetryT = 0, netFails = 0;
    function keepFlag(k, v) { try { GM_setValue(k, !!v); } catch (e) { /* niente */ } }
    function setAutoWanted(v) { autoWanted = !!v; if (v) { qpNoAuto = false; } keepFlag('sra_auto_on', v); if (!v) { clearTimeout(netRetryT); netRetryT = 0; } }
    function isNetErr(e) {
        var t = String(e && e.message || e);
        return /rete|timeout|non risponde|ha risposto (0|5\d\d|401|403|429)|non valida|3 errori di fila|sessione/i.test(t);
    }
    async function engine(m, onlyId) {
        if (running || optBusy) { return; }
        clearTimeout(netRetryT); netRetryT = 0;
        running = true; mode = m; stopFlag = false; setUI();
        if (m === 'auto') { setAutoWanted(true); }
        var count = 0, errStreak = 0, standby = false, retryNet = false;
        try {
            setMsg('work', 'Carico la lista...', '');
            await syncList();
            while (!stopFlag) {
                if (needSync) { await syncList(); }
                computeClaims();
                renderTable();
                var target = pickTarget(onlyId);
                // prima si fanno le righe con descrizione; solo quando non resta altro si cercano quelle senza (sui pochi articoli rimasti)
                if (!target && !stopFlag && rows.some(needsCodeProbe)) {
                    var pn = await probeTitleless(4); computeClaims(); renderTable();
                    if (pn) { continue; }
                    target = pickTarget(onlyId);
                }
                if (!target) {
                    // righe con un move "in forse" (connessione persa sulla conferma): prova a riconciliarle
                    var pend = rows.filter(function (r) { return r._committing && r.done < r.qty; });
                    if (pend.length && !stopFlag) {
                        var anyChange = false;
                        for (var pi = 0; pi < pend.length; pi++) { if ((await reconcileCommit(pend[pi])) !== 'unknown') { anyChange = true; } }
                        if (anyChange) { computeClaims(); renderTable(); continue; }   // se tutte 'unknown' (rete giu') prosegui col normale qui sotto
                    }
                    var rt = rows.filter(function (r) { return r.errTech && (r.retries || 0) < 2 && r.done < r.qty; });
                    if (rt.length && mode !== 'one' && !stopFlag) {   // riprova le righe in errore (al massimo due volte)
                        rt.forEach(function (r) { r.retries = (r.retries || 0) + 1; r.err = ''; r.errTech = false; r.blocked = false; r.state = 'wait'; });
                        continue;
                    }
                    if (mode === 'auto') {
                        if (allDone() || rows.length === 0) {   // niente da fare: Auto resta acceso e riparte da solo con le righe nuove
                            if (!standby) {
                                standby = true;
                                setMsg('ok', rows.length ? 'Tutte le righe sono complete' : 'Nessuna riga caricata', count + ' send runner fatti. Auto resta acceso: aspetta nuove righe (Stop per fermarlo)');
                                if (rows.length) { playSound('done'); }
                            }
                            await sleepStop(1500);   // nessuna richiesta a POPS finche' non ci sono righe da fare
                            continue;
                        }
                        if (standby) { standby = false; await syncList(); continue; }
                        setMsg('idle', 'Auto attivo: in attesa di nuovi send runner', waitingText());
                        await sleepStop(pollMs);
                        if (stopFlag) { break; }
                        await syncList();
                        continue;
                    }
                    break;
                }
                var before = target.done;
                await doTarget(target);
                netFails = 0;
                if (target.done > before) { count++; errStreak = 0; }
                else if (target.state === 'err') {
                    errStreak++;
                    if (errStreak >= 3) { throw new Error('3 errori di fila: mi fermo (controlla POPS)'); }
                }
                if (mode === 'one') { break; }
            }
            if (mode !== 'auto' || stopFlag) {
                setMsg(stopFlag ? 'idle' : 'ok', stopFlag ? 'Fermato' : 'Fatto', count + ' send runner fatti. ' + waitingText());
                if (!stopFlag && mode === 'all') { playSound('done'); }
            }
        } catch (e) {
            if (m === 'auto' && autoWanted && !stopFlag && isNetErr(e)) {
                // connessione persa o POPS non risponde: Auto resta acceso e riprova da solo
                retryNet = true; netFails++;
                var wait = Math.min(60, 10 * netFails);
                setMsg('bad', 'Connessione persa: riprovo tra ' + wait + ' s', e.message + '\nAuto resta acceso e riparte da solo (Stop per fermarlo).');
                addLog('Connessione: ' + e.message + ' - riprovo tra ' + wait + ' s');
                if (netFails === 1) { playSound('err'); }
                netRetryT = setTimeout(function () { netRetryT = 0; if (autoWanted && !running) { engine('auto'); } }, wait * 1000);
            } else {
                setMsg('bad', 'Errore: motore fermo', e.message + '\nControlla in POPS prima di riprovare.');
                addLog('STOP ' + e.message);
                playSound('stop');
            }
        }
        if (m === 'auto' && !retryNet && stopFlag) { setAutoWanted(false); }
        running = false; mode = ''; stopFlag = false;
        computeClaims(); renderTable(); setUI(); save();
    }
    var lastListAt = 0;
    async function syncList() {
        var res = await api.start(); lastListAt = Date.now();
        var l = listOf(res);
        if (!l) { throw unexpected(res, 'avvio Send Runner'); }
        lastList = l; needSync = false; held = {}; netFails = 0;
    }
    function waitingText() {
        var n = rows.filter(function (r) { return r.done < r.qty; }).length;
        return n + ' righe ancora da fare';
    }

    // ------------------------------------------------------------ pulizia: tutti i send runner che POPS mostra
    function saveClean() {
        try {
            GM_setValue('sra_clean', JSON.stringify(clean.filter(function (e) { return e.state === 'done'; }).map(function (e) {
                return { id: e.id, title: e.title, bin: e.bin, fnsku: e.fnsku, asin: e.asin, usedBin: e.usedBin, usedPiano: e.usedPiano, lpn: e.lpn || '' };
            })));
        } catch (err) { /* niente */ }
    }
    function reconcileClean() {
        var inList = {};
        ignoredCount = 0;
        lastList.forEach(function (it) {
            if (isBin(it.location) && !held[it.uuid]) { inList[it.uuid] = it; } else { ignoredCount++; }
        });
        clean = clean.filter(function (e) { return e.state === 'done' || e.state === 'work' || inList[e.uuid]; });
        var have = {};
        clean.forEach(function (e) { if (e.uuid) { have[e.uuid] = true; } });
        lastList.forEach(function (it) {
            if (!inList[it.uuid] || have[it.uuid]) { return; }
            have[it.uuid] = true;
            clean.push({ id: cleanId++, uuid: it.uuid, title: it.title, bin: it.location.toUpperCase(), mod: '', fnsku: '', asin: '',
                state: 'wait', sel: false, err: '', usedBin: '', usedPiano: '', status: '' });
        });
        clean.forEach(function (e) {
            if (e.state === 'wait' && !e.mod && e.bin) {
                var cf = floorCache[e.bin];
                if (cf !== undefined) { e.mod = pianoFromFloor(cf, 'A'); }
                else if (!e.modTried) {
                    e.modTried = true;
                    lookupFloor(e.bin).then(function (f) { if (f !== null && !e.mod) { e.mod = pianoFromFloor(f, 'A'); renderClean(); } });
                }
            }
        });
    }
    function nextClean(m) {
        for (var i = 0; i < clean.length; i++) {
            var e = clean[i];
            if (e.state !== 'wait') { continue; }
            if (m === 'one') { if (e.id === cleanOnlyId) { return e; } continue; }
            if (m === 'sel' && !e.sel) { continue; }
            return e;
        }
        return null;
    }

    // il send runner di un articolo della lista (si conosce solo descrizione e bin; FNSku e piano si leggono qui)
    async function execItem(e, progress) {
        var cart = currentCart();
        progress('Apro l\'articolo...');
        var res = await api.next('selectedItemFieldName', e.uuid);
        var item = comp(res, 'type-item');
        if (!item) { throw unexpected(res, 'scelta articolo'); }
        var acc = comp(res, 'type-accordion-selection');
        var bin, piano = '';
        if (acc) {
            var allOpts = parseAcc(acc);
            if (!allOpts.length) { throw new Error('Nessuna posizione disponibile per questo articolo'); }
            var opts = allOpts.filter(function (o) { return isBin(o.bin); });
            if (!opts.length) {
                await cancelToList();
                held[e.uuid] = true;
                throw waitErr('nessun bin valido (POPS offre solo ' + allOpts.map(function (o) { return o.bin; }).join(', ') + ')');
            }
            opts.forEach(function (o) { if (!isNaN(o.floor)) { floorCache[o.bin] = o.floor; } });
            var pick = chooseBin(opts, { bin: e.bin, bins: [], qty: 1, done: 0, forced: false }, {}, 1);
            bin = pick.bin;
            piano = isNaN(pick.floor) ? '' : pianoFromFloor(pick.floor, pick.mod);
            progress('Bin ' + bin + (piano ? ' (' + piano + ')' : '') + '...');
            var r1 = await api.next('inputField', bin);
            if (lmsKeys(r1).indexOf('ScanPickBin') < 0) { throw unexpected(r1, 'selezione posizione'); }
        } else {
            var box = comp(res, 'type-box-text');
            if (!box || lmsKeys(res).indexOf('ScanPickBin') < 0) { throw unexpected(res, 'scelta articolo'); }
            bin = String(box.boxText || '').toUpperCase();
            if (!isBin(bin)) {
                await cancelToList();
                held[e.uuid] = true;
                throw waitErr('POPS indica ' + bin + ', non un bin');
            }
            if (floorCache[bin] !== undefined) { piano = pianoFromFloor(floorCache[bin], 'A'); }
            progress('Bin ' + bin + (piano ? ' (' + piano + ')' : '') + '...');
        }
        var r2 = await api.next('inputField', bin);
        if (lmsKeys(r2).indexOf('ScanItemSubtitle') < 0) { throw unexpected(r2, 'scansione bin'); }

        progress('Articolo...');
        var queue = [], seen = {};
        function add(v) {
            v = String(v || '').trim();
            if (v && !seen[v.toUpperCase()]) { seen[v.toUpperCase()] = true; queue.push(v); }
        }
        var firstCodes = [item.subItemIdentifier, item.asin].map(function (x) { return String(x || '').trim(); }).filter(Boolean);
        firstCodes.filter(isStdCode).forEach(add);
        firstCodes.filter(isLpnCode).forEach(add);   // l'LPN si prova per ultimo
        var tried = [], ok = false, r, usedCode = '';
        while (queue.length) {
            var t = queue.shift();
            tried.push(t);
            r = await api.next('inputField', t);
            var al = alertOf(r);
            if (!al && lmsKeys(r).indexOf('ScanCollectionToteSubtitle') >= 0) { ok = true; usedCode = t; break; }
            if (al && al.key === 'SkuDoesNotMatchWarning') { al.values.forEach(add); continue; }
            throw unexpected(r, 'scansione articolo' + (al ? ' [' + al.key + ']' : ''));
        }
        if (!ok) { throw new Error('Articolo non accettato (provati: ' + tried.join(', ') + ')'); }

        progress('Cart ' + cart + '...');
        r = await api.next('inputField', cart);
        var al2 = alertOf(r);
        if (al2 || lmsKeys(r).indexOf('ItemCollected') < 0) { throw unexpected(r, 'scansione cart' + (al2 ? ' [' + al2.key + ']' : '')); }

        try {
            var fin = await api.next('eventsField', 'Continue');
            var l2 = listOf(fin);
            if (l2) { lastList = l2; } else { needSync = true; }
        } catch (err) { needSync = true; /* il move e' gia' registrato */ }
        return { bin: bin, piano: piano, fnsku: [item.subItemIdentifier, item.asin].filter(isStdCode)[0] || '', asin: item.asin || '', lpn: isLpnCode(usedCode) ? usedCode : '' };
    }

    async function cleanDo(e) {
        e.state = 'work';
        renderClean();
        var t0 = Date.now();
        try {
            var out = await execItem(e, function (m) { setMsg('work', 'Pulizia in corso...', m + '  |  ' + (e.title || '').slice(0, 40)); });
            e.state = 'done'; e.sel = false; e.status = 'm';
            e.usedBin = out.bin; e.usedPiano = out.piano; e.fnsku = out.fnsku; e.asin = out.asin; e.lpn = out.lpn || '';
            if (!out.piano) {
                lookupFloor(out.bin).then(function (f) {
                    if (f !== null) { e.usedPiano = pianoFromFloor(f, 'A'); saveClean(); }
                    renderClean();
                });
            }
            saveClean();
            addLog('PULIZIA OK ' + out.bin + (out.piano ? ' (' + out.piano + ')' : '') + (out.lpn ? ' [LPN ' + out.lpn + ']' : '') + ' | ' + (e.title || '').slice(0, 40) + ' | ' + ((Date.now() - t0) / 1000).toFixed(1) + 's');
            return true;
        } catch (err) {
            if (err.wait) {
                e.state = 'wait';
                addLog('Pulizia: in attesa del bin: ' + (e.title || '').slice(0, 40) + ' - ' + err.message);
                return false;
            }
            e.err = err.message; e.blocked = true; e.state = 'err';
            addLog('ERRORE pulizia ' + (e.title || '').slice(0, 40) + ': ' + err.message);
            playSound('err');
            if (!err.biz) { e.errTech = true; needSync = true; await syncList(); }
            return false;
        }
    }

    async function cleanRefresh() {
        if (running) { return; }
        running = true; mode = 'crefresh'; setUI();
        try {
            setMsg('work', 'Carico la lista...', '');
            await syncList(); reconcileClean(); renderClean();
            setMsg('ok', 'Lista aggiornata', lastList.length ? lastList.length + ' send runner visibili in POPS' : 'Nessun send runner in POPS');
        } catch (err) { setMsg('bad', 'Errore: ' + err.message, ''); }
        running = false; mode = ''; renderClean(); setUI();
        if (view === 'quip') { renderTable(); }   // tornati su Da Quip durante l'aggiornamento: riattiva i pulsanti SR
    }

    // m: 'sel' (solo i selezionati), 'all' (tutti), 'auto' (tutti, e continua a controllare), 'one' (una riga)
    async function cleanEngine(m, onlyId) {
        if (running) { return; }
        running = true; mode = 'c' + m; stopFlag = false; cleanOnlyId = onlyId || 0; setUI();
        var count = 0, errStreak = 0;
        try {
            setMsg('work', 'Carico la lista...', '');
            await syncList();
            while (!stopFlag) {
                if (needSync) { await syncList(); }
                reconcileClean(); renderClean();
                var target = nextClean(m);
                if (!target) {
                    var rtc = clean.filter(function (x) { return x.errTech && (x.retries || 0) < 2; });
                    if (rtc.length && m !== 'one' && !stopFlag) {
                        rtc.forEach(function (x) { x.retries = (x.retries || 0) + 1; x.err = ''; x.errTech = false; x.blocked = false; x.state = 'wait'; });
                        continue;
                    }
                    if (m === 'auto') {
                        setMsg('idle', 'Auto attivo: in attesa di nuovi send runner', count + ' fatti finora');
                        await sleepStop(pollMs);
                        if (stopFlag) { break; }
                        await syncList();
                        continue;
                    }
                    break;
                }
                if (await cleanDo(target)) { count++; errStreak = 0; }
                else if (target.state === 'err') {
                    errStreak++;
                    if (errStreak >= 3) { throw new Error('3 errori di fila: mi fermo (controlla POPS)'); }
                }
                if (m === 'one') { break; }
            }
            setMsg(stopFlag ? 'idle' : 'ok', stopFlag ? 'Fermato' : 'Fatto', count + ' send runner fatti. ' + lastList.length + ' ancora visibili in POPS');
            if (!stopFlag && m !== 'one') { playSound('done'); }
        } catch (err) {
            setMsg('bad', 'Errore: motore fermo', err.message + '\nControlla in POPS prima di riprovare.');
            addLog('STOP ' + err.message);
            playSound('stop');
        }
        running = false; mode = ''; stopFlag = false;
        reconcileClean(); renderClean(); setUI(); saveClean();
        if (view === 'quip') { renderTable(); }
    }

    // un solo incolla sul Quip: CPT -> mod, login vuoto, status con la m
    // link a FC Research per l'ASIN dell'articolo (se l'FNSku e' uno ZZ si usa l'ASIN letto da POPS)
    function fcUrl(e) {
        var a = [e.asin, e.fnsku].filter(function (x) { return /^(B0[A-Z0-9]{8}|X00[A-Z0-9]{7})$/i.test(String(x || '').trim()); })[0];
        return a ? FCR + '/' + BUILDING + '/results/product?s=' + encodeURIComponent(String(a).trim().toUpperCase()) : '';
    }
    function copyCleanRows() {
        var d = clean.filter(function (e) { return e.state === 'done'; });
        copyMatrix(d.map(function (e) {
            var k = 'color:' + C_BLACK;
            return [{ t: '', s: k }, { t: '', s: k }, { t: e.fnsku, s: k, href: fcUrl(e) }, { t: e.title, s: k }, { t: '1', s: k },
                { t: '', s: k }, { t: e.lpn ? 'LPN: ' + e.lpn : '', s: k }, { t: e.usedBin, s: 'color:' + C_GREEN }, { t: e.usedPiano, s: k },
                { t: '', s: k }, { t: 'm', s: 'background-color:#ffa500;color:#000000' }];
        }));
    }
    function renderClean() {
        if (!el.cbody) { return; }
        el.cbody.innerHTML = '';
        var nWait = 0, nSel = 0, nDone = 0;
        clean.forEach(function (e, i) {
            var done = e.state === 'done';
            if (done) { nDone++; } else if (e.state === 'wait') { nWait++; if (e.sel) { nSel++; } }
            var cb = h('input', { type: 'checkbox' });
            cb.checked = !!e.sel; cb.disabled = done || e.state === 'err';
            cb.addEventListener('change', function () { e.sel = cb.checked; renderClean(); setUI(); });
            var sr = h('button', { class: 'sr', text: 'SR', onclick: function () { e.blocked = false; e.err = ''; e.errTech = false; e.retries = 0; e.state = 'wait'; cleanEngine('one', e.id); } });
            sr.disabled = running || done;
            if (done) { sr.style.visibility = 'hidden'; }
            var cls = done ? 'done' : (e.state === 'work' ? 'work' : (e.state === 'err' ? 'err' : (e.sel ? 'avail' : '')));
            var binTd = done ? h('td', { class: 'mono gb', text: e.usedBin }) : h('td', { class: 'mono', text: e.bin });
            var modTd;
            if (done) {
                var mpend = !e.usedPiano && floorPending[String(e.usedBin).toUpperCase()];
                modTd = h('td', { class: (!e.usedPiano && !mpend) ? 'er' : '', text: e.usedPiano || (mpend ? '...' : 'piano?') });
            } else {
                modTd = h('td', { class: e.mod ? 'found' : '', text: e.mod });
            }
            var stCls = 'st', stText = '';
            if (e.state === 'work') { stText = 'in corso...'; }
            else if (e.state === 'err') { stText = 'ERRORE'; stCls += ' er'; }
            else if (done) { stText = 'm'; stCls += ' m'; }
            var stTd = h('td', { class: stCls, text: stText });
            if (e.err) { stTd.title = e.err; }
            el.cbody.appendChild(h('tr', { class: cls }, [
                h('td', {}, [cb]), h('td', { text: String(i + 1) }), h('td', {}, [sr]),
                h('td', { text: '' }), h('td', { text: '' }), h('td', { class: 'mono' }, [fcUrl(e) ? h('a', { href: fcUrl(e), target: '_blank', rel: 'noopener', text: e.fnsku, style: 'color:inherit' }) : document.createTextNode(e.fnsku)]),
                h('td', { class: 'ttl', text: e.title, title: e.title }),
                h('td', { text: '1' }), h('td', { text: '' }), h('td', { text: e.lpn ? 'LPN: ' + e.lpn : '' }),
                binTd, modTd, stTd
            ]));
        });
        el.ccount.textContent = clean.length + ' righe | ' + nWait + ' da fare | ' + nSel + ' selezionate | ' + nDone + ' fatte | ' +
            lastList.length + ' visibili in POPS' + (ignoredCount ? ' | ' + ignoredCount + ' ignorate (non in un bin)' : '');
    }
    async function quipRefresh() {
        if (running) { return; }
        running = true; mode = 'qrefresh'; setUI();
        try {
            setMsg('work', 'Cerco i send runner...', '');
            await syncList(); computeClaims();
            if (rows.some(needsCodeProbe)) { await probeTitleless(8); computeClaims(); }
            renderTable();
            var nA = rows.filter(function (r) { return r.done < r.qty && r.claims.length; }).length;
            setMsg('ok', 'Lista aggiornata', lastList.length ? (nA + ' righe azzurre, ' + lastList.length + ' send runner visibili in POPS') : 'Nessun send runner in POPS');
        } catch (err) { setMsg('bad', 'Errore: ' + err.message, ''); }
        running = false; mode = ''; renderTable(); setUI();
        setTimeout(binKick, 300);   // subito la ricerca bin, senza aspettare il giro dei 5 secondi (prima poteva restare sempre indietro)
    }
    // Pulsante aggiorna (freccia tonda): se Da Quip e' acceso rilegge il Quip e importa le righe nuove (poi sincronizza POPS da solo); altrimenti aggiorna solo la lista di POPS.
    function fullRefresh() {
        if (qpOn && !qpBusy && qpThreadId(el.qpUrl.value)) {
            setMsg('work', 'Aggiorno dal Quip...', '');
            qpWLine('Aggiorno dal Quip (pulsante aggiorna)');
            qpRead({ imp: true });
            return;
        }
        quipRefresh();
    }
    function copyNotes(start) {
        copyRowsOf(function (r) { return [{ t: noteText(r), s: '' }]; }, function (g) { return [{ t: g.note || '', s: '' }]; }, 1, start);
    }
    function setPuliziaUI() {
        if (!el.tabC) { return; }
        el.tabC.style.display = puliziaOn ? '' : 'none';
        if (!puliziaOn && view === 'clean') { setView('quip'); }
    }
    function setView(v) {
        if (v === 'clean' && !puliziaOn) { v = 'quip'; }
        view = v;
        document.body.className = v === 'clean' ? 'vclean' : 'vquip';
        el.tabC.className = 'tab pul' + (v === 'clean' ? ' on' : '');
        setTogUI();
        if (v === 'clean') { renderClean(); if (!running) { cleanRefresh(); } } else { renderTable(); }
        setUI();
    }

    // ------------------------------------------------------------ incolla dal Quip
    function keyOf(r) { return [r.cpt, r.fnsku, r.title, r.qtn, r.ora].join('\u0001'); }
    // Legge il testo copiato dal Quip: gestisce le celle tra virgolette e le righe spezzate da un a capo dentro una cella
    // (successo con le celle FNSku che hanno un a capo davanti al codice).
    function parseTsv(text) {
        text = text.replace(/\r/g, '');
        var recs = [], row = [], cell = '', q = false;
        for (var i = 0; i < text.length; i++) {
            var ch = text.charAt(i);
            if (q) {
                if (ch === '"') { if (text.charAt(i + 1) === '"') { cell += '"'; i++; } else { q = false; } }
                else { cell += ch; }
            } else if (ch === '"' && cell === '') { q = true; }
            else if (ch === '\t') { row.push(cell); cell = ''; }
            else if (ch === '\n') { row.push(cell); recs.push(row); row = []; cell = ''; }
            else { cell += ch; }
        }
        row.push(cell); recs.push(row);
        // riga spezzata: si riunisce con le successive quando insieme fanno esattamente le colonne incollate
        // (9 da CPT a mod, 10 se si incolla anche login: si prende il numero di colonne piu' frequente)
        var cnt = {}, ncol = 0;
        recs.forEach(function (r) { if (r.length >= 1 && r.length <= 14) { cnt[r.length] = (cnt[r.length] || 0) + 1; } });
        Object.keys(cnt).forEach(function (n) { if (cnt[n] > (cnt[ncol] || 0)) { ncol = Number(n); } });
        if (!ncol) { ncol = 9; }
        if (ncol < 8) { return recs; }   // incolli pochi campi: niente riunione di righe spezzate (serve solo con l'incolla intero)
        var out = [], k = 0;
        while (k < recs.length) {
            var cur = recs[k], merged = null;
            if (cur.length >= 2 && cur.length < ncol) {
                var tmp = cur.slice(), j = k + 1;
                while (j < recs.length && j <= k + 3) {
                    var nx = recs[j];
                    tmp = tmp.slice(0, -1).concat([tmp[tmp.length - 1] + ' ' + nx[0]], nx.slice(1));
                    if (tmp.length === ncol) { merged = { cells: tmp, next: j + 1 }; break; }
                    if (tmp.length > ncol) { break; }
                    j++;
                }
            }
            if (merged) { out.push(merged.cells); k = merged.next; } else { out.push(cur); k++; }
        }
        return out;
    }
    // mod incollati irregolari (a2, a02, A2...) diventano A02, A03, A04
    function normMod(m) {
        var t = String(m || '').trim(), x = /^a?0?([1-9])$/i.exec(t);
        return x ? 'A0' + x[1] : t;
    }
    // v2.94: capisce da sole quali colonne hai incollato (anche un pezzo che non parte da CPT, o il solo FNSku)
    var FIELD_ORDER = ['cpt', 'chute', 'fnsku', 'title', 'qtn', 'ora', 'note', 'bin', 'mod', 'login', 'status'];
    function colScore(vals, field) {
        var v = vals.filter(function (x) { return String(x).trim() !== ''; }).map(function (x) { return String(x).trim(); });
        if (!v.length) { return 0.0005; }   // colonna vuota: neutra
        var n = v.length;
        function frac(re) { return v.filter(function (x) { return re.test(x); }).length / n; }
        function fracF(fn) { return v.filter(fn).length / n; }
        switch (field) {
            case 'cpt': case 'ora': return frac(/^\d{1,2}[:.]\d{2}(\s*[ap]\.?m\.?)?$/i);
            case 'chute': case 'qtn': return frac(/^\d{1,2}$/);
            case 'fnsku': return fracF(function (x) { return /^[A-Z0-9]{8,16}$/.test(x) && !/\s/.test(x); });
            case 'bin': return frac(/^P-\d/i);
            case 'mod': return frac(/^(a0?[1-9]|pl|palletland)$/i);
            case 'login': return fracF(function (x) { return /^[a-z][a-z0-9]{3,9}$/.test(x); });
            case 'status': return frac(/^(m|mx?\d*|ok|p)$/i);
            case 'title': return fracF(function (x) { return (/\s/.test(x) || /[a-z]/.test(x)) && !/^P-\d/i.test(x) && !/^\d{1,2}[:.]\d{2}(\s*[ap]\.?m\.?)?$/i.test(x); });
            case 'note': return Math.max(frac(/(no send|no sr|move|annullat|customer|\bcs\b|lpn|urgente|not in|codice|serie|\bset\b|manc|trans|check)/i), 0.001);
            default: return 0;
        }
    }
    function detectOffset(lines, ncol) {
        // raccoglie i valori per colonna (salta eventuale riga di intestazione)
        var cols = [];
        for (var k = 0; k < ncol; k++) { cols.push([]); }
        lines.forEach(function (r) {
            if (!r.some(function (c) { return String(c).trim() !== ''; })) { return; }
            var isHdr = r.some(function (c) { return /^(cpt|fnsku|title|status|bin|mod|chute|qtn|ora|note|login)$/i.test(String(c).trim()); });
            if (isHdr) { return; }
            for (var k = 0; k < ncol; k++) { cols[k].push(r[k] === undefined ? '' : r[k]); }
        });
        var best = 0, bestScore = -1;
        for (var off = 0; off + ncol <= FIELD_ORDER.length; off++) {
            var sc = 0;
            for (var k = 0; k < ncol; k++) { sc += colScore(cols[k], FIELD_ORDER[off + k]); }
            if (sc > bestScore + 0.0001) { bestScore = sc; best = off; }   // a parita' vince l'offset piu' piccolo (incolla intero)
        }
        return best;
    }
    // allineamento della singola riga: aggancia le colonne riconoscibili (codice, bin, status, ora...) cosi' una riga sfalsata si sistema da sola.
    // A parita' preferisce l'allineamento del blocco, quindi le righe giuste non si spostano.
    function rowOffset(cells, globalOff, ncol) {
        var n = cells.length; if (n > FIELD_ORDER.length) { n = FIELD_ORDER.length; }
        if (n < 1) { return { off: globalOff, n: n }; }
        var best = globalOff, bs = -1;
        for (var off = 0; off + n <= FIELD_ORDER.length; off++) {
            var sc = 0;
            for (var k = 0; k < n; k++) { sc += colScore([cells[k]], FIELD_ORDER[off + k]); }
            if (off === globalOff) { sc += 0.02; }          // a parita' vince l'allineamento del blocco
            if (n === ncol && off === globalOff) { sc += 0.01; }   // riga "regolare": resta dov'e'
            if (sc > bs + 0.0001) { bs = sc; best = off; }
        }
        return { off: best, n: n };
    }
    function addRows(text) {
        var lines = parseTsv(text);
        var map = {};
        if (dedupe) {
            rows.forEach(function (r) { var k = keyOf(r); (map[k] = map[k] || []).push(r); });
        }
        // quante colonne e da dove partono (riconosciute dal contenuto)
        var lenCnt = {}, ncol = 0;
        lines.forEach(function (r) { if (r.length >= 1) { lenCnt[r.length] = (lenCnt[r.length] || 0) + 1; } });
        Object.keys(lenCnt).forEach(function (nn) { if (lenCnt[nn] > (lenCnt[ncol] || 0)) { ncol = Number(nn); } });
        if (!ncol) { ncol = 9; }
        if (ncol > FIELD_ORDER.length) { ncol = FIELD_ORDER.length; }
        var off = detectOffset(lines, ncol), fieldIdx = {};
        for (var fk = 0; fk < ncol; fk++) { fieldIdx[FIELD_ORDER[off + fk]] = fk; }
        if (off > 0 || ncol < 9) { addLog('Incolla: riconosciute colonne ' + FIELD_ORDER.slice(off, off + ncol).join(', ')); }
        var added = 0, skipped = 0, items = [];
        lines.forEach(function (cells) {
            var c = cells.map(function (s) { return String(s).trim(); });
            var rOff = rowOffset(c, off, ncol), rIdx = {};   // allineamento di questa riga (si riallinea se e' sfalsata)
            for (var rk = 0; rk < rOff.n; rk++) { rIdx[FIELD_ORDER[rOff.off + rk]] = rk; }
            function V(f) { var i = rIdx[f]; return i === undefined ? '' : (c[i] || ''); }
            var isHdr = c.some(function (x) { return /^(cpt|fnsku|title|status|bin|mod|chute|qtn|ora|note|login)$/i.test(x); });
            if (isHdr) { return; }
            // la riga serve se ha almeno il codice o la descrizione (il codice non e' obbligatorio: si trova dalla descrizione)
            if (!V('fnsku') && !V('title')) { return; }
            var o = { cpt: V('cpt'), chute: V('chute'), fnsku: V('fnsku'), title: V('title'), qtn: V('qtn'),
                ora: V('ora'), note: V('note'), bin: V('bin'), mod: normMod(V('mod')), login: V('login') };
            if (dedupe) {
                var arr = map[keyOf(o)];
                if (arr && arr.length) {
                    var ex = arr.shift();
                    ex.login = o.login; if (!ex.done && !ex.bins.length) { ex.chute = o.chute; ex.note = o.note; ex.bin = o.bin; ex.mod = o.mod; ex.modFound = false; ex.modTried = false; }
                    skipped++; items.push({ ex: ex }); return;
                }
            }
            var q = parseInt(o.qtn, 10);
            o.qty = (q > 0) ? q : 1;
            o.id = nextId++; o.done = 0; o.bins = []; o.pianos = []; o.status = ''; o.forced = false; o.modFound = false; o.lpns = [];
            o.state = 'wait'; o.err = ''; o.blocked = false; o.claims = []; o.cands = []; o.ambiguous = false;
            items.push({ o: o });
        });
        var prev = null;   // le righe gia' presenti restano dove sono e fanno da riferimento: le nuove vanno dopo la riga vecchia che le precede
        items.forEach(function (it, ix) {
            if (it.ex) { prev = it.ex; return; }
            var pos;
            if (prev) { pos = rows.indexOf(prev) + 1; }
            else {
                var na = null;
                for (var j = ix + 1; j < items.length; j++) { if (items[j].ex) { na = items[j].ex; break; } }
                pos = na ? rows.indexOf(na) : rows.length;
            }
            if (pos < 0) { pos = rows.length; }
            rows.splice(pos, 0, it.o); prev = it.o; added++;
        });
        fillMods(); save(); computeClaims(); renderTable();
        setMsg('idle', added + ' righe aggiunte', skipped ? (skipped + ' gia\' presenti (saltate)') : '');
        addLog('Incolla: +' + added + (skipped ? ', ' + skipped + ' gia\' presenti' : ''));
        if (!running) { quipRefresh(); }
    }

    // ------------------------------------------------------------ copia per il Quip
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    var C_GREEN = '#00a000', C_ORANGE = '#ff7a00', C_BLACK = '#000000';
    // ogni cella e' { t: testo, s: stile css }
    async function copyMatrix(matrix, info) {
        // una cella con piu' righe (piu' bin) va tra virgolette, cosi' resta in una sola cella quando la incolli
        var text = matrix.map(function (r) { return r.map(function (c) {
            return /[\n"\t]/.test(c.t) ? '"' + String(c.t).replace(/"/g, '""') + '"' : c.t;
        }).join('\t'); }).join('\n');
        var html = '<table>' + matrix.map(function (r) {
            return '<tr>' + r.map(function (c) {
                var inner = esc(c.t).replace(/\n/g, '<br>');
                if (c.href && c.t) { inner = '<a href="' + esc(c.href).replace(/"/g, '&quot;') + '">' + inner + '</a>'; }
                return '<td' + (c.s ? ' style="' + c.s + '"' : '') + '>' + inner + '</td>';
            }).join('') + '</tr>';
        }).join('') + '</table>';
        var withColor = el.colors.checked || matrix.some(function (r) { return r.some(function (c) { return c.href; }); });   // i link richiedono la copia HTML
        try {
            if (withColor && window.ClipboardItem) {
                await navigator.clipboard.write([new ClipboardItem({
                    'text/html': new Blob([html], { type: 'text/html' }),
                    'text/plain': new Blob([text], { type: 'text/plain' })
                })]);
            } else {
                await navigator.clipboard.writeText(text);
            }
        } catch (e) {
            var ta = document.createElement('textarea');
            ta.value = text; document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); } catch (e2) { /* niente */ }
            ta.remove();
        }
        setMsg('ok', 'Copiato', matrix.length + ' righe' + (info ? ' \u00b7 ' + info : ''));
    }
    // bin: testo verde se completo, arancione se fatto in parte, nero (come incollato) se non ancora fatto
    // Copia: scegli cosa copiare dal menu, poi clicchi la riga da cui partire (compresa). Si copia da li' fino in fondo,
    // seguendo la tabella (con Da Quip anche righe vuote, divisorie e grigie, cosi' resta allineato al Quip)
    var copyPick = '', copyCol = null;   // '' | 'all' | 'bm' | 'st' | 'no' | 'range'
    var COPY_NAMES = { all: 'Bin + mod + login + status', bm: 'Bin + mod', st: 'Status', no: 'Note' };
    function showColButtons() {
        el.cpCols.textContent = '';
        COPY_COLS.forEach(function (c, i) {
            el.cpCols.appendChild(h('button', { text: c.lab, onclick: function () {
                copyCol = i;
                Array.prototype.forEach.call(el.cpCols.children, function (b, j) { b.className = j === i ? 'sel' : ''; });
                el.cpInfo.textContent = 'Copia da "' + c.lab + '" fino a status: clicca la riga da cui iniziare (quella riga compresa)';
                el.tbody.classList.add('cpick');
            } }));
        });
        el.cpCols.style.display = 'flex';
    }
    function updateCopyBtn() {
        if (!el.copyBtn) { return; }
        el.copyBtn.textContent = copyMenuOn ? 'Copia \u25be' : 'Copia';
        el.copyBtn.title = copyMenuOn ? 'Scegli cosa copiare' : 'Copia bin, mod, login e status: poi clicca la riga da cui partire';
    }
    function copyAsk(kind) {
        copyPick = kind; copyCol = null;
        if (kind === 'range') {
            el.cpInfo.textContent = 'Copia da una colonna: scegli prima la colonna di partenza';
            showColButtons();
            el.cpBar.style.display = '';
            el.tbody.classList.remove('cpick');   // la riga si sceglie dopo la colonna
        } else {
            el.cpInfo.textContent = 'Copia ' + COPY_NAMES[kind] + ': clicca la riga da cui iniziare (quella riga compresa)';
            el.cpCols.style.display = 'none';
            el.cpBar.style.display = '';
            el.tbody.classList.add('cpick');
        }
    }
    function copyCancel() {
        copyPick = ''; copyCol = null;
        el.cpBar.style.display = 'none';
        el.cpCols.style.display = 'none';
        el.tbody.classList.remove('cpick');
    }
    function copyFrom(si) {
        var kind = copyPick, col = copyCol;
        if (kind === 'range' && col === null) { return; }   // prima la colonna, poi la riga
        copyCancel();
        if (kind === 'all') { copyAll(si); } else if (kind === 'bm') { copyBinMod(si); } else if (kind === 'st') { copyStatus(si); } else if (kind === 'no') { copyNotes(si); } else if (kind === 'range') { copyRange(col, si); }
    }
    function copyRowsOf(fnRow, fnGhost, ncol, start) {
        var items = buildSeq().slice(start || 0), f0 = items[0];
        if (!items.length) { return; }
        var m = items.map(function (sq) {
            if (sq.k === 'row') { return fnRow(sq.r); }
            if (sq.it.t === 'g') { return fnGhost(sq.it); }
            var e = []; for (var i = 0; i < ncol; i++) { e.push({ t: '', s: '' }); } return e;   // riga vuota o divisoria
        });
        var qn = f0.k === 'row' ? ((f0.r.q && f0.r.q.qn) || 0) : (f0.it.qn || 0);
        var info = qn ? 'incolla dalla riga ' + qn + ' del Quip' : (f0.k === 'row' ? 'dalla riga ' + (f0.idx + 1) + ' della tabella' : '');
        copyMatrix(m, info);
    }
    function copyBinMod(start) {
        copyRowsOf(function (r) {
            return [ccBin(r), ccMod(r)];
        }, function (g) { return [{ t: g.bin || '', s: 'color:' + C_BLACK }, { t: g.mod || '', s: 'color:' + C_BLACK }]; }, 2, start);
    }
    function copyStatus(start) {
        copyRowsOf(function (r) {
            var qst0 = String((r.q && r.q.qst) || '').trim();
            if (/^ok(x\d*)?$/i.test(qst0)) { return [{ t: qst0, s: '' }]; }   // non sovrascrivere l'ok (anche okx2/okx3) del Quip
            return [{ t: r.status || '', s: r.status ? 'background-color:#ffa500;color:#000000' : '' }];
        }, function (g) { return [{ t: g.status || '', s: '' }]; }, 1, start);
    }
    // v2.84: copia in una volta BIN, mod, login, status (4 colonne consecutive del Quip)
    function copyAll(start) {
        copyRowsOf(function (r) {
            var login = (r.q && r.q.login) || r.login || '';
            var binC = ccBin(r), modC = ccMod(r);
            var qst0 = String((r.q && r.q.qst) || '').trim();
            var stC = /^ok(x\d*)?$/i.test(qst0) ? { t: qst0, s: '' } : { t: r.status || '', s: r.status ? 'background-color:#ffa500;color:#000000' : '' };
            return [binC, modC, { t: login, s: '' }, stC];
        }, function (g) { return [{ t: g.bin || '', s: 'color:' + C_BLACK }, { t: g.mod || '', s: 'color:' + C_BLACK }, { t: g.login || '', s: '' }, { t: g.status || '', s: '' }]; }, 4, start);
    }
    // v2.98: copia una fascia di colonne a scelta (dalla colonna scelta fino a status), nell'ordine del Quip
    // bin da copiare: se la riga e' fatta usa i bin usati (verde/arancio); se ha bin provvisori da inventario/Ottimizza bin
    // (preBins) li copia tutti impilati; altrimenti il singolo bin della riga.
    function copyBins(r) {
        if (r.bins && r.bins.length) { return { bins: uBins(r).bins, col: r.done >= r.qty ? C_GREEN : C_ORANGE }; }
        if (r.preBins && r.preBins.length) { return { bins: r.preBins.map(function (b) { return b.bin; }), col: C_BLACK }; }
        return { bins: r.bin ? [r.bin] : [], col: C_BLACK };
    }
    function ccBin(r) { var cb = copyBins(r); return { t: cb.bins.join('\n'), s: 'color:' + cb.col }; }
    function ccMod(r) { if (!r.bins.length) { return { t: r.mod, s: 'color:' + C_BLACK }; } return { t: pianoCell(r), s: 'color:' + C_BLACK }; }
    function ccStatus(r) { var qst0 = String((r.q && r.q.qst) || '').trim(); if (/^ok(x\d*)?$/i.test(qst0)) { return { t: qst0, s: '' }; } return { t: r.status || '', s: r.status ? 'background-color:#ffa500;color:#000000' : '' }; }
    var COPY_COLS = [
        { k: 'fnsku', lab: 'FNSku', cell: function (r) { return { t: r.foundVia ? (r.fnsku || '') + '\n' + r.foundVia : (r.fnsku || ''), s: '' }; }, ghost: function (g) { return { t: g.fnsku || '', s: '' }; } },
        { k: 'title', lab: 'Titolo', cell: function (r) { return { t: r.title || '', s: '' }; }, ghost: function (g) { return { t: g.title || '', s: '' }; } },
        { k: 'qtn', lab: 'Qtn', cell: function (r) { return { t: (r.qty != null ? String(r.qty) : ''), s: '' }; }, ghost: function () { return { t: '', s: '' }; } },
        { k: 'ora', lab: 'Ora', cell: function (r) { return { t: r.ora || '', s: '' }; }, ghost: function (g) { return { t: g.ora || '', s: '' }; } },
        { k: 'note', lab: 'Note', cell: function (r) { return { t: noteText(r), s: '' }; }, ghost: function (g) { return { t: g.note || '', s: '' }; } },
        { k: 'bin', lab: 'Bin', cell: ccBin, ghost: function (g) { return { t: g.bin || '', s: 'color:' + C_BLACK }; } },
        { k: 'mod', lab: 'mod', cell: ccMod, ghost: function (g) { return { t: g.mod || '', s: 'color:' + C_BLACK }; } },
        { k: 'login', lab: 'login', cell: function (r) { return { t: (r.q && r.q.login) || r.login || '', s: '' }; }, ghost: function (g) { return { t: g.login || '', s: '' }; } },
        { k: 'status', lab: 'status', cell: ccStatus, ghost: function (g) { return { t: g.status || '', s: '' }; } }
    ];
    function copyRange(colStart, rowStart) {
        var cols = COPY_COLS.slice(colStart);
        copyRowsOf(function (r) { return cols.map(function (c) { return c.cell(r); }); },
            function (g) { return cols.map(function (c) { return c.ghost(g); }); }, cols.length, rowStart);
    }

    // ------------------------------------------------------------ Bin Lookup (da Bin_Lookup_user: RoboScout + Vantage Pod Portal)
    var blBusy = false, blPods = {};
    var VANTAGE_POD_URL = 'https://vantage.amazon.com/http-api/eu-west-1/m5byns8vsf/arpodportal-getpoddetails';
    function blGm(opts) {
        return new Promise(function (res, rej) {
            GM_xmlhttpRequest(Object.assign({ timeout: 20000, onload: res,
                onerror: function () { rej(new Error('rete/CORS: controlla di essere loggato')); },
                ontimeout: function () { rej(new Error('timeout')); } }, opts));
        });
    }
    function blRobo(bin) {
        return blGm({ method: 'GET', url: 'https://roboscout.amazon.com/ipa/kpps/get_neighboring_bins/?bin_id=' + encodeURIComponent(bin) + '&building=' + BUILDING }).then(function (r) {
            var t = r.responseText || '';
            if (/^Bad Request/i.test(t)) { throw new Error('Roboscout: ' + (t.substring(12).trim() || 'Bad Request')); }
            if (r.status !== 200) { throw new Error('Roboscout: HTTP ' + r.status); }
            var j; try { j = JSON.parse(t); } catch (e) { throw new Error('Roboscout: risposta non valida'); }
            var kk = Object.keys(j).filter(function (x) { return x.toUpperCase() === bin.toUpperCase(); })[0];
            var e = j[kk || bin] || j[Object.keys(j)[0]];
            if (!e) { throw new Error('Roboscout: bin non trovato'); }
            // il pod: di norma pod_id, ma se la chiave ha un altro nome si prende la prima che contiene "pod"
            var pid = e.pod_id;
            if (pid === undefined || pid === null || pid === '') {
                var pk = Object.keys(e).filter(function (x) { return /pod/i.test(x) && e[x] !== null && e[x] !== '' && typeof e[x] !== 'object'; })[0];
                if (pk) { pid = e[pk]; }
            }
            return { floor: e.floor, podId: pid, keys: Object.keys(e).join(', ') };
        });
    }
    function blVantage(podId, bin) {
        var c = blPods[String(podId)];
        if (c && Date.now() - c.t < 60000) { return Promise.resolve(c.d); }
        var n = Number(podId);
        return blGm({ method: 'POST', url: VANTAGE_POD_URL, headers: { 'Content-Type': 'application/json', 'Accept': 'application/json, text/plain, */*' },
            data: JSON.stringify({ kivasystemkey: { customer: 'AMZN', warehouse: BUILDING, zone: null }, podId: isFinite(n) ? n : podId, binScannableId: bin }) }).then(function (r) {
            if (r.status !== 200) { throw new Error('Vantage: HTTP ' + r.status); }
            var d; try { d = JSON.parse(r.responseText); } catch (e) { throw new Error('Vantage: risposta non valida'); }
            blPods[String(podId)] = { t: Date.now(), d: d };
            return d;
        });
    }
    function binLookup(bin) {
        blBusy = true; el.blin.disabled = true;
        el.blres.className = 'blem'; el.blres.textContent = 'Ricerca in corso...';
        blRobo(bin).then(function (rs) {
            var hasPod = rs.podId !== undefined && rs.podId !== null && rs.podId !== '';
            var p = hasPod ? blVantage(rs.podId, bin).then(function (d) { return { d: d, err: '' }; }, function (e) { return { d: null, err: e.message || String(e) }; })
                : Promise.resolve({ d: null, err: 'Roboscout non ha restituito il pod per questo bin (campi ricevuti: ' + (rs.keys || 'nessuno') + ')' });
            return p.then(function (x) {
                var f = null;
                if (x.d) {
                    f = (x.d.bins || []).filter(function (b) { return String(b.scannableId || '').toUpperCase() === bin.toUpperCase(); })[0] || null;
                    if (!f) { x.err = 'Bin non presente nei dettagli del pod su Vantage.'; }
                }
                blRender(bin, rs, x.d, f, x.err);
            });
        }).catch(function (e) {
            el.blres.className = 'blerr'; el.blres.textContent = '\u26A0 ' + (e.message || e);
        }).then(function () { blBusy = false; el.blin.disabled = false; el.blin.focus(); });
    }
    function blRender(bin, rs, pod, found, err) {
        var r = found && found.recipe ? found.recipe : null;
        var face = r ? r.primaryFace : '', num = r ? r.vendingMachineNumber : '', let_ = r ? r.vendingMachineLetter : '';
        var name = r ? '' + face + num + let_ : '';
        el.blres.className = ''; el.blres.innerHTML = '';
        if (name) {
            el.blres.appendChild(h('div', { class: 'blname', text: name }));
            el.blres.appendChild(h('div', { class: 'blsub', text: 'Faccia ' + face + ' \u00b7 bin ' + num + ' \u00b7 lettera ' + let_ }));
        }
        var g = h('div', { class: 'blg' });
        function cell(l, v, w) { g.appendChild(h('div', { class: 'blc' + (w ? ' w' : '') }, [h('b', { text: l }), h('span', { text: (v === '' || v == null) ? '-' : String(v) })])); }
        var zone = pod ? ((pod.aftPickArea && pod.aftPickArea.area) || (pod.kivasystemkey && pod.kivasystemkey.zone) || '') : '';
        cell('Bin', bin, true);
        var rsFloor = (rs.floor === undefined || rs.floor === null) ? '' : String(rs.floor);
        cell('Piano', zone || rsFloor); cell('Pod ID', rs.podId);
        cell('Pod (codice)', pod ? (pod.podBarcodeId || '') : ''); cell('Faccia', face);
        cell('Lettera', let_); cell('Numero', num);
        if (zone && rsFloor && zone.toUpperCase() !== rsFloor.toUpperCase()) { err = (err ? err + ' ' : '') + 'Piano diverso: Vantage ' + zone + ', RoboScout ' + rsFloor + '.'; }
        el.blres.appendChild(g);
        if (name) {
            var txt = 'Pod ' + rs.podId + '\nFaccia ' + face + '\nBin ' + num + let_;
            el.blres.appendChild(h('button', { class: 'cp', style: 'display:block;width:100%;margin-top:10px', text: 'COPIA', onclick: function (ev) {
                var b = ev.target;
                try { GM_setClipboard(txt, 'text'); } catch (e) { if (navigator.clipboard) { navigator.clipboard.writeText(txt); } }
                b.textContent = 'COPIATO!'; setTimeout(function () { b.textContent = 'COPIA'; }, 1500); } }));
        }
        if (err) { el.blres.appendChild(h('div', { class: 'blwarn', text: '\u26A0 ' + err })); }
    }

    // ------------------------------------------------------------ codice Aztec
    // Come lo script "Aztec Jovernol": il codice lo disegna la libreria bwip-js (azteccode, 33% di correzione),
    // con i bin uno per riga separati da "a capo" CR+LF.
    // La libreria si prende cosi': @require nel loader se c'e', altrimenti si scarica da jsdelivr la prima volta.
    var BWIP_URL = 'https://cdn.jsdelivr.net/npm/bwip-js@4.5.1/dist/bwip-js-min.js';
    var bwipP = null;
    function bwipNow() {
        try { if (typeof bwipjs !== 'undefined' && bwipjs && bwipjs.toCanvas) { return bwipjs; } } catch (e) { /* niente */ }
        try { if (window.bwipjs && window.bwipjs.toCanvas) { return window.bwipjs; } } catch (e) { /* niente */ }
        try { if (typeof unsafeWindow !== 'undefined' && unsafeWindow.bwipjs && unsafeWindow.bwipjs.toCanvas) { return unsafeWindow.bwipjs; } } catch (e) { /* niente */ }
        return null;
    }
    function bwipLoad() {
        var have = bwipNow();
        if (have) { return Promise.resolve(have); }
        if (bwipP) { return bwipP; }
        bwipP = new Promise(function (resolve, reject) {
            function viaTag() {   // ultima strada: <script> nella pagina
                var sc = document.createElement('script');
                sc.src = BWIP_URL;
                sc.onload = function () { var b = bwipNow(); if (b) { resolve(b); } else { reject(new Error('libreria caricata ma non raggiungibile')); } };
                sc.onerror = function () { reject(new Error('non riesco a scaricare la libreria bwip-js')); };
                (document.head || document.documentElement).appendChild(sc);
            }
            try {
                GM_xmlhttpRequest({
                    method: 'GET', url: BWIP_URL, timeout: 20000,
                    onload: function (r) {
                        if (r.status !== 200 || !r.responseText) { viaTag(); return; }
                        try {
                            var mod = { exports: {} };
                            var lib = (new Function('module', 'exports', r.responseText + '\n;return (typeof bwipjs !== "undefined" ? bwipjs : module.exports);'))(mod, mod.exports);
                            if (lib && lib.toCanvas) { window.bwipjs = lib; resolve(lib); } else { viaTag(); }
                        } catch (e) { viaTag(); }
                    },
                    onerror: viaTag, ontimeout: viaTag
                });
            } catch (e) { viaTag(); }
        });
        bwipP.catch(function () { bwipP = null; });   // se fallisce, al prossimo clic riprova
        return bwipP;
    }


    // ------------------------------------------------------------ grafica
    function h(tag, props, kids) {
        var n = document.createElement(tag);
        Object.keys(props || {}).forEach(function (k) {
            if (k === 'text') { n.textContent = props[k]; }
            else if (k === 'class') { n.className = props[k]; }
            else if (k.indexOf('on') === 0) { n.addEventListener(k.slice(2), props[k]); }
            else { n.setAttribute(k, props[k]); }
        });
        (kids || []).forEach(function (c) { n.appendChild(c); });
        return n;
    }
    // ------------------------------------------------------------ Quip (solo lettura)
    // Prova prima con il login del browser; se Quip risponde "non autorizzato" chiede il token una volta e lo ricorda.
    var QP_HOSTS = ['https://quip-amazon.com', 'https://platform.quip-amazon.com'];
    var QP_SHEETS = ['EARLY', 'LATE', 'NIGHT'];
    var QP_COLS = {
        cpt: ['cpt'], chute: ['chute'], fnsku: ['fnsku'], title: ['title'],
        qty: ['qtn', 'quantita', 'quantità', 'qty'], ora: ['ora'], note: ['note'],
        bin: ['bin'], mod: ['mod'], login: ['login'], status: ['status', 'move'],
        cv: ['cv / lift (ora)', 'cv/lift (ora)', 'orario cv', 'cv / lift'], fpship: ['fp ship']
    };
    var qpBusy = false, qpRaw = '', qpTables = [], qpLog = [];
    function qpToken() { try { return String(GM_getValue('sra_quip_tok', '') || ''); } catch (e) { return ''; } }
    function qpThreadId(u) {
        u = String(u || '').trim();
        if (/^[A-Za-z0-9]{9,14}$/.test(u)) { return u; }
        var m = u.match(/quip[^\/\s]*\/([A-Za-z0-9]{9,14})(?:[\/#?\s]|$)/);
        return m ? m[1] : '';
    }
    function qpGet(url, token) {
        return new Promise(function (res) {
            var hd = { 'Accept': 'application/json, text/html' };
            if (token) { hd.Authorization = 'Bearer ' + token; }
            GM_xmlhttpRequest({ method: 'GET', url: url, headers: hd, timeout: 30000,
                onload: function (r) { res({ url: url, status: r.status, final: r.finalUrl || '', text: r.responseText || '', type: '' }); },
                onerror: function () { res({ url: url, status: 0, final: '', text: '', err: 'rete/CORS' }); },
                ontimeout: function () { res({ url: url, status: 0, final: '', text: '', err: 'timeout' }); } });
        });
    }
    function qpJson(t) { try { var j = JSON.parse(t); return j && typeof j === 'object' ? j : null; } catch (e) { return null; } }
    // 'ok' | 'auth' (serve token / login) | 'fail'
    function qpJudge(r) {
        var j = qpJson(r.text);
        if (r.status === 200 && j && typeof j.html === 'string') { return 'ok'; }
        if (r.status === 401 || r.status === 403) { return 'auth'; }
        if (r.status === 200 && /midway|login|signin|sso/i.test(r.final || '')) { return 'auth'; }
        if (r.status === 200 && !j && /<form|sign.?in|log.?in/i.test(r.text.slice(0, 4000))) { return 'auth'; }
        return 'fail';
    }
    function qpNote(r, v) {
        var line = r.url.replace(/^https:\/\//, '') + ' → ' + (r.status || r.err || '?') + (v === 'ok' ? ' ok' : v === 'auth' ? ' non autorizzato' : ' risposta non valida') + (r.text ? ' (' + r.text.length + ' car.)' : '');
        qpLog.push(line);
    }
    // v2.81: meno traffico. La lettura del Quip (tutto il documento, ~4 MB) si puo' riusare per pochi secondi.
    var qpFCache = {};
    function qpFetch(id, cacheMs) {
        if (cacheMs && qpFCache[id] && Date.now() - qpFCache[id].t < cacheMs) { return Promise.resolve({ ok: true, how: qpFCache[id].how, j: qpFCache[id].j, cached: true }); }
        qpLog = []; qpRaw = '';
        var token = qpToken(), tries = [];
        if (token) { tries.push({ host: QP_HOSTS[1], tok: token, how: 'token' }); tries.push({ host: QP_HOSTS[0], tok: token, how: 'token' }); }
        tries.push({ host: QP_HOSTS[0], tok: '', how: 'login' });
        tries.push({ host: QP_HOSTS[1], tok: '', how: 'login' });
        var sawAuth = false, i = 0;
        function next() {
            if (i >= tries.length) { return Promise.resolve({ ok: false, auth: sawAuth }); }
            var t = tries[i++];
            return qpGet(t.host + '/1/threads/' + id, t.tok).then(function (r) {
                var v = qpJudge(r); qpNote(r, v);
                if (!qpRaw || v === 'ok') { qpRaw = r.text; }
                if (v === 'ok') { var jj = qpJson(r.text); qpFCache[id] = { t: Date.now(), how: t.how, j: jj }; return { ok: true, how: t.how, j: jj }; }
                if (v === 'auth') { sawAuth = true; }
                return next();
            });
        }
        return next();
    }
    function qpCellText(c) {
        var k = c.cloneNode(true);
        Array.prototype.forEach.call(k.querySelectorAll('br'), function (b) { b.replaceWith('\n'); });
        return (k.textContent || '').replace(/[\u200b\u200c\u200d\u2060\ufeff]/g, '').replace(/[ \t ]+/g, ' ').replace(/ ?\n ?/g, '\n').trim();
    }
    // Quip manda sempre tutto il documento (tutte le schede). Qui si estrae e si legge solo la scheda scelta, le altre si ignorano.
    function qpParse(html, only) {
        html = html || '';
        if (only) {
            var heads = [], re = /<table\b[^>]*>/gi, m, w = qpNorm(only), hit = -1;
            while ((m = re.exec(html))) {
                var tt = /\btitle\s*=\s*(["'])([^"']*)\1/i.exec(m[0]);
                heads.push({ name: tt ? tt[2].trim() : '', start: m.index });
            }
            heads.forEach(function (x, i) { if (hit < 0 && x.name && qpNorm(x.name) === w) { hit = i; } });
            if (hit >= 0 && heads.every(function (x) { return x.name; })) {
                var st = heads[hit].start, en = html.indexOf('</table>', st);
                var part = qpParseFull(html.slice(st, en < 0 ? html.length : en + 8));
                return heads.map(function (x, i) { return i === hit && part[0] ? part[0] : { name: x.name, rows: [], skipped: true }; });
            }
        }
        return qpParseFull(html);
    }
    function qpParseFull(html) {
        var doc = new DOMParser().parseFromString(html || '', 'text/html'), out = [];
        Array.prototype.forEach.call(doc.querySelectorAll('table'), function (t, n) {
            var name = (t.getAttribute('title') || t.getAttribute('data-title') || t.getAttribute('aria-label') || t.getAttribute('name') || '').trim();
            if (!name) {
                var p = t.previousElementSibling;
                if (p && /^(h[1-6]|p|div|span)$/i.test(p.tagName) && (p.textContent || '').trim().length < 40) { name = p.textContent.trim(); }
            }
            var rows = Array.prototype.map.call(t.querySelectorAll('tr'), function (tr) {
                var arr = Array.prototype.map.call(tr.children, function (c) {
                    var a = c.querySelector('a[href]');
                    return { t: qpCellText(c), href: a ? a.getAttribute('href') : '', id: c.getAttribute('id') || '',
                        st: c.getAttribute('style') || '', cl: c.getAttribute('class') || '', mr: c.getAttribute('data-quip-merged-range') || '',
                        fm: (c.getAttribute('data-quip-cell-format') || '') + (c.hasAttribute('data-quip-cell-raw-content') ? ' raw' : ''),
                        ic: Array.prototype.map.call(c.querySelectorAll('[class],[style]'), function (x) { return (x.getAttribute('class') || '') + ' ' + (x.getAttribute('style') || ''); }).join(' ') };
                });
                arr.rid = tr.getAttribute('id') || '';
                arr.head = !!(tr.parentNode && /^thead$/i.test(tr.parentNode.nodeName));
                arr.hid = tr.hasAttribute('data-quip-row-hidden');
                return arr;
            });
            // aspetto del foglio (per la copia): larghezze, colonne nascoste, regole di colore automatiche
            var look = { tw: '', cw: [], hidc: [], cf: [] };
            var tws = /width\s*:\s*([\d.]+)em/i.exec(t.getAttribute('style') || ''); look.tw = tws ? Number(tws[1]) : 0;
            var hr = t.querySelector('thead tr');
            if (hr) { Array.prototype.forEach.call(hr.children, function (c) { var m = /width\s*:\s*([\d.]+)em/i.exec(c.getAttribute('style') || ''); look.cw.push(m ? Number(m[1]) : 6); }); }
            Array.prototype.forEach.call(t.querySelectorAll('colgroup col'), function (c, ci) { if (c.hasAttribute('data-quip-column-hidden')) { look.hidc.push(ci); } });
            try { var cfj = t.getAttribute('data-quip-conditional-formats'); if (cfj) { look.cf = JSON.parse(cfj) || []; } } catch (e) { look.cf = []; }
            out.push({ name: name || ('tabella ' + (n + 1)), rows: rows, look: look });
        });
        return out;
    }
    function qpNorm(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
    function qpHeader(rows) {
        for (var i = 0; i < Math.min(rows.length, 8); i++) {
            var map = {}, n = 0;
            rows[i].forEach(function (c, ci) {
                var v = qpNorm(c.t);
                Object.keys(QP_COLS).forEach(function (k) { if (map[k] === undefined && QP_COLS[k].indexOf(v) >= 0) { map[k] = ci; n++; } });
            });
            if (n >= 4 && map.fnsku !== undefined) { return { at: i, map: map }; }
        }
        return null;
    }
    // riga colorata (di qualsiasi colore): almeno meta' delle celle ha uno sfondo che non e' bianco, oppure c'e' una cella unita su piu' colonne
    function qpCellBg(c) {
        var st = c.st || '', m = /(?:^|;)\s*background(?:-color)?\s*:\s*([^;]+)/i.exec(st);
        var v = m ? m[1].trim().toLowerCase() : '';
        if (!v || /^(#fff|#ffffff|white|transparent|none|inherit|initial|rgba?\(\s*255\s*,\s*255\s*,\s*255\s*(,\s*1\s*)?\)|rgba\([^)]*,\s*0\s*\))$/.test(v)) { return ''; }
        return v;
    }
    function qpColoredRow(r) {
        var cells = r.slice(1);   // la prima colonna del Quip e' il numero di riga
        if (!cells.length) { return false; }
        if (cells.some(function (c) { var g = /^qrange\((.*)\)$/.exec(c.mr || ''); return g && g[1].split(',')[0].indexOf('|') >= 0; })) { return true; }
        var n = cells.filter(qpCellBg).length;
        return n >= 3 && n >= cells.length / 2;
    }
    // status "m" (o "mx" con tutti i pezzi fatti, es. mx2 con quantita' 2): send runner gia' fatto
    function qpDoneSt(stv, qty) {
        var v = String(stv || '').trim(), m = /^mx(\d*)$/i.exec(v);
        if (/^m$/i.test(v)) { return true; }
        if (!m) { return false; }
        var q = parseInt(qty, 10); q = q > 0 ? q : 1;
        return !m[1] || Number(m[1]) >= q;
    }
    function qpRows(tb) {
        var hd = qpHeader(tb.rows);
        if (!hd) { return { err: 'Non trovo la riga dei titoli (CPT, chute, FNSku...) in questa scheda.' }; }
        var list = [], st = { skip: {}, empty: 0, todo: 0, done: 0 };
        function g(r, k) { var c = hd.map[k] === undefined ? null : r[hd.map[k]]; return c ? c.t : ''; }
        function gid(r, k) { var c = hd.map[k] === undefined ? null : r[hd.map[k]]; return c ? c.id : ''; }
        function gst(r, k) { var c = hd.map[k] === undefined ? null : r[hd.map[k]]; return c ? String(c.st || '') + ' ' + String(c.cl || '') + ' ' + String(c.ic || '') : ''; }
        var blank = 0, blankNs = [];   // righe vuote consecutive (per rifarle uguali nella tabella) e i loro numeri di riga
        function rowNo(r) { var t = r[0] ? String(r[0].t || '').trim() : ''; return /^\d+$/.test(t) ? Number(t) : 0; }   // numero di riga mostrato dal Quip
        tb.rows.slice(hd.at + 1).forEach(function (r, i) {
            var o = { n: hd.at + 2 + i, rid: r.rid || '', qn: rowNo(r) };
            Object.keys(QP_COLS).forEach(function (k) { o[k] = g(r, k); });
            o.cid = { bin: gid(r, 'bin'), mod: gid(r, 'mod'), status: gid(r, 'status'), login: gid(r, 'login'), title: gid(r, 'title'), note: gid(r, 'note') };
            o.cst = { status: gst(r, 'status'), login: gst(r, 'login') };   // stile della cella (per vedere se e' centrata)
            var any = Object.keys(hd.map).some(function (k) { return o[k]; });
            var colored = !o.fnsku && !o.title && qpColoredRow(r);
            if (!any && !colored) { st.empty++; blank++; blankNs.push(rowNo(r)); return; }
            o.blankBefore = blank; o.blankNs = blankNs; blank = 0; blankNs = [];
            if (/annul+at/i.test(o.note)) { o.skip = 'annullata'; }
            else if (/move\s*normale/i.test(o.note)) { o.skip = 'move normale'; }
            else if (!o.fnsku && !o.title && (/^\d{1,2}[:.]\d{2}/.test(o.cpt) || colored)) {
                o.skip = 'separatore';
                o.sepTxt = r.slice(1).map(function (c) { return c.t; }).filter(Boolean)[0] || o.cpt || '';   // la prima colonna e' il numero di riga   // testo della riga che divide i CPT
            }
            else if (!o.fnsku && !o.title) { o.skip = 'senza FNSku'; }
            else if (qpDoneSt(o.status, o.qty)) { o.qdone = true; st.done++; }   // con la m (send runner gia' fatto): entra nella tabella come gia' fatta
            else if (String(o.status || '').trim() && !/^p$/i.test(String(o.status).trim())) { o.skip = 'gia\' con status'; }   // con la p resta da fare: il send runner puo' ancora uscire
            if (o.skip) { st.skip[o.skip] = (st.skip[o.skip] || 0) + 1; } else { st.todo++; }
            list.push(o);
        });
        return { hd: hd, list: list, st: st };
    }
    function qpPick(name) {
        var w = qpNorm(name), i;
        for (i = 0; i < qpTables.length; i++) { if (qpNorm(qpTables[i].name) === w) { return i; } }
        for (i = 0; i < qpTables.length; i++) { if (qpNorm(qpTables[i].name).indexOf(w) >= 0) { return i; } }
        return -1;
    }
    var qpOn = false, qpActive = '', qpStarting = false;
    function qpSheetName() { var v = el.qpSheet.value; if (v !== 'AUTO') { return v; } return (qpOn && qpActive) ? qpActive : shiftNow(); }
    function qpTurnChanged() { return qpOn && el.qpSheet.value === 'AUTO' && !!qpActive && shiftNow() !== qpActive; }
    var qpDirty = false, qpAdv = false, qpFailN = 0, qpLastOk = 0, qpStale = false;
    function qpHM() { var d = new Date(), z = function (n) { return ('0' + n).slice(-2); }; return z(d.getHours()) + ':' + z(d.getMinutes()); }
    // riga di stato sotto la scheda: ultima lettura riuscita, oppure avviso (con suono, una volta sola finche' non torna a funzionare)
    function qpMark(ok, why) {
        if (!el.qpStat) { return; }
        if (ok) {
            qpFailN = 0; qpStale = false; qpLastOk = Date.now();
            el.qpStat.className = 'qpstat qsok'; el.qpStat.textContent = 'Quip: ultima lettura ' + qpHM() + ' \u00b7 ' + qpSheetName();
        } else {
            el.qpStat.className = 'qpstat qsbad'; el.qpStat.textContent = '\u26A0 Quip: lettura non riuscita alle ' + qpHM() + (why ? ' (' + why + ')' : '') + ' - apri Impostazioni > Apri Quip';
            if (qpFailN++ === 0) { addLog('Quip: lettura non riuscita' + (why ? ' (' + why + ')' : '')); playSound('err'); }
        }
    }
    function qpView() { var v = 'copy'; try { v = String(GM_getValue('sra_quip_view', 'copy')); } catch (e) { v = 'copy'; } return v === 'compact' ? 'compact' : 'copy'; }
    function qpShowTable() {
        if (!el.qp.classList.contains('open')) { qpDirty = true; return; }   // pannello chiuso: non disegno niente
        qpDirty = false;
        var idx = Number(el.qpTab.value), tb = qpTables[idx];
        el.qpPrev.innerHTML = '';
        el.qp.classList.remove('wide');
        if (!tb) { return; }
        if (tb.skipped) { el.qpPrev.appendChild(h('div', { class: 'pnote', text: 'Questa scheda non viene letta: scegline il nome in alto e premi Leggi.' })); return; }
        var rr = qpRows(tb);
        if (rr.err) { el.qpPrev.appendChild(h('div', { class: 'blerr', text: rr.err })); return; }
        var s = rr.st, names = Object.keys(rr.hd.map).join(', ');
        var why = Object.keys(s.skip).map(function (k) { return k + ' ' + s.skip[k]; }).join(', ');
        el.qpPrev.appendChild(h('div', { class: 'qpsum', text: 'Da fare: ' + s.todo + (why ? ' \u00b7 non considerate: ' + why : '') }));
        if (qpView() === 'copy' && tb.look) { qpCopyView(tb, rr); return; }
        el.qpPrev.appendChild(h('div', { class: 'pnote', text: 'Colonne riconosciute: ' + names }));
        var cols = ['cpt', 'chute', 'fnsku', 'title', 'qty', 'ora', 'note', 'bin', 'mod', 'login', 'status'];
        var tbl = h('table', { class: 'qpt' }, [h('thead', {}, [h('tr', {}, [h('th', { text: 'riga' })].concat(cols.map(function (k) { return h('th', { text: k }); })))])]);
        var tbody = h('tbody');
        rr.list.filter(function (o) { return !o.skip; }).slice(0, 15).forEach(function (o) {
            var tr = h('tr', { class: '' }, [h('td', { text: o.n })].concat(cols.map(function (k) { return h('td', { text: o[k] || '' }); })));
            if (o.skip) { tr.title = 'Saltata: ' + o.skip; }
            tbody.appendChild(tr);
        });
        tbl.appendChild(tbody);
        el.qpPrev.appendChild(h('div', { class: 'qpscroll' }, [tbl]));
        if (s.todo > 15) { el.qpPrev.appendChild(h('div', { class: 'pnote', text: 'Mostro le prime 15 righe da fare su ' + s.todo + '.' })); }
    }
    // ---- copia del foglio Quip (sola lettura): stessi colori, righe, larghezze, celle unite, regole di colore
    function qpIdPart(x) { return String(x || '').split('@')[0]; }
    function qpLum(hex) {
        var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim()); if (!m) { return 1; }
        var n = parseInt(m[1], 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
        return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    }
    function qpStyleOf(st, prop) { var m = new RegExp('(?:^|;)\\s*' + prop + '\\s*:\\s*([^;]+)', 'i').exec(st || ''); return m ? m[1].trim() : ''; }
    // colori fissi della copia (non identici a Quip, ma si capisce): intestazione verde, status ok/m/p, note annullata / move normale, righe CPT azzurre
    function qpFixedBg(c, isHead, isSep, col) {
        if (isHead === 'title') { return '#083f91'; }
        if (isHead === 'r1') { return '#ffe600'; }
        if (isHead === 'r2') { return '#37d629'; }
        if (isSep) { return '#3dd4f5'; }
        var t = String(c.t || '').trim().toLowerCase();
        if (col === 'status' && t) {
            if (/^ok(x\d*)?$/.test(t)) { return '#37d629'; }
            if (/^m(x\d*)?$/.test(t)) { return '#ffae00'; }
            if (/^p$/.test(t)) { return '#3dd4f5'; }
        }
        if (col === 'note') {
            if (/annul+at/.test(t)) { return '#f08a8a'; }
            if (/move\s*normale/.test(t)) { return '#9ee9fa'; }
        }
        return '';
    }
    function qpCopyView(tb, rr) {
        var look = tb.look, rows = tb.rows, ncol = 0, colIdx = {}, rowIdx = {}, byIdx = {}, firstK = -1, k, j;
        rows.forEach(function (r, ki) {
            if (r.length > ncol) { ncol = r.length; }
            if (r.rid) { rowIdx[qpIdPart(r.rid)] = ki; }
            r.forEach(function (c, ci) {
                var m = /^temp:s:(temp:C:[^_]+)_(temp:C:\S+)$/.exec(c.id || '');
                if (m && colIdx[m[2]] === undefined) { colIdx[m[2]] = ci; }
            });
        });
        rr.list.forEach(function (o) { byIdx[o.n - 1] = o; if (!o.skip && firstK < 0) { firstK = o.n - 1; } });
        var colName = {}; Object.keys(rr.hd.map).forEach(function (k) { colName[rr.hd.map[k]] = k; });
        var hidc = {}; look.hidc.forEach(function (x) { hidc[x] = true; });
        // celle unite: ancora -> {cs, rs}, celle coperte
        var cover = {}, span = {};
        rows.forEach(function (r, ki) {
            r.forEach(function (c, ci) {
                if (!c.mr) { return; }
                var g = /^qrange\((.*)\)$/.exec(c.mr); if (!g) { return; }
                var p = g[1].split(','); if (p.length < 2) { return; }
                var cs = p[0].split('|'), rs = p[1].split('|');
                var c1 = colIdx[qpIdPart(cs[0])], c2 = colIdx[qpIdPart(cs[1] === undefined ? cs[0] : cs[1])];
                var r1 = rowIdx[qpIdPart(rs[0])], r2 = rowIdx[qpIdPart(rs[1] === undefined ? rs[0] : rs[1])];
                if (c1 === undefined || c2 === undefined || r1 === undefined || r2 === undefined) { return; }
                var ca = Math.min(c1, c2), cb = Math.max(c1, c2), ra = Math.min(r1, r2), rb = Math.max(r1, r2), ncs = 0, nrs = 0, x, y;
                for (x = ca; x <= cb; x++) { if (!hidc[x]) { ncs++; } }
                for (y = ra; y <= rb; y++) { if (rows[y] && !rows[y].hid) { nrs++; } }
                span[ki + ',' + ci] = { cs: Math.max(1, ncs), rs: Math.max(1, nrs) };
                for (y = ra; y <= rb; y++) { for (x = ca; x <= cb; x++) { if (y !== ki || x !== ci) { cover[y + ',' + x] = true; } } }
            });
        });
        var total = 5.5, cols = [h('col', { style: 'width:5.5em' })];
        for (j = 0; j < ncol; j++) { if (hidc[j]) { continue; } var w = look.cw[j] || 6; total += w; cols.push(h('col', { style: 'width:' + w + 'em' })); }
        var thead = h('thead'), tbody = h('tbody'), firstTr = null, firstNo = '', pos = 0;
        rows.forEach(function (r, ki) {
            if (r.hid) { return; }
            var tr = h('tr');
            if (r.head) {
                tr.appendChild(h('th', { class: 'qpmk', text: 'import' }));
                r.forEach(function (c, ci) { if (!hidc[ci]) { tr.appendChild(h('th', { text: ci === 0 ? '' : c.t })); } });
                thead.appendChild(tr); return;
            }
            pos++;
            var o = byIdx[ki], mk = '', cls = '', tip = '';
            var ncy = r.filter(function (c) { return /#3dd4f5/i.test(c.st || ''); }).length;
            var isSep = (o && o.skip === 'separatore') || ncy >= 8;
            if (o) {
                if (o.skip) { mk = o.skip; cls = 'qpskip'; tip = 'Non considerata: ' + o.skip; }
                else { mk = '\u2714 da fare'; cls = 'qptodo'; }
            }
            if (firstK >= 0 && ki < firstK) { cls = ki <= rr.hd.at ? '' : 'qpbefore'; mk = ''; }
            if (ki === firstK) { cls += ' qpfirst'; mk = '\u25bc da qui \u2714'; firstTr = tr; firstNo = (r[0] && r[0].t) || String(ki); }
            tr.className = cls.trim();
            var mkc = h('td', { class: 'qpmk', text: mk }); if (tip) { mkc.title = tip; }
            tr.appendChild(mkc);
            r.forEach(function (c, ci) {
                if (hidc[ci] || cover[ki + ',' + ci]) { return; }
                var hk = ki === rr.hd.at ? 'title' : (ki < rr.hd.at ? (pos === 1 ? 'r1' : pos === 2 ? 'r2' : '') : ''), bg = ci === 0 ? '' : qpFixedBg(c, hk, isSep, colName[ci]), al = qpStyleOf(c.st, 'text-align'), va = qpStyleOf(c.st, 'vertical-align');
                var sty = (bg ? 'background-color:' + bg + ';color:' + (qpLum(bg) < 0.5 ? '#fff' : '#1b1f23') + ';' : '') + (hk ? 'font-weight:700;' : '') + (al ? 'text-align:' + al + ';' : '') + (va ? 'vertical-align:' + va + ';' : '');
                var td = h('td', { text: c.t, style: sty });
                if (/\bbold\b/.test(c.cl)) { td.style.fontWeight = '700'; }
                var sp = span[ki + ',' + ci];
                if (sp) { if (sp.cs > 1) { td.colSpan = sp.cs; } if (sp.rs > 1) { td.rowSpan = sp.rs; } }
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });
        var tbl = h('table', { class: 'qpcp', style: 'width:' + Math.round(total * 10) / 10 + 'em' }, [h('colgroup', {}, cols), thead, tbody]);
        var box = h('div', { class: 'qpcopy' }, [tbl]);
        var goFirst = function () {
            if (!firstTr) { return; }
            var hh = thead.offsetHeight || 24;
            box.scrollTop = Math.max(0, firstTr.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - hh - 70);
        };
        var bar = h('div', { class: 'qprow', style: 'margin-top:6px;flex-wrap:wrap' }, [
            h('button', { class: 'clr', text: 'Vai alla prima da fare', onclick: goFirst }),
            h('span', { class: 'pnote', text: firstTr ? 'Si importa dalla riga ' + firstNo + ' in poi (le righe sopra restano visibili, scorri in su).' : 'Nessuna riga da importare in questa scheda.' })]);
        el.qp.classList.add('wide');
        el.qpPrev.appendChild(bar); el.qpPrev.appendChild(box);
        setTimeout(goFirst, 60);
    }
    function qpStatus(cls, txt) { el.qpMsg.className = cls; el.qpMsg.textContent = txt; }
    function qpShowLog() { el.qpLog.textContent = qpLog.join('\n'); }
    // ---- finestra guidata: collega il Quip (link + token), una volta sola
    var wzMode = 'new', wzBusy = false, wzErrShown = false;
    function eyeBtn(inp) {
        return h('button', { type: 'button', class: 'eye', text: '👁', title: 'Mostra / nascondi', onclick: function () { inp.type = inp.type === 'password' ? 'text' : 'password'; } });
    }
    function wzMsg(cls, t) { el.wzMsg.className = 'wzmsg ' + cls; el.wzMsg.textContent = t; }
    function closeWizard() { el.wz.classList.remove('open'); wzBusy = false; el.wzGo.disabled = false; }
    function showWizard(mode) {
        wzMode = mode;
        el.prioPanel.classList.remove('open'); el.qp.classList.remove('open');
        var hasLink = !!qpThreadId(el.qpUrl.value);
        el.wzUrl.value = el.qpUrl.value; el.wzTok.value = ''; el.wzTok.type = 'password';
        el.wzStep1.style.display = (mode === 'expired' || mode === 'write') && hasLink ? 'none' : '';
        el.wzTitle.textContent = mode === 'expired' ? 'Il token non funziona più' : mode === 'write' ? 'Per scrivere sul Quip serve il token' : mode === 'change' ? 'Cambia Quip / token' : 'Collega il Quip';
        el.wzIntro.textContent = mode === 'expired' ? 'Il token è scaduto o non è valido. Creane uno nuovo, incollalo qui e premi Prosegui.'
            : mode === 'write' ? 'Crea il token, incollalo qui e premi Prosegui: la scrittura sul Quip si accende da sola.'
            : 'Si fa una sola volta. Lo script sceglie da solo la scheda (EARLY, LATE o NIGHT) in base all\'orario.';
        wzMsg('', '');
        el.wzGo.disabled = false; el.wz.classList.add('open');
        setTimeout(function () { (el.wzStep1.style.display === 'none' ? el.wzTok : (hasLink ? el.wzTok : el.wzUrl)).focus(); }, 50);
    }
    function wzGo() {
        if (wzBusy) { return; }
        var link = el.wzUrl.value.trim(), id = qpThreadId(link || el.qpUrl.value);
        var tok = el.wzTok.value.trim().replace(/^Bearer\s+/i, '');
        if (el.wzStep1.style.display !== 'none') { id = qpThreadId(link); }
        if (!id) { wzMsg('bad', 'Il link non sembra quello di un documento Quip (quip-amazon.com/...). Copialo dalla barra del browser, con il Quip aperto.'); return; }
        if ((wzMode === 'write' || wzMode === 'expired') && !tok) { wzMsg('bad', 'Incolla il token qui sopra, poi premi Prosegui.'); return; }
        if (el.wzStep1.style.display !== 'none') { el.qpUrl.value = link; try { GM_setValue('sra_quip_url', link); } catch (e) { /* niente */ } }
        if (tok) { try { GM_setValue('sra_quip_tok', tok); } catch (e) { /* niente */ } el.qpDel.style.display = ''; }
        wzBusy = true; el.wzGo.disabled = true; wzMsg('', 'Controllo il Quip...');
        qpFetch(id).then(function (r) {
            wzBusy = false; el.wzGo.disabled = false;
            if (r.ok) {
                var nm = ''; try { nm = String(r.j.thread.title || ''); } catch (e) { /* niente */ }
                wzErrShown = false; syncAdv(); closeWizard();
                if (wzMode === 'write') { setWrite('on'); qpWLine('Scrittura attivata dalla finestra guidata.'); }
                if (wzMode === 'change') { qpStatus('blok', 'Collegato a: ' + (nm || 'documento Quip') + '.'); }
                else if (!qpOn) { qpStart(true); } else { qpRead({ imp: true }); }
            } else if (r.auth) {
                wzMsg('bad', tok ? 'Quip non accetta questo token. Controlla di averlo copiato tutto e creane uno nuovo se serve.' : 'Quip chiede il token: premi "Crea il token", copialo e incollalo qui sotto.');
            } else { wzMsg('bad', 'Non riesco a leggere il documento: controlla il link e di essere collegato.'); }
        }).catch(function (e) { wzBusy = false; el.wzGo.disabled = false; wzMsg('bad', 'Errore: ' + (e && e.message || e)); });
    }
    function setWrite(m) {
        el.qpWMode.value = m; try { GM_setValue('sra_quip_wmode', m); } catch (e) { /* niente */ }
        el.wrOn.checked = (m === 'on'); if (m !== 'off') { qwSoon(); }
    }
    function syncAdv() {
        if (!el.avUrl) { return; }
        el.avUrl.value = el.qpUrl.value; el.avTok.value = qpToken();
        if (el.qpSheetS && el.qpSheet) { el.qpSheetS.value = el.qpSheet.value; }
    }
    function qpRead(opts) {
        if (qpBusy) { return; }
        var imp = !!(opts && opts.imp === true);
        if (imp) { qpLast = Date.now(); }
        var id = qpThreadId(el.qpUrl.value);
        try { GM_setValue('sra_quip_url', el.qpUrl.value.trim()); GM_setValue('sra_quip_sheet', el.qpSheet.value); } catch (e) { /* niente */ }
        if (!id) { qpStatus('blerr', 'Incolla il link del documento Quip (quip-amazon.com/<codice>/...).'); return; }
        qpBusy = true; el.qpGo.disabled = true; el.qpTokBox.style.display = 'none'; el.qpTab.innerHTML = ''; qpTables = [];
        qpStatus('blem', 'Leggo il Quip...'); el.qpPrev.innerHTML = '';
        qpFetch(id).then(function (r) {
            qpShowLog(); el.qpRawBtn.style.display = qpRaw ? '' : 'none';
            if (!r.ok) {
                var wasStarting = qpStarting;
                qpFailStart(!!r.auth, !r.auth);
                qpMark(false, r.auth ? 'serve il token' : 'risposta non valida');
                if (r.auth && (wasStarting || (qpOn && !wzErrShown))) { wzErrShown = true; showWizard(qpToken() ? 'expired' : 'new'); }
                if (r.auth) {
                    el.qpTokBox.style.display = '';
                    qpStatus('blerr', qpToken() ? 'Quip ha rifiutato il token. Incollane uno nuovo qui sotto.' : 'Quip chiede il token. Incollalo qui sotto (una volta sola).');
                } else { qpStatus('blerr', 'Non riesco a leggere il Quip (vedi i tentativi sotto). Scarica la risposta e mandamela.'); }
                return;
            }
            qpTables = qpParse(r.j.html || '', qpSheetName());
            el.qpTab.innerHTML = '';
            qpTables.forEach(function (t, i) { el.qpTab.appendChild(h('option', { value: String(i), text: t.name + (t.skipped ? ' (non letta)' : ' (' + t.rows.length + ' righe)') })); });
            if (!qpTables.length) { qpFailStart(); qpMark(false, 'nessuna tabella nel documento'); qpStatus('blerr', 'Letto, ma non trovo nessuna tabella nel documento. Scarica la risposta e mandamela.'); return; }
            qpMark(true); wzErrShown = false;
            if (qpOn && autoWanted && !running && !netRetryT && !qpStarting) { qpAutoOn(0); }   // la connessione e' tornata: se Auto si era spento, riparte
            var pi = qpPick(qpSheetName());
            if (pi >= 0) { el.qpTab.value = String(pi); qpStatus('blok', 'Letto con ' + (r.how === 'token' ? 'il token' : 'il tuo login') + ' · scheda ' + qpSheetName()); }
            else { qpStatus('blwarn', 'Letto con ' + (r.how === 'token' ? 'il token' : 'il tuo login') + ', ma non trovo la scheda ' + qpSheetName() + '. Scegline una dall\'elenco.'); }
            qpShowTable();
            if (imp) { qpDoImport(pi, id); }
            if (qpStarting) { if (pi < 0) { qpFailStart(); } else { qpStarting = false; qpAutoOn(0); } }
        }).catch(function (e) { qpFailStart(true, true); qpMark(false, String(e && e.message || e).slice(0, 60)); qpStatus('blerr', 'Errore: ' + (e && e.message || e)); })
          .then(function () { qpBusy = false; el.qpGo.disabled = false; });
    }
    // ---- "Da Quip": interruttore (arancione = spento, verde = acceso)
    function setTogUI() {
        if (!el.tabQ) { return; }
        el.tabQ.className = 'tab qtog' + (qpOn ? ' qon' : '') + (view === 'quip' ? ' cur' : '');
        el.tabQ.title = qpOn ? 'Acceso: legge e importa dal Quip. Per fare i send runner usa ALL SR o accendi Auto. Clicca per spegnere. (barra spaziatrice = aggiorna)' : 'Spento: clicca per leggere il Quip e importare (NON accende Auto da solo).';
    }
    function openQp(msg) {
        el.prioPanel.classList.remove('open'); el.qp.classList.add('open');
        if (qpDirty) { qpShowTable(); }
        if (msg) { qpStatus('blerr', msg); }
    }
    function qpFailStart(skipOpen, transient) {
        if (!qpStarting) { return; }
        if (transient) {   // v2.72: connessione persa all'avvio: Da Quip resta acceso, riprova da solo e intanto parte Auto
            qpStarting = false; qpLast = Date.now() - 1000 * Math.max(30, Number(el.qpEvery.value) || 60) + 15000;
            setTogUI(); qpAutoOn(0); return;
        }
        keepFlag('sra_qp_on', false);
        qpStarting = false; qpOn = false; qpActive = '';
        el.qpAuto.checked = false; try { GM_setValue('sra_quip_auto', false); } catch (e) { /* niente */ }
        setTogUI(); if (skipOpen !== true) { openQp(''); }
    }
    var qpNoAuto = false;   // v2.76: dopo aver ricaricato, se Auto era spento resta spento anche con Da Quip acceso
    function qpAutoOn(n) {
        if (!qpOn || qpNoAuto) { return; }
        if (running) { if (mode !== 'auto' && n < 40) { setTimeout(function () { qpAutoOn(n + 1); }, 800); } return; }
        engine('auto');
    }
    function qpStart(resumeNoAuto) {
        if (!qpThreadId(el.qpUrl.value)) { showWizard('new'); return; }
        qpNoAuto = resumeNoAuto === true;
        qpOn = true; qpStarting = true; qpActive = shiftNow(); keepFlag('sra_qp_on', true);
        el.qpAuto.checked = true; try { GM_setValue('sra_quip_auto', true); } catch (e) { /* niente */ }
        el.qpTurn.style.display = 'none';
        setTogUI();
        qpRead({ imp: true });
        if (qpBusy === false && qpStarting) { qpStarting = false; qpOn = false; keepFlag('sra_qp_on', false); setTogUI(); }
    }
    function qpStop() {
        qpOn = false; qpStarting = false; qpActive = ''; keepFlag('sra_qp_on', false); setAutoWanted(false);
        el.qpAuto.checked = false; try { GM_setValue('sra_quip_auto', false); } catch (e) { /* niente */ }
        el.qpTurn.style.display = 'none';
        if (running && mode === 'auto') { stopFlag = true; el.auto.textContent = 'Mi fermo dopo questo...'; }
        setTogUI();
    }
    function qpTogClick() {
        if (view !== 'quip') { setView('quip'); if (qpOn) { return; } qpStart(true); return; }
        if (!qpOn) { qpStart(true); return; }
        if (qpTurnChanged()) {   // e' passato il turno: passa al foglio nuovo e resta acceso
            qpActive = shiftNow(); el.qpTurn.style.display = 'none';
            qpWLine('Passo al foglio ' + qpActive);
            qpRead({ imp: true }); return;
        }
        qpStop();
    }
    function qpSaveToken() {
        var t = el.qpTok.value.trim().replace(/^Bearer\s+/i, '');
        if (!t) { return; }
        try { GM_setValue('sra_quip_tok', t); } catch (e) { /* niente */ }
        el.qpTok.value = ''; el.qpDel.style.display = '';
        qpRead();
    }
    function recUI() {
        var n = rec.data.length;
        el.recBtn.textContent = rec.on ? 'Ferma registrazione' : 'Avvia registrazione';
        el.recBtn.className = rec.on ? 'stopb' : 'cp';
        el.recInfo.textContent = (rec.on ? 'Sta registrando' : 'Ferma') + ' \u00b7 risposte di POPS salvate: ' + n + (n >= rec.max ? ' (tiene le ultime ' + rec.max + ')' : '');
        el.recDl.disabled = !n; el.recClr.disabled = !n;
        el.recBadge.style.display = rec.on ? '' : 'none';
    }
    function recToggle() {
        rec.on = !rec.on; recUI();
        setMsg(rec.on ? 'work' : 'ok', rec.on ? 'Registrazione POPS accesa' : 'Registrazione POPS fermata', rec.on ? 'lavora normalmente, poi Ferma e Scarica' : rec.data.length + ' risposte salvate: premi Scarica registrazione');
    }
    function recDownload() {
        if (!rec.data.length) { return; }
        var meta = { script: 'SRA', version: SR_VERSION, saved: new Date().toISOString(), rows: rows.map(function (r) { return { id: r.id, fnsku: r.fnsku, title: r.title, qty: r.qty, bin: r.bin, done: r.done, bins: r.bins, status: r.status }; }) };
        var blob = new Blob([JSON.stringify({ meta: meta, calls: rec.data }, null, 1)], { type: 'application/json' }), a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = 'sra_pops_rec_' + new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19) + '.json';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    }
    function qpDownload() {
        var blob = new Blob([qpRaw], { type: 'text/plain' }), a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = 'quip_risposta_grezza.txt';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    }

    // ---- importa le righe da fare dal Quip e scrivi i risultati (bin, mod, status)
    var qpLast = 0;
    var qpTail = {};   // righe del Quip dopo l'ultima riga della tabella (solo da vedere)
    var qw = { busy: false, log: [], errAt: 0, timer: 0 };
    function qwMode() { try { return String(GM_getValue('sra_quip_wmode', 'off')); } catch (e) { return 'off'; } }
    function qwSleep(ms) { return new Promise(function (res) { setTimeout(res, ms); }); }
    function qpWLine(m) {
        var d = new Date(), z = function (n) { return ('0' + n).slice(-2); };
        qw.log.unshift(z(d.getHours()) + ':' + z(d.getMinutes()) + ':' + z(d.getSeconds()) + ' ' + m);
        qw.log = qw.log.slice(0, 10);
        if (el.qpWLog) { el.qpWLog.textContent = qw.log.join('\n'); }
        addLog('Quip: ' + m);
    }
    function qpFirstBin(t) { return String(t || '').trim().split(/\s+/)[0] || ''; }
    function qpDoImport(pi, id) {
        if (pi < 0) { qpWLine('Import: non trovo la scheda ' + qpSheetName()); return; }
        var rr = qpRows(qpTables[pi]);
        if (rr.err) { qpWLine('Import: ' + rr.err); return; }
        var n = qpImport(rr.list, qpSheetName(), id);
        qpWLine('Import ' + qpSheetName() + ': ' + n.added + ' nuove, ' + n.upd + ' aggiornate, ' + n.removed + ' tolte' + (n.worked ? ' \u00b7 ' + n.worked + ' gia\' lavorate (non riprese)' : ''));
    }
    function qpImport(list, sheet, thread) {
        var todo = list.filter(function (o) { return !o.skip && o.rid; });
        var ids = {}; todo.forEach(function (o) { ids[o.rid] = o; });
        var n = { added: 0, upd: 0, removed: 0, worked: 0 };
        var have = {}; rows.forEach(function (r) { if (r.q) { have[r.q.thread + '|' + r.q.sheet + '|' + r.q.rid] = 1; } });
        todo = todo.filter(function (o) { var k = thread + '|' + sheet + '|' + o.rid; if (qworked[k] && !have[k]) { n.worked++; return false; } return true; });
        rows = rows.filter(function (r) {
            if (!r.q || r.q.sheet !== sheet || r.q.thread !== thread) { return true; }
            if (ids[r.q.rid] || r.done || r.bins.length || r.state === 'work') { return true; }
            n.removed++; return false;
        });
        var by = {}; rows.forEach(function (r) { if (r.q) { by[r.q.thread + '|' + r.q.rid] = r; } });
        var ordMap = {}; list.forEach(function (o, i) { if (o.rid) { ordMap[o.rid] = i; } });
        // riga che divide i CPT nel Quip: ogni riga importata ricorda quella sopra di lei
        // e cosa c'e' tra lei e la riga precedente della tabella (righe vuote e righe divisorie, nello stesso ordine del Quip)
        var sepOf = {}, curSep = null, preOf = {}, prevOf = {}, acc = [], lastAnchor = '', loginOf = {}, qstOf = {}, qnOf = {};
        var keep = {}; todo.forEach(function (o) { keep[o.rid] = 1; });
        var lqI = azLoginQueue();   // login messo con l'Aztec e non ancora scritto nel Quip: resta
        list.forEach(function (o) { var qk = lqI[thread + '|' + sheet + '|' + o.rid]; if (o.rid && qk && !String(o.login || '').replace(/\u200b/g, '').trim()) { o.login = qk.login; } });
        list.forEach(function (o) {
            for (var b = 0; b < Math.min(o.blankBefore || 0, 30); b++) { acc.push({ t: 'b', qn: (o.blankNs || [])[b] || 0 }); }
            if (o.skip === 'separatore') {
                curSep = { id: o.rid || ('n' + o.n), txt: o.sepTxt || o.cpt || '' };
                acc.push({ t: 's', id: curSep.id, txt: curSep.txt, qn: o.qn || 0 });
                return;
            }
            if (o.rid) { sepOf[o.rid] = curSep; }
            if (o.rid) { loginOf[o.rid] = String(o.login || '').trim(); qstOf[o.rid] = String(o.status || '').trim(); qnOf[o.rid] = o.qn || 0; }
            if (o.rid && (keep[o.rid] || by[thread + '|' + o.rid])) {   // riga che sta nella tabella
                preOf[o.rid] = acc; prevOf[o.rid] = lastAnchor; acc = []; lastAnchor = o.rid;
                return;
            }
            // riga del Quip che lo script non lavora: si vede in grigio, al suo posto
            var why = o.skip || 'gia\' lavorata';
            acc.push({ t: 'g', cpt: o.cpt, chute: o.chute, fnsku: o.fnsku, title: o.title, qty: o.qty, ora: o.ora, note: o.note,
                bin: o.bin, mod: o.mod, status: String(o.status || '').trim(), why: why, login: String(o.login || '').trim(), rid: o.rid || '', qn: o.qn || 0 });
        });
        // login del Quip (per il codice Aztec: le righe con un login si saltano)
        rows.forEach(function (r) {
            if (!r.q || r.q.thread !== thread || r.q.sheet !== sheet || loginOf[r.q.rid] === undefined) { return; }
            if ((r.q.login || '') !== loginOf[r.q.rid]) { r.q.login = loginOf[r.q.rid]; n.sepChg = true; }
            if ((r.q.qst || '') !== (qstOf[r.q.rid] || '')) { r.q.qst = qstOf[r.q.rid] || ''; n.sepChg = true; }   // status scritto nel Quip
            r.q.qn = qnOf[r.q.rid] || 0;   // numero di riga nel Quip (per dire dove incollare)
        });
        // righe in fondo al Quip dopo l'ultima riga della tabella
        var nt = { thread: thread, sheet: sheet, after: lastAnchor, items: acc };
        if (JSON.stringify(qpTail[thread + '|' + sheet] || null) !== JSON.stringify(nt)) { qpTail[thread + '|' + sheet] = nt; n.sepChg = true; }
        // righe gia' nella tabella ma non piu' da fare nel Quip (es. fatte, ora con status): aggiorno anche loro
        Object.keys(by).forEach(function (k) {
            var r = by[k]; if (!r.q || r.q.thread !== thread || r.q.sheet !== sheet || keep[r.q.rid] || preOf[r.q.rid] === undefined) { return; }
            var sp0 = sepOf[r.q.rid] || null, np = JSON.stringify(preOf[r.q.rid]);
            if (JSON.stringify(r.q.pre || []) !== np || r.q.prevRid !== prevOf[r.q.rid] || r.q.sepId !== (sp0 ? sp0.id : '')) {
                r.q.pre = preOf[r.q.rid]; r.q.prevRid = prevOf[r.q.rid]; r.q.sepId = sp0 ? sp0.id : ''; r.q.sepTxt = sp0 ? sp0.txt : ''; n.sepChg = true;
            }
        });
        // v2.85: righe incollate a mano (senza q) abbinate alle stesse righe del Quip, cosi' Da Quip non fa doppioni
        function manKey(x) { return [String(x.cpt || '').trim().toLowerCase(), String(x.fnsku || '').replace(/\u200b/g, '').trim().toLowerCase(), String(x.title || '').replace(/\s+/g, ' ').trim().toLowerCase()].join('\u0001'); }
        var manMap = {};
        if (dedupe) { rows.forEach(function (r) { if (!r.q && !r.done && !r.bins.length && r.state !== 'work') { var mk = manKey(r); (manMap[mk] = manMap[mk] || []).push(r); } }); }
        todo.forEach(function (o) {
            var bad = /#(ERROR|REF|N\/A|VALUE|NAME)/i.test(o.fnsku);
            var base = { cpt: o.cpt, chute: o.chute, fnsku: bad ? '' : o.fnsku, title: o.title, qtn: o.qty, ora: o.ora,
                note: o.note + (bad ? ' [FNSku con errore nel Quip]' : ''), bin: qpFirstBin(o.bin), mod: normMod(o.mod) };
            var sp = sepOf[o.rid] || null;
            var q = { thread: thread, sheet: sheet, rid: o.rid, cid: o.cid, orig: { bin: String(o.bin || '').trim(), mod: String(o.mod || '').trim(), title: String(o.title || '').replace(/\u200b/g, '').trim(), note: String(o.note || '').trim() },
                sepId: sp ? sp.id : '', sepTxt: sp ? sp.txt : '', pre: preOf[o.rid] || [], prevRid: prevOf[o.rid] || '' };
            var ex = by[thread + '|' + o.rid];
            if (ex) {
                ex.q.cid = o.cid; ex.q.orig.title = String(o.title || '').replace(/\u200b/g, '').trim(); ex.q.orig.note = String(o.note || '').trim();
                if (ex.q.sepId !== q.sepId || ex.q.sepTxt !== q.sepTxt || ex.q.prevRid !== q.prevRid || JSON.stringify(ex.q.pre || []) !== JSON.stringify(q.pre)) {
                    ex.q.sepId = q.sepId; ex.q.sepTxt = q.sepTxt; ex.q.pre = q.pre; ex.q.prevRid = q.prevRid; n.sepChg = true;
                }
                if (o.qdone && ex.done < ex.qty && !ex.bins.length && ex.state !== 'work') {   // nel Quip ora ha la m: la segno fatta
                    qpMarkDone(ex, o); n.upd++; return;
                }
                if (!ex.done && !ex.bins.length && ex.state !== 'work') {
                    var ch = false;
                    ['cpt', 'chute', 'fnsku', 'title', 'qtn', 'ora', 'note', 'bin', 'mod'].forEach(function (k) {
                        if (k === 'title' && !base.title && (ex.tfc || ex.tfr || ex.tman)) { return; }
                        if (k === 'title' && base.title && (ex.tfc || ex.tfr || ex.tman) && base.title === qwShortTitle(ex.title)) { return; }   // nel Quip c'e' la descrizione corta scritta da SRA: tengo quella intera
                        if (String(ex[k] || '') !== String(base[k] || '')) { ex[k] = base[k]; ch = true; if (k === 'title') { ex.tfc = false; ex.tfr = false; ex.tman = false; } }
                    });
                    if (ch) { ex.q.orig = q.orig; ex.modFound = false; ex.modTried = false; n.upd++; }
                }
                return;
            }
            var qy = parseInt(o.qty, 10);
            if (dedupe) {
                var ma = manMap[manKey(base)];
                if (ma && ma.length) {   // c'era gia' questa riga incollata a mano: le aggancio il Quip, non la duplico
                    var mr = ma.shift(); mr.q = q;
                    ['cpt', 'chute', 'fnsku', 'title', 'qtn', 'ora', 'note', 'bin', 'mod'].forEach(function (k) { if (base[k] !== undefined && String(base[k]) !== '') { mr[k] = base[k]; } });
                    mr.qty = qy > 0 ? qy : (mr.qty || 1); mr.modFound = false; mr.modTried = false; n.upd++;
                    return;
                }
            }
            var r = Object.assign({}, base, { qty: qy > 0 ? qy : 1, id: nextId++, done: 0, bins: [], pianos: [], status: '', forced: false, modFound: false, lpns: [],
                state: 'wait', err: '', blocked: false, claims: [], cands: [], ambiguous: false, q: q });
            if (o.qdone) { qpMarkDone(r, o); }
            var kk = ordMap[o.rid], bi = -1, bo = -1, ai = -1, ao = Infinity;   // vicine nel Quip: la riga nuova va tra loro
            rows.forEach(function (x, i) {
                if (!x.q || x.q.sheet !== sheet || x.q.thread !== thread) { return; }
                var ox = ordMap[x.q.rid]; if (ox === undefined) { return; }
                if (ox < kk && ox > bo) { bo = ox; bi = i; }
                if (ox > kk && ox < ao) { ao = ox; ai = i; }
            });
            rows.splice(bi >= 0 ? bi + 1 : (ai >= 0 ? ai : rows.length), 0, r); n.added++;
        });
        if (n.sepChg && !(n.added || n.upd || n.removed)) { save(); renderTable(); }
        if (n.added || n.upd || n.removed) {
            fillMods(); save(); computeClaims(); renderTable();
            if (n.added && !running) { quipRefresh(); }
        }
        return n;
    }
    // riga con la m nel Quip: fatta, con bin e mod presi dal Quip; niente da riscrivere nel Quip
    function qpMarkDone(r, o) {
        var bl = String(o.bin || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
        var ml = String(o.mod || '').split(/\n+/).map(function (x) { return normMod(x.trim()); }).filter(Boolean);
        r.done = r.qty; r.status = String(o.status || '').trim(); r.state = 'done'; r.err = ''; r.claims = []; r.cands = [];
        r.bins = bl; r.pianos = bl.map(function (b, i) { return ml.length === bl.length ? ml[i] : (ml[0] || ''); });
        r.fromQuipDone = true;
        r.qw = qwTarget(r) || {};
    }
    // v2.77: descrizione corta come quelle del PS nel Quip: 15 caratteri e "…"
    function qwShortTitle(x) {
        var t = String(x || '').replace(/\s+/g, ' ').trim();
        return t.length > 16 ? t.slice(0, 15).replace(/[\s,.;:\-]+$/, '') + '\u2026' : t;
    }
    // v2.78: se nel Quip c'e' la p (articolo gia' prelevato), a send runner finito si scrive ok (la formula del Quip colora di verde).
    // Con quantita' > 1 la p resta finche' non sono fatti tutti.
    function qwStatusFor(r, qst) {
        var p = /^p$/i.test(String(qst || '').trim());
        if (!p) { return r.status; }
        return r.done >= r.qty ? 'ok' : '';
    }
    function qwTarget(r) {
        var t = {}, nb = uBins(r).bins.join('\n'), ob = String(r.q.orig.bin || '').trim();
        if (r.done && r.status) {
            var pianoOk = !(r.pianos.length !== r.bins.length || r.pianos.some(function (x) { return !x; }));
            if (nb && nb !== ob) {
                if (pianoOk) { t.bin = nb; t.mod = pianoCell(r); }   // senza piano si aspetta
            }
            if (!(nb && nb !== ob) || pianoOk) { var sv = qwStatusFor(r, r.q.qst); if (sv) { t.status = sv; } }
        }
        // riga ottimizzata (Ottimizza bin) non ancora fatta: scrivo nel Quip il bin trovato dalla Dashboard (+ mod),
        // al posto di quello di PS. Niente status (il move non e' stato fatto). Se poi esce il send runner e lo fa da
        // un altro bin, ci pensa il ramo sopra (r.done && r.status) a riscrivere il bin davvero usato.
        if (!r.done && r.optimized) {
            var nbOpt = copyBins(r).bins.join('\n');
            if (nbOpt && nbOpt !== ob && r.mod) { t.bin = nbOpt; t.mod = r.mod; }
        }
        // descrizione trovata dallo script (FC Research o POPS) dove nel Quip mancava
        if (r.title && (r.tfr || r.tfc || r.tman) && r.q.orig.title === '' && r.q.cid && r.q.cid.title) { t.title = qwShortTitle(r.title); }
        // send runner fatto da un LPN: scrivo il codice LPN nella colonna Note del Quip.
        // Se nella nota c'e' gia' un LPN (anche diverso), lo SOSTITUISCO con quello usato; il resto della nota di PS resta.
        if (r.done && (r.lpns && r.lpns.length) && r.q.cid && r.q.cid.note) {
            var curNote = String(r.q.orig.note || '');
            // tolgo un eventuale "LPN: xxx" o "LPNxxx" gia' presente (codice in maiuscolo/cifre), poi pulisco separatori
            var baseNote = curNote.replace(/[Ll][Pp][Nn]\s*:?\s*[A-Z0-9][A-Z0-9-]*(?:\s*,\s*[A-Z0-9][A-Z0-9-]*)*/g, '')
                .replace(/\s{2,}/g, ' ').replace(/^[\s,|]+|[\s,|]+$/g, '').trim();
            var newNote = (baseNote ? baseNote + ' ' : '') + 'LPN: ' + r.lpns.join(', ');
            if (newNote !== curNote) { t.note = newNote; }
        }
        // v4.22: login rimosso per uno swap del bin di default -> lo cancello anche nella colonna login del Quip
        if (r.swapClearedLogin && r.q.cid && r.q.cid.login) { t.login = ''; }
        return Object.keys(t).length ? t : null;
    }
    function qwPending(r) {
        if (!r.q || r.qskip) { return null; }
        var t = qwTarget(r); if (!t) { return null; }
        var w = r.qw || {};
        return { t: t, pending: Object.keys(t).filter(function (k) { return t[k] !== w[k]; }) };
    }
    var QW_ID0 = function (c) { return c; };
    var QW_ID1 = function (c) { return String(c).replace(/temp:/g, ''); };
    var QW_HTML = function (t) { return esc(t).replace(/\n/g, '<br>'); };
    var QW_MD = function (t) { return String(t).replace(/\n/g, '  \n'); };
    // v2.75: status e login vanno al centro della cella, come quando li scrivi a mano.
    // Si provano piu' modi di scrivere "al centro"; quello che funziona si ricorda (sra_quip_cvar).
    var QW_CENTER = [
        function (h) { return '<p style="text-align: center;">' + h + '</p>'; },
        function (h) { return '<span class="align-center">' + h + '</span>'; },
        function (h) { return '<div style="text-align:center">' + h + '</div>'; }
    ];
    var QW_CKEYS = { status: 1, login: 1 };
    function qwCVar() { var i = 0; try { i = Number(GM_getValue('sra_quip_cvar', 0)); } catch (e) { i = 0; } return isNaN(i) ? 0 : i; }   // -1 = nessuno funziona: scrive normale
    var QW_VARS = [
        { n: 'html', f: 'html', w: QW_HTML, id: QW_ID0 },
        { n: 'markdown', f: 'markdown', w: QW_MD, id: QW_ID0 },
        { n: 'html, id senza temp:', f: 'html', w: QW_HTML, id: QW_ID1 },
        { n: 'markdown, id senza temp:', f: 'markdown', w: QW_MD, id: QW_ID1 }
    ];
    // v2.52: la scrittura mandava "operation" invece di "location" e Quip non sostituiva la cella:
    // si riparte dal primo formato e si riprova da capo
    (function () {
        try {
            if (GM_getValue('sra_quip_locfix', 0) !== 1) { GM_setValue('sra_quip_wvar', 0); GM_setValue('sra_quip_wok', false); GM_setValue('sra_quip_locfix', 1); }
        } catch (e) { /* niente */ }
    })();
    function qwVarIdx() { var i = 0; try { i = Number(GM_getValue('sra_quip_wvar', 0)) || 0; } catch (e) { i = 0; } return i >= 0 && i < QW_VARS.length ? i : 0; }
    function qwEdit(thread, sectionId, text, vi, center) {
        var tok = qpToken(), v = QW_VARS[vi];
        if (!tok) { return Promise.reject(new Error('per scrivere serve il token di Quip')); }
        var enc = encodeURIComponent, content = v.w(text), cv = qwCVar();
        if (center && v.f === 'html' && cv >= 0 && cv < QW_CENTER.length) { content = QW_CENTER[cv](content); }
        return qwPost(thread, v.id(sectionId), v.f, content);
    }
    function qwPost(thread, sid, fmt, content) {
        var tok = qpToken(), enc = encodeURIComponent;
        if (!tok) { return Promise.reject(new Error('per scrivere serve il token di Quip')); }
        var body = 'thread_id=' + enc(thread) + '&section_id=' + enc(sid) + '&format=' + fmt + '&location=4&content=' + enc(content);   // location 4 = REPLACE_SECTION (sostituisce la cella)
        return new Promise(function (res, rej) {
            GM_xmlhttpRequest({ method: 'POST', url: QP_HOSTS[1] + '/1/threads/edit-document', data: body, timeout: 30000,
                headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Authorization': 'Bearer ' + tok, 'Accept': 'application/json' },
                onload: function (r) {
                    var j = qpJson(r.responseText);
                    if (r.status === 200 && j && !j.error) { res({ j: j, text: String(r.responseText || '') }); }
                    else { rej(new Error('Quip ha risposto ' + r.status + ': ' + String(r.responseText || '').slice(0, 200))); }
                },
                onerror: function () { rej(new Error('rete/CORS')); }, ontimeout: function () { rej(new Error('timeout')); } });
        });
    }
    function qwSoon() { clearTimeout(qw.timer); qw.timer = setTimeout(function () { qwFlush(false); }, 5000); }
    function qwNorm(x) { return String(x || '').replace(/\s+/g, ' ').trim(); }
    // legge il Quip e restituisce { "thread|SCHEDA|riga": riga }
    async function qwRead(threads, only, cacheMs) {
        var fresh = {};
        for (var th in threads) {
            var f = await qpFetch(th, cacheMs);
            if (!f.ok) { throw new Error('non riesco a rileggere il Quip'); }
            qpParse(f.j.html || '', only).forEach(function (tb) {
                if (tb.skipped) { return; }
                var rr = qpRows(tb);
                if (!rr.err) { rr.list.forEach(function (o) { fresh[th + '|' + tb.name.toUpperCase() + '|' + o.rid] = o; }); }
            });
        }
        return fresh;
    }
    // ------------------------------------------------------------ v2.79: test del colore dello status
    // Scrive "m" in 8 modi diversi su 8 righe vuote scelte dall'utente, poi rilegge il Quip e guarda quale diventa arancione e dopo quanto.
    var QT_VARS = [
        { n: 'html normale', f: 'html', c: function () { return 'm'; } },
        { n: 'html centrata (p)', f: 'html', c: function () { return QW_CENTER[0]('m'); } },
        { n: 'html centrata (span)', f: 'html', c: function () { return QW_CENTER[1]('m'); } },
        { n: 'html centrata (div)', f: 'html', c: function () { return QW_CENTER[2]('m'); } },
        { n: 'markdown', f: 'markdown', c: function () { return 'm'; } },
        { n: 'html, id senza temp:', f: 'html', c: function () { return 'm'; }, id1: true },
        { n: 'html + riscritta dopo 8 s', f: 'html', c: function () { return 'm'; }, twice: true },
        { n: 'centrata (p) + riscritta', f: 'html', c: function () { return QW_CENTER[0]('m'); }, twice: true }
    ];
    var qt = { busy: false, res: [], stop: false };
    function qtSave(o) { try { GM_setValue('sra_qtest', JSON.stringify(o || null)); } catch (e) { /* niente */ } }
    function qtLoad() { try { return JSON.parse(GM_getValue('sra_qtest', 'null')); } catch (e) { return null; } }
    function qtShow(head) {
        var t = '<b>' + esc(head || '') + '</b>';
        if (qt.res.length) {
            t += '<table class="qttab"><tr><th>Riga</th><th>Modo</th><th>m</th><th>Centrata</th><th>Formato</th><th>Arancione</th></tr>' + qt.res.map(function (x) {
                return '<tr><td>' + x.qn + '</td><td>' + esc(x.n) + '</td><td>' + (x.err ? '<span style="color:#c0392b">errore</span>' : x.txt ? '\u2713' : '\u2013') + '</td><td>' + (x.cen ? '\u2713' : '\u2013') +
                    '</td><td>' + (x.fm ? '\u2713' : '\u2013') + '</td><td>' + (x.bgAt ? '<b style="color:#c77700">dopo ' + x.bgAt + ' s</b>' : (x.err ? '' : 'non ancora')) + '</td></tr>';
            }).join('') + '</table>';
        }
        el.qtOut.innerHTML = t;
    }
    async function qtRows(thread, sheet) {
        var f = await qpFetch(thread);
        if (!f.ok) { throw new Error(f.auth ? 'token Quip non valido' : 'non riesco a leggere il Quip'); }
        var tb = (qpParse(f.j.html || '', sheet) || []).filter(function (x) { return !x.skipped && x.name.toUpperCase() === sheet.toUpperCase(); })[0];
        if (!tb) { throw new Error('non trovo la scheda ' + sheet); }
        var hd = qpHeader(tb.rows);
        if (!hd || hd.map.status === undefined) { throw new Error('non trovo la colonna status in ' + sheet); }
        var by = {};
        tb.rows.slice(hd.at + 1).forEach(function (r) { var t = r[0] ? String(r[0].t || '').trim() : ''; if (/^\d+$/.test(t)) { by[Number(t)] = r; } });
        return { by: by, si: hd.map.status };
    }
    async function qtStart() {
        if (qt.busy) { return; }
        var thread = qpThreadId(el.qpUrl.value), sheet = el.qtSheet.value, start = Number(el.qtRow.value);
        if (!thread) { qtShow('Manca il link del Quip.'); return; }
        if (!qpToken()) { qtShow('Serve il token di Quip (Cambia Quip / token).'); return; }
        if (!(start > 0)) { qtShow('Scrivi il numero della prima riga di prova.'); return; }
        if (!confirm('Scrivo "m" nella colonna status del foglio ' + sheet + ', righe ' + start + '-' + (start + QT_VARS.length - 1) + ' (devono essere vuote). Procedo?')) { return; }
        qt.busy = true; qt.stop = false; qt.res = [];
        el.qtGo.disabled = true; el.qtClr.disabled = true;
        try {
            qtShow('Controllo che le righe siano vuote...');
            var rd = await qtRows(thread, sheet), sids = [];
            for (var k = 0; k < QT_VARS.length; k++) {
                var r = rd.by[start + k];
                if (!r) { throw new Error('la riga ' + (start + k) + ' non esiste nel foglio ' + sheet); }
                var full = r.slice(1).filter(function (c) { return String(c.t || '').trim(); });
                if (full.length) { throw new Error('la riga ' + (start + k) + ' non e\' vuota (' + String(full[0].t).slice(0, 20) + '): scegli righe vuote'); }
                sids.push(r[rd.si].id);
            }
            qtSave({ thread: thread, sheet: sheet, start: start, sids: sids, at: Date.now() });
            var t0 = Date.now();
            for (k = 0; k < QT_VARS.length; k++) {
                var v = QT_VARS[k], x = { qn: start + k, n: v.n, sid: sids[k] };
                qt.res.push(x);
                qtShow('Scrivo la riga ' + x.qn + ' (' + v.n + ')...');
                try { await qwPost(thread, v.id1 ? QW_ID1(sids[k]) : sids[k], v.f, v.c()); x.at = Date.now(); }
                catch (e) { x.err = e.message; qpWLine('Test riga ' + x.qn + ': ' + e.message); }
                await qwSleep(1200);
            }
            await qwSleep(8000);
            for (k = 0; k < QT_VARS.length; k++) {   // il "tocco": seconda scrittura uguale
                if (QT_VARS[k].twice && !qt.res[k].err) { try { await qwPost(thread, sids[k], QT_VARS[k].f, QT_VARS[k].c()); } catch (e) { /* niente */ } await qwSleep(1200); }
            }
            for (var round = 0; round < 17 && !qt.stop; round++) {   // controlla per circa 4 minuti
                var chk = await qtRows(thread, sheet);
                qt.res.forEach(function (x) {
                    var r2 = chk.by[x.qn], c = r2 ? r2[chk.si] : null;
                    if (!c) { return; }
                    x.txt = qpNorm(c.t) === 'm';
                    x.cen = /text-align:\s*center|align-center/i.test(String(c.st || '') + ' ' + String(c.cl || '') + ' ' + String(c.ic || ''));
                    x.fm = /\S/.test(c.fm || '');
                    if (!x.bgAt && qpCellBg(c)) { x.bgAt = Math.round((Date.now() - (x.at || t0)) / 1000); }
                });
                var left = qt.res.filter(function (x) { return !x.err && !x.bgAt; }).length;
                qtShow(left ? 'Controllo ' + (round + 1) + '/17: ' + left + ' righe ancora bianche (ricontrollo tra 15 s)' : 'Tutte le righe sono diventate arancioni');
                if (!left) { break; }
                await qwSleep(15000);
            }
            var best = qt.res.filter(function (x) { return x.bgAt; }).sort(function (a, b) { return a.bgAt - b.bgAt; });
            qtShow(best.length ? 'Fine test. Piu\' veloce: riga ' + best[0].qn + ' (' + best[0].n + '), arancione dopo ' + best[0].bgAt + ' s. Ora puoi svuotare le righe di prova.'
                : 'Fine test: nessuna riga e\' diventata arancione in 4 minuti. Controlla che una m scritta a mano su quelle righe si colori. Poi svuota le righe di prova.');
            qpWLine('Test colore: ' + qt.res.map(function (x) { return x.qn + ' ' + x.n + ' = ' + (x.err ? 'errore' : x.bgAt ? x.bgAt + 's' : 'bianca'); }).join(' | '));
        } catch (e) { qtShow('Test fermato: ' + e.message); }
        qt.busy = false; el.qtGo.disabled = false; el.qtClr.disabled = false;
    }
    async function qtClear() {
        var o = qtLoad();
        if (!o || !o.sids || !o.sids.length) { qtShow('Non ci sono righe di prova da svuotare.'); return; }
        if (qt.busy) { qt.stop = true; qtShow('Fermo il controllo, poi svuoto...'); return; }
        qt.busy = true; el.qtGo.disabled = true; el.qtClr.disabled = true;
        var bad = 0;
        for (var k = 0; k < o.sids.length; k++) {
            try { await qwPost(o.thread, o.sids[k], 'html', ''); }
            catch (e) { try { await qwPost(o.thread, o.sids[k], 'html', '\u200b'); } catch (e2) { bad++; } }
            await qwSleep(1000);
        }
        if (!bad) { qtSave(null); }
        qtShow(bad ? 'Non sono riuscito a svuotare ' + bad + ' celle: cancellale a mano (foglio ' + o.sheet + ', dalla riga ' + o.start + ').' : 'Righe di prova svuotate (foglio ' + o.sheet + ', righe ' + o.start + '-' + (o.start + o.sids.length - 1) + ').');
        qt.busy = false; el.qtGo.disabled = false; el.qtClr.disabled = false;
    }
    async function qwFlush(force) {
        var mode = qwMode();
        if (mode === 'off') { if (force) { qpWLine('Scrittura spenta: scegli Simulazione o Attiva nel menu qui accanto.'); } return; }
        if (qw.busy) { if (force) { qpWLine('Scrittura gia\' in corso, aspetta un momento.'); } return; }
        if (!force && Date.now() - qw.errAt < 60000) { return; }
        var todo = rows.filter(function (r) { var p = qwPending(r); return p && p.pending.length; });
        var lq = azLoginQueue(), lkeys = Object.keys(lq);
        if (!todo.length && !lkeys.length) { if (force) { qpWLine('Niente da scrivere'); } return; }
        qw.busy = true;
        try {
            var threads = {}, sheets = {};
            todo.forEach(function (r) { threads[r.q.thread] = 1; sheets[r.q.sheet] = 1; });
            lkeys.forEach(function (k) { threads[lq[k].thread] = 1; sheets[lq[k].sheet] = 1; });
            var only = Object.keys(sheets).length === 1 ? Object.keys(sheets)[0] : '';
            var fresh = await qwRead(threads, only, 30000);
            var vi = qwVarIdx(), written = [], first = true;
            for (var i = 0; i < todo.length; i++) {
                var r = todo[i], pr = qwPending(r);
                if (!pr || !pr.pending.length) { continue; }
                var t = pr.t, o = fresh[r.q.thread + '|' + String(r.q.sheet).toUpperCase() + '|' + r.q.rid];
                if (!o) { r.qskip = 'riga non trovata nel Quip'; qpWLine('Non scrivo ' + shortTitle(r) + ': riga non trovata nel Quip'); continue; }
                var st = String(o.status || '').trim().toLowerCase();
                if (st && !/^(mx?\d*|p)$/.test(st)) { r.qskip = 'status ' + o.status; qpWLine('Non scrivo ' + shortTitle(r) + ': nel Quip ha gia\' status "' + o.status + '"'); continue; }
                var cur = String(o.bin || '').trim(), ob = String(r.q.orig.bin || '').trim();
                if (r.done && cur !== ob && cur !== t.bin && cur !== String((r.qw && r.qw.bin) || '')) {
                    r.qskip = 'bin cambiato nel Quip'; qpWLine('Non scrivo ' + shortTitle(r) + ': il BIN nel Quip e\' stato cambiato da qualcuno'); continue;
                }
                r.q.cid = o.cid;
                if (pr.pending.indexOf('status') >= 0 || /^p$/i.test(st)) {   // status ricalcolato su quello che c'e' adesso nel Quip (p -> ok)
                    var sv2 = qwStatusFor(r, st);
                    if (sv2) { t.status = sv2; if (pr.pending.indexOf('status') < 0 && (r.qw || {}).status !== sv2) { pr.pending.push('status'); } }
                    else { delete t.status; pr.pending = pr.pending.filter(function (k) { return k !== 'status'; }); }
                    if (!pr.pending.length) { continue; }
                }
                var curT = String(o.title || '').replace(/\u200b/g, '').trim();
                if (curT && pr.pending.indexOf('title') >= 0) {   // nel frattempo qualcuno ha scritto la descrizione: non la tocco
                    r.q.orig.title = curT; pr.pending = pr.pending.filter(function (k) { return k !== 'title'; }); delete t.title;
                    if (!pr.pending.length) { continue; }
                }
                if (mode === 'sim') {
                    var sig = JSON.stringify(t);
                    if (r.qsim !== sig) {
                        r.qsim = sig;
                        qpWLine('[simulazione] ' + shortTitle(r) + ' → ' + pr.pending.map(function (k) { return k + '=' + String(t[k]).replace(/\n/g, ' + '); }).join(', '));
                    }
                    continue;
                }
                for (var j = 0; j < pr.pending.length; j++) {
                    var k = pr.pending[j], cid = r.q.cid[k];
                    if (!cid) { r.qskip = 'cella ' + k + ' senza id'; qpWLine('Non scrivo ' + shortTitle(r) + ': manca l\'id della cella ' + k); break; }
                    if (qwNorm(String((o[k] === undefined ? '' : o[k])).replace(/\u200b/g, '')) === qwNorm(t[k])) {   // v2.83: gia' giusto nel Quip, non riscrivo (risparmia il download della risposta)
                        r.qw = r.qw || {}; r.qw[k] = t[k]; continue;
                    }
                    qpWLine('Scrivo ' + k + ' (' + shortTitle(r) + ') cella ' + String(cid).slice(-30) + ' = ' + String(t[k]).replace(/\n/g, ' + '));
                    var resp = await qwEdit(r.q.thread, cid, t[k], vi, !!QW_CKEYS[k]);
                    if (first) { first = false; qpWLine('Risposta Quip (' + QW_VARS[vi].n + '): ' + resp.text.replace(/\s+/g, ' ').slice(0, 160)); }
                    r.qw = r.qw || {}; r.qw[k] = t[k]; written.push({ r: r, k: k, val: t[k] });
                    await qwSleep(1500);
                }
            }
            // login scritto dal codice Aztec (solo nelle celle login ancora vuote)
            for (var li = 0; li < lkeys.length; li++) {
                var L = lq[lkeys[li]], lo = fresh[L.thread + '|' + String(L.sheet).toUpperCase() + '|' + L.rid];
                if (!lo) { qpWLine('Login: riga non trovata nel Quip, salto'); azLoginDone(lkeys[li]); continue; }
                var curL = String(lo.login || '').replace(/\u200b/g, '').trim();
                if (curL) { if (curL.toLowerCase() !== L.login.toLowerCase()) { qpWLine('Login: nel Quip c\'e\' gia\' "' + curL + '", non lo cambio'); } azLoginDone(lkeys[li]); continue; }
                if (!lo.cid || !lo.cid.login) { qpWLine('Login: manca la colonna login nel Quip'); azLoginDone(lkeys[li]); continue; }
                if (mode === 'sim') {
                    if (!L.sim) { qpWLine('[simulazione] login ' + L.login + ' → ' + String(lo.title || lo.fnsku || L.rid).slice(0, 30)); var qs = azLoginQueue(); if (qs[lkeys[li]]) { qs[lkeys[li]].sim = 1; azLoginSetQ(qs); } }
                    continue;
                }
                qpWLine('Scrivo login ' + L.login + ' (' + String(lo.title || lo.fnsku || '').slice(0, 30) + ')');
                await qwEdit(L.thread, lo.cid.login, L.login, vi, true);
                written.push({ L: L, lkey: lkeys[li], k: 'login', val: L.login });
                await qwSleep(1500);
            }
            if (written.length) {
                // controllo: la cella nel Quip e' davvero cambiata?
                qpWLine('Controllo che la cella sia cambiata...');
                await qwSleep(2500);
                var chk = await qwRead(threads, only), bad = [], okRows = {}, cIn = 0, cOut = 0;
                written.forEach(function (w) {
                    var o2 = w.L ? chk[w.L.thread + '|' + String(w.L.sheet).toUpperCase() + '|' + w.L.rid] : chk[w.r.q.thread + '|' + String(w.r.q.sheet).toUpperCase() + '|' + w.r.q.rid];
                    var okv = o2 && qwNorm(String(o2[w.k] || '').replace(/\u200b/g, '')) === qwNorm(w.val);
                    if (okv && QW_CKEYS[w.k]) { if (/text-align:\s*center|align-center/i.test((o2.cst || {})[w.k] || '')) { cIn++; } else { cOut++; } }
                    if (w.L) {
                        if (okv) { azLoginDone(w.lkey); qpWLine('Login scritto e verificato: ' + w.val); }
                        else { bad.push(w); qpWLine('Riletto dal Quip: login = "' + (o2 ? qwNorm(o2.login) : '(riga non trovata)') + '" invece di "' + w.val + '"'); }
                        return;
                    }
                    if (okv) { okRows[w.r.id] = w.r; }
                    else { bad.push(w); delete w.r.qw[w.k]; qpWLine('Riletto dal Quip: ' + w.k + ' = "' + (o2 ? qwNorm(o2[w.k]) : '(riga non trovata)') + '" invece di "' + qwNorm(w.val) + '"'); }
                });
                // al centro? se il modo usato non centra, la prossima volta si prova il successivo
                var cv0 = qwCVar(), cok = false; try { cok = GM_getValue('sra_quip_cok', false) === true; } catch (e) { cok = false; }
                if (cIn) { try { GM_setValue('sra_quip_cok', true); } catch (e) { /* niente */ } }
                else if (cOut && !cok && cv0 >= 0) {
                    var nx = cv0 + 1 < QW_CENTER.length ? cv0 + 1 : -1;
                    try { GM_setValue('sra_quip_cvar', nx); } catch (e) { /* niente */ }
                    qpWLine(nx >= 0 ? 'Il testo non e\' al centro: la prossima volta provo un altro modo (' + (nx + 1) + '/' + QW_CENTER.length + ')' : 'Non riesco a mettere il testo al centro: scrivo normale');
                }
                Object.keys(okRows).forEach(function (id) { qpWLine('Scritto e verificato: ' + shortTitle(okRows[id])); });
                var wok = false; try { wok = GM_getValue('sra_quip_wok', false) === true; } catch (e) { wok = false; }
                if (!bad.length) { try { GM_setValue('sra_quip_wok', true); } catch (e) { /* niente */ } }
                else if (!wok && vi < QW_VARS.length - 1) {
                    try { GM_setValue('sra_quip_wvar', vi + 1); } catch (e) { /* niente */ }
                    qpWLine('La cella non e\' cambiata col formato ' + QW_VARS[vi].n + ': provo ' + QW_VARS[vi + 1].n);
                    qw.errAt = 0; qwSoon();
                } else {
                    qw.errAt = Date.now();
                    qpWLine('ERRORE: Quip risponde ok ma ' + bad.length + ' celle non cambiano (formato ' + QW_VARS[vi].n + '). Mandami il log qui sopra.');
                    playSound('err');
                }
            }
        } catch (e) { qw.errAt = Date.now(); qpWLine('ERRORE: ' + (e && e.message || e)); playSound('err'); }
        qw.busy = false; save();
    }
    function qpTick() {
        if (qpTurnChanged()) { el.qpTurn.textContent = '\u26A0 \u00c8 passato il turno: clicca "Da Quip" per passare a ' + shiftNow() + ' (ora legge ancora ' + qpActive + ')'; el.qpTurn.style.display = ''; }
        else { el.qpTurn.style.display = 'none'; }
        if (!el.qpAuto || !el.qpAuto.checked || qpBusy) { return; }
        var ev = Math.max(30, Number(el.qpEvery.value) || 180) * 1000;
        if (qpLastOk && !qpStale && Date.now() - qpLastOk > Math.max(180000, 3 * ev)) {
            qpStale = true;
            el.qpStat.className = 'qpstat qsbad'; el.qpStat.textContent = '\u26A0 Quip: nessuna lettura riuscita dalle ' + new Date(qpLastOk).toTimeString().slice(0, 5) + ' - controlla il token e la pagina';
            addLog('Quip: nessuna lettura riuscita da piu\' di ' + Math.round((Date.now() - qpLastOk) / 60000) + ' minuti'); playSound('err');
        }
        if (Date.now() - qpLast < ev) { return; }
        qpRead({ imp: true });
    }
    // ------------------------------------------------------------ suoni
    var SND_EVENTS = [
        { k: 'blue', label: 'Riga nuova azzurra (send runner disponibile)' },
        { k: 'ckin', label: 'Riga in attesa di check-in' },
        { k: 'err', label: 'Errore (su una riga o lettura del Quip)' },
        { k: 'done', label: 'Auto ha finito tutte le righe' },
        { k: 'swap', label: 'Bin di default non disponibile: usato un altro bin' },
        { k: 'stop', label: 'Lo script si e\' fermato (allarme)' }
    ];
    var snd = { on: GM_getValue('sra_snd', true) !== false, vol: Number(GM_getValue('sra_vol', 0.5)), ev: {} };
    if (!(snd.vol >= 0 && snd.vol <= 1)) { snd.vol = 0.5; }
    (function () {
        var saved = {};
        try { saved = JSON.parse(GM_getValue('sra_sev', '{}')) || {}; } catch (e) { saved = {}; }
        SND_EVENTS.forEach(function (x) { snd.ev[x.k] = saved[x.k] !== false; });
    })();
    function saveSnd() {
        try { GM_setValue('sra_snd', snd.on); GM_setValue('sra_vol', snd.vol); GM_setValue('sra_sev', JSON.stringify(snd.ev)); } catch (e) { /* niente */ }
    }
    var audioCtx = null;
    function audioGet() {
        try {
            if (!audioCtx) { var C = window.AudioContext || window.webkitAudioContext; audioCtx = new C(); }
            if (audioCtx.state === 'suspended') { audioCtx.resume(); }
            return audioCtx;
        } catch (e) { return null; }
    }
    // i browser fanno partire l'audio solo dopo un clic sulla pagina: il primo clic lo sblocca
    document.addEventListener('click', function () { audioGet(); }, { once: true });
    // ogni suono e' una sequenza di note [frequenza Hz, durata s, forma d'onda]
    var SND_SEQ = {
        blue: [[880, 0.12, 'sine']],
        ckin: [[660, 0.14, 'triangle'], [523, 0.18, 'triangle']],
        err: [[196, 0.5, 'square']],
        done: [[523, 0.15, 'sine'], [659, 0.15, 'sine'], [784, 0.3, 'sine']],
        swap: [[988, 0.14, 'sawtooth'], [740, 0.14, 'sawtooth'], [988, 0.14, 'sawtooth'], [740, 0.24, 'sawtooth']],
        stop: [[880, 0.22, 'square'], [622, 0.22, 'square'], [880, 0.22, 'square'], [622, 0.22, 'square'], [880, 0.22, 'square'], [622, 0.4, 'square']]
    };
    function playSound(k, force) {
        if (!force && (!snd.on || !snd.ev[k])) { return; }
        var c = audioGet(), seq = SND_SEQ[k];
        if (!c || !seq || snd.vol <= 0) { return; }
        var t = c.currentTime + 0.02;
        seq.forEach(function (n) {
            var o = c.createOscillator(), g = c.createGain();
            o.type = n[2]; o.frequency.value = n[0];
            var vol = snd.vol * (n[2] === 'square' ? 0.18 : 0.3);
            g.gain.setValueAtTime(vol, t); g.gain.setValueAtTime(0.0001, t + n[1] - 0.02);
            o.connect(g); g.connect(c.destination);
            o.start(t); o.stop(t + n[1]);
            t += n[1] + 0.03;
        });
    }
    // un suono solo per evento nuovo: righe che diventano azzurre / in check-in da questo controllo in poi
    function soundCheck() {
        var nb = 0, nc = 0;
        rows.forEach(function (r) {
            var open = r.done < r.qty;
            var blue = open && r.claims.length > 0;
            if (blue && !r.sndBlue) { nb++; }
            r.sndBlue = blue;
            var ck = open && !!r.waitCheckin;
            if (ck && !r.sndCk) { nc++; }
            r.sndCk = ck;
        });
        if (nb) { playSound('blue'); }
        else if (nc) { playSound('ckin'); }   // se escono insieme suona solo l'azzurro
    }

    function shortTitle(r) { return (r.title || r.fnsku || '').slice(0, 40); }
    function addLog(msg) {
        var line = h('div', { text: new Date().toLocaleTimeString('it-IT') + '  ' + msg });
        el.log.insertBefore(line, el.log.firstChild);
        while (el.log.childNodes.length > 40) { el.log.removeChild(el.log.lastChild); }
    }
    function setMsg(kind, big, small) {
        el.card.className = 'card ' + kind;
        el.cardBig.textContent = big;
        el.cardSmall.textContent = small || '';
    }
    // almeno un send runner di questo articolo e' gia' stato fatto, da questa riga o da un'altra della stessa spedizione
    // (stessa FNSku e stessa chute: chute uguale ma articolo diverso = nessuna attesa)
    function groupStarted(r) {
        var key = String(r.fnsku || '').toUpperCase() || normTitle(r.title);
        var ch = String(r.chute || '').trim();
        return rows.some(function (x) {
            var k = String(x.fnsku || '').toUpperCase() || normTitle(x.title);
            return k === key && String(x.chute || '').trim() === ch && x.done > 0;
        });
    }
    function rowClass(r) {
        if (r.done >= r.qty) { return 'done'; }
        if (r.state === 'work') { return 'work'; }
        if (r.err) { return 'err'; }
        if (r.claims.length) { return 'avail'; }
        if (r.waitCheckin) { return 'ckin'; }   // giallo: in attesa di check-in
        if (r.forced) { return 'forced'; }
        return '';
    }
    function renderCarts() {
        el.carts.innerHTML = '';
        [['auto', 'Auto'], ['Early', 'Early'], ['Late', 'Late'], ['Night', 'Night']].forEach(function (p) {
            el.carts.appendChild(h('button', {
                class: 'cart' + (cartMode === p[0] ? ' on' : ''), text: p[1],
                onclick: function () {
                    cartMode = p[0];
                    try { GM_setValue('sra_cart', cartMode); } catch (e) { /* niente */ }
                    renderCarts();
                }
            }));
        });
        el.cartName.textContent = 'Tote: ' + currentCart() + (cartMode === 'auto' ? ' (da orario)' : ' (manuale)');
    }
    var titleEditing = false, renderLater = false;
    // descrizione mancante: basta cliccare nella cella e scrivere (Invio per confermare, Esc per annullare)
    function titleTd(r) {
        // descrizione trovata da SRA (FC Research, codici POPS o scritta a mano): in tabella corta come nel Quip, intera nel tooltip
        var found = !!(r.tfr || r.tfc || r.tman), shown = found ? qwShortTitle(r.title) : r.title;
        var td = h('td', { class: 'ttl' + (found ? ' found' : ''), text: shown, title: r.title });
        if (r.title || r.done >= r.qty) { return td; }
        td.className = 'ttl tedit'; td.title = 'Clicca per scrivere la descrizione';
        td.addEventListener('click', function () {
            if (td.querySelector('input')) { return; }
            titleEditing = true;
            var inp = h('input', { type: 'text', placeholder: 'descrizione dell\'articolo', spellcheck: 'false' });
            td.textContent = ''; td.appendChild(inp); inp.focus();
            var closed = false;
            function end(save_) {
                if (closed) { return; } closed = true;
                var v = inp.value.trim();
                titleEditing = false;
                if (save_ && v) { r.title = v; r.tman = true; r.tfc = false; r.tfr = false; r.blocked = false; r.err = ''; save(); computeClaims(); }
                renderLater = false; renderTable();
            }
            inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { end(true); } else if (ev.key === 'Escape') { end(false); } });
            inp.addEventListener('blur', function () { end(true); });
        });
        return td;
    }
    function sepRow(txt) {
        var stx = String(txt || '').trim();
        return h('tr', { class: 'cptsep' }, [h('td', { colspan: '14', text: !stx ? '' : '▸ ' + (/cpt/i.test(stx) || !/^\d{1,2}[:.]\d{2}/.test(stx) ? stx : 'CPT ' + stx) })]);
    }
    // ------------------------------------------------------------ Aztec dei bin per piano (P2 = A02, P3 = A03, P4 = A04)
    // bin presi: righe senza login nel Quip; per le righe fatte il bin usato dallo script, altrimenti quello importato
    var azFloor = '', azOff = {}, azCand = {};
    function azMod(bin, mod) {
        var m = normMod(String(mod || '').trim());
        if (/^A0\d$/i.test(m)) { return m.toUpperCase(); }
        var f = floorCache[String(bin || '').toUpperCase()];
        return f !== undefined ? pianoFromFloor(f, 'A').toUpperCase() : '';
    }
    function azBinsOf(sq) {
        var out = [];
        if (sq.k === 'row') {
            var r = sq.r;
            if (r.swap && !r.swap.az) {   // bin sostituito: entra nell'Aztec anche con il login, solo con il bin nuovo
                r.swap.used.forEach(function (b) { var i = r.bins.indexOf(b); out.push({ bin: b, mod: azMod(b, i >= 0 ? r.pianos[i] : '') }); });
                return out.filter(function (x) { return isBin(x.bin); });
            }
            if ((r.q && r.q.login) || r.login) { return out; }   // con un login (dal Quip o incollato) la riga si salta
            if (r.bins.length) { var ub = uBins(r); ub.bins.forEach(function (b, i) { out.push({ bin: b, mod: azMod(b, ub.pianos[i]) }); }); }
            else if (r.bin) { out.push({ bin: r.bin, mod: azMod(r.bin, r.mod) }); }
        } else if (sq.it.t === 'g') {
            var g = sq.it;
            if (g.login) { return out; }
            var bs = String(g.bin || '').trim().split(/\s+/).filter(Boolean), ms = String(g.mod || '').trim().split(/\s+/).filter(Boolean);
            bs.forEach(function (b, i) { out.push({ bin: b, mod: azMod(b, ms[i] || ms[0] || '') }); });
        }
        return out.filter(function (x) { return isBin(x.bin); });
    }
    function azList() {   // bin del piano scelto, senza doppioni, nell'ordine della tabella
        var seen = {}, list = [];
        if (!azFloor) { return list; }
        var seq = buildSeq(), hid = cptHidden(seq);
        seq.forEach(function (sq, si) {
            if (hid.done[si]) { return; }   // CPT finiti (tutto ok nel Quip): i loro bin non entrano nell'Aztec
            azBinsOf(sq).forEach(function (x) {
                var k = x.bin.toUpperCase();
                if (x.mod === azFloor && !seen[k]) { seen[k] = 1; list.push(k); }
            });
        });
        return list;
    }
    function azLabel(f) { return 'P' + String(f).slice(-1); }
    // ---- v2.75: login nel Quip quando crei l'Aztec
    function azLoginOn() { try { return GM_getValue('sra_az_login_on', true) !== false; } catch (e) { return true; } }
    function shiftKey() {   // turno + giorno in cui e' iniziato (la notte dopo mezzanotte conta come il giorno prima)
        var d = new Date(), sh = shiftNow();
        if (sh === 'NIGHT' && d.getHours() * 60 + d.getMinutes() < 390) { d = new Date(d.getTime() - 86400000); }
        return sh + ' ' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    }
    function advUnlocked() { try { return GM_getValue('sra_adv_unlock', '') === shiftKey(); } catch (e) { return false; } }   // Avanzate sbloccate per il turno corrente
    function advSetUnlocked() { try { GM_setValue('sra_adv_unlock', shiftKey()); } catch (e) { /* niente */ } }
    function azLoginGet() { var o = null; try { o = JSON.parse(GM_getValue('sra_az_login', 'null')); } catch (e) { o = null; } return o && o.login ? o : null; }
    function azLoginAsk(force) {
        var o = azLoginGet();
        if (!force && o && o.key === shiftKey()) { return o.login; }
        var v = window.prompt('Login di chi preleva questi bin (turno ' + shiftNow() + ').\nLo scrivo nella colonna login del Quip.', o ? o.login : '');
        if (v === null) { return ''; }
        v = String(v).trim().toLowerCase();
        if (!/^[a-z0-9]{2,15}$/.test(v)) { window.alert('Login non valido: scrivi solo lettere e numeri (es. pregnm).'); return ''; }
        try { GM_setValue('sra_az_login', JSON.stringify({ login: v, key: shiftKey() })); } catch (e) { /* niente */ }
        azLoginUI();
        return v;
    }
    function azLoginUI() {
        var o = azLoginGet();
        var txt = o ? 'Login: ' + o.login + (o.key === shiftKey() ? ' (questo turno)' : ' (turno passato: lo richiede al prossimo Aztec)') : 'Login: lo chiede al primo Aztec del turno';
        if (el.azlInfo) { el.azlInfo.textContent = txt; }
        if (el.azlInfo2) { el.azlInfo2.textContent = txt; }
    }
    // v2.80: dopo l'Aztec le righe non ancora fatte prendono la spunta "Bin di default" (il bin e' stato chiamato);
    // i bin sostituiti che entrano nel codice tornano normali
    function azAfter(binsIn) {
        var set = {}; binsIn.forEach(function (b) { set[String(b).toUpperCase()] = 1; });
        var f = 0, sw = 0;
        rows.forEach(function (r) {
            if (r.swap && !r.swap.az && r.swap.used.some(function (b) { return set[String(b).toUpperCase()]; })) { r.swap.az = true; sw++; }
            if (r.done === 0 && r.bin && set[String(r.bin).toUpperCase()] && !r.forced) { r.forced = true; r.blocked = false; r.err = ''; f++; }
        });
        if (f || sw) { addLog('Aztec: bin di default su ' + f + ' righe' + (sw ? ', ' + sw + ' bin sostituiti richiamati' : '')); }
        return { f: f, s: sw };
    }
    function azLoginQueue() {
        var q = {}; try { q = JSON.parse(GM_getValue('sra_az_lq', '{}')) || {}; } catch (e) { q = {}; }
        var now = Date.now(); Object.keys(q).forEach(function (k) { if (!q[k].t || now - q[k].t > 20 * 3600000) { delete q[k]; } });   // dopo un giorno si dimenticano
        return q;
    }
    function azLoginSetQ(q) { try { GM_setValue('sra_az_lq', JSON.stringify(q)); } catch (e) { /* niente */ } }
    function azLoginDone(k) { var q = azLoginQueue(); delete q[k]; azLoginSetQ(q); }
    // segna il login sulle righe dei bin messi nel codice (tabella subito, Quip alla prossima scrittura)
    function azLoginMark(binsIn, login) {
        var set = {}; binsIn.forEach(function (b) { set[String(b).toUpperCase()] = 1; });
        var q = azLoginQueue(), n = 0, nq = 0;
        var seq = buildSeq(), hid = cptHidden(seq);
        seq.forEach(function (sq, si) {
            if (hid.done[si]) { return; }
            var bs = azBinsOf(sq);
            if (!bs.some(function (x) { return set[x.bin.toUpperCase()]; })) { return; }
            if (sq.k === 'row') {
                var r = sq.r;
                if (r.q) { r.q.login = login; if (r.q.rid) { q[r.q.thread + '|' + r.q.sheet + '|' + r.q.rid] = { thread: r.q.thread, sheet: r.q.sheet, rid: r.q.rid, login: login, t: Date.now() }; nq++; } }
                else { r.login = login; }
                r.swapClearedLogin = false;   // v4.22: l'Aztec riscrive il login -> non cancellarlo piu' nel Quip
                n++;
            } else if (sq.it.t === 'g') {
                sq.it.login = login; n++;
                if (sq.it.rid && sq.q) { q[sq.q.thread + '|' + sq.q.sheet + '|' + sq.it.rid] = { thread: sq.q.thread, sheet: sq.q.sheet, rid: sq.it.rid, login: login, t: Date.now() }; nq++; }
            }
        });
        azLoginSetQ(q); save();
        var wm = qwMode();
        addLog('Aztec: login ' + login + ' su ' + n + ' righe' + (nq ? ' (' + nq + ' da scrivere nel Quip)' : ''));
        if (nq && wm !== 'off') { qwSoon(); }
        return { n: n, nq: nq, wm: wm };
    }
    function azStart(f) { azFloor = f; azOff = {}; renderTable(); }
    function azStop() { azFloor = ''; azOff = {}; renderTable(); }
    function azUpdateBar() {
        if (!el.azBar) { return; }
        if (!azFloor) { el.azBar.style.display = 'none'; return; }
        var all = azList(), on = all.filter(function (b) { return !azOff[b]; });
        el.azBar.style.display = '';
        el.azInfo.textContent = 'Aztec ' + azLabel(azFloor) + ': ' + on.length + ' bin selezionati' + (all.length > on.length ? ' (' + (all.length - on.length) + ' tolti)' : '') + ' \u00b7 clicca un bin evidenziato per toglierlo o rimetterlo';
        el.azGo.disabled = !on.length;
    }
    // cella BIN: i bin del piano scelto diventano cliccabili (evidenziati = nel codice, barrati = tolti)
    function azBinTd(td, bins) {
        if (!azFloor) { return td; }
        var hit = bins.some(function (b) { return azCand[String(b).toUpperCase()]; });
        if (!hit) { return td; }
        td.textContent = '';
        bins.forEach(function (b, i) {
            var k = String(b).toUpperCase();
            if (i) { td.appendChild(document.createTextNode('\n')); }
            if (!azCand[k]) { td.appendChild(document.createTextNode(b)); return; }
            td.appendChild(h('span', { class: 'azb' + (azOff[k] ? ' azoff' : ' azon'), text: b, title: azOff[k] ? 'Tolto: clicca per rimetterlo' : 'Nel codice Aztec: clicca per toglierlo',
                onclick: function () { if (azOff[k]) { delete azOff[k]; } else { azOff[k] = 1; } renderTable(); } }));
        });
        return td;
    }
    function azCreate() {
        var bins = azList().filter(function (b) { return !azOff[b]; });
        if (!bins.length) { return; }
        var text = bins.join('\r\n');   // uno per riga, come "A capo (uno per riga)" di Aztec Jovernol
        var floor = azFloor;
        el.azGo.disabled = true; el.azGo.textContent = 'Creo...';
        bwipLoad().then(function (BW) {
            var c = document.createElement('canvas');
            var o = { bcid: 'azteccode', text: text, eclevel: 33, paddingwidth: 2, paddingheight: 2, backgroundcolor: 'FFFFFF', scale: 1 };
            BW.toCanvas(c, o);
            o.scale = Math.max(3, Math.min(10, Math.round(360 / c.width)));
            BW.toCanvas(c, o);
            c.style.width = c.width + 'px'; c.style.imageRendering = 'pixelated';
            el.azImg.innerHTML = ''; el.azImg.appendChild(c);
            el.azTitle.textContent = 'Aztec ' + azLabel(floor) + ' \u00b7 ' + bins.length + ' bin';
            el.azListBox.textContent = bins.join('\n');
            el.azTxt = text;
            el.azp.classList.add('open');
            addLog('Aztec ' + azLabel(floor) + ': ' + bins.length + ' bin');
            var af = azAfter(bins);
            if (azLoginOn() || !qpOn) {   // in manuale scrive sempre il login nella Dashboard (cosi' la Copia lo include); in Da Quip dipende dal settaggio
                var lg = azLoginAsk(false);
                if (lg) {
                    var lm = azLoginMark(bins, lg);
                    el.azLoginNote.textContent = 'Login ' + lg + ' su ' + lm.n + ' righe' + (lm.nq ? (lm.wm === 'on' ? ' \u00b7 lo scrivo nel Quip' : lm.wm === 'sim' ? ' \u00b7 Quip in simulazione' : ' \u00b7 scrittura sul Quip spenta') : '');
                } else { el.azLoginNote.textContent = 'Login non scritto (annullato)'; }
                renderTable();
            } else { el.azLoginNote.textContent = ''; }
            if (af.f || af.s) { el.azLoginNote.textContent += (el.azLoginNote.textContent ? ' \u00b7 ' : '') + (af.f ? 'Bin di default su ' + af.f + ' righe' : '') + (af.f && af.s ? ', ' : '') + (af.s ? af.s + ' bin sostituiti richiamati' : ''); }
            renderTable(); save();
        }).catch(function (e) {
            setMsg('bad', 'Aztec non creato', (e && e.message ? e.message : String(e)) + '. Se continua, aggiungi al loader: // @require ' + BWIP_URL);
            addLog('Aztec: ' + (e && e.message ? e.message : e));
        }).then(function () { el.azGo.textContent = 'Crea Aztec'; azUpdateBar(); });
    }
    // riga in piu' presa dal Quip: vuota, divisoria o riga che lo script non lavora (grigia, senza SR)
    // colori dello status come nel Quip: ok verde, m arancione, p azzurro
    function qstCls(st) {
        var t = String(st || '').trim().toLowerCase();
        if (/^ok(x\d*)?$/.test(t)) { return 'qok'; }
        if (/^m(x\d*)?$/.test(t)) { return 'm'; }
        if (/^p$/.test(t)) { return 'qp'; }
        return '';
    }
    function qpExtraRow(it) {
        if (it.t === 's') { return sepRow(it.txt); }
        if (it.t !== 'g') { return h('tr', { class: 'qgap' }, [h('td', { colspan: '14' })]); }
        var tr = h('tr', { class: 'ghost', title: 'Non lavorata dallo script: ' + it.why }, [
            h('td', { text: '' }), h('td', { text: '' }), h('td', { text: '' }),
            h('td', { text: it.cpt }), h('td', { text: it.chute }), h('td', { class: 'mono', text: it.fnsku }),
            h('td', { class: 'ttl', text: it.title, title: it.title }),
            h('td', { text: it.qty }), h('td', { text: it.ora }), h('td', { text: it.note }),
            azBinTd(h('td', { class: 'mono', text: it.bin, style: 'white-space:pre' }), String(it.bin || '').trim().split(/\s+/).filter(Boolean)), h('td', { text: it.mod, style: 'white-space:pre' }),
            h('td', { class: 'lg', text: it.login || '' }),
            h('td', { class: 'gst' + (it.status ? ' ' + qstCls(it.status) : ''), text: it.status || it.why })
        ]);
        return tr;
    }
    // sequenza della tabella: righe dello script e, per quelle importate dal Quip, righe vuote / divisorie / grigie come nel Quip
    // elementi: { k: 'row', r: riga, idx } oppure { k: 'x', it: { t: 'b' | 's' | 'g', ... } }
    function buildSeq() {
        var seq = [];
        rows.forEach(function (r, idx) {
            var q = r.q, pq = idx > 0 ? rows[idx - 1].q : null;
            if (q) {
                var follows = !!(pq && pq.thread === q.thread && pq.sheet === q.sheet && q.prevRid && pq.rid === q.prevRid);
                var first = !q.prevRid && !(pq && pq.thread === q.thread && pq.sheet === q.sheet);
                if (follows || first) {
                    (q.pre || []).forEach(function (it) { seq.push({ k: 'x', it: it, q: q }); });
                } else if (q.sepId && (!pq || pq.thread + '|' + pq.sheet + '|' + pq.sepId !== q.thread + '|' + q.sheet + '|' + q.sepId)) {
                    seq.push({ k: 'x', it: { t: 's', txt: q.sepTxt } });
                }
            }
            seq.push({ k: 'row', r: r, idx: idx });
            var tl = q && qpTail[q.thread + '|' + q.sheet];
            var nq = idx + 1 < rows.length ? rows[idx + 1].q : null;
            if (tl && tl.after === q.rid && !(nq && nq.thread === q.thread && nq.sheet === q.sheet && nq.prevRid === q.rid)) {
                tl.items.forEach(function (it) { seq.push({ k: 'x', it: it, q: q }); });
            }
        });
        return seq;
    }
    // CPT finiti: con Da Quip, un CPT (le righe tra due divisorie) in cui tutte le righe hanno "ok" nel Quip non si mostra.
    // Le righe annullate e quelle senza FNSku non contano. Se nel Quip aggiungono una riga da fare, il CPT ricompare.
    // Restituisce { hide: {indice: 1}, n: quanti CPT nascosti }. La copia usa sempre tutte le righe (resta allineata al Quip).
    function cptHidden(seq) {
        var out = { hide: {}, done: {}, n: 0 };
        if (!seq.some(function (sq) { return sq.k === 'row' && sq.r.q; })) { return out; }
        var groups = [], cur = { sep: -1, items: [] };
        seq.forEach(function (sq, i) {
            if (sq.k === 'x' && sq.it.t === 's') { groups.push(cur); cur = { sep: i, items: [] }; return; }
            cur.items.push(i);
        });
        groups.push(cur);
        groups.forEach(function (g) {
            var cnt = 0, allOk = true;
            g.cnt = 0; g.ok = false;
            g.items.forEach(function (i) {
                var sq = seq[i];
                if (sq.k === 'row') {
                    var r = sq.r;
                    var isOk = r.q && /^ok(x\d*)?$/i.test(String(r.q.qst || '').trim());
                    var statusM = !isOk && /^m(x\d*)?$/i.test(String(r.status || (r.q && r.q.qst) || '').trim());   // send runner fatto (m / mx2 / mx3... dallo script o dal Quip) ma senza ok
                    var notInInv = r.notInInv || /not\s*in\s*(inv|bin)|\bni\b/i.test(String(r.note || ''));
                    var annull = /annul+at/i.test(String(r.note || ''));
                    // completata se: ok, oppure not in inv (mai prelevabile), oppure annullata ma senza "m" (con la "m" serve l'ok)
                    var complete = isOk || notInInv || (annull && !statusM);
                    cnt++;
                    if (!complete) { allOk = false; }
                } else if (sq.it.t === 'g') {
                    var it = sq.it;
                    var gOk = /^ok(x\d*)?$/i.test(String(it.status || '').trim());
                    var gM = /^m(x\d*)?$/i.test(String(it.status || '').trim());
                    var gNote = String(it.note || '');
                    var gComplete = gOk || it.why === 'senza FNSku' || /not\s*in\s*(inv|bin)|\bni\b/i.test(gNote) || ((it.why === 'annullata' || /annul+at/i.test(gNote)) && !gM);
                    cnt++;
                    if (!gComplete) { allOk = false; }
                }
            });
            g.cnt = cnt; g.ok = !!(cnt && allOk);
        });
        // si nascondono i CPT finiti prima del primo CPT aperto e dopo l'ultimo; quelli in mezzo a due CPT aperti restano visibili
        var firstOpen = -1, lastOpen = -1;
        groups.forEach(function (g, gi) { if (g.cnt && !g.ok) { if (firstOpen < 0) { firstOpen = gi; } lastOpen = gi; } });
        groups.forEach(function (g, gi) {
            if (!g.ok) { return; }
            g.items.forEach(function (i) { out.done[i] = 1; });   // CPT finito: niente Aztec
            if (firstOpen >= 0 && gi > firstOpen && gi < lastOpen) { return; }   // in mezzo: resta visibile
            out.n++;
            if (g.sep >= 0) { out.hide[g.sep] = 1; }
            g.items.forEach(function (i) { out.hide[i] = 1; });
        });
        return out;
    }
    // aggiornamento a richiesta: scarica lo script dal Drive, lo salva come copia del loader e ricarica la pagina
    function srUpdate() {
        if (typeof SR_LOADER === 'undefined' || !SR_LOADER || !SR_LOADER.key) {
            setMsg('bad', 'Aggiornamento non disponibile', 'serve il loader SmartRunnerAssistant_loader.js');
            return;
        }
        el.verBtn.disabled = true; el.verBtn.textContent = 'Scarico...';
        GM_xmlhttpRequest({
            method: 'GET', url: SR_LOADER.url + '?t=' + Date.now(), timeout: 20000,
            headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' },
            onload: function (r) {
                el.verBtn.disabled = false; el.verBtn.textContent = 'Scarica nuova versione';
                var code = r.responseText || '';
                if (r.status !== 200 || code.indexOf('Smart Runner Assistant') < 0 || code.indexOf('GM_xmlhttpRequest') < 0) {
                    setMsg('bad', 'Aggiornamento non riuscito', 'il Drive non ha dato lo script (stato ' + r.status + ')'); return;
                }
                var m = /Smart Runner Assistant \(MXP6\) v([\d.]+)/.exec(code), nv = m ? m[1] : '?';
                if (nv === SR_VERSION) { setMsg('ok', 'Hai gia\' l\'ultima versione', 'v' + SR_VERSION); return; }
                GM_setValue(SR_LOADER.key, code); GM_setValue(SR_LOADER.keyAt, Date.now());
                addLog('Scaricata la versione v' + nv + ' (ora v' + SR_VERSION + ')');
                if (confirm('Scaricata la versione v' + nv + ' (ora hai v' + SR_VERSION + ').\nRicarico la pagina adesso? Le righe restano salvate.')) { location.reload(); }
                else { setMsg('ok', 'Versione v' + nv + ' pronta', 'parte alla prossima apertura della pagina'); }
            },
            onerror: function () { el.verBtn.disabled = false; el.verBtn.textContent = 'Scarica nuova versione'; setMsg('bad', 'Aggiornamento non riuscito', 'Drive non raggiungibile'); },
            ontimeout: function () { el.verBtn.disabled = false; el.verBtn.textContent = 'Scarica nuova versione'; setMsg('bad', 'Aggiornamento non riuscito', 'Drive troppo lento'); }
        });
    }
    function cmpVer(a, b) {   // >0 se a e' piu' recente di b (confronto numerico: 3.10 > 3.9)
        var pa = String(a).split('.'), pb = String(b).split('.');
        for (var i = 0; i < Math.max(pa.length, pb.length); i++) {
            var x = parseInt(pa[i] || '0', 10), y = parseInt(pb[i] || '0', 10);
            if (x !== y) { return x - y; }
        }
        return 0;
    }
    // all'avvio: legge dal Drive la versione del file e, se e' piu' recente, mostra l'avviso in alto a destra (non scarica nulla)
    function checkNewVersion() {
        if (typeof SR_LOADER === 'undefined' || !SR_LOADER || !SR_LOADER.url) { return; }
        GM_xmlhttpRequest({
            method: 'GET', url: SR_LOADER.url + '?v=' + Date.now(), timeout: 20000,
            headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' },
            onload: function (r) {
                if (r.status !== 200) { return; }
                var m = /Smart Runner Assistant \(MXP6\) v([\d.]+)/.exec(r.responseText || '');
                if (m && el.verNotice && cmpVer(m[1], SR_VERSION) > 0) {
                    el.verNotice.textContent = 'Nuova versione v' + m[1] + ' disponibile';
                    el.verNotice.style.display = '';
                }
            },
            onerror: function () { /* niente */ }, ontimeout: function () { /* niente */ }
        });
    }
    function delRow(id) {
        if (running) { return; }
        rows = rows.filter(function (x) { return x.id !== id; });
        save(); computeClaims(); renderTable();
    }
    function renderTable() {
        if (titleEditing) { renderLater = true; return; }   // sto scrivendo una descrizione: ridisegno dopo
        el.tbody.innerHTML = '';
        var nAvail = 0, nDone = 0;
        azCand = {}; azList().forEach(function (b) { azCand[b] = 1; });
        var seqAll = buildSeq(), hid = cptHidden(seqAll);
        seqAll.forEach(function (sq, si) {
            if (sq.k === 'row') { if (sq.r.done >= sq.r.qty) { nDone++; } else if (sq.r.claims.length) { nAvail++; } }   // conteggi su tutte le righe
            if (hid.hide[si]) { return; }   // CPT finito (tutto ok nel Quip): non si mostra
            if (sq.k === 'x') { var xr = qpExtraRow(sq.it); xr.setAttribute('data-si', si); el.tbody.appendChild(xr); return; }
            var r = sq.r, idx = sq.idx;
            var cls = rowClass(r);
            var sr = h('button', { class: 'sr', text: 'SR', onclick: function () { r.blocked = false; r.err = ''; r.errTech = false; r.retries = 0; engine('one', r.id); } });
            sr.disabled = running || !r.claims.length || r.done >= r.qty;
            // spunta "Bin di default": usa il bin scritto nella riga (se POPS lo offre)
            var tb = h('input', { type: 'checkbox', class: 'ubin', title: 'Usa il bin scritto nella riga (se POPS lo offre)', 'aria-label': 'Usa il bin della riga' });
            tb.checked = !!r.forced;
            tb.addEventListener('change', function () { r.forced = tb.checked; r.blocked = false; r.err = ''; save(); renderTable(); });
            if (r.done >= r.qty) { tb.style.visibility = 'hidden'; }
            var stText = '', stCls = 'st';
            if (r.state === 'work') { stText = 'in corso...'; }
            else if (r.err) { stText = 'ERRORE'; stCls += ' er'; }
            else if (r.q && /^ok(x\d*)?$/i.test(String(r.q.qst || '').trim())) { stText = String(r.q.qst || '').trim(); stCls += ' qok'; }   // nel Quip c'e' ok (anche okx2/okx3): vince su tutto (move fatto)
            else if (r.status) { stText = r.status; stCls += ' m'; }
            else if (r.q && r.q.qst) { stText = r.q.qst; stCls += ' ' + qstCls(r.q.qst); }   // status del Quip (es. p)
            else if (r.noBin && !r.waitCheckin && r.done < r.qty) { stText = 'nel cart: attendo il bin'; stCls += ' wt'; }
            var pc = pianoCell(r), pcCls = '';
            if (r.bins.length && !pc) {
                var pend = r.bins.some(function (b) { return floorPending[String(b).toUpperCase()]; });
                pc = pend ? '...' : 'piano?'; pcCls = pend ? '' : 'er';
            } else if (pc.indexOf('?') >= 0) { pcCls = 'er'; }
            var used = r.bins.length > 0;
            var swapOn = !!(r.swap && !r.swap.az);
            var binTd;
            if (r.binSearching && !used && !r.bin && !r.notInInv) {
                binTd = h('td', { class: 'binsrch', text: 'search bin…', title: 'Sto cercando il bin in inventario (FC Research)...' });
            } else {
                binTd = used ? azBinTd(h('td', { class: 'mono ' + (r.done >= r.qty ? 'gb' : 'ob') + (swapOn ? ' swapbin' : ''), text: uBins(r).bins.join('\n'), style: 'white-space:pre',
                    title: swapOn ? 'Avevi chiamato ' + r.swap.called + ' ma POPS non lo offriva: usato ' + r.swap.used.join(', ') + '. Chiama questo bin (puoi rifare l\'Aztec).' : '' }), r.bins)
                    : (function () {
                        var pbs = (r.preBins && r.preBins.length) ? r.preBins : (r.bin ? [{ bin: r.bin, owner: r.preOwner }] : []);
                        var binsTxt = pbs.map(function (b) { return b.bin; });
                        return azBinTd(h('td', { class: 'mono' + (r.preOwner ? ' pre' + r.preOwner : ''), text: binsTxt.join('\n'), style: 'white-space:pre',
                            title: pbs.length > 1 ? 'Bin trovati in inventario per coprire la quantita\' (provvisori finche\' non fai il send runner)' : (r.preOwner ? 'Bin trovato in inventario (' + (r.preOwner === 'cust' ? 'customer shipment' : 'unowned') + '), provvisorio finche\' non fai il send runner' : '') }), binsTxt);
                    })();
            }
            var modTd = used ? h('td', { class: pcCls, text: pc, style: 'white-space:pre' })
                : h('td', { class: (r.modFound && r.mod) ? 'found' : '', text: r.mod, title: (r.modFound && r.mod) ? 'piano trovato da RoboScout' : '' });
            var stTd = h('td', { class: stCls, text: stText });
            if (r.err) { stTd.title = r.err; }
            var tr = h('tr', { class: cls }, [
                h('td', { class: 'nc' }, [document.createTextNode(String(idx + 1)),
                    running ? document.createTextNode('') : h('span', { class: 'rowdel', text: '\u00d7', title: 'Togli questa riga', onclick: (function (id) { return function (ev) { ev.stopPropagation(); delRow(id); }; })(r.id) })]),
                h('td', {}, [sr]),
                h('td', { class: 'ubc' }, [tb]),
                h('td', { text: r.cpt }), h('td', { text: r.chute }), fnskuTd(r),
                titleTd(r),
                h('td', { text: r.qtn }), h('td', { text: r.ora }), noteTd(r),
                binTd, modTd,
                h('td', { class: 'lg', text: (r.q && r.q.login) || r.login || '' }),
                stTd
            ]);
            tr.setAttribute('data-si', si);
            el.tbody.appendChild(tr);
        });
        azUpdateBar();
        el.count.textContent = rows.length + ' righe | ' + nAvail + ' azzurre | ' + nDone + ' complete | ' + lastList.length + ' nella lista POPS' + (hid.n ? ' | ' + hid.n + (hid.n === 1 ? ' CPT finito nascosto' : ' CPT finiti nascosti') + ' (tutto ok nel Quip)' : '');
        renderCarts();
        if (!running) { setUI(); }
        updateOptBtn();
    }
    // mostra una spunta sul pulsante "Ottimizza bin" a lavoro finito; sparisce dopo qualche minuto
    // ci sono righe da ottimizzare non ancora controllate? (stesso filtro di optimizeBins)
    function optHasPending() {
        return rows.some(function (r) {
            return r.bin && r.done < r.qty && !isQok(r) && !(r.claims && r.claims.length) && !r.login && !r.forced && !r.optTried;
        });
    }
    // aggiorna aspetto del pulsante: "Search…" mentre cerca, azzurro se c'e' da ottimizzare, verde se tutto fatto
    function updateOptBtn() {
        if (!el.optBtn) { return; }
        if (optBusy) {
            el.optBtn.textContent = 'Search…';
            el.optBtn.classList.add('optbusy'); el.optBtn.classList.remove('optok');
            el.optBtn.disabled = true;
        } else {
            el.optBtn.disabled = false;
            el.optBtn.classList.remove('optbusy');
            el.optBtn.textContent = 'Ottimizza bin';
            // verde solo se una ricerca e' stata fatta e non c'e' piu' niente da ottimizzare; se aggiungi righe torna azzurro
            if (optEverRun && !optHasPending()) { el.optBtn.classList.add('optok'); }
            else { el.optBtn.classList.remove('optok'); }
        }
        placeOptBtn();
    }
    // posiziona il pulsante "Ottimizza bin" esattamente sopra la colonna BIN
    function placeOptBtn() {
        if (!el.optBtn || !el.optBtn.parentNode) { return; }
        requestAnimationFrame(function () {
            try {
                var th = document.querySelector('.qo th.binhdr');
                var rowEl = el.optBtn.parentNode;
                if (!th || !th.offsetParent) { el.optBtn.style.position = ''; el.optBtn.style.left = ''; el.optBtn.style.top = ''; el.optBtn.style.transform = ''; return; }
                var r1 = th.getBoundingClientRect(), r0 = rowEl.getBoundingClientRect();
                var left = Math.max(0, Math.min(r1.left - r0.left, r0.width - el.optBtn.offsetWidth - 2));
                el.optBtn.style.position = 'absolute';
                el.optBtn.style.left = left + 'px';
                el.optBtn.style.top = '50%';
                el.optBtn.style.transform = 'translateY(-50%)';
                el.optBtn.style.marginRight = '0';
            } catch (e) { /* niente */ }
        });
    }
    function setUI() {
        var anyAvail = rows.some(function (r) { return r.done < r.qty && r.claims.length; });
        if (el.refIcon) { el.refIcon.disabled = running && !qpOn; }   // in Auto/ALL SR resta cliccabile se Da Quip e' acceso: rilegge subito il Quip (come la barra spaziatrice)
        el.all.disabled = running || !anyAvail;
        el.all.textContent = (running && mode === 'all') ? 'In corso...' : 'ALL SR';
        el.auto.disabled = running && mode !== 'auto';
        var aOn = (running && mode === 'auto') || (!running && !!netRetryT);
        el.auto.textContent = (running && mode === 'auto') ? 'Auto: ON (clicca per fermare)' : (aOn ? 'Auto: riprovo... (clicca per fermare)' : 'Auto: OFF');
        el.auto.className = 'auto qo' + (aOn ? ' on' : '');
        el.stop.disabled = !running && !optPausedAuto;   // resta attivo mentre Ottimizza tiene l'Auto in pausa (per annullare la ripresa)
        el.clear.disabled = running && mode !== 'auto';   // in Da Quip/Auto resta cliccabile; off solo durante un'elaborazione vera
        el.paste.disabled = running && mode !== 'auto';
        var srs = el.tbody.querySelectorAll('button.sr');
        for (var i = 0; i < srs.length; i++) { if (running) { srs[i].disabled = true; } }
        if (el.cbody) {
            var nW = clean.filter(function (e) { return e.state === 'wait' || e.state === 'err'; }).length;
            var nS = clean.filter(function (e) { return e.sel && e.state === 'wait'; }).length;
            var cauto = running && mode === 'cauto';
            el.cRefresh.disabled = running; el.cSelAll.disabled = running; el.cNone.disabled = running; el.cClear.disabled = running;
            el.cSel.disabled = running || !nS;
            el.cSel.textContent = (running && mode === 'csel') ? 'In corso...' : 'Fai selezionati';
            el.cAll.disabled = running || !nW;
            el.cAll.textContent = (running && mode === 'call') ? 'In corso...' : 'Fai tutti';
            el.cAuto.disabled = running && mode !== 'cauto';
            el.cAuto.textContent = cauto ? 'Auto: ON (clicca per fermare)' : 'Auto: OFF';
            el.cAuto.className = 'auto co' + (cauto ? ' on' : '');
            var csr = el.cbody.querySelectorAll('button.sr');
            for (var j = 0; j < csr.length; j++) { if (running) { csr[j].disabled = true; } }
        }
    }

    function renderPrio() {
        el.prioList.innerHTML = '';
        function move(from, to) {
            if (to < 0 || to >= prio.length || from === to) { return; }
            var x = prio.splice(from, 1)[0];
            prio.splice(to, 0, x);
            savePrio(); renderPrio();
        }
        prio.forEach(function (f, i) {
            var it = h('div', { class: 'pi', draggable: 'true' }, [
                h('span', { text: '\u2195 ' + labelFloor(f) }),
                h('button', { class: 'clr', text: '\u25B2', onclick: function () { move(i, i - 1); } }),
                h('button', { class: 'clr', text: '\u25BC', onclick: function () { move(i, i + 1); } })
            ]);
            it.addEventListener('dragstart', function (e) { e.dataTransfer.setData('text/plain', String(i)); });
            it.addEventListener('dragover', function (e) { e.preventDefault(); });
            it.addEventListener('drop', function (e) {
                e.preventDefault();
                move(parseInt(e.dataTransfer.getData('text/plain'), 10), i);
            });
            el.prioList.appendChild(it);
        });
        el.prioInfo.textContent = 'Piani: ' + prio.map(labelFloor).join(' \u203A ');
    }

    function build() {
        document.querySelectorAll('link[rel="stylesheet"], style').forEach(function (n) { n.remove(); });
        document.title = 'SRA - Smart Runner Assistant';
        try {   // icona della scheda: lo squaletto
            var fav = document.createElement('link'); fav.rel = 'icon'; fav.type = 'image/png'; fav.href = SRA_LOGO;
            (document.head || document.documentElement).appendChild(fav);
        } catch (e) { /* niente */ }
        document.body.innerHTML = '';
        document.body.removeAttribute('class');

        document.head.appendChild(h('style', { text:
            'html,body{margin:0;background:#f2f4f7;color:#1b1f23;font:13px Arial,sans-serif;}' +
            '.wrap{padding:10px;}' +
            '.top{position:relative;display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:#14213d;color:#fff;padding:8px 12px;border-radius:8px;}' +
            '.top h1{font-size:18px;margin:0;}' +
            '.brand{margin:0 12px 0 0;line-height:1.1;} .brand{display:flex;align-items:center;gap:9px;} .sralogo{background:#e3f1fb;border-radius:9px;width:44px;height:36px;display:flex;align-items:center;justify-content:center;flex:0 0 auto;cursor:default;} .sralogo img{height:27px;display:block;} .sralogo{user-select:none;} .sralogo img.cam{height:34px;} .bsub{display:grid;font-size:13px;color:#f0f4ff;margin-top:3px;letter-spacing:.3px;white-space:nowrap;} .bsub span{grid-area:1/1;} .bsub .s2{visibility:hidden;color:#d6deef;} .sralogo:hover + .btxt .s1{visibility:hidden;} .sralogo:hover + .btxt .s2{visibility:visible;}' +
            'button{border:0;border-radius:5px;padding:6px 12px;cursor:pointer;font-size:13px;}' +
            // simboli dei pulsanti (v2.70)
            'button[data-ic]::before{content:\'\';display:inline-block;width:15px;height:15px;margin-right:6px;vertical-align:-3px;background:currentColor;-webkit-mask:var(--ic) center/contain no-repeat;mask:var(--ic) center/contain no-repeat;}button[data-ic=quip]{--ic:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M12%203v12%22%2F%3E%3Cpath%20d%3D%22M7%2010l5%205%205-5%22%2F%3E%3Cpath%20d%3D%22M4%2017v3h16v-3%22%2F%3E%3C%2Fsvg%3E");}button[data-ic=pul]{--ic:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M19%203l-7.5%207.5%22%2F%3E%3Cpath%20d%3D%22M9.5%209.5l5%205-2%206.5c-3-.5-7-3-9-6.5z%22%2F%3E%3Cpath%20d%3D%22M6.5%2015.5l3-2%22%2F%3E%3C%2Fsvg%3E");}button[data-ic=all]{--ic:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M2%2012.5l4%204%208-9%22%2F%3E%3Cpath%20d%3D%22M11%2015.5l1%201%209-9%22%2F%3E%3C%2Fsvg%3E");}button[data-ic=auto]{--ic:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M20%2012a8%208%200%201%201-2.3-5.6%22%2F%3E%3Cpath%20d%3D%22M20%204v4.5h-4.5%22%2F%3E%3C%2Fsvg%3E");}button[data-ic=stop]{--ic:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%225%22%20y%3D%225%22%20width%3D%2214%22%20height%3D%2214%22%20rx%3D%222%22%20fill%3D%22%23000%22%2F%3E%3C%2Fsvg%3E");}button[data-ic=clr]{--ic:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%207h16%22%2F%3E%3Cpath%20d%3D%22M9%207V4h6v3%22%2F%3E%3Cpath%20d%3D%22M6%207l1%2013h10l1-13%22%2F%3E%3Cpath%20d%3D%22M10%2011v6M14%2011v6%22%2F%3E%3C%2Fsvg%3E");}button[data-ic=copy]{--ic:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%228%22%20y%3D%228%22%20width%3D%2212%22%20height%3D%2212%22%20rx%3D%222%22%2F%3E%3Cpath%20d%3D%22M4%2016V5a1%201%200%200%201%201-1h11%22%2F%3E%3C%2Fsvg%3E");}button[data-ic=az]{--ic:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2218%22%20height%3D%2218%22%20rx%3D%222%22%2F%3E%3Crect%20x%3D%228%22%20y%3D%228%22%20width%3D%228%22%20height%3D%228%22%2F%3E%3Crect%20x%3D%2211%22%20y%3D%2211%22%20width%3D%222%22%20height%3D%222%22%20fill%3D%22%23000%22%2F%3E%3C%2Fsvg%3E");}button[data-ic=gear]{--ic:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M19.1%209.2%20L21.8%2010.0%20L21.8%2014.0%20L19.1%2014.8%20L19.0%2015.0%20L20.3%2017.5%20L17.5%2020.3%20L15.0%2019.0%20L14.8%2019.1%20L14.0%2021.8%20L10.0%2021.8%20L9.2%2019.1%20L9.0%2019.0%20L6.5%2020.3%20L3.7%2017.5%20L5.0%2015.0%20L4.9%2014.8%20L2.2%2014.0%20L2.2%2010.0%20L4.9%209.2%20L5.0%209.0%20L3.7%206.5%20L6.5%203.7%20L9.0%205.0%20L9.2%204.9%20L10.0%202.2%20L14.0%202.2%20L14.8%204.9%20L15.0%205.0%20L17.5%203.7%20L20.3%206.5%20L19.0%209.0Z%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%2212%22%20r%3D%223%22%2F%3E%3C%2Fsvg%3E");}button[data-ic=bin]{--ic:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23000%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2210.5%22%20cy%3D%2210.5%22%20r%3D%226.5%22%2F%3E%3Cpath%20d%3D%22M15.5%2015.5L21%2021%22%2F%3E%3C%2Fsvg%3E");}' +
            'button:disabled{opacity:.4;cursor:not-allowed;}' +
            '.cart{background:#fff;color:#14213d;} .cart.on{background:#fca311;color:#000;font-weight:bold;}' +
            '.allb{background:#2b7a3d;color:#fff;font-weight:bold;} .auto{background:#fff;color:#14213d;} .auto.on{background:#2b7a3d;color:#fff;}' +
            '.stopb{background:#c1121f;color:#fff;} .cp{background:#1d3f8a;color:#fff;} .clr{background:#ddd;}' +
            '.row2{display:flex;gap:10px;margin:8px 0;flex-wrap:wrap;align-items:stretch;}' +
            '#paste{flex:1;min-width:260px;height:44px;box-sizing:border-box;border:2px dashed #14213d;border-radius:6px;padding:8px 10px;font:13px Arial,sans-serif;}' +
            '.card{border-radius:8px;padding:8px 12px;white-space:pre-line;min-width:300px;}' +
            '.card .big{font-size:16px;font-weight:bold;} .card .small{margin-top:2px;}' +
            '.idle{background:#fff;border:1px solid #ccd;} .work{background:#fff3a6;border:1px solid #e0c36a;}' +
            '.ok{background:#c9efcf;border:1px solid #6cba78;} .bad{background:#f8c9c9;border:1px solid #d47a7a;}' +
            '.tw{overflow:auto;max-height:68vh;background:#fff;border:1px solid #ccd;border-radius:8px;}' +
            'table{border-collapse:collapse;width:100%;font-size:12px;}' +
            'th{position:sticky;top:0;background:#14213d;color:#fff;padding:5px;text-align:left;white-space:nowrap;}' +
            'td{border-top:1px solid #e3e6ea;padding:4px 5px;white-space:nowrap;}' +
            '.ttl{max-width:260px;overflow:hidden;text-overflow:ellipsis;} .mono{font-family:monospace;}' +
            '.notinv{color:#cc0000 !important;font-weight:700;}' +
            '.notinvcell{background:#d32f2f !important;color:#fff !important;font-weight:700;}' +
            'td.cscell{background:#ffe08a !important;color:#3a2f00 !important;font-weight:700;} html.dark td.cscell{background:#ffd85e !important;color:#3a2f00 !important;}' +
            'td.lpncell{background:#a56a33 !important;color:#fff !important;font-weight:700;} html.dark td.lpncell{background:#b5793f !important;color:#fff !important;}' +
            '.foundvia{background:#ffe08a;color:#6a4a00;font-weight:700;padding:0 4px;border-radius:3px;}' +
            '.fvalt{display:block;margin-top:2px;width:fit-content;}' +
            '.cpcols{display:flex;flex-wrap:wrap;gap:4px;flex-basis:100%;} .cpcols button{background:#fff;border:1px solid #8fb0f0;color:#14306b;border-radius:4px;padding:3px 8px;font-size:12px;font-weight:600;} .cpcols button.sel{background:#1d3f8a;color:#fff;} html.dark .cpcols button{background:#1d2229;color:#dbe6ff;border-color:#3d5a96;} html.dark .cpcols button.sel{background:#3d5a96;color:#fff;}' +
            '.nc{white-space:nowrap;} .rowdel{display:inline-block;margin-left:5px;color:#b9c0cc;cursor:pointer;font-weight:700;font-size:13px;line-height:1;} .rowdel:hover{color:#e02424;}' +
            'td.preunow{background:#bfe3ff !important;} td.precust{background:#e6cffa !important;}' +
            'td.swapbin{background:#e8175d !important;color:#fff !important;font-weight:700;border-radius:3px;animation:recblink 1.6s infinite;}' +
            'td.binsrch{color:#0a6ed1;font-style:italic;font-size:12px;animation:recblink 1.2s infinite;} html.dark td.binsrch{color:#6ea8ff;}' +
            'tr.avail td{background:#cfe8ff;} tr.work td{background:#fff3a6;} tr.waitnext td{background:#ffe3c2;} tr.ckin td{background:#ffe14d;} tr.forced td{background:#e6d9ff;} tr.err td{background:#f8c9c9;}' +
            'td.m{background:#ffa500 !important;color:#000 !important;font-weight:bold;text-align:center;} td.er{color:#b00020;font-weight:bold;}' +
            '.sr{background:#2b7a3d;color:#fff;padding:3px 9px;}' +
            'td.ubc{text-align:center;} input.ubin{width:16px;height:16px;margin:0;cursor:pointer;accent-color:#7b2cbf;vertical-align:middle;} th.ubh{text-align:center;font-size:11px;}' +
            '.log{max-height:110px;overflow:auto;font:11px monospace;background:#fff;border:1px solid #ccd;border-radius:8px;padding:6px;margin-top:8px;}' +
            '.ob{color:#ff7a00;font-weight:bold;} .found{font-style:italic;color:#0b5ed7;} td.wt{color:#777;font-style:italic;}' +
            '.gear{background:#fff;color:#14213d;font-size:13px;padding:6px 10px;} .top > button,.top .cwrap > button{height:31px;box-sizing:border-box;display:inline-flex;align-items:center;gap:4px;line-height:1;} .gear.moon{font-size:15px;padding:0 9px;}' +
            '.ppanel{display:none;position:absolute;right:12px;top:100%;margin-top:4px;background:#222;color:#fff;border-radius:6px;padding:8px;z-index:20;min-width:260px;max-height:80vh;overflow:auto;box-shadow:0 4px 14px rgba(0,0,0,.4);}' +
            '.ptitle{font-weight:bold;font-size:14px;margin-bottom:6px;} .ppanel .cart{margin:0 3px 3px 0;}' +
            '.ppanel.open{display:block;} .pnote{font-size:11px;color:#bbb;margin:2px 0 6px;}' +
            '.pi{display:flex;align-items:center;gap:6px;padding:6px 8px;margin:3px 0;background:#3a3a3a;border:1px solid #555;border-radius:3px;cursor:grab;font-weight:bold;}' +
            '.pi button{padding:0 5px;font-size:11px;margin-left:auto;} .pi button+button{margin-left:2px;}' +
            '.tab{background:#fff;color:#14213d;} .tab.on{background:#fca311;color:#000;font-weight:bold;} .qtog{background:#fca311;color:#000;font-weight:bold;} .qtog.qon{background:#2b9348;color:#fff;} .qtog.cur{box-shadow:0 0 0 2px #fff;} .moon{color:#f5b700;font-weight:bold;} .tab.pul,.tab.pul.on{background:#c7b9f5;color:#1e1740;} .tab.pul.on{font-weight:bold;box-shadow:0 0 0 2px #fff;} .blbtn{background:#0099ff;color:#fff;font-weight:bold;} .tab.back{background:#d9a21b;color:#000;font-weight:bold;}' +
            '.vclean .qo,.vclean .qtog,.vclean .auto{display:none !important;} .vquip .co{display:none !important;}' +
            'td.gb{color:#00a000;font-weight:bold;} tr.done td{background:#fff;}' +
            '.cnt{margin:6px 2px;font-weight:bold;flex:1;} .cntrow{display:flex;align-items:center;gap:10px;position:relative;min-height:28px;} .optbtn{background:#0099ff;color:#fff;font-size:12px;font-weight:600;padding:4px 10px;border-radius:6px;white-space:nowrap;margin-right:2px;} .optbtn:hover{background:#0088e6;} .optbtn:active{transform:translateY(1px);} .optbtn:disabled{opacity:.6;} .optbtn.optok{background:#15803d;} .optbtn.optok:hover{background:#15803d;} .optbtn.optbusy{background:#0077cc;opacity:1;cursor:progress;} html.dark .optbtn{background:#0099ff;color:#fff;} html.dark .optbtn.optok{background:#15803d;} html.dark .optbtn.optbusy{background:#0077cc;}' +
            '#blp{display:none;position:fixed;top:60px;left:12px;width:380px;max-width:94vw;background:#fff;color:#1b1f23;border:1px solid #ccd;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.25);z-index:30;padding:16px;}' +
            '#blp.open{display:block;} #blp h3{margin:0 0 10px;text-align:center;} #blp .x{position:absolute;top:6px;right:10px;background:none;font-size:22px;color:#777;padding:0;}' +
            '#blin{width:100%;box-sizing:border-box;font-size:17px;padding:8px;text-align:center;border:2px solid #ccd;border-radius:8px;background:#fff;color:#1b1f23;}' +
            '.blname{text-align:center;font-size:40px;font-weight:800;letter-spacing:2px;color:#146eb4;line-height:1.1;}' +
            '.blsub{text-align:center;font-size:12px;color:#667;margin-bottom:10px;}' +
            '.blg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;} .blc{background:#f4f6f8;border:1px solid #dde;border-radius:8px;padding:6px;text-align:center;} .blc.w{grid-column:1/-1;}' +
            '.blc b{display:block;font-size:10px;color:#667;text-transform:uppercase;} .blc span{font-size:16px;font-weight:700;word-break:break-all;}' +
            '.blerr{color:#b12704;font-weight:bold;text-align:center;padding:8px;} .blwarn{color:#b12704;font-size:12px;text-align:center;margin-top:6px;} .blem{color:#667;font-style:italic;text-align:center;padding:8px;}' +
            '#qp{display:none;position:fixed;top:60px;left:12px;width:660px;max-width:94vw;max-height:86vh;overflow:auto;background:#fff;color:#1b1f23;border:1px solid #ccd;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.25);z-index:30;padding:16px;}' +
            '#wz{display:none;position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.5);z-index:60;align-items:center;justify-content:center;} #wz.open{display:flex;}' +
            '.wzbox{position:relative;background:#fff;color:#1b1f23;border-radius:14px;padding:20px 24px;width:500px;max-width:94vw;max-height:92vh;overflow:auto;box-shadow:0 10px 40px rgba(0,0,0,.4);} .wzbox h3{margin:0 0 6px;text-align:center;} .wzbox .x{position:absolute;top:6px;right:10px;background:none;font-size:22px;color:#777;padding:0;}' +
            '.wzintro{font-size:13px;color:#555;text-align:center;margin-bottom:6px;} .wzh{font-weight:bold;font-size:14px;margin:12px 0 4px;} .wzn{font-size:12px;color:#555;margin-bottom:6px;} .wzbox input[type=text],.wzbox input[type=password]{width:100%;box-sizing:border-box;font-size:14px;padding:8px;border:2px solid #ccd;border-radius:8px;background:#fff;color:#1b1f23;} .eye{background:#eee;color:#000;padding:6px 8px;border-radius:8px;font-size:15px;} .wzmsg{font-size:13px;margin-top:10px;min-height:18px;} .wzmsg.bad{color:#b00020;font-weight:bold;} .wzgo{padding:8px 22px;font-weight:bold;}' +
            '.adv summary{cursor:pointer;font-weight:bold;font-size:13px;} .adv input[type=text],.adv input[type=password]{width:100%;box-sizing:border-box;font-size:12px;padding:5px;border-radius:6px;border:1px solid #556;background:#fff;color:#000;}' +
            'html.dark .wzbox{background:#1d2229;color:#e6e9ee;} html.dark .wzbox input{background:#14171c !important;color:#e6e9ee !important;border-color:#343b45 !important;} html.dark .wzintro,html.dark .wzn{color:#aab;} html.dark .eye{background:#343b45;color:#fff;}' +
            '#qp.open{display:block;} #qp h3{margin:0 0 10px;text-align:center;} #qp .x{position:absolute;top:6px;right:10px;background:none;font-size:22px;color:#777;padding:0;}' +
            '#qp input[type=text],#qp input[type=password],#qp select{width:100%;box-sizing:border-box;font-size:14px;padding:7px;border:2px solid #ccd;border-radius:8px;background:#fff;color:#1b1f23;margin:3px 0;}' +
            '.qprow{display:flex;gap:6px;align-items:center;} .qprow select{width:auto !important;} .qprow input{flex:1;}' +
            '.qpsum{font-weight:bold;font-size:13px;margin:8px 0 2px;} .qpscroll{overflow-x:auto;margin-top:6px;} .qpt{border-collapse:collapse;font-size:11px;width:100%;} .qpt th,.qpt td{border:1px solid #dde;padding:2px 5px;white-space:nowrap;text-align:left;} tr.qpskip td{opacity:.45;font-style:italic;}' +
            '.brand{position:relative;} .recbadge{position:absolute;left:4px;bottom:-4px;z-index:3;background:#e02424 !important;color:#fff !important;font-size:9px !important;font-weight:700;letter-spacing:.5px;padding:1px 5px !important;border-radius:4px;line-height:12px;animation:recblink 1.4s infinite;} @keyframes recblink{50%{opacity:.5;}}' +
            '.qtout{font-size:12px;margin-top:6px;} .qttab{border-collapse:collapse;margin-top:4px;} .qttab td,.qttab th{border:1px solid #c9d1dc;padding:2px 6px;font-size:11px;text-align:left;}' +
            '.azcopy{text-align:center;font-size:11px;color:#333;font-weight:600;margin-top:3px;letter-spacing:.3px;} html.dark .azcopy{color:#c8d0da;}' +
            '.qpstat{font-size:12px;margin:4px 2px;color:#667;} .qpstat:empty{display:none;} .qpstat.qsbad{color:#b12704;font-weight:700;background:none;border:0;} html.dark .qpstat.qsbad{color:#ff8a7a;} td.tedit{cursor:text;} td.tedit:empty::before{content:\'+ descrizione\';color:#99a;font-size:11px;font-style:italic;} td.tedit input{width:100%;box-sizing:border-box;font-size:12px;padding:2px 4px;} tr.cptsep td{background:#d9a441;color:#2e1f00;font-weight:700;font-size:12px;padding:4px 10px;text-align:left;border-top:2px solid #a8761c;border-bottom:1px solid #a8761c;letter-spacing:.3px;height:14px;} html.dark tr.cptsep td{background:#d9a441;color:#2e1f00;border-color:#a8761c;} tr.qgap td{height:14px;padding:0;background:#fff;} .cwrap{position:relative;display:inline-block;} .cpbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#e3ecff;border:1px solid #8fb0f0;color:#14306b;border-radius:8px;padding:6px 10px;margin:6px 0;font-weight:bold;} .cpbar span{flex:1;min-width:240px;} tbody.cpick tr{cursor:pointer;} tbody.cpick tr:hover td{box-shadow:inset 0 2px 0 #1d3f8a,inset 0 -2px 0 #1d3f8a;} html.dark .cpbar{background:#1c2a4a;border-color:#3d5a96;color:#dbe6ff;} td.lg{font-weight:bold;text-align:center;} td.qok{background:#37d629 !important;color:#06230f !important;font-weight:bold;text-align:center;font-style:normal !important;} td.qp{background:#3dd4f5 !important;color:#06303a !important;font-weight:bold;text-align:center;font-style:normal !important;} tr.ghost td.m{font-style:normal;} .azbtn{background:#5b3fa8;} .azbar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#efe7ff;border:1px solid #b9a2f0;color:#2d1a66;border-radius:8px;padding:6px 10px;margin:6px 0;font-weight:bold;} .azbar span{flex:1;min-width:240px;} span.azb{cursor:pointer;border-radius:4px;padding:1px 4px;} span.azon{background:#7b2cbf;color:#fff;font-weight:bold;} span.azoff{text-decoration:line-through;opacity:.55;background:#e3e3e3;color:#333;} #azp{display:none;position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.45);z-index:55;align-items:center;justify-content:center;} #azp.open{display:flex;} .azbox{position:relative;background:#fff;color:#1b1f23;border-radius:14px;padding:16px 20px;max-width:94vw;max-height:94vh;overflow:auto;box-shadow:0 10px 40px rgba(0,0,0,.4);text-align:center;} .azbox h3{margin:0 0 10px;} .azbox .x{position:absolute;top:6px;right:10px;background:none;font-size:22px;color:#777;padding:0;} .azimg canvas{display:block;margin:0 auto;image-rendering:pixelated;} .azlist{font:12px monospace;white-space:pre;text-align:left;max-height:160px;overflow:auto;margin-top:6px;} html.dark .azbar{background:#2a1f4a;border-color:#6b4fc0;color:#e6dcff;} html.dark .azbox{background:#1d2229;color:#e6e9ee;} .cmenu{display:none;position:absolute;left:0;top:100%;margin-top:4px;background:#fff;border:1px solid #ccd;border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,.25);z-index:25;min-width:150px;padding:4px;} .cmenu.open{display:block;} .cmenu button{display:block;width:100%;text-align:left;background:#fff;color:#14213d;border-radius:4px;padding:7px 10px;} .cmenu button:hover{background:#e8edf7;} html.dark .cmenu{background:#1d2229;border-color:#343b45;} html.dark .cmenu button{background:#1d2229;color:#e6e9ee;} html.dark .cmenu button:hover{background:#2a313b;} tr.ghost td{background:#f3f4f6;color:#8a909a;font-style:italic;} tr.cptsep td{padding:0 10px !important;font-size:11px !important;line-height:12px !important;height:9px !important;border-top-width:1px !important;} tr.ghost td.gst{font-style:normal;font-weight:600;color:#6b7280;} html.dark tr.ghost td{background:#22272e;color:#aab2bd;} html.dark tr.ghost td.gst{color:#9aa3ad;} html.dark tr.qgap td{background:#1d2229;} #qp.wide{width:min(1300px,96vw);max-width:96vw;} .qpcopy{overflow:auto;max-height:62vh;margin-top:6px;border:1px solid #ccd;background:#fff;color:#1b1f23;position:relative;} .qpcp{border-collapse:collapse;table-layout:fixed;font-size:12px;font-family:Arial,sans-serif;} .qpcp th,.qpcp td{border:1px solid #d5d8de;padding:2px 4px;white-space:pre-wrap;word-break:break-word;vertical-align:top;background-clip:padding-box;} .qpcp thead th{position:sticky;top:0;background:#f0f0f0;color:#555;font-weight:600;z-index:2;} '+'.qpcp td.qpmk,.qpcp th.qpmk{font-size:10px;text-align:center;background:#f7f7f7;color:#555;} tr.qptodo td.qpmk{background:#d6f5dd;color:#0a7a2f;font-weight:bold;} tr.qpskip td{opacity:.5;} tr.qpskip td.qpmk{opacity:1;background:#e4e4e4;color:#666;} tr.qpbefore td{opacity:.55;} tr.qpfirst td{border-top:3px solid #0a7a2f;} tr.qpfirst td.qpmk{background:#0a7a2f;color:#fff;} '+'.blok{color:#0a7a2f;font-weight:bold;text-align:center;padding:8px;} #qplog{font:11px monospace;white-space:pre-wrap;color:#667;margin-top:8px;}' +
            // modalita' notte
            'html.dark,html.dark body{background:#14171c;color:#e6e9ee;}' +
            'html.dark .tw,html.dark .log,html.dark .idle{background:#1d2229;border-color:#343b45;color:#e6e9ee;}' +
            'html.dark #paste{background:#1d2229;color:#e6e9ee;border-color:#6d82b8;}' +
            'html.dark td{border-top-color:#303741;color:#e6e9ee;} html.dark tr.done td{background:#1d2229;}' +
            // righe colorate: stessi colori chiari del tema normale (si leggono meglio), con testo scuro
            ['avail:#cfe8ff', 'work:#fff3a6', 'ckin:#ffe14d', 'forced:#e6d9ff', 'err:#f8c9c9'].map(function (x) {
                var k = x.split(':')[0], c = x.split(':')[1], t = 'html.dark tr.' + k + ' td';
                return t + '{background:' + c + ';color:#1b1f23;} ' + t + '.ob{color:#d65f00;} ' + t + '.gb{color:#007a00;} ' + t + '.er{color:#b00020;} ' + t + '.wt{color:#555;}';
            }).join('') +
            'html.dark .work{background:#5a4d10;border-color:#8a7620;} html.dark .ok{background:#1f4d2a;border-color:#3b8a4c;} html.dark .bad{background:#5e2323;border-color:#9a4545;}' +
            'html.dark .ob{color:#ff9d3d;} html.dark td.gb{color:#4ade50;} html.dark .found{color:#8fbcff;} html.dark td.er{color:#ff6b7d;} html.dark td.wt{color:#99a;}' +
            // notte: celle bin colorate (azzurro UNOWNED / viola CUSTOMER) con testo scuro, cosi' il codice del bin si legge
            'html.dark td.preunow,html.dark td.precust{color:#14213d !important;font-weight:600;}' +
            'html.dark td.preunow .foundvia,html.dark td.precust .foundvia{color:#6a4a00;}' +
            'html.dark .cart,html.dark .tab,html.dark .gear,html.dark .auto{background:#2a313b;color:#e6e9ee;} html.dark .cart.on,html.dark .tab.on{background:#fca311;color:#000;} html.dark .auto.on{background:#2b7a3d;color:#fff;}' +
            'html.dark .clr{background:#3a424e;color:#e6e9ee;}' +
            'html.dark #blp{background:#1d2229;color:#e6e9ee;border-color:#343b45;} html.dark #blin{background:#14171c;color:#e6e9ee;border-color:#343b45;}' +
            'html.dark #qp{background:#1d2229;color:#e6e9ee;border-color:#343b45;} html.dark #qp input,html.dark #qp select{background:#14171c;color:#e6e9ee;border-color:#343b45;} html.dark .qpt th,html.dark .qpt td{border-color:#343b45;} html.dark .blok{color:#4ade50;} html.dark #qplog{color:#99a;}' +
            'html.dark .blc{background:#262c35;border-color:#343b45;} html.dark .blname{color:#6bb5ea;} html.dark .qtog{background:#fca311;color:#000;} html.dark .qtog.qon{background:#2b9348;color:#fff;} html.dark .moon{color:#ffd60a;} html.dark .tab.back{background:#d9a21b;color:#000;} html.dark .tab.pul,html.dark .tab.pul.on{background:#c7b9f5;color:#1e1740;}' }));
        document.documentElement.classList.toggle('dark', GM_getValue('sra_dark', false) === true);

        el.recBadge = h('button', { class: 'recbadge', text: '\u25cf REC', title: 'Registrazione POPS accesa: clicca per fermarla', style: 'display:none', onclick: recToggle });
        el.carts = h('div', { style: 'display:flex;gap:4px' });
        el.cartName = h('span', { style: 'font-size:12px;margin-right:8px' });
        el.all = h('button', { class: 'allb', text: 'ALL SR', onclick: function () { engine('all'); } });
        el.auto = h('button', { class: 'auto', text: 'Auto: OFF', onclick: function () {
            if (running && mode === 'auto') { optPausedAuto = false; stopFlag = true; setAutoWanted(false); el.auto.textContent = 'Mi fermo dopo questo...'; }
            else if (netRetryT) { optPausedAuto = false; setAutoWanted(false); setMsg('idle', 'Auto spento', ''); setUI(); }
            else if (optBusy) { optPausedAuto = false; setMsg('idle', 'Auto', 'Aspetta: ottimizzazione in corso'); }
            else if (!running) { engine('auto'); } } });
        el.stop = h('button', { class: 'stopb', text: 'Stop', onclick: function () {
            optPausedAuto = false;   // Stop manuale: l'Auto non deve riprendere dopo Ottimizza
            stopFlag = true; setAutoWanted(false); el.stop.textContent = 'Stop (dopo questo)'; setTimeout(function () { el.stop.textContent = 'Stop'; }, 4000); } });
        // un solo pulsante "Copia" con il menu: Bin+mod+login+status, Bin + mod, Status, Note
        el.copyMenu = h('div', { class: 'cmenu' }, [
            h('button', { text: 'Bin + mod + login + status', onclick: function () { el.copyMenu.classList.remove('open'); copyAsk('all'); } }),
            h('button', { text: 'Bin + mod', onclick: function () { el.copyMenu.classList.remove('open'); copyAsk('bm'); } }),
            h('button', { text: 'Status', onclick: function () { el.copyMenu.classList.remove('open'); copyAsk('st'); } }),
            h('button', { text: 'Note', onclick: function () { el.copyMenu.classList.remove('open'); copyAsk('no'); } }),
            h('button', { text: 'Da una colonna…', onclick: function () { el.copyMenu.classList.remove('open'); copyAsk('range'); } })]);
        el.cpInfo = h('span', { text: '' });
        el.cpCols = h('span', { class: 'cpcols', style: 'display:none' });
        el.cpBar = h('div', { class: 'cpbar', style: 'display:none' }, [el.cpInfo, el.cpCols, h('button', { class: 'clr', text: 'Annulla', onclick: copyCancel })]);
        el.copyBtn = h('button', { class: 'cp', onclick: function () {
            // import manuale con ASIN cambiato (FNSku + codice trovato): chiede in automatico colonna e riga, cosi' copi anche l'FNSku
            if (!qpOn && rows.some(function (r) { return r.foundVia; })) { el.copyMenu.classList.remove('open'); copyAsk('range'); return; }
            if (copyMenuOn) { el.copyMenu.classList.toggle('open'); }
            else { copyAsk('all'); }   // default: copia subito bin+mod+login+status, poi clicchi la riga
        } });
        updateCopyBtn();
        el.copyWrap = h('span', { class: 'cwrap' }, [el.copyBtn, el.copyMenu]);
        // pulsante "Aztec" con il menu dei piani
        el.azMenu = h('div', { class: 'cmenu' }, ['A02', 'A03', 'A04'].map(function (f) {
            return h('button', { text: azLabel(f) + ' (' + f + ')', onclick: function () { el.azMenu.classList.remove('open'); azStart(f); } });
        }));
        el.azBtn = h('button', { class: 'cp azbtn', text: 'Aztec \u25be', title: 'Codice Aztec dei bin di un piano', onclick: function () { el.azMenu.classList.toggle('open'); } });
        el.azWrap = h('span', { class: 'cwrap' }, [el.azBtn, el.azMenu]);
        document.addEventListener('click', function (ev) { if (el.azWrap && !el.azWrap.contains(ev.target)) { el.azMenu.classList.remove('open'); } });
        el.azInfo = h('span', { text: '' });
        el.azGo = h('button', { class: 'allb', text: 'Crea Aztec', onclick: azCreate });
        el.azBar = h('div', { class: 'azbar', style: 'display:none' }, [el.azInfo, el.azGo, h('button', { class: 'clr', text: 'Annulla', onclick: azStop })]);
        el.azImg = h('div', { class: 'azimg' });
        el.azCopy = h('div', { class: 'azcopy', text: '\u00a9 Jovernol' });
        el.azLoginNote = h('div', { class: 'pnote', style: 'text-align:center;margin-top:6px' });
        el.azTitle = h('h3', { text: 'Aztec' });
        el.azListBox = h('div', { class: 'azlist' });
        el.azp = h('div', { id: 'azp' }, [h('div', { class: 'azbox' }, [
            h('button', { class: 'x', text: '\u00d7', onclick: function () { el.azp.classList.remove('open'); } }),
            el.azTitle, el.azImg, el.azCopy, el.azLoginNote,
            h('div', { style: 'display:flex;gap:8px;justify-content:center;margin-top:10px' }, [
                h('button', { class: 'cp', text: 'Copia lista bin', onclick: function () { try { GM_setClipboard(el.azTxt || '', 'text'); } catch (e) { if (navigator.clipboard) { navigator.clipboard.writeText(el.azTxt || ''); } } setMsg('ok', 'Copiato', 'lista dei bin'); } }),
                h('button', { class: 'clr', text: 'Chiudi', onclick: function () { el.azp.classList.remove('open'); } }),
                h('button', { class: 'clr', text: 'Chiudi e finisci', onclick: function () { el.azp.classList.remove('open'); azStop(); } })]),
            h('details', { style: 'margin-top:8px' }, [h('summary', { class: 'pnote', style: 'cursor:pointer;color:#667', text: 'Bin nel codice' }), el.azListBox])])]);
        document.addEventListener('click', function (ev) { if (el.copyWrap && !el.copyWrap.contains(ev.target)) { el.copyMenu.classList.remove('open'); } });
        el.colors = h('input', { type: 'checkbox', onchange: function () {
            try { GM_setValue('sra_colors', el.colors.checked); } catch (err) { /* niente */ } } });
        el.colors.checked = GM_getValue('sra_colors', true) !== false;
        el.dd = h('input', { type: 'checkbox', onchange: function () {
            dedupe = el.dd.checked; try { GM_setValue('sra_dedupe', dedupe); } catch (e) { /* niente */ } } });
        el.dd.checked = dedupe;
        if (el.copyMenuCb) { el.copyMenuCb.checked = copyMenuOn; }
        if (el.binSearchCb) { el.binSearchCb.checked = binSearchOn; }
        el.prioInfo = h('span', { style: 'font-size:12px' });
        el.prioList = h('div');
        el.pollInput = h('input', { type: 'number', min: '2', max: '120', style: 'width:70px;padding:3px' });
        el.pollInput.value = String(Math.round(pollMs / 1000));
        el.pollInput.addEventListener('change', function () {
            var v = parseInt(el.pollInput.value, 10);
            if (!(v >= 2 && v <= 120)) { v = 5; el.pollInput.value = '5'; }
            pollMs = v * 1000;
            try { GM_setValue('sra_poll', v); } catch (err) { /* niente */ }
        });
        el.sndOn = h('input', { type: 'checkbox', onchange: function () { snd.on = el.sndOn.checked; saveSnd(); } });
        el.sndOn.checked = snd.on;
        el.sndVol = h('input', { type: 'range', min: '0', max: '100', style: 'width:140px;vertical-align:middle' });
        el.sndVol.value = String(Math.round(snd.vol * 100));
        el.sndVol.addEventListener('input', function () { snd.vol = Number(el.sndVol.value) / 100; saveSnd(); });
        el.sndVol.addEventListener('change', function () { playSound('blue', true); });
        var sndRows = SND_EVENTS.map(function (x) {
            var cb = h('input', { type: 'checkbox', onchange: function () { snd.ev[x.k] = cb.checked; saveSnd(); } });
            cb.checked = snd.ev[x.k];
            return h('div', { style: 'display:flex;align-items:center;gap:6px;font-size:12px;margin:3px 0' }, [
                h('label', { style: 'flex:1' }, [cb, document.createTextNode(' ' + x.label)]),
                h('button', { class: 'clr', text: 'Prova', style: 'padding:2px 8px', onclick: function () { playSound(x.k, true); } })
            ]);
        });
        el.wrBox = h('div', {});
        el.azLoginBase = h('div', {});   // riga login Aztec anche in Impostazioni base
        el.qpAutoBase = h('div', {});    // "Importa da solo ogni X s" in Impostazioni base
        el.advBody = h('div', {}, [
            h('div', { class: 'pnote', style: 'margin-top:6px', text: 'Controllo della lista in Auto: ogni quanti secondi' }),
            el.pollInput,
            h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Suoni per evento' })
        ].concat(sndRows, [
            h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Copia e incolla' }),
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.colors, document.createTextNode(' Colori nelle copie (bin verde o arancione, m su arancione)')]),
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.dd, document.createTextNode(' Salta le righe gia\' presenti quando incolli (no doppioni)')]),
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.copyMenuCb = h('input', { type: 'checkbox', onchange: function () {
                copyMenuOn = el.copyMenuCb.checked; try { GM_setValue('sra_copy_menu', copyMenuOn); } catch (e) { /* niente */ }
                el.copyMenu.classList.remove('open'); updateCopyBtn();
            } }), document.createTextNode(' Menu a tendina sul pulsante Copia (scegli tra bin+mod+login+status, bin+mod, status, note)')]),
            h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Registra POPS (per analizzare un problema)' }),
            el.recInfo = h('div', { style: 'font-size:12px;margin:3px 0' }),
            h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap' }, [
                el.recBtn = h('button', { class: 'cp', text: 'Avvia registrazione', onclick: recToggle }),
                el.recDl = h('button', { class: 'clr', text: 'Scarica registrazione', onclick: recDownload }),
                el.recClr = h('button', { class: 'clr', text: 'Svuota', onclick: function () { if (confirm('Cancello la registrazione?')) { rec.data = []; recUI(); } } })]),
            h('div', { class: 'pnote', style: 'margin-top:4px', text: 'Salva quello che POPS risponde mentre SRA lavora. Si spegne se ricarichi la pagina: scarica prima il file.' })
        ]));
        el.advSummary = h('summary', { text: 'Avanzate' });   // apertura libera (nessuna password)
        el.adv = h('details', { class: 'adv', style: 'margin-top:12px' }, [el.advSummary, el.advBody]);
        if (el.copyMenuCb) { el.copyMenuCb.checked = copyMenuOn; }
        if (el.binSearchCb) { el.binSearchCb.checked = binSearchOn; }
        recUI();
        el.puliziaCb = h('input', { type: 'checkbox', onchange: function () {
            puliziaOn = el.puliziaCb.checked; try { GM_setValue('sra_pulizia', puliziaOn); } catch (e) { /* niente */ }
            setPuliziaUI();
        } });
        el.prioPanel = h('div', { class: 'ppanel' }, [
            h('div', { class: 'ptitle', text: 'Impostazioni' }),
            h('label', { style: 'display:block;font-size:12px;margin:0 0 8px' }, [el.puliziaCb, document.createTextNode(' Mostra la scheda "Pulizia SR"')]),
            h('div', { class: 'pnote', text: 'Inventario auto' }),
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.binSearchCb = h('input', { type: 'checkbox', checked: binSearchOn, onchange: function () {
                binSearchOn = el.binSearchCb.checked; try { GM_setValue('sra_bin_search', binSearchOn); } catch (e) { /* niente */ }
                if (binSearchOn) { rows.forEach(function (r) { r.binTried = false; if (r.notInInv) { r.notInInv = false; } }); setTimeout(binKick, 300); }
                renderTable();
            } }), document.createTextNode(' Cerca il bin mancante su FC Research')]),
            h('div', { class: 'pnote', style: 'margin:0 0 8px 20px;color:#889', text: 'Bin UNOWNED azzurro, CUSTOMER SHIPMENT viola, Not in inv. rosso' }),
            h('button', { class: 'clr', style: 'margin:0 0 8px 20px;font-size:12px', text: 'Diagnosi ricerca bin', title: 'Scrive nel log lo stato della ricerca bin e cosa risponde FC Research (fai una foto del log)', onclick: function () { binDiag(); } }),
            h('div', { class: 'pnote', text: 'Tote per il move' }),
            el.carts,
            el.cartName,
            h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Ordine dei piani: trascina (vale dal prossimo send runner)' }),
            el.prioList,
            h('button', { class: 'clr', text: 'Ripristina', onclick: function () { prio = DEFAULT_PRIO.slice(); savePrio(); renderPrio(); } }),
            h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Suoni' }),
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.sndOn, document.createTextNode(' Suoni attivi')]),
            h('div', { style: 'font-size:12px;margin:3px 0' }, [document.createTextNode('Volume '), el.sndVol]),
            el.azLoginBase,
            h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Scheda Quip (Da Quip)' }),
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [
                (el.qpSheetS = h('select', { onchange: function () {
                    if (!el.qpSheet) { return; }
                    el.qpSheet.value = el.qpSheetS.value;
                    try { GM_setValue('sra_quip_sheet', el.qpSheet.value); } catch (e) { /* niente */ }
                    if (qpOn && !qpBusy) { qpWLine('Scheda impostata: ' + (el.qpSheet.value === 'AUTO' ? ('Auto (' + shiftNow() + ')') : el.qpSheet.value)); qpRead({ imp: true }); }
                } }, [h('option', { value: 'AUTO', text: 'Auto (da orario)' })].concat(QP_SHEETS.map(function (x) { return h('option', { value: x, text: x }); }))))
            ]),
            h('div', { class: 'pnote', style: 'margin:0 0 8px 0;color:#889', text: 'Di default sceglie da sola in base all\'orario; qui la forzi a mano.' }),
            el.qpAutoBase,
            el.adv
        ]);
        el.dark = h('button', { class: 'gear moon', text: '\uD83C\uDF19', title: 'Modalita\' notte', onclick: function () {
            var on = !document.documentElement.classList.contains('dark');
            document.documentElement.classList.toggle('dark', on);
            try { GM_setValue('sra_dark', on); } catch (e) { /* niente */ }
            setMoonUI();
        } });
        function setMoonUI() {
            var d = document.documentElement.classList.contains('dark');
            el.dark.textContent = d ? '\u2600\uFE0F' : '\uD83C\uDF19';
            el.dark.title = d ? 'Modalita\' giorno' : 'Modalita\' notte';
        }
        setMoonUI();
        el.bin = h('button', { class: 'cp blbtn', text: 'Bin Lookup', title: 'Piano, pod e nome di un bin', onclick: function () {
            el.blp.classList.toggle('open'); if (el.blp.classList.contains('open')) { el.blin.focus(); } } });
        el.blin = h('input', { id: 'blin', type: 'text', placeholder: 'Scansiona o scrivi il bin...', spellcheck: 'false', autocomplete: 'off' });
        el.blres = h('div', { class: 'blem', text: 'Inserisci un bin (es. P-6-M739C466)' });
        el.blp = h('div', { id: 'blp' }, [
            h('button', { class: 'x', text: '\u00d7', onclick: function () { el.blp.classList.remove('open'); } }),
            h('h3', { text: 'Bin Lookup' }), el.blin, el.blres]);
        el.blin.addEventListener('keydown', function (ev) {
            if (ev.key !== 'Enter' || blBusy) { return; }
            var b = el.blin.value.trim(); el.blin.value = '';
            if (b) { binLookup(b); }
        });
        var qpSavedSheet = ''; try { qpSavedSheet = String(GM_getValue('sra_quip_sheet', '') || ''); } catch (e) { /* niente */ }
        var qpSavedUrl = ''; try { qpSavedUrl = String(GM_getValue('sra_quip_url', '') || ''); } catch (e) { /* niente */ }
        el.qpUrl = h('input', { type: 'text', placeholder: 'Link del documento Quip (quip-amazon.com/...)', spellcheck: 'false', autocomplete: 'off' });
        el.qpUrl.value = qpSavedUrl;
        el.qpSheet = h('select', {}, [h('option', { value: 'AUTO', text: 'Auto (da orario)' })].concat(QP_SHEETS.map(function (x) { return h('option', { value: x, text: x }); })));
        var sheetV2 = false; try { sheetV2 = GM_getValue('sra_quip_sheet_v2', false) === true; } catch (e) { /* niente */ }
        if (!sheetV2) { qpSavedSheet = 'AUTO'; try { GM_setValue('sra_quip_sheet', 'AUTO'); GM_setValue('sra_quip_sheet_v2', true); } catch (e) { /* niente */ } }
        el.qpSheet.value = (qpSavedSheet === 'AUTO' || QP_SHEETS.indexOf(qpSavedSheet) >= 0) ? qpSavedSheet : 'AUTO';
        el.qpGo = h('button', { class: 'cp', text: 'Leggi', onclick: function () { qpRead(); } });
        var svA = ''; try { svA = GM_getValue('sra_quip_auto', false) === true; } catch (e) { /* niente */ }
        var svE = 180; try { svE = Number(GM_getValue('sra_quip_every', 180)) || 180; } catch (e) { /* niente */ }
        var svW = qwMode();
        el.qpImp = h('button', { class: 'cp', text: 'Importa righe da fare', onclick: function () { qpRead({ imp: true }); } });
        el.qpAuto = h('input', { type: 'checkbox', onchange: function () { try { GM_setValue('sra_quip_auto', el.qpAuto.checked); } catch (e) { /* niente */ } } });
        var qaDef = true; try { qaDef = GM_getValue('sra_quip_auto', true) === true; } catch (e) { qaDef = true; }
        el.qpAuto.checked = qaDef;   // "Importa da solo" attivo di default
        el.qpEvery = h('input', { type: 'number', min: '30', max: '600', style: 'width:64px', onchange: function () { try { GM_setValue('sra_quip_every', Math.max(30, Number(el.qpEvery.value) || 60)); } catch (e) { /* niente */ } } });
        el.qpEvery.value = String(svE);
        el.qpAutoBase.appendChild(h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Da Quip' }));
        el.qpAutoBase.appendChild(h('label', { style: 'font-size:12px;display:flex;align-items:center;gap:4px;margin:2px 0' }, [el.qpAuto, document.createTextNode('Importa da solo ogni '), el.qpEvery, document.createTextNode(' s')]));
        el.qpWMode = h('select', { onchange: function () { try { GM_setValue('sra_quip_wmode', el.qpWMode.value); } catch (e) { /* niente */ } if (el.qpWMode.value !== 'off') { qwSoon(); } } }, [
            h('option', { value: 'off', text: 'Spenta' }), h('option', { value: 'sim', text: 'Simulazione (non scrive)' }), h('option', { value: 'on', text: 'Attiva (scrive sul Quip)' })]);
        el.qpWMode.value = (svW === 'sim' || svW === 'on') ? svW : 'off';
        el.qpWNow = h('button', { class: 'clr', text: 'Scrivi ora', onclick: function () { qwFlush(true); } });
        el.qpWLog = h('div', { id: 'qplog' });
        el.qpMsg = h('div', { class: 'blem', text: 'Leggere non modifica il Quip. La scrittura resta spenta finche\' non la attivi qui sotto.' });
        el.qpStat = h('div', { class: 'qpstat' });
        el.qpTurn = h('div', { class: 'qpstat qsbad', style: 'display:none' });
        el.qpTab = h('select', { onchange: qpShowTable });
        el.qpViewSel = h('select', { onchange: function () { try { GM_setValue('sra_quip_view', el.qpViewSel.value); } catch (e) { /* niente */ } qpShowTable(); } }, [
            h('option', { value: 'copy', text: 'Copia del foglio' }), h('option', { value: 'compact', text: 'Solo righe da fare' })]);
        el.qpViewSel.value = qpView();
        el.qpTok = h('input', { type: 'password', placeholder: 'Token di Quip', autocomplete: 'off' });
        el.qpDel = h('button', { class: 'clr', text: 'Cancella token salvato', style: 'margin-top:8px', onclick: function () {
            try { GM_setValue('sra_quip_tok', ''); } catch (e) { /* niente */ }
            el.qpDel.style.display = 'none'; qpStatus('blem', 'Token cancellato.'); } });
        el.qpDel.style.display = qpToken() ? '' : 'none';
        el.qpFg = h('button', { class: 'clr', text: 'Dimentica le righe gia\' lavorate', style: 'margin-top:8px', title: 'Dopo Clear lo script non riprende le righe del Quip che ha gia\' lavorato: questo pulsante le rende di nuovo importabili', onclick: function () {
            qworked = {}; try { GM_setValue('sra_qworked', '{}'); } catch (e) { /* niente */ } qpWLine('Righe gia\' lavorate dimenticate: tornano importabili.'); } });
        el.qpTokBox = h('div', { style: 'display:none;margin-top:8px' }, [
            h('div', { class: 'pnote', style: 'color:#666', text: 'Il token si crea da questa pagina di Quip (se non si apre, dimmelo):' }),
            h('a', { href: 'https://quip-amazon.com/dev/token', target: '_blank', rel: 'noopener', text: 'quip-amazon.com/dev/token' }),
            el.qpTok,
            h('button', { class: 'cp', text: 'Salva e riprova', onclick: qpSaveToken })]);
        el.qpRawBtn = h('button', { class: 'clr', text: 'Scarica risposta grezza', style: 'display:none;margin-top:8px', onclick: qpDownload });
        el.qtSheet = h('select', { style: 'width:auto;flex:none' }, QP_SHEETS.map(function (x) { return h('option', { value: x, text: x }); }));
        el.qtSheet.value = QP_SHEETS.indexOf(shiftNow()) >= 0 ? shiftNow() : QP_SHEETS[0];
        el.qtRow = h('input', { type: 'number', min: '1', placeholder: 'riga', style: 'width:70px;flex:none' });
        el.qtGo = h('button', { class: 'cp', text: 'Avvia test', onclick: qtStart });
        el.qtClr = h('button', { class: 'clr', text: 'Svuota righe di prova', onclick: qtClear });
        el.qtOut = h('div', { class: 'qtout' });
        el.qtBox = h('div', { style: 'margin-top:10px;border-top:1px dashed #9aa5b5;padding-top:8px' }, [
            h('div', { class: 'pnote', text: 'Test colore status: scrive "m" in 8 modi su 8 righe vuote consecutive (dalla riga che scegli) e guarda quale diventa arancione e dopo quanto. Prima prova a mano: una m scritta su quelle righe deve colorarsi.' }),
            h('div', { style: 'display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:4px' }, [el.qtSheet, h('span', { text: 'dalla riga', style: 'font-size:12px' }), el.qtRow, el.qtGo, el.qtClr]),
            el.qtOut]);
        el.qpPrev = h('div', {});
        el.qpLog = h('div', { id: 'qplog' });
        el.qp = h('div', { id: 'qp' }, [
            h('button', { class: 'x', text: '\u00d7', onclick: function () { el.qp.classList.remove('open'); } }),
            h('h3', { text: 'Quip' }),
            h('div', { class: 'qprow' }, [el.qpUrl, el.qpSheet, el.qpGo]),
            el.qpMsg, el.qpTokBox,
            h('div', { class: 'qprow', style: 'margin-top:8px;flex-wrap:wrap' }, [el.qpImp]),
            h('div', { class: 'qprow', style: 'margin-top:8px' }, [h('span', { class: 'pnote', text: 'Scrittura sul Quip:' }), el.qpWMode, el.qpWNow]),
            h('div', { class: 'pnote', text: 'Scrive BIN (se cambia), mod e status (m). Serve il token. Non tocca le righe che nel Quip hanno gia\' uno status diverso da m, e non cambia un BIN modificato da altri.' }),
            el.qpWLog,
            h('div', { class: 'qprow', style: 'margin-top:6px' }, [h('span', { class: 'pnote', text: 'Scheda:' }), el.qpTab, h('span', { class: 'pnote', text: 'Vista:' }), el.qpViewSel]),
            el.qpPrev, el.qpLog,
            h('details', { style: 'margin-top:10px' }, [h('summary', { class: 'pnote', style: 'cursor:pointer', text: 'Avanzate' }), h('div', {}, [el.qpRawBtn, document.createTextNode(' '), el.qpDel, document.createTextNode(' '), el.qpFg, el.qtBox])])]);
        el.qpUrl.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { qpRead(); } });
        el.wzUrl = h('input', { type: 'text', placeholder: 'Incolla qui il link del Quip (quip-amazon.com/...)', spellcheck: 'false', autocomplete: 'off' });
        el.wzTok = h('input', { type: 'password', placeholder: 'Incolla qui il token', spellcheck: 'false', autocomplete: 'off' });
        el.wzMsg = h('div', { class: 'wzmsg' });
        el.wzTitle = h('h3', { text: 'Collega il Quip' });
        el.wzIntro = h('div', { class: 'wzintro' });
        el.wzStep1 = h('div', {}, [h('div', { class: 'wzh', text: '1. Incolla il link del Quip FORCEPICKS' }), el.wzUrl]);
        el.wzGo = h('button', { class: 'cp wzgo', text: 'Prosegui', onclick: wzGo });
        el.wz = h('div', { id: 'wz' }, [h('div', { class: 'wzbox' }, [
            h('button', { class: 'x', text: '×', onclick: closeWizard }),
            el.wzTitle, el.wzIntro, el.wzStep1,
            h('div', { class: 'wzh', text: '2. Crea il token' }),
            h('div', { class: 'wzn', text: 'Premi il pulsante: si apre la pagina di Quip. Crea il token, copialo e incollalo qui sotto.' }),
            h('button', { class: 'cp', text: 'Crea il token', onclick: function () { window.open('https://quip-amazon.com/dev/token', '_blank', 'noopener'); } }),
            h('div', { class: 'wzh', text: '3. Incolla il token e premi Prosegui' }),
            h('div', { style: 'display:flex;gap:4px;align-items:center' }, [el.wzTok, eyeBtn(el.wzTok)]),
            el.wzMsg,
            h('div', { style: 'display:flex;gap:8px;justify-content:flex-end;margin-top:12px' }, [h('button', { class: 'clr', text: 'Annulla', onclick: closeWizard }), el.wzGo])])]);
        [el.wzUrl, el.wzTok].forEach(function (i) { i.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { wzGo(); } }); });
        el.qpBtn = h('button', { class: 'cp', text: 'Quip', title: 'Legge le righe dal documento FORCEPICKS e (se attivato) ci scrive i risultati', onclick: function () { el.prioPanel.classList.remove('open'); el.qp.classList.toggle('open'); if (el.qp.classList.contains('open') && qpDirty) { qpShowTable(); } } });
        el.wrOn = h('input', { type: 'checkbox', onchange: function () {
            if (el.wrOn.checked) { if (!qpToken()) { el.wrOn.checked = false; showWizard('write'); return; } setWrite('on'); qpWLine('Scrittura sul Quip attivata.'); }
            else { setWrite('off'); qpWLine('Scrittura sul Quip spenta.'); } } });
        el.wrOn.checked = (qwMode() === 'on');
        el.qpWMode.addEventListener('change', function () { el.wrOn.checked = (el.qpWMode.value === 'on'); });
        el.wrBox.appendChild(h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Quip' }));
        // "Scrivi sul Quip" spostato nelle Impostazioni base, subito dopo "Mostra la scheda Pulizia SR"
        var wrLabel = h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.wrOn, document.createTextNode(' Scrivi sul Quip (bin, mod, status e descrizioni mancanti). Spento = solo lettura')]);
        var pulLabel = el.puliziaCb && el.puliziaCb.parentNode;
        if (pulLabel && pulLabel.parentNode === el.prioPanel) { el.prioPanel.insertBefore(wrLabel, pulLabel.nextSibling); } else { el.prioPanel.appendChild(wrLabel); }
        el.azlOn = h('input', { type: 'checkbox', onchange: function () { try { GM_setValue('sra_az_login_on', el.azlOn.checked); } catch (e) { /* niente */ } } });
        el.azlOn.checked = azLoginOn();
        el.azlInfo = h('span', { style: 'font-size:12px;color:#667' });
        el.wrBox.appendChild(h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.azlOn, document.createTextNode(' Con Aztec scrivi il login nel Quip (lo chiede la prima volta nel turno)')]));
        el.wrBox.appendChild(h('div', { style: 'display:flex;gap:8px;align-items:center;margin:2px 0 0 20px' }, [el.azlInfo,
            h('button', { class: 'clr', style: 'padding:2px 8px;font-size:11px', text: 'Cambia', onclick: function () { azLoginAsk(true); } })]));
        el.azlInfo2 = h('span', { style: 'font-size:12px;color:#667' });
        el.azLoginBase.appendChild(h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Login per l\'Aztec' }));
        el.azLoginBase.appendChild(h('div', { style: 'display:flex;gap:8px;align-items:center;margin:2px 0 0' }, [el.azlInfo2,
            h('button', { class: 'clr', style: 'padding:2px 8px;font-size:11px', text: 'Inserisci / Cambia', onclick: function () { azLoginAsk(true); } })]));
        azLoginUI();
        el.avUrl = h('input', { type: 'text', placeholder: 'Link del documento Quip', spellcheck: 'false', autocomplete: 'off' });
        el.avTok = h('input', { type: 'password', placeholder: 'Token di Quip', autocomplete: 'off', spellcheck: 'false' });
        el.avUrl.addEventListener('change', function () { var v = el.avUrl.value.trim(); el.qpUrl.value = v; try { GM_setValue('sra_quip_url', v); } catch (e) { /* niente */ } });
        el.avTok.addEventListener('change', function () { var v = el.avTok.value.trim().replace(/^Bearer\s+/i, ''); try { GM_setValue('sra_quip_tok', v); } catch (e) { /* niente */ } el.qpDel.style.display = v ? '' : 'none'; });
        syncAdv();
        el.advBody.insertBefore(h('div', {}, [
            h('div', { class: 'pnote', text: 'Quip: link del documento' }), el.avUrl,
            h('div', { class: 'pnote', style: 'margin-top:6px', text: 'Token' }), h('div', { style: 'display:flex;gap:4px;align-items:center' }, [el.avTok, eyeBtn(el.avTok)]),
            h('div', { style: 'margin-top:8px;display:flex;gap:6px;flex-wrap:wrap' }, [
                h('button', { class: 'cp', text: 'Cambia Quip / token', onclick: function () { showWizard('change'); } }),
                el.qpBtn]),
            h('div', { class: 'pnote', style: 'margin-top:6px', text: 'Il pannello Quip ha foglio, importazione, Simulazione / Attiva, Scrivi ora e il registro.' })
        ]), el.advBody.firstChild);
        el.advBody.insertBefore(el.wrBox, el.advBody.firstChild);   // "Scrivi sul Quip" e "Con Aztec login" in cima ad Avanzate
        el.qpBtn.textContent = 'Pannello Quip';
        // versione: lo script si aggiorna solo quando premi "Scarica nuova versione" (con il loader SmartRunnerAssistant_loader.js)
        el.verInfo = h('span', { text: 'v' + SR_VERSION });
        el.verBtn = h('button', { class: 'cp', text: 'Scarica nuova versione', onclick: srUpdate });
        el.prioPanel.appendChild(h('div', { style: 'margin-top:12px;border-top:1px solid #dde;padding-top:8px' }, [
            h('div', { class: 'pnote', text: 'Versione dello script' }),
            h('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px' }, [el.verInfo, el.verBtn]),
            h('div', { class: 'pnote', style: 'margin-top:4px', text: 'Scarica dal Drive l\'ultima versione caricata. Finche\' non lo premi, resta quella che hai.' })]));
        el.gear = h('button', { class: 'gear', text: 'Impostazioni', title: 'Impostazioni: cart e ordine dei piani', onclick: function () { syncAdv(); el.prioPanel.classList.toggle('open'); } });
        el.clear = h('button', { class: 'clr', text: 'Clear', title: 'Svuota tutta la tabella', onclick: function () {
            if (!rows.length || !confirm('Sei sicuro di voler svuotare tutto?')) { return; }
            stopFlag = true; setAutoWanted(false);   // ferma il motore
            if (qpOn) { qpStop(); }                   // spegni Da Quip, cosi' non re-importa e la tabella resta vuota
            rows = []; save(); computeClaims(); renderTable(); setMsg('idle', 'Tabella svuotata', ''); } });
        el.paste = h('textarea', { id: 'paste', placeholder: 'Incolla qui le righe dal Quip (da CPT a mod, oppure da CPT a login). Le righe nuove vanno nella posizione in cui sono nel testo incollato.' });
        el.cardBig = h('div', { class: 'big', text: 'Pronto' });
        el.cardSmall = h('div', { class: 'small', text: 'Incolla le righe dal Quip' });
        el.card = h('div', { class: 'card idle' }, [el.cardBig, el.cardSmall]);
        el.refIcon = h('button', { class: 'clr qo', text: '\u21BB', title: 'Aggiorna: rilegge il Quip e importa le righe nuove (se Da Quip acceso), poi aggiorna la lista di POPS. Funziona anche in Auto (come la barra spaziatrice).', style: 'align-self:center;font-size:18px;padding:4px 12px', onclick: fullRefresh });
        el.count = h('div', { class: 'cnt', text: '' });
        el.optBtn = h('button', { class: 'optbtn', text: 'Ottimizza bin', title: 'Sostituisce i bin messi da PS con un bin UNOWNED di piano migliore, quando disponibile (non tocca i send runner, le righe con login o con bin di default)', onclick: function () { optimizeBins(); } });
        el.tbody = h('tbody');
        // in modalita' "scegli la riga" il clic su una riga copia da li' in poi (e non fa altro: niente SR, spunte, bin)
        el.tbody.addEventListener('click', function (ev) {
            if (!copyPick) { return; }
            var tr = ev.target && ev.target.closest ? ev.target.closest('tr[data-si]') : null;
            ev.preventDefault(); ev.stopPropagation();
            if (tr) { copyFrom(Number(tr.getAttribute('data-si'))); }
        }, true);
        document.addEventListener('keydown', function (ev) { if (copyPick && ev.key === 'Escape') { copyCancel(); } });
        el.log = h('div', { class: 'log' });
        // classi per distinguere i comandi delle due viste
        el.all.classList.add('qo'); el.auto.classList.add('qo'); el.copyWrap.classList.add('qo'); el.azWrap.classList.add('qo'); el.clear.classList.add('qo'); el.bin.classList.add('qo');
        el.tabQ = h('button', { class: 'tab qtog cur', text: 'Da Quip', onclick: qpTogClick });
        el.verNotice = h('span', { style: 'display:none;margin-left:auto;align-self:center;font-size:11px;color:#ffffff;font-weight:600;cursor:pointer;white-space:nowrap', title: 'Scaricala da Impostazioni › Scarica nuova versione', onclick: function () { syncAdv(); el.prioPanel.classList.add('open'); } });
        el.back = h('button', { class: 'tab back co', text: '\u2190 Indietro', title: 'Torna alla pagina principale', onclick: function () { setView('quip'); } });
        el.tabC = h('button', { class: 'tab pul', text: 'Pulizia SR', title: 'Clicca di nuovo per tornare a Da Quip', onclick: function () { setView(view === 'clean' ? 'quip' : 'clean'); } });
        el.cRefresh = h('button', { class: 'cp co', text: 'Aggiorna lista', onclick: cleanRefresh });
        el.cSelAll = h('button', { class: 'clr co', text: 'Seleziona tutti', onclick: function () {
            clean.forEach(function (e) { if (e.state === 'wait') { e.sel = true; } }); renderClean(); setUI(); } });
        el.cNone = h('button', { class: 'clr co', text: 'Nessuno', onclick: function () {
            clean.forEach(function (e) { e.sel = false; }); renderClean(); setUI(); } });
        el.cSel = h('button', { class: 'allb co', text: 'Fai selezionati', onclick: function () { cleanEngine('sel'); } });
        el.cAll = h('button', { class: 'allb co', text: 'Fai tutti', onclick: function () { cleanEngine('all'); } });
        el.cAuto = h('button', { class: 'auto co', text: 'Auto: OFF', onclick: function () {
            if (running && mode === 'cauto') { stopFlag = true; el.cAuto.textContent = 'Mi fermo dopo questo...'; }
            else if (!running) { cleanEngine('auto'); } } });
        el.cCopy = h('button', { class: 'cp co', text: 'Copia righe', onclick: copyCleanRows });
        el.cClear = h('button', { class: 'clr co', text: 'Clear', title: 'Svuota le righe fatte', onclick: function () {
            var n = clean.filter(function (e) { return e.state === 'done'; }).length;
            if (!n || !confirm('Cancello le ' + n + ' righe fatte?')) { return; }
            clean = clean.filter(function (e) { return e.state !== 'done'; }); saveClean(); renderClean(); setUI(); } });
        el.ccount = h('div', { class: 'cnt', text: '' });
        el.cbody = h('tbody');

        // simboli sui pulsanti: data-ic resta anche quando cambia il testo o la classe
        [[el.tabQ,'quip'],[el.tabC,'pul'],[el.all,'all'],[el.auto,'auto'],[el.stop,'stop'],[el.clear,'clr'],[el.copyBtn,'copy'],[el.azBtn,'az'],[el.gear,'gear'],[el.bin,'bin'],
         [el.cAuto,'auto'],[el.cClear,'clr']].forEach(function (x) { if (x[0]) { x[0].setAttribute('data-ic', x[1]); } });
        if (el.puliziaCb) { el.puliziaCb.checked = puliziaOn; }
        setPuliziaUI();
        var heads = ['#', 'SR', 'Bin di default', 'CPT', 'chute', 'FNSku', 'TITLE', 'Qtn', 'Ora', 'Note', 'BIN', 'mod', 'login', 'status'];
        var cheads = ['', '#', 'SR', 'CPT', 'chute', 'FNSku', 'TITLE', 'Qtn', 'Ora', 'Note', 'BIN', 'mod', 'status'];
        document.body.appendChild(h('div', { class: 'wrap' }, [
            h('div', { class: 'top' }, [
                h('div', { class: 'brand' }, [
                    h('div', { class: 'sralogo', onclick: function (ev) {
                        if (ev.detail !== 3) { return; }   // triplo clic: squaletto <-> cammello
                        var im = this.querySelector('img'), cam = im.className !== 'cam';
                        im.src = cam ? SRA_CAMEL : SRA_LOGO; im.className = cam ? 'cam' : '';
                        try { window.getSelection().removeAllRanges(); } catch (e) { /* niente */ }
                    } }, [h('img', { src: SRA_LOGO, alt: 'SRA' })]),
                    h('div', { class: 'btxt' }, [h('h1', { text: 'SRA' }), h('div', { class: 'bsub' }, [
                        h('span', { class: 's1', text: 'Smart Runner Assistant' }), h('span', { class: 's2', text: 'thx carleval & olexandl' })])]), el.recBadge]), el.tabQ, el.back, el.tabC, el.all, el.auto, el.stop,
                el.clear,
                el.copyWrap, el.azWrap,
                el.cRefresh, el.cSelAll, el.cNone, el.cSel, el.cAll, el.cAuto, el.cCopy, el.cClear,
                el.gear, el.bin, el.dark, el.verNotice, el.prioPanel
            ]),
            el.blp, el.qp, el.wz, el.azp,
            h('div', { class: 'row2' }, [el.card, el.refIcon]),
            el.qpStat, el.qpTurn,
            h('div', { class: 'qo' }, [
                h('div', { class: 'row2' }, [el.paste]),
                el.azBar, el.cpBar,
                h('div', { class: 'cntrow' }, [el.count, el.optBtn]),
                h('div', { class: 'tw' }, [h('table', {}, [
                    h('thead', {}, [h('tr', {}, heads.map(function (t) { return t === 'Bin di default' ? h('th', { class: 'ubh', text: t, title: 'Spunta = usa il bin scritto nella riga (se POPS lo offre), altrimenti segue l\'ordine dei piani' }) : t === 'BIN' ? h('th', { class: 'binhdr', text: t }) : h('th', { text: t }); }))]), el.tbody])])
            ]),
            h('div', { class: 'co' }, [
                el.ccount,
                h('div', { class: 'tw' }, [h('table', {}, [
                    h('thead', {}, [h('tr', {}, cheads.map(function (t) { return h('th', { text: t }); }))]), el.cbody])])
            ]),
            el.log
        ]));
        document.body.className = 'vquip';

        document.addEventListener('click', function (ev) {
            if (!el.prioPanel.classList.contains('open')) { return; }
            var path = ev.composedPath ? ev.composedPath() : [];
            if (path.indexOf(el.prioPanel) >= 0 || path.indexOf(el.gear) >= 0) { return; }
            el.prioPanel.classList.remove('open');
        });
        document.addEventListener('keydown', function (ev) {
            // barra spaziatrice = rileggi subito il Quip (solo con Da Quip acceso e se non stai scrivendo in una casella)
            if (ev.key !== ' ' && ev.code !== 'Space') { return; }
            if (!qpOn || qpBusy) { return; }
            var tg = ev.target;
            if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.tagName === 'SELECT' || tg.isContentEditable ||
                (tg.closest && tg.closest('#wz, #qp, #blp, #azp, .ppanel, td.tedit')))) { return; }
            ev.preventDefault();
            qpWLine('Aggiorno dal Quip (barra spaziatrice)');
            qpRead({ imp: true });
        });
        document.addEventListener('paste', function (ev) {
            // incolla nella tabella solo se non stai scrivendo in un'altra casella (link e token del Quip, Bin Lookup, impostazioni...)
            var tg = ev.target;
            if (tg && tg !== el.paste && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.tagName === 'SELECT' || tg.isContentEditable ||
                (tg.closest && tg.closest('#wz, #qp, #blp, #azp, .ppanel, td.tedit')))) { return; }
            if (view !== 'quip' || (running && mode !== 'auto')) { return; }
            var t = (ev.clipboardData || window.clipboardData).getData('text');
            if (!t) { return; }
            ev.preventDefault();
            addRows(t);
            el.paste.value = '';
        });

        renderPrio(); fillMods(); computeClaims(); renderTable(); renderClean(); setUI();
        setTimeout(quipRefresh, 400);
        setInterval(qpTick, 5000);
        setInterval(fcrKick, 4000);   // descrizioni mancanti da FC Research
        setTimeout(fcrKick, 800);
        setInterval(binKick, 5000);   // bin mancanti da FC Research (se attivo in Impostazioni)
        setInterval(function () {      // mod mancanti: riprova finche' RoboScout non risponde
            if (rows.some(function (r) {
                return (r.bin && !r.mod && r.done < r.qty) || (r.bins || []).some(function (b, i) { return b && !r.pianos[i]; });
            })) { fillMods(); }
        }, 4000);
        window.addEventListener('resize', function () { placeOptBtn(); });
        setTimeout(checkNewVersion, 3000);   // avvisa se sul Drive c'e' una versione piu' recente
        setTimeout(binKick, 1500);
        setInterval(function () {   // controllo automatico della lista anche con Auto spento
            if (!running && view === 'quip' && !qpBusy && Date.now() - lastListAt > 45000 && rows.some(function (r) { return r.done < r.qty; })) { quipRefresh(); }
        }, 5000);
        setInterval(function () { qwFlush(false); }, 30000);
        setInterval(function () { if (cartMode === 'auto') { el.cartName.textContent = 'Tote: ' + currentCart() + ' (da orario)'; } }, 30000);
        if (rows.length) { setMsg('idle', rows.length + ' righe ricaricate', 'Premi Da Quip (o ALL SR / Auto) per iniziare'); }
        // v2.72: se prima di ricaricare Da Quip o Auto erano accesi, si riaccendono da soli
        var wasQp = false, wasAuto = false;
        try { wasQp = GM_getValue('sra_qp_on', false) === true; wasAuto = GM_getValue('sra_auto_on', false) === true; } catch (e) { /* niente */ }
        if (wasQp && qpThreadId(el.qpUrl.value)) {
            setMsg('work', 'Riaccendo Da Quip' + (wasAuto ? ' e Auto' : ' (Auto resta spento)'), 'erano accesi prima di ricaricare la pagina');
            setTimeout(function () { if (!qpOn) { qpStart(!wasAuto); } }, 1500);
        } else if (wasAuto) {
            setMsg('work', 'Riaccendo Auto', 'era acceso prima di ricaricare la pagina');
            setTimeout(function () { if (!running) { engine('auto'); } }, 1500);
        }
    }

    load();
    build();
})();
