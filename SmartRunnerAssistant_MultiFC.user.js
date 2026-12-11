// ==UserScript==
// @name         Smart Runner Assistant Multi-FC
// @namespace    sra.multifc
// @version      3.5
// @author       pregnm
// @description  POPS Send Runner assistant multi-magazzino (standalone, nessun loader)
// @match        https://rodeo-dub.amazon.com/null/sra*
// @run-at       document-idle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
// @connect      aft-pops-dub.aka.amazon.com
// @connect      fcresearch-eu.aka.amazon.com
// @connect      roboscout.amazon.com
// @connect      vantage.amazon.com
// @connect      quip-amazon.com
// @connect      platform.quip-amazon.com
// @connect      cdn.jsdelivr.net
// @connect      amazon-my.sharepoint.com
// @connect      sharepoint.com
// ==/UserScript==
// Smart Runner Assistant Multi-FC v2.2 - versione standalone multi-magazzino (base SRA v4.22). Pagina: https://rodeo-dub.amazon.com/null/sra
// Autore: pregnm
// Standalone: si installa direttamente in Tampermonkey, senza loader.

(function () {
    'use strict';
    var SR_VERSION = '3.5';
    // logo SRA (squaletto, PNG 92x64 dentro lo script)
    var SRA_LOGO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFwAAABACAMAAACgJeCKAAAAkFBMVEVsrtik0esiNkZhY2YwTmP3oC8TIi4VNj3W4uM4cZhVdo1mj6qOudRSW2I4RU/iyqPssmMfLTdKYXERZWeVl5sWGmf5+fgsOUSLpLQ6RE0uOUM+gawmMTjkvYVDT1l6hYgAAP8A//92e4P/AABVP1V6wO6qVVXUqqr//wAAAABwst3S5/QUJTMJGiekw9hFhrHA2NTJAAAAMHRSTlP+/vIS+v/tBf/+/v7+V5r//5z9DRkNBqv+YWb/U/+JIAEBKAEM/wMGAQD///v+//7MznEUAAAGkUlEQVR42rWYiZKjOgxFje2YzZCwZOl9Zt4KseH//+5dmSVAyDJV/VTV09MkHK5lSZZg1W+Z7+OfA+8sqfz732a/Qf5BrARU2xl/qb4PDvtMubE2jyMYN9kD6c/D95VIEog2ufScSXu8A/9x+A24X5WpsSo6ac+rWV2z9juVJ9yYKILiGsZYaMyruM0+wG7B/YVVB3iE3MHqjt0S/IZwgR+ueLYGF/7KPYIr2TvE0cPQIFj8dbaQ0ipr+Bz+UwhR4Hf5mS7M2Fx3HhmFJ6VY3/jkSAElrVlRniTJp1mYNSdvZGMz29CaohI3NodLrDJewsXXr68SG2f4lcUXdt2+QbkS6/CS25z8F83hh0PKnUrLvSsLQ8YuwrHmVacIcZA2Ih1TuHAlwygjZay17oBssP7PdmAT/GuFXVSlVLGn8S3vAi+qJMUO53HcC2Vj2PXmHuXYdQcXa3GCgI3omxDOB7i7avNIj16YgceN7ELlraVQ+HWt209SQz5hYcsg9U827LA1cuLhVfYkVsjnKxUio92iSG1DuLhLIh8RIjvVTHta30OTfhJuxFW0FF8ZFDLnOYjN/mCELpUdfF0/YwyLplB0YTChSxeE7gvcZmXBqJRyFV8yexXGGJuLj6xVaVENleKnC2WUiJ4tDZVM5lO5GzLkBj+SUi7oLEIBOMLv5cvxmB66BSjJdPepNUc8l+0TPizmlm6grV3QCY9k+0wVTibzKQ6iKhOI7L7UdiWT+RlKKXO7GXiaXWtHxAYnZK2JFp/9BTrymc5Uk8D9pVI93BX7PeAVwb1zb3iEXvrbynNMlCW8c62VrkJic0tjO3h3kpDyROHmmc3xjKGMucIY9TnUTj6LSTwekRwOgkKuHoS/UOlGzOTB+RzM8XM4yZ7C2/oSPFpLBacrBd+r0yDcmn3l4CoGOdI9PliqR8gSGhaNR1zdxqyPLObFMLc0Hun+8SNcqSg4R+4JQJ9UNKgfPcxQzOtJpLOW+MPfQ8nEZnnsAi9GeKPsqYdzetbcNyzGTXSz1j08ZJDesmmKoWqM5+scHsSnXm/QmNOV60nb5AqcTn5vGbuVzzP4Obhs6GJrvUuYDvi7cNZH4sTnT1iwg/Xwt5twd42Ui0m0PER/bMg+AtCdz9fgjE4J5zdpUlGIiqUm14/h2w0J32wIjmOOhawOl3DqZmQ7pn/l0l/Jx9KDLf1sdoC7OKRoXBYyhJDk8eD0Vx/Ky6PNn3F5sAOclNPSEYnh0iNtqHMbYlUER1ZlwmfiKzVPSN/uNtseTtk5rTBdpGMjTpzgtBdE7w6L1HC6+SO4i95s4fiAwoUtzhWw4jZsdYPKzqOOjjP0KAq295OjiQLcvtsGt9Gbj/OZQvE8awyoBjjVYaybnHo106LXwxWJ0/9vhk1NjEL2Y9HX6oPt1qF3YJ8/tlcVk4SG6GNYQ42n4spwXHlznQ3150L0JZ0oiLdgajsX3hQlw9OmbI/RWQGXNB07gU7Dye/UkymB1kL8K0wXMdueNbfdbrKeoJ73eApu1g0aZkNZ6VdA0fPaNkIR7jquxLgjYxW/m7kqqOddhpcrEzcdG13MDyFcaQ/bsfnfV69G9dG+3QaTB2yD5S548+zBxIhmBWz13ndG7y+cjm05NqKVf8RJ4012sbfr+PFiOaUzT0uTG6Mm03SSZdRvmIwNHRPmGCzvcTah7w6nNQt0aJy8ByjoP78yWDX25wJHJYLVewg/WaJPHaPtfPgq+uf4l8lCKOo7mvv4oGkajAzkGXaRji1M52Oj2M8maNDh9/wE/E3vEBpGvfzl/Id2bWy6NpOyyfxYvWAfSDzxm8UDcN41vZ2ILtuLemTQ6sTLptMpIhLitcPo+TDXzCxGnktXXrvOCG8wqKN78GLBUAwB39w3L6ZOCfi4b93Rk6qSjs2bcLgdbRPd9hDvudbUyChEQaSkRb/Iy+UcM1eeWk6l2Crg77HdUGS6FtJVkn54vAs/Wk7FGakLn3LZXHnbtW3cdY/F/iVTZhzl4ZeH8Ig5HaF0zs9zGc32NadL1NW+vzpHvr+r8eXDS3l/Q1Mbd/A45LRkclA0NbqEITCjKrV3ifLPe9bZ66NoSd0pRcqxyjRRnCtlp4Y+/FgQ1BeX94xPvuM6GjqkWic7ddNflajJaxclhll5kh7jq6onlDvZJkv8Lmx9MTUSvS+efee29Ll0bC6q77CrUKTZjCq/+H64G83US1V9v/I/Uko6nIb7/wFO/ZFx0/D32H96w98msJ+cHQAAAABJRU5ErkJggg==';   // tenere uguale al numero nella prima riga

    var POPS = 'https://aft-pops-dub.aka.amazon.com';
    var FCR = 'https://fcresearch-eu.aka.amazon.com';
    // ====================== PROFILI MAGAZZINO (Multi-FC) ======================
    // Ogni FC: codice magazzino + piani in ordine di priorita' di default (2=A02, 3=A03, 4=A04, 1=Palletland)
    //          + tote del move per turno. Default per tutti: A02 > A03 > A04 > PL; tote tsXFPEarly/Late/Night.
    // L'utente sceglie il suo FC al primo avvio (schermata Welcome); piani e tote sono poi modificabili in Impostazioni.
    var DEFAULT_CARTS = { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' };
    var SITES = {
        MXP6: { name: 'MXP6', building: 'MXP6', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        DSA2: { name: 'DSA2', building: 'DSA2', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        STN6: { name: 'STN6', building: 'STN6', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        LYS2: { name: 'LYS2', building: 'LYS2', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        WRO6: { name: 'WRO6', building: 'WRO6', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        MLH1: { name: 'MLH1', building: 'MLH1', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        BHX2: { name: 'BHX2', building: 'BHX2', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        NLS4: { name: 'NLS4', building: 'NLS4', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        CGN1: { name: 'CGN1', building: 'CGN1', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        LYS4: { name: 'LYS4', building: 'LYS4', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        AOI1: { name: 'AOI1', building: 'AOI1', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        BCN4: { name: 'BCN4', building: 'BCN4', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        BGY1: { name: 'BGY1', building: 'BGY1', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        BLQ1: { name: 'BLQ1', building: 'BLQ1', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        BRE2: { name: 'BRE2', building: 'BRE2', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        BRE4: { name: 'BRE4', building: 'BRE4', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        BRQ2: { name: 'BRQ2', building: 'BRQ2', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        BRS2: { name: 'BRS2', building: 'BRS2', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        DSA6: { name: 'DSA6', building: 'DSA6', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        EMA4: { name: 'EMA4', building: 'EMA4', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        ERF1: { name: 'ERF1', building: 'ERF1', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        ETZ2: { name: 'ETZ2', building: 'ETZ2', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        FCO1: { name: 'FCO1', building: 'FCO1', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        LBA5: { name: 'LBA5', building: 'LBA5', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        LCY3: { name: 'LCY3', building: 'LCY3', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        LEJ5: { name: 'LEJ5', building: 'LEJ5', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        MAD7: { name: 'MAD7', building: 'MAD7', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        MME2: { name: 'MME2', building: 'MME2', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        MUC3: { name: 'MUC3', building: 'MUC3', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        NCL1: { name: 'NCL1', building: 'NCL1', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        NCL2: { name: 'NCL2', building: 'NCL2', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        NUE1: { name: 'NUE1', building: 'NUE1', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        OVD1: { name: 'OVD1', building: 'OVD1', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        PAD2: { name: 'PAD2', building: 'PAD2', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        POZ2: { name: 'POZ2', building: 'POZ2', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        PSR2: { name: 'PSR2', building: 'PSR2', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        RMU1: { name: 'RMU1', building: 'RMU1', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        SCN2: { name: 'SCN2', building: 'SCN2', floors: [2, 3, 4, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        SVQ1: { name: 'SVQ1', building: 'SVQ1', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
        TRN1: { name: 'TRN1', building: 'TRN1', floors: [2, 3, 1], carts: { Early: 'tsXFPEarly', Late: 'tsXFPLate', Night: 'tsXFPNight' } },
    };
    function cartsFrom(src) { return { Early: src.Early, Late: src.Late, Night: src.Night }; }
    // magazzini aggiunti a mano dall'utente (restano salvati e ricompaiono nel menù)
    try { var _cust = JSON.parse(GM_getValue('sra_customsites', 'null')); if (_cust && typeof _cust === 'object') { Object.keys(_cust).forEach(function (k) { if (!SITES[k] && _cust[k] && _cust[k].floors) { SITES[k] = _cust[k]; } }); } } catch (e) { /* niente */ }
    var SITE_KEY = '';
    try { SITE_KEY = String(GM_getValue('sra_site', '') || ''); } catch (e) { SITE_KEY = ''; }
    if (!SITES[SITE_KEY]) { SITE_KEY = ''; }
    var SITE = SITE_KEY ? SITES[SITE_KEY] : null;
    var BUILDING = SITE ? SITE.building : 'MXP6';
    var DEFAULT_PRIO = SITE ? SITE.floors.slice() : [2, 3, 4, 1];
    try { var _fl = JSON.parse(GM_getValue('sra_floors', 'null')); if (Array.isArray(_fl) && _fl.length) { DEFAULT_PRIO = _fl; } } catch (e) { /* niente */ }
    // --- configurazione turni (numero, orari di inizio, container del send runner). Default = MXP6. ---
    function defShiftCfg(site) {
        var c = site ? site.carts : DEFAULT_CARTS;
        return { n: 3, starts: ['06:30', '14:30', '22:30'], oneCont: false, conts: [c.Early, c.Late, c.Night], single: c.Early };
    }
    var SHIFTCFG = defShiftCfg(SITE);
    try { var _s = JSON.parse(GM_getValue('sra_shiftcfg', 'null')); if (_s && _s.starts && _s.starts.length) { SHIFTCFG = _s; } } catch (e) { /* niente */ }
    function toMin(s) { var p = String(s || '').split(':'); return (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0); }
    function catOfMin(m) { var hh = Math.floor(m / 60); if (hh >= 5 && hh < 12) { return 'Early'; } if (hh >= 12 && hh < 18) { return 'Late'; } return 'Night'; }
    function catNameKey(cat) { return cat === 'Early' ? 'Mattino' : cat === 'Late' ? 'Pomeriggio' : 'Notte'; }   // chiave per t()
    function shiftList() {
        var a = [], i;
        for (i = 0; i < SHIFTCFG.n; i++) {
            a.push({ start: toMin(SHIFTCFG.starts[i]), cont: SHIFTCFG.oneCont ? SHIFTCFG.single : (SHIFTCFG.conts[i] || SHIFTCFG.conts[0] || ''),
                sheet: String((SHIFTCFG.sheets && SHIFTCFG.sheets[i]) || '').trim() });   // v2.4: nome della scheda del turno (vuoto = EARLY/LATE/NIGHT)
        }
        a.sort(function (x, y) { return x.start - y.start; });
        a.forEach(function (sh) { sh.cat = catOfMin(sh.start); });
        return a;
    }
    function sheetOfShift(sh) { return sh.sheet || sh.cat.toUpperCase(); }
    function qpSheets() {   // v2.4: le schede dei turni configurati (prima erano fisse EARLY / LATE / NIGHT)
        var a = []; shiftList().forEach(function (sh) { var n = sheetOfShift(sh); if (a.indexOf(n) < 0) { a.push(n); } });
        return a.length ? a : ['EARLY', 'LATE', 'NIGHT'];
    }
    function curShiftObj() {
        var L = shiftList(); if (!L.length) { return null; }
        var now = new Date().getHours() * 60 + new Date().getMinutes();
        var idx = -1, i;
        for (i = 0; i < L.length; i++) { if (now >= L[i].start) { idx = i; } }
        if (idx < 0) { idx = L.length - 1; }   // prima del primo turno = turno che scavalla la mezzanotte (l'ultimo)
        return L[idx];
    }
    function deriveCarts() {
        var L = shiftList(), c = { Early: '', Late: '', Night: '' };
        L.forEach(function (sh) { c[sh.cat] = sh.cont; });
        var fb = (L[0] && L[0].cont) || '';
        ['Early', 'Late', 'Night'].forEach(function (k) { if (!c[k]) { c[k] = fb; } });
        return c;
    }
    var CARTS = deriveCarts();
    function saveShiftCfg() { try { GM_setValue('sra_shiftcfg', JSON.stringify(SHIFTCFG)); } catch (e) { /* niente */ } CARTS = deriveCarts(); }
    function applySite(key) {
        if (!SITES[key]) { SITES[key] = { name: key, building: key, floors: [2, 3, 4, 1], carts: DEFAULT_CARTS }; }
        SITE = SITES[key]; SITE_KEY = key;
        BUILDING = SITE.building;
        FCR_PRODUCT = FCR + '/' + BUILDING + '/results/product?s=';
        FCR_INV = FCR + '/' + BUILDING + '/results/inventory?s=';
        DEFAULT_PRIO = SITE.floors.slice();
        try { var _fl2 = JSON.parse(GM_getValue('sra_floors', 'null')); if (Array.isArray(_fl2) && _fl2.length) { DEFAULT_PRIO = _fl2; } } catch (e) { /* niente */ }
        SHIFTCFG = defShiftCfg(SITE); CARTS = deriveCarts();
    }
    // ==========================================================================
    // ====================== LINGUE (i18n) ======================
    var LANGS = [['it','Italiano'],['en','English'],['fr','Français'],['es','Español'],['de','Deutsch']];
    var LANG = 'it';
    try { var _lg = String(GM_getValue('sra_lang','') || ''); if (['it','en','fr','es','de'].indexOf(_lg) >= 0) { LANG = _lg; } } catch (e) { /* niente */ }
    var I18N = {"it": {"Clear": "Cancella", "Bin Lookup": "Cerca bin", "Welcome to SRA": "Benvenuto in SRA", "Search…": "Cerca…"}, "en": {"{0} righe in FC Research scartate: {1}": "{0} FC Research rows discarded: {1}", "FNSku da provare su FC Research": "FNSku to test on FC Research", "Scrive nel log lo stato della ricerca bin e cosa risponde FC Research (fai una foto del log)": "Writes the bin search status and the FC Research response to the log (take a photo of the log)", "Diagnosi ricerca bin": "Bin search diagnostics", "Inventario: errore nella ricerca bin ({0})": "Inventory: error in bin search ({0})", "Inventario: cerco il bin di {0} su FC Research": "Inventory: searching bin for {0} on FC Research", "operazione in corso: ": "operation running: ", "ricerca precedente ancora in corso": "previous search still running", "Inventario: ricerca bin in attesa ({0})": "Inventory: bin search waiting ({0})", "Ricerca dei bin su FC Research gia' in corso, aspetta": "Bin search on FC Research already running, please wait", "Bin trovato per {0} righe su {1}": "Bin found for {0} of {1} rows", "{0} righe senza bin: le cerco su FC Research": "{0} rows without bin: searching them on FC Research", "Inventario FC Research: ricerca bloccata da 3 minuti, riparto": "FC Research inventory: search stuck for 3 minutes, restarting", "Da Quip": "From Quip", "Clear": "Clear", "Copia": "Copy", "Impostazioni": "Settings", "Bin Lookup": "Bin Lookup", "Ottimizza bin": "Optimize bin", "Crea Aztec": "Create Aztec", "Scrivi ora": "Write now", "Ripristina": "Reset", "Cambia magazzino": "Change warehouse", "Salva tote": "Save totes", "Conferma e inizia": "Confirm and start", "Aggiorna lista": "Refresh list", "Avanzate": "Advanced", "Prosegui": "Continue", "Annulla": "Cancel", "Chiudi": "Close", "Chiudi e finisci": "Close and finish", "Svuota": "Empty", "Leggi": "Read", "Prova": "Test", "Cambia": "Change", "Inserisci / Cambia": "Enter / Change", "Nessuno": "None", "Pronto": "Ready", "Prova colore": "Color test", "Avvia test": "Start test", "Svuota righe di prova": "Clear test rows", "Seleziona tutti": "Select all", "Fai tutti": "Do all", "Fai selezionati": "Do selected", "Solo righe da fare": "Only rows to do", "Vai alla prima da fare": "Go to the first to do", "Copia righe": "Copy rows", "Copia lista bin": "Copy bin list", "Copia e incolla": "Copy and paste", "Da una colonna…": "From a column…", "Importa righe da fare": "Import rows to do", "Dimentica le righe gia’ fatte": "Forget rows already done", "Scarica nuova versione": "Download new version", "Versione dello script": "Script version", "Vista:": "View:", "Suoni": "Sounds", "Suoni attivi": "Sounds on", "Suoni per evento": "Sounds per event", "Spenta": "Off", "Note": "Notes", "Faccia ": "Face ", "Welcome to SRA": "Welcome to SRA", "Prima di iniziare ho bisogno di un paio di informazioni sul tuo magazzino. Le chiedo una volta sola: dopo riparte già pronto. Potrai cambiarle da Impostazioni.": "Before we start I need a couple of details about your warehouse. I ask only once: after that it starts ready. You can change them in Settings.", "MAGAZZINO": "WAREHOUSE", "Magazzino": "Warehouse", "LINGUA": "LANGUAGE", "Lingua": "Language", "— Scegli il tuo magazzino —": "— Choose your warehouse —", "TOTE DEL MOVE (per turno)": "MOVE TOTE (per shift)", "Tote per il move": "Tote for the move", "Il codice del tote che scansioni per confermare il move. Se nel tuo FC sono diversi, correggili qui.": "The tote code you scan to confirm the move. If they are different in your FC, correct them here.", "Mattino": "Morning", "Pomeriggio": "Afternoon", "Notte": "Night", "Mostra la scheda \"Pulizia SR\"": "Show the \"SR Cleanup\" tab", "Inventario auto": "Auto inventory", "Cerca il bin mancante su FC Research": "Search the missing bin on FC Research", "Bin UNOWNED azzurro, CUSTOMER SHIPMENT viola, Not in inv. rosso": "Bin UNOWNED light blue, CUSTOMER SHIPMENT purple, Not in inv. red", "Codici tote (cambiali se nel tuo FC sono diversi)": "Tote codes (change them if they are different in your FC)", "Ordine dei piani: trascina (vale dal prossimo send runner)": "Floor order: drag (applies from the next send runner)", "Controllo della lista in Auto: ogni quanti secondi": "List check in Auto: every how many seconds", "Volume": "Volume", "Lista aggiornata": "List updated", "Nessun send runner in POPS": "No send runner in POPS", "Niente da ottimizzare": "Nothing to optimize", "Niente da ottimizzare (Auto resta acceso)": "Nothing to optimize (Auto stays on)", "Nessuna riga da ottimizzare": "No row to optimize", "Metto in pausa Auto (finisco il send runner in corso)...": "Pausing Auto (finishing the current send runner)...", "Riprendo Auto...": "Resuming Auto...", "Fermato": "Stopped", "Aspetta che finisca l’operazione in corso": "Wait for the current operation to finish", "Auto non si e’ fermato in tempo, riprova": "Auto did not stop in time, try again", "Aspetta: ottimizzazione in corso": "Wait: optimization in progress", "Auto": "Auto", "Tote salvati": "Totes saved", "Usa il bin scritto nella riga (se POPS lo offre)": "Use the bin written in the row (if POPS offers it)", "Togli questa riga": "Remove this row", "Mostra / nascondi": "Show / hide", "Torna alla pagina principale": "Back to the main page", "Impostazioni: cart e ordine dei piani": "Settings: cart and floor order", "Bin trovato in inventario con questo codice": "Bin found in inventory with this code", "Piano, pod e nome di un bin": "Floor, pod and name of a bin", "Codice Aztec dei bin di un piano": "Aztec code of the bins of a floor", "Sto cercando il bin in inventario (FC Research)...": "Searching the bin in inventory (FC Research)...", "Scansiona o scrivi il bin...": "Scan or type the bin...", "Inserisci un bin (es. P-6-M739C466)": "Enter a bin (e.g. P-6-M739C466)", "Sei sicuro di voler svuotare tutto?": "Are you sure you want to empty everything?", "Cancello la registrazione?": "Delete the recording?", "Vuoi cambiare magazzino?\nTornerai alla scelta iniziale (magazzino, piani e tote). Le righe restano salvate.": "Do you want to change warehouse?\nYou will go back to the initial choice (warehouse, floors and totes). The rows stay saved.", "righe": "rows", "azzurre": "blue", "complete": "done", "nella lista POPS": "in the POPS list", "righe azzurre": "blue rows", "send runner visibili in POPS": "send runners visible in POPS", "CPT finito nascosto (tutto ok nel Quip)": "finished CPT hidden (all ok in Quip)", "CPT finiti nascosti (tutto ok nel Quip)": "finished CPTs hidden (all ok in Quip)", "Bin di default": "Default bin", "Ora": "Time", "Incolla qui le righe dal Quip (da CPT a mod, oppure da CPT a login). Le righe nuove vanno nella posizione in cui sono nel testo incollato.": "Paste the rows from Quip here (from CPT to mod, or from CPT to login). New rows go in the position they have in the pasted text.", "Copia ▾": "Copy ▾", "Piani:": "Floors:", "Pannello Quip": "Quip panel", "Search…": "Search…", "(da orario)": "(by time)", "(manuale)": "(manual)", "Auto: ON (clicca per fermare)": "Auto: ON (click to stop)", "Auto: riprovo... (clicca per fermare)": "Auto: retrying... (click to stop)", "Mi fermo dopo questo...": "Stopping after this...", "Stop (dopo questo)": "Stop (after this)", "Scarico...": "Downloading...", "Creo...": "Creating...", "1. Incolla il link del Quip FORCEPICKS": "1. Paste the FORCEPICKS Quip link", "2. Crea il token": "2. Create the token", "3. Incolla il token e premi Prosegui": "3. Paste the token and press Continue", "Aggiorna: rilegge il Quip e importa le righe nuove (se Da Quip acceso), poi aggiorna la lista di POPS. Funziona anche in Auto (come la barra spaziatrice).": "Refresh: re-reads Quip and imports new rows (if From Quip is on), then refreshes the POPS list. Works in Auto too (like the spacebar).", "Aggiornamento non disponibile": "Update not available", "Aggiornamento non riuscito": "Update failed", "Aggiorno dal Quip...": "Updating from Quip...", "Aspetta che finisca l'operazione in corso": "Wait for the current operation to finish", "Attiva (scrive sul Quip)": "Active (writes to Quip)", "Auto (da orario)": "Auto (by time)", "Auto attivo: in attesa di nuovi send runner": "Auto on: waiting for new send runners", "Auto non si e' fermato in tempo, riprova": "Auto didn't stop in time, try again", "Auto spento": "Auto off", "Avvia registrazione": "Start recording", "Aztec non creato": "Aztec not created", "Bin nel codice": "Bin in the code", "COPIA": "COPY", "Cambia Quip / token": "Change Quip / token", "Cancella token salvato": "Delete saved token", "Carico la lista...": "Loading the list...", "Cerco gli articoli senza descrizione...": "Looking for items without description...", "Cerco i send runner...": "Looking for send runners...", "Clicca di nuovo per tornare a Da Quip": "Click again to go back to From Quip", "Collega il Quip": "Connect Quip", "Colonne riconosciute: ": "Recognized columns: ", "Colori nelle copie (bin verde o arancione, m su arancione)": "Colors in the copies (bin green or orange, m on orange)", "Con Aztec scrivi il login nel Quip (lo chiede la prima volta nel turno)": "With Aztec you write the login to Quip (it asks the first time in the shift)", "Connessione persa: riprovo tra ": "Connection lost: retrying in ", "Copia del foglio": "Copy of the sheet", "Copiato": "Copied", "Crea il token": "Create the token", "Da fare: ": "To do: ", "Di default sceglie da sola in base all'orario; qui la forzi a mano.": "By default it chooses on its own by time; here you force it by hand.", "Dimentica le righe gia' lavorate": "Forget rows already processed", "Dopo Clear lo script non riprende le righe del Quip che ha gia' lavorato: questo pulsante le rende di nuovo importabili": "After Clear the script doesn't take back the Quip rows it already processed: this button makes them importable again", "Drive non raggiungibile": "Drive unreachable", "Drive troppo lento": "Drive too slow", "Errore durante la ricerca": "Error during the search", "Errore: ": "Error: ", "Errore: motore fermo": "Error: engine stopped", "Hai gia' l'ultima versione": "You already have the latest version", "Il pannello Quip ha foglio, importazione, Simulazione / Attiva, Scrivi ora e il registro.": "The Quip panel has the sheet, import, Simulation / Active, Write now and the log.", "Il token si crea da questa pagina di Quip (se non si apre, dimmelo):": "The token is created from this Quip page (tell me if it doesn't open):", "Importa da solo ogni": "Imports on its own every", "In corso...": "In progress...", "Incolla le righe dal Quip": "Paste the rows from Quip", "Incolla qui il link del Quip (quip-amazon.com/...)": "Paste the Quip link here (quip-amazon.com/...)", "Incolla qui il token": "Paste the token here", "Legge le righe dal documento FORCEPICKS e (se attivato) ci scrive i risultati": "Reads the rows from the FORCEPICKS document and (if enabled) writes the results to it", "Leggere non modifica il Quip. La scrittura resta spenta finche' non la attivi qui sotto.": "Reading doesn't change Quip. Writing stays off until you turn it on below.", "Link del documento Quip": "Quip document link", "Link del documento Quip (quip-amazon.com/...)": "Quip document link (quip-amazon.com/...)", "Login per l'Aztec": "Login for the Aztec", "Menu a tendina sul pulsante Copia (scegli tra bin+mod+login+status, bin+mod, status, note)": "Dropdown on the Copy button (choose among bin+mod+login+status, bin+mod, status, notes)", "Mi basta sapere l’orario di inizio.": "I only need the start time.", "Modalita' notte": "Night mode", "Mostro le prime 15 righe da fare su ": "Showing the first 15 rows to do out of ", "Non lavorata dallo script: ": "Not processed by the script: ", "Ottimizza bin...": "Optimizing bin...", "Premi il pulsante: si apre la pagina di Quip. Crea il token, copialo e incollalo qui sotto.": "Press the button: the Quip page opens. Create the token, copy it and paste it below.", "Pulizia in corso...": "Cleaning...", "QUALE SARÀ IL CONTAINER DI DESTINAZIONE DEL SEND RUNNER?": "WHICH IS THE DESTINATION CONTAINER FOR THE SEND RUNNER?", "QUALI SONO GLI ORARI DEI TUOI TURNI?": "WHAT ARE YOUR SHIFT TIMES?", "Questa scheda non viene letta: scegline il nome in alto e premi Leggi.": "This sheet isn't read: pick its name above and press Read.", "Quip: link del documento": "Quip: document link", "Registra POPS (per analizzare un problema)": "Record POPS (to analyze a problem)", "Registrazione POPS accesa: clicca per fermarla": "POPS recording on: click to stop it", "Riaccendo Auto": "Turning Auto back on", "Riaccendo Da Quip": "Turning From Quip back on", "Riconfigura turni / container": "Reconfigure shifts / containers", "SCEGLI IL TUO FC": "CHOOSE YOUR FC", "SU QUANTI TURNI LAVORI?": "HOW MANY SHIFTS DO YOU WORK?", "Salta le righe gia' presenti quando incolli (no doppioni)": "Skip rows already present when you paste (no duplicates)", "Salva e riprova": "Save and retry", "Salva quello che POPS risponde mentre SRA lavora. Si spegne se ricarichi la pagina: scarica prima il file.": "Saves what POPS replies while SRA works. It turns off if you reload the page: download the file first.", "Scarica dal Drive l'ultima versione caricata. Finche' non lo premi, resta quella che hai.": "Downloads the latest version uploaded to Drive. Until you press it, you keep the one you have.", "Scarica registrazione": "Download recording", "Scarica risposta grezza": "Download raw response", "Scaricala da Impostazioni › Scarica nuova versione": "Download it from Settings › Download new version", "Scheda Quip (Da Quip)": "Quip sheet (From Quip)", "Scheda:": "Sheet:", "Scrittura sul Quip:": "Writing to Quip:", "Scrive BIN (se cambia), mod e status (m). Serve il token. Non tocca le righe che nel Quip hanno gia' uno status diverso da m, e non cambia un BIN modificato da altri.": "Writes BIN (if it changes), mod and status (m). Needs the token. It doesn't touch rows that already have a status other than m in Quip, and doesn't change a BIN edited by others.", "Scrivi sul Quip (bin, mod, status e descrizioni mancanti). Spento = solo lettura": "Write to Quip (bin, mod, status and missing descriptions). Off = read only", "Simulazione (non scrive)": "Simulation (doesn't write)", "Sostituisce i bin messi da PS con un bin UNOWNED di piano migliore, quando disponibile (non tocca i send runner, le righe con login o con bin di default)": "Replaces bins set by PS with a better-floor UNOWNED bin, when available (doesn't touch send runners, rows with login or with default bin)", "Spunta = usa il bin scritto nella riga (se POPS lo offre), altrimenti segue l'ordine dei piani": "Checked = use the bin written in the row (if POPS offers it), otherwise follow the floor order", "Svuota le righe fatte": "Clear done rows", "Svuota tutta la tabella": "Clear the whole table", "Tabella svuotata": "Table cleared", "Test colore status: scrive \"m\" in 8 modi su 8 righe vuote consecutive (dalla riga che scegli) e guarda quale diventa arancione e dopo quanto. Prima prova a mano: una m scritta su quelle righe deve colorarsi.": "Status color test: writes \"m\" in 8 ways on 8 consecutive empty rows (from the row you pick) and watches which turns orange and after how long. First try by hand: an m written on those rows must get colored.", "Token di Quip": "Quip token", "Turni e container del send runner": "Send runner shifts and containers", "Tutti": "All", "Uno per ogni turno": "One per shift", "Uno solo per tutti": "One for all", "dalla riga": "from row", "descrizione dell'articolo": "item description", "era acceso prima di ricaricare la pagina": "was on before reloading the page", "il Drive non ha dato lo script (stato ": "Drive didn't return the script (status ", "lista dei bin": "bin list", "riga": "row", "search bin…": "search bin…", "serve il loader SmartRunnerAssistant_loader.js": "the loader SmartRunnerAssistant_loader.js is needed", "— Scegli il tuo FC —": "— Choose your FC —", "← Indietro": "← Back", "Avanti": "Next", "Turno": "Shift", "Versione v": "Version v", "Quip: ultima lettura ": "Quip: last read ", "⚠ Quip: lettura non riuscita alle ": "⚠ Quip: read failed at ", " - apri Impostazioni > Apri Quip": " - open Settings > Open Quip", "⚠ È passato il turno: clicca \"Da Quip\" per passare a ": "⚠ The shift has changed: click \"From Quip\" to switch to ", " (ora legge ancora ": " (it still reads ", "⚠ Quip: nessuna lettura riuscita dalle ": "⚠ Quip: no successful read since ", " - controlla il token e la pagina": " - check the token and the page", " (questo turno)": " (this shift)", " (turno passato: lo richiede al prossimo Aztec)": " (past shift: it asks on the next Aztec)", "Login: lo chiede al primo Aztec del turno": "Login: asked on the first Aztec of the shift", "su": "on", " · lo scrivo nel Quip": " · writing it to Quip", " · Quip in simulazione": " · Quip in simulation", " · scrittura sul Quip spenta": " · writing to Quip off", "Login non scritto (annullato)": "Login not written (cancelled)", "Nuova versione v": "New version v", " disponibile": " available", "\nAuto resta acceso e riparte da solo (Stop per fermarlo).": "\nAuto stays on and restarts on its own (Stop to stop it).", "\nControlla in POPS prima di riprovare.": "\nCheck in POPS before trying again.", " ancora visibili in POPS": " still visible in POPS", " da scrivere nel Quip)": " to write to Quip)", " fatti finora": " done so far", " non disponibile, send runner fatto da ": " not available, send runner done from ", " non disponibile, uso ": " not available, using ", " non e' vuota (": " is not empty (", " non esiste nel foglio ": " doesn't exist in the sheet ", " non in inventario (nessun bin P-)": " not in inventory (no P- bin)", " non letto (": " not read (", " per ": " for ", " per riscriverlo.": " to rewrite it.", " pezzi insufficienti: riga marcata Not in inv.": " not enough units: row marked Not in inv.", " riga spostata": " row moved", " righe": " rows", " righe aggiunte": " rows added", " righe ricaricate": " rows reloaded", " righe spostate": " rows moved", " send runner fatti. ": " send runners done. ", " send runner fatti. Auto resta acceso: aspetta nuove righe (Stop per fermarlo)": " send runners done. Auto stays on: waiting for new rows (Stop to stop it)", "): rifai l'Aztec sul bin ": "): redo the Aztec on bin ", "): scegli righe vuote": "): choose empty rows", ", non un bin": ", not a bin", "3 errori di fila: mi fermo (controlla POPS)": "3 errors in a row: stopping (check POPS)", "Apro l'articolo...": "Opening the item...", "Articolo non accettato (provati: ": "Item not accepted (tried: ", "Articolo...": "Item...", "Cart ": "Cart ", "ERRORE pulizia ": "CLEANUP ERROR ", "ERRORE riga ": "ROW ERROR ", "Errore di rete verso POPS": "Network error to POPS", "FC Research: descrizione trovata per ": "FC Research: description found for ", "Fatto": "Done", "In attesa del bin: ": "Waiting for the bin: ", "Login rimosso per lo swap (era ": "Login removed for the swap (was ", "Nessuna posizione disponibile per questo articolo": "No position available for this item", "Nessuna riga caricata": "No rows loaded", "Non riesco a tornare alla lista: controlla POPS": "Can't go back to the list: check POPS", "Ottimizza bin: errore ": "Optimize bin: error ", "POPS indica ": "POPS indicates ", "POPS non risponde (timeout)": "POPS not responding (timeout)", "Premi Da Quip (o ALL SR / Auto) per iniziare": "Press From Quip (or ALL SR / Auto) to start", "Pulizia: in attesa del bin: ": "Cleanup: waiting for the bin: ", "Quip: lettura non riuscita": "Quip: read failed", "Quip: nessuna lettura riuscita da piu' di ": "Quip: no successful read for more than ", "RICONCILIATO: il move era passato (connessione persa sulla conferma)": "RECONCILED: the move had gone through (connection lost on confirmation)", "Ricerca per codice: ": "Search by code: ", "Risposta di POPS non valida su ": "Invalid POPS response on ", "Roboscout: bin non trovato": "Roboscout: bin not found", "Roboscout: risposta non valida": "Roboscout: invalid response", "Scaricata la versione v": "Downloaded version v", "Tutte le righe sono complete": "All rows are done", "Vantage: risposta non valida": "Vantage: invalid response", "avvio Send Runner": "Send Runner start", "erano accesi prima di ricaricare la pagina": "were on before reloading the page", "errore di rete": "network error", "la riga ": "row ", "libreria caricata ma non raggiungibile": "library loaded but unreachable", "nessun bin valido (POPS offre solo ": "no valid bin (POPS offers only ", "nessun testo": "no text", "non riesco a leggere il Quip": "can't read Quip", "non riesco a rileggere il Quip": "can't re-read Quip", "non riesco a scaricare la libreria bwip-js": "can't download the bwip-js library", "non trovo la colonna status in ": "can't find the status column in ", "non trovo la scheda ": "can't find the sheet ", "parte alla prossima apertura della pagina": "starts the next time the page opens", "per scrivere serve il token di Quip": "to write you need the Quip token", "rete/CORS: controlla di essere loggato": "network/CORS: check that you're logged in", "scansione articolo": "item scan", "scansione bin": "bin scan", "scansione cart": "cart scan", "scelta articolo": "item selection", "selezione posizione": "position selection", "token Quip non valido": "invalid Quip token", "Pulizia SR": "SR Cleanup", "QUANTI PIANI HA IL MAGAZZINO?": "HOW MANY FLOORS DOES THE WAREHOUSE HAVE?", "La Palletland è sempre inclusa. Potrai riordinare le priorità in Impostazioni.": "Palletland is always included. You can reorder the priorities in Settings.", "Potrai riordinare le priorità in Impostazioni.": "You can reorder the priorities in Settings.", "➕ Aggiungi magazzino…": "➕ Add warehouse…", "Codice FC (es. ABC1)": "FC code (e.g. ABC1)", "Sorgente dati (questo magazzino)": "Data source (this warehouse)", "Usa": "Use", "Sorgente:": "Source:", "SharePoint: link del file Excel": "SharePoint: Excel file link", "Link del file SharePoint (Excel)": "SharePoint file link (Excel)", "Legge e scrive il file Excel su SharePoint.": "Reads and writes the Excel file on SharePoint.", "Manca il link del file Excel: incollalo in Impostazioni > Avanzate o nel pannello SharePoint.": "The Excel file link is missing: paste it in Settings > Advanced or in the SharePoint panel.", "Legge e scrive il documento Quip.": "Reads and writes the Quip document.", "Scrive BIN (se cambia), mod e status nel file Excel con il tuo login del browser (devi avere il permesso di modifica). Cambia solo quelle celle: colori e formule restano. Non funziona se il file e' aperto in Excel sul PC di qualcuno (nel browser va bene).": "Writes BIN (if it changes), mod and status to the Excel file with your browser login (you need edit permission). Only those cells change: colors and formulas stay. It doesn't work if the file is open in Excel on someone's PC (in the browser it's fine).", "Legge direttamente il file Excel da SharePoint (serve essere loggati nel browser). La scrittura resta spenta finche' non la attivi qui sotto.": "Reads the Excel file directly from SharePoint (you need to be logged in in the browser). Writing stays off until you turn it on below.", "Test scrittura SharePoint: scrive \"SRA test\" in una cella VUOTA, rilegge il file per vedere se c'e' davvero, poi la svuota. Funziona anche con la scrittura spenta.": "SharePoint write test: writes \"SRA test\" in an EMPTY cell, re-reads the file to see if it is really there, then empties it. Works even with writing off.", "Foglio": "Sheet", "cella": "cell", "es. EARLY": "e.g. EARLY", "es. Z1": "e.g. Z1", "Prova scrittura": "Test writing", "Lascia il testo nella cella (per vederlo in Excel)": "Leave the text in the cell (to see it in Excel)", "Manca il link del file SharePoint (Excel).": "The SharePoint file link (Excel) is missing.", "Scrivi una cella valida, per esempio Z1.": "Enter a valid cell, for example Z1.", "Il link non punta a un file Excel (.xlsx).": "The link doesn't point to an Excel file (.xlsx).", "Scarico il file...": "Downloading the file...", "Lettura del file riuscita": "File read successfully", "fogli:": "sheets:", "Foglio non trovato nel file:": "Sheet not found in the file:", "La cella non e' vuota, scegline una vuota:": "The cell isn't empty, choose an empty one:", "Scrivo \"SRA test\" nella cella (vuota), controllo che ci sia e poi la svuoto. Procedo?": "I'll write \"SRA test\" in the (empty) cell, check that it's there, then empty it. Proceed?", "Test annullato.": "Test cancelled.", "Chiedo a SharePoint il permesso di scrivere...": "Asking SharePoint for permission to write...", "SharePoint accetta richieste di modifica dal tuo login": "SharePoint accepts edit requests from your login", "Scrivo la cella di prova...": "Writing the test cell...", "Non scritto:": "Not written:", "motivo sconosciuto": "unknown reason", "File salvato su SharePoint": "File saved to SharePoint", "Rileggo il file per controllare...": "Re-reading the file to check...", "Riletto: nella cella c'e' un valore diverso:": "Re-read: the cell has a different value:", "Verificato: nel file su SharePoint la cella contiene il testo di prova": "Verified: in the file on SharePoint the cell contains the test text", "TEST RIUSCITO. Ho lasciato il testo nella cella: aprila in Excel per vederlo, poi cancellalo.": "TEST PASSED. I left the text in the cell: open it in Excel to see it, then delete it.", "Svuoto la cella di prova...": "Emptying the test cell...", "Scrittura OK, ma non riesco a svuotare la cella: cancellala a mano.": "Writing OK, but I can't empty the cell: delete it by hand.", "Cella svuotata. TEST RIUSCITO: lo script scrive su SharePoint.": "Cell emptied. TEST PASSED: the script writes to SharePoint.", "Errore:": "Error:", "Aggiorno dal Quip (pulsante aggiorna)": "Updating from Quip (refresh button)", "Aggiorno dal Quip (barra spaziatrice)": "Updating from Quip (spacebar)", "Scrittura attivata dalla finestra guidata.": "Writing turned on from the setup wizard.", "SharePoint: {0}, riscarico e riprovo": "SharePoint: {0}, downloading again and retrying", "Test SharePoint riuscito ({0})": "SharePoint test passed ({0})", "Test SharePoint: {0}": "SharePoint test: {0}", "Passo al foglio {0}": "Switching to sheet {0}", "Import: non trovo la scheda {0}": "Import: can't find sheet {0}", "Import: {0}": "Import: {0}", "Import {0}: {1} nuove, {2} aggiornate, {3} tolte": "Import {0}: {1} new, {2} updated, {3} removed", " · {0} gia' lavorate (non riprese)": " · {0} already processed (not taken again)", "Test riga {0}: {1}": "Test row {0}: {1}", "Test colore: {0}": "Color test: {0}", "errore": "error", "bianca": "white", "Scrittura spenta: scegli Simulazione o Attiva nel menu qui accanto.": "Writing is off: choose Simulation or Active in the menu next to it.", "Scrittura gia' in corso, aspetta un momento.": "Writing already in progress, wait a moment.", "Niente da scrivere": "Nothing to write", "Non scrivo {0}: {1}": "Not writing {0}: {1}", "riga non trovata nel Quip": "row not found in Quip", "nel Quip ha gia' status \"{0}\"": "it already has status \"{0}\" in Quip", "il BIN nel Quip e' stato cambiato da qualcuno": "someone changed the BIN in Quip", "manca l'id della cella {0}": "the id of cell {0} is missing", "[simulazione]": "[simulation]", "Scrivo {0} ({1}) cella {2} = {3}": "Writing {0} ({1}) cell {2} = {3}", "Risposta Quip ({0}): {1}": "Quip response ({0}): {1}", "Login: riga non trovata nel Quip, salto": "Login: row not found in Quip, skipping", "Login: nel Quip c'e' gia' \"{0}\", non lo cambio": "Login: Quip already has \"{0}\", not changing it", "Login: manca la colonna login nel Quip": "Login: the login column is missing in Quip", "Scrivo login {0} ({1})": "Writing login {0} ({1})", "Salvo {0} celle nel file SharePoint...": "Saving {0} cells in the SharePoint file...", "Non scrivo {0} ({1}): {2}": "Not writing {0} ({1}): {2}", "File SharePoint salvato ({0} celle)": "SharePoint file saved ({0} cells)", "Controllo che la cella sia cambiata...": "Checking that the cell changed...", "Login scritto e verificato: {0}": "Login written and verified: {0}", "Riletto dal Quip: {0} = \"{1}\" invece di \"{2}\"": "Re-read from Quip: {0} = \"{1}\" instead of \"{2}\"", "(riga non trovata)": "(row not found)", "Il testo non e' al centro: la prossima volta provo un altro modo ({0}/{1})": "The text isn't centered: next time I'll try another way ({0}/{1})", "Non riesco a mettere il testo al centro: scrivo normale": "I can't center the text: writing it normally", "Scritto e verificato: {0}": "Written and verified: {0}", "La cella non e' cambiata col formato {0}: provo {1}": "The cell didn't change with format {0}: trying {1}", "ERRORE: SharePoint ha salvato ma {0} celle risultano diverse. Mandami il log qui sopra.": "ERROR: SharePoint saved but {0} cells are different. Send me the log above.", "ERRORE: Quip risponde ok ma {0} celle non cambiano (formato {1}). Mandami il log qui sopra.": "ERROR: Quip answers ok but {0} cells don't change (format {1}). Send me the log above.", "ERRORE: {0}": "ERROR: {0}", "Scheda impostata: {0}": "Sheet set: {0}", "Righe gia' lavorate dimenticate: tornano importabili.": "Processed rows forgotten: they can be imported again.", "Scrittura sul Quip attivata.": "Writing to Quip turned on.", "Scrittura sul Quip spenta.": "Writing to Quip turned off.", "il file e' stato cambiato da qualcuno nel frattempo": "someone changed the file in the meantime", "il file e' bloccato (probabilmente e' aperto in Excel sul PC di qualcuno, non nel browser)": "the file is locked (probably open in Excel on someone's PC, not in the browser)", "SharePoint non ti permette di modificare il file (403)": "SharePoint doesn't let you edit the file (403)", "SharePoint ha risposto {0}: {1}": "SharePoint replied {0}: {1}", " (non hai il permesso di modificare il file?)": " (don't you have permission to edit the file?)", "riga {0} del file in un formato che non so modificare": "row {0} of the file is in a format I can't edit", "la cella {0} contiene una formula: non la tocco": "cell {0} contains a formula: I won't touch it", "cella senza indirizzo": "cell without address", "foglio {0} non trovato": "sheet {0} not found", "la riga si e' spostata nel file (rileggo e riprovo)": "the row moved in the file (re-reading and retrying)", "link SharePoint non valido": "invalid SharePoint link", "il file continua a cambiare, riprovo piu' tardi": "the file keeps changing, I'll retry later", "il file non sembra un xlsx": "the file doesn't look like an xlsx", "XML del file Excel non leggibile": "the Excel file's XML is unreadable", "non riesco a rileggere il file SharePoint ({0})": "can't re-read the SharePoint file ({0})", "Non trovo la riga dei titoli (CPT, chute, FNSku...) in questa scheda.": "Can't find the header row (CPT, chute, FNSku...) in this sheet.", "Collegato a: {0}.": "Connected to: {0}.", "documento Quip": "Quip document", "Incolla il link del file SharePoint (Excel) qui sopra.": "Paste the SharePoint file link (Excel) above.", "Leggo SharePoint...": "Reading SharePoint...", "Non riesco a leggere il file SharePoint ({0}). Controlla il link e di essere loggato a SharePoint in questo browser.": "Can't read the SharePoint file ({0}). Check the link and that you're logged in to SharePoint in this browser.", "nessun foglio": "no sheets", "Letto, ma il file non ha fogli.": "Read, but the file has no sheets.", "Letto da SharePoint · scheda {0}": "Read from SharePoint · sheet {0}", "Letto da SharePoint, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Read from SharePoint, but sheet {0} isn't there. Pick one from the list.", "Incolla il link del documento Quip (quip-amazon.com/<codice>/...).": "Paste the Quip document link (quip-amazon.com/<code>/...).", "Leggo il Quip...": "Reading Quip...", "serve il token": "token needed", "risposta non valida": "invalid response", "Quip ha rifiutato il token. Incollane uno nuovo qui sotto.": "Quip rejected the token. Paste a new one below.", "Quip chiede il token. Incollalo qui sotto (una volta sola).": "Quip asks for the token. Paste it below (only once).", "Non riesco a leggere il Quip (vedi i tentativi sotto). Scarica la risposta e mandamela.": "Can't read Quip (see the attempts below). Download the response and send it to me.", "nessuna tabella nel documento": "no table in the document", "Letto, ma non trovo nessuna tabella nel documento. Scarica la risposta e mandamela.": "Read, but I can't find any table in the document. Download the response and send it to me.", "Letto con il token · scheda {0}": "Read with the token · sheet {0}", "Letto con il tuo login · scheda {0}": "Read with your login · sheet {0}", "Letto con il token, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Read with the token, but sheet {0} isn't there. Pick one from the list.", "Letto con il tuo login, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Read with your login, but sheet {0} isn't there. Pick one from the list.", "Sorgente: SharePoint. Incolla il link del file Excel e premi Leggi.": "Source: SharePoint. Paste the Excel file link and press Read.", "Sorgente: Quip.": "Source: Quip.", "Token cancellato.": "Token deleted.", "Incolla il link del file SharePoint (Excel) e premi Leggi.": "Paste the SharePoint file link (Excel) and press Read.", "Nome scheda": "Sheet name", "Il nome della scheda del turno nel Quip o SharePoint. Vuoto = EARLY / LATE / NIGHT in base all'orario.": "The shift's sheet name in Quip or SharePoint. Empty = EARLY / LATE / NIGHT based on the time.", " (al posto di un Customer Shipment)": " (instead of a Customer Shipment)", "il bin non ha la forma P-numero-codice: RoboScout non viene interrogato": "the bin isn't in the P-number-code form: RoboScout isn't asked", "RoboScout non conosce questo bin": "RoboScout doesn't know this bin", "RoboScout non da' il piano di questo bin": "RoboScout gives no floor for this bin", "piano di RoboScout non riconosciuto: \"{0}\"": "RoboScout floor not recognized: \"{0}\"", "RoboScout ha risposto con errore {0}": "RoboScout answered with error {0}", "(fai login su RoboScout in un'altra scheda)": "(log in to RoboScout in another tab)", "risposta di RoboScout non leggibile (forse serve il login)": "RoboScout answer can't be read (login may be needed)", "RoboScout non raggiungibile (rete)": "RoboScout can't be reached (network)", "RoboScout non risponde (timeout)": "RoboScout doesn't answer (timeout)", "Piano non trovato per {0}: {1}": "Floor not found for {0}: {1}", "Piano non trovato: {0}. Riprovo da solo ogni pochi secondi.": "Floor not found: {0}. I retry by myself every few seconds.", "Pezzo {0}/{1} ({2}): POPS offre {3} → {4}": "Unit {0}/{1} ({2}): POPS offers {3} → {4}", "Pezzo {0}/{1} ({2}): POPS impone il bin {3}": "Unit {0}/{1} ({2}): POPS sets the bin {3}", "Usa al massimo 2 piani": "Use at most 2 floors", "Con Ottimizza bin sceglie i 2 piani che bastano per tutte le righe, seguendo l'ordine sopra; poi ricerca bin e send runner restano su quei piani. Solo per questo magazzino.": "With Optimize bin it picks the 2 floors that are enough for all rows, following the order above; then bin search and send runner stay on those floors. Only for this warehouse.", "Leggo l'inventario {0}/{1}": "Reading inventory {0}/{1}", "Piani scelti: {0}": "Floors chosen: {0}", "(non bastano 2 piani per tutte le righe)": "(2 floors aren't enough for all rows)", "Ottimizza bin: {0} su {1} (piani {2})": "Optimize bin: {0} to {1} (floors {2})", "Piani {0}: {1} righe spostate": "Floors {0}: {1} rows moved", "POPS ha risposto {0} su {1}": "POPS answered {0} on {1}", "(sessione scaduta? riapri POPS)": "(session expired? reopen POPS)", "Passo imprevisto ({0}):": "Unexpected step ({0}):", "Inventario FC Research: ": "FC Research inventory: ", "Inventario: ": "Inventory: ", "Inventario: {0} per {1}": "Inventory: {0} for {1}", "[solo {0}/{1} in inventario]": "[only {0}/{1} in inventory]", "Ottimizza bin: {0} su {1}": "Optimize bin: {0} to {1}", " (piano migliore)": " (better floor)", " (su {0} controllate)": " (of {0} checked)", "{0} / {1} articoli da controllare": "{0} / {1} items to check", "titolo ambiguo: nessun codice combacia con {0}": "ambiguous title: no code matches {0}", "articolo non piu' in lista": "item no longer in the list", "(vuoto)": "(empty)", "Bin di default: {0} non disponibile, uso {1}": "Default bin: {0} not available, using {1}", "ATTENZIONE: {0} non disponibile, send runner fatto da {1} | {2} - chiama {1}": "WARNING: {0} not available, send runner done from {1} | {2} - call {1}", "PULIZIA OK": "CLEANUP OK", "Connessione persa: riprovo tra {0} s": "Connection lost: retrying in {0} s", "Connessione: {0} - riprovo tra {1} s": "Connection: {0} - retrying in {1} s", "{0} send runner visibili in POPS": "{0} send runners visible in POPS", "{0} righe | {1} da fare | {2} selezionate | {3} fatte | {4} visibili in POPS": "{0} rows | {1} to do | {2} selected | {3} done | {4} visible in POPS", "{0} ignorate (non in un bin)": "{0} ignored (not in a bin)", "Incolla: riconosciute colonne ": "Paste: columns recognized ", "{0} gia' presenti (saltate)": "{0} already present (skipped)", "Incolla: +{0}": "Paste: +{0}", "{0} gia' presenti": "{0} already present", "Copia da \"{0}\" fino a status: clicca la riga da cui iniziare (quella riga compresa)": "Copy from \"{0}\" to status: click the row to start from (that row included)", "Scegli cosa copiare": "Choose what to copy", "Copia bin, mod, login e status: poi clicca la riga da cui partire": "Copy bin, mod, login and status: then click the row to start from", "Copia da una colonna: scegli prima la colonna di partenza": "Copy from a column: first choose the starting column", "Copia {0}: clicca la riga da cui iniziare (quella riga compresa)": "Copy {0}: click the row to start from (that row included)", "Ricerca in corso...": "Searching...", "Faccia {0} · bin {1} · lettera {2}": "Face {0} · bin {1} · letter {2}", "COPIATO!": "COPIED!", "Da fare: {0}": "To do: {0}", "non considerate: {0}": "not counted: {0}", "Saltata: ": "Skipped: ", "Mostro le prime 15 righe da fare su {0}.": "Showing the first 15 rows to do out of {0}.", "Si importa dalla riga {0} in poi (le righe sopra restano visibili, scorri in su).": "Importing from row {0} on (rows above stay visible, scroll up).", "Nessuna riga da importare in questa scheda.": "No rows to import in this sheet.", "Il token non funziona più": "The token no longer works", "Per scrivere sul Quip serve il token": "To write to Quip you need the token", "Il token è scaduto o non è valido. Creane uno nuovo, incollalo qui e premi Prosegui.": "The token has expired or isn't valid. Create a new one, paste it here and press Continue.", "Crea il token, incollalo qui e premi Prosegui: la scrittura sul Quip si accende da sola.": "Create the token, paste it here and press Continue: writing to Quip turns on by itself.", "Si fa una sola volta. Lo script sceglie da solo la scheda (EARLY, LATE o NIGHT) in base all'orario.": "You do it only once. The script picks the sheet (EARLY, LATE or NIGHT) by itself based on the time.", "foglio {0} non trovato nel file": "sheet {0} not found in the file", "foglio {0}: percorso non trovato": "sheet {0}: path not found", "XML del foglio {0} mancante": "XML of sheet {0} missing", "{0} ({1} righe)": "{0} ({1} rows)", "(non letta)": "(not read)", "Ferma registrazione": "Stop recording", "Sta registrando": "Recording", "Ferma": "Stopped", "risposte di POPS salvate: {0}": "POPS answers saved: {0}", "(tiene le ultime {0})": "(keeps the last {0})", "Registrazione POPS accesa": "POPS recording on", "Registrazione POPS fermata": "POPS recording stopped", "lavora normalmente, poi Ferma e Scarica": "work normally, then Stop and Download", "{0} risposte salvate: premi Scarica registrazione": "{0} answers saved: press Download recording", "Quip ha risposto {0}: {1}": "Quip answered {0}: {1}", "Scrivo \"m\" nella colonna status del foglio {0}, righe {1}-{2} (devono essere vuote). Procedo?": "I'll write \"m\" in the status column of sheet {0}, rows {1}-{2} (they must be empty). Go ahead?", " - controlla di essere loggato a SharePoint e il link del file": " - check you're logged in to SharePoint and the file link", "Quip: nessuna lettura riuscita da più di {0} minuti": "Quip: no successful read for more than {0} minutes", "Clicca per scrivere la descrizione": "Click to write the description", "Login di chi preleva questi bin (turno {0}).\nLo scrivo nella colonna login del Quip.": "Login of the person picking these bins (shift {0}).\nI'll write it in the Quip login column.", "Login non valido: scrivi solo lettere e numeri (es. pregnm).": "Invalid login: use only letters and numbers (e.g. pregnm).", "Aztec: bin di default su {0} righe": "Aztec: default bin on {0} rows", "{0} bin sostituiti richiamati": "{0} replaced bins called back", "Aztec: login {0} su {1} righe": "Aztec: login {0} on {1} rows", "Aztec {0}: {1} bin selezionati": "Aztec {0}: {1} bins selected", "({0} tolti)": "({0} removed)", "clicca un bin evidenziato per toglierlo o rimetterlo": "click a highlighted bin to remove or put it back", "Tolto: clicca per rimetterlo": "Removed: click to put it back", "Nel codice Aztec: clicca per toglierlo": "In the Aztec code: click to remove it", "Bin di default su {0} righe": "Default bin on {0} rows", "Avevi chiamato {0} ma POPS non lo offriva: usato {1}. Chiama questo bin (puoi rifare l'Aztec).": "You had called {0} but POPS didn't offer it: used {1}. Call this bin (you can redo the Aztec).", "Bin trovati in inventario per coprire la quantita' (provvisori finche' non fai il send runner)": "Bins found in inventory to cover the quantity (provisional until you do the send runner)", "Bin trovato in inventario ({0}), provvisorio finche' non fai il send runner": "Bin found in inventory ({0}), provisional until you do the send runner", "piano trovato da RoboScout": "floor found by RoboScout", "piano?": "floor?", "Aggiorno da SharePoint...": "Updating from SharePoint...", "Cancello le {0} righe fatte?": "Delete the {0} done rows?", "Modalita' giorno": "Day mode", " e Auto": " and Auto", " (Auto resta spento)": " (Auto stays off)", "Bin + mod + login + status": "Bin + mod + login + status", "annullata": "cancelled", "move normale": "normal move", "senza FNSku": "without FNSku", "gia' con status": "already with status", "gia' lavorata": "already done", "separatore": "separator", "rete": "network", "Titolo": "Title", "Scegli magazzino": "Choose warehouse"}, "fr": {"{0} righe in FC Research scartate: {1}": "{0} lignes FC Research écartées : {1}", "FNSku da provare su FC Research": "FNSku à tester sur FC Research", "Scrive nel log lo stato della ricerca bin e cosa risponde FC Research (fai una foto del log)": "Écrit dans le journal l'état de la recherche de bin et la réponse de FC Research (prends une photo du journal)", "Diagnosi ricerca bin": "Diagnostic recherche de bin", "Inventario: errore nella ricerca bin ({0})": "Inventaire : erreur dans la recherche de bin ({0})", "Inventario: cerco il bin di {0} su FC Research": "Inventaire : je cherche le bin de {0} sur FC Research", "operazione in corso: ": "opération en cours : ", "ricerca precedente ancora in corso": "recherche précédente encore en cours", "Inventario: ricerca bin in attesa ({0})": "Inventaire : recherche de bin en attente ({0})", "Ricerca dei bin su FC Research gia' in corso, aspetta": "Recherche des bins sur FC Research déjà en cours, patientez", "Bin trovato per {0} righe su {1}": "Bin trouvé pour {0} lignes sur {1}", "{0} righe senza bin: le cerco su FC Research": "{0} lignes sans bin : je les cherche sur FC Research", "Inventario FC Research: ricerca bloccata da 3 minuti, riparto": "Inventaire FC Research : recherche bloquée depuis 3 minutes, je relance", "Da Quip": "Depuis Quip", "Clear": "Effacer", "Copia": "Copier", "Impostazioni": "Paramètres", "Bin Lookup": "Recherche bin", "Ottimizza bin": "Optimiser bin", "Crea Aztec": "Créer Aztec", "Scrivi ora": "Écrire maintenant", "Ripristina": "Réinitialiser", "Cambia magazzino": "Changer d'entrepôt", "Salva tote": "Enregistrer les totes", "Conferma e inizia": "Confirmer et commencer", "Aggiorna lista": "Actualiser la liste", "Avanzate": "Avancé", "Prosegui": "Continuer", "Annulla": "Annuler", "Chiudi": "Fermer", "Chiudi e finisci": "Fermer et terminer", "Svuota": "Vider", "Leggi": "Lire", "Prova": "Tester", "Cambia": "Changer", "Inserisci / Cambia": "Saisir / Changer", "Nessuno": "Aucun", "Pronto": "Prêt", "Prova colore": "Test couleur", "Avvia test": "Lancer le test", "Svuota righe di prova": "Vider les lignes de test", "Seleziona tutti": "Tout sélectionner", "Fai tutti": "Tout faire", "Fai selezionati": "Faire la sélection", "Solo righe da fare": "Seulement les lignes à faire", "Vai alla prima da fare": "Aller à la première à faire", "Copia righe": "Copier les lignes", "Copia lista bin": "Copier la liste des bin", "Copia e incolla": "Copier-coller", "Da una colonna…": "Depuis une colonne…", "Importa righe da fare": "Importer les lignes à faire", "Dimentica le righe gia’ fatte": "Oublier les lignes déjà faites", "Scarica nuova versione": "Télécharger la nouvelle version", "Versione dello script": "Version du script", "Vista:": "Vue :", "Suoni": "Sons", "Suoni attivi": "Sons activés", "Suoni per evento": "Sons par événement", "Spenta": "Désactivé", "Note": "Notes", "Faccia ": "Face ", "Welcome to SRA": "Bienvenue dans SRA", "Prima di iniziare ho bisogno di un paio di informazioni sul tuo magazzino. Le chiedo una volta sola: dopo riparte già pronto. Potrai cambiarle da Impostazioni.": "Avant de commencer, j'ai besoin de quelques infos sur ton entrepôt. Je ne les demande qu'une fois : ensuite ça démarre prêt. Tu pourras les modifier dans les Paramètres.", "MAGAZZINO": "ENTREPÔT", "Magazzino": "Entrepôt", "LINGUA": "LANGUE", "Lingua": "Langue", "— Scegli il tuo magazzino —": "— Choisis ton entrepôt —", "TOTE DEL MOVE (per turno)": "TOTE DU MOVE (par équipe)", "Tote per il move": "Tote pour le move", "Il codice del tote che scansioni per confermare il move. Se nel tuo FC sono diversi, correggili qui.": "Le code du tote que tu scannes pour confirmer le move. S'ils sont différents dans ton FC, corrige-les ici.", "Mattino": "Matin", "Pomeriggio": "Après-midi", "Notte": "Nuit", "Mostra la scheda \"Pulizia SR\"": "Afficher l'onglet \"Nettoyage SR\"", "Inventario auto": "Inventaire auto", "Cerca il bin mancante su FC Research": "Chercher le bin manquant sur FC Research", "Bin UNOWNED azzurro, CUSTOMER SHIPMENT viola, Not in inv. rosso": "Bin UNOWNED bleu clair, CUSTOMER SHIPMENT violet, Not in inv. rouge", "Codici tote (cambiali se nel tuo FC sono diversi)": "Codes tote (change-les s'ils sont différents dans ton FC)", "Ordine dei piani: trascina (vale dal prossimo send runner)": "Ordre des étages : glisse (vaut dès le prochain send runner)", "Controllo della lista in Auto: ogni quanti secondi": "Vérification de la liste en Auto : toutes les combien de secondes", "Volume": "Volume", "Lista aggiornata": "Liste mise à jour", "Nessun send runner in POPS": "Aucun send runner dans POPS", "Niente da ottimizzare": "Rien à optimiser", "Niente da ottimizzare (Auto resta acceso)": "Rien à optimiser (Auto reste activé)", "Nessuna riga da ottimizzare": "Aucune ligne à optimiser", "Metto in pausa Auto (finisco il send runner in corso)...": "Mise en pause d'Auto (je termine le send runner en cours)...", "Riprendo Auto...": "Reprise d'Auto...", "Fermato": "Arrêté", "Aspetta che finisca l’operazione in corso": "Attends la fin de l'opération en cours", "Auto non si e’ fermato in tempo, riprova": "Auto ne s'est pas arrêté à temps, réessaie", "Aspetta: ottimizzazione in corso": "Attends : optimisation en cours", "Auto": "Auto", "Tote salvati": "Totes enregistrés", "Usa il bin scritto nella riga (se POPS lo offre)": "Utiliser le bin écrit dans la ligne (si POPS le propose)", "Togli questa riga": "Retirer cette ligne", "Mostra / nascondi": "Afficher / masquer", "Torna alla pagina principale": "Retour à la page principale", "Impostazioni: cart e ordine dei piani": "Paramètres : cart et ordre des étages", "Bin trovato in inventario con questo codice": "Bin trouvé en inventaire avec ce code", "Piano, pod e nome di un bin": "Étage, pod et nom d'un bin", "Codice Aztec dei bin di un piano": "Code Aztec des bin d'un étage", "Sto cercando il bin in inventario (FC Research)...": "Recherche du bin en inventaire (FC Research)...", "Scansiona o scrivi il bin...": "Scanne ou saisis le bin...", "Inserisci un bin (es. P-6-M739C466)": "Saisis un bin (ex. P-6-M739C466)", "Sei sicuro di voler svuotare tutto?": "Es-tu sûr de vouloir tout vider ?", "Cancello la registrazione?": "Supprimer l'enregistrement ?", "Vuoi cambiare magazzino?\nTornerai alla scelta iniziale (magazzino, piani e tote). Le righe restano salvate.": "Veux-tu changer d'entrepôt ?\nTu reviendras au choix initial (entrepôt, étages et totes). Les lignes restent enregistrées.", "righe": "lignes", "azzurre": "bleues", "complete": "terminées", "nella lista POPS": "dans la liste POPS", "righe azzurre": "lignes bleues", "send runner visibili in POPS": "send runner visibles dans POPS", "CPT finito nascosto (tutto ok nel Quip)": "CPT terminé masqué (tout ok dans Quip)", "CPT finiti nascosti (tutto ok nel Quip)": "CPT terminés masqués (tout ok dans Quip)", "Bin di default": "Bin par défaut", "Ora": "Heure", "Incolla qui le righe dal Quip (da CPT a mod, oppure da CPT a login). Le righe nuove vanno nella posizione in cui sono nel testo incollato.": "Colle ici les lignes depuis Quip (de CPT à mod, ou de CPT à login). Les nouvelles lignes vont à la position qu'elles ont dans le texte collé.", "Copia ▾": "Copier ▾", "Piani:": "Étages :", "Pannello Quip": "Panneau Quip", "Search…": "Recherche…", "(da orario)": "(selon l'heure)", "(manuale)": "(manuel)", "Auto: ON (clicca per fermare)": "Auto: ON (clique pour arrêter)", "Auto: riprovo... (clicca per fermare)": "Auto: nouvel essai... (clique pour arrêter)", "Mi fermo dopo questo...": "J'arrête après celui-ci...", "Stop (dopo questo)": "Stop (après celui-ci)", "Scarico...": "Téléchargement...", "Creo...": "Création...", "1. Incolla il link del Quip FORCEPICKS": "1. Colle le lien du Quip FORCEPICKS", "2. Crea il token": "2. Crée le token", "3. Incolla il token e premi Prosegui": "3. Colle le token et appuie sur Continuer", "Aggiorna: rilegge il Quip e importa le righe nuove (se Da Quip acceso), poi aggiorna la lista di POPS. Funziona anche in Auto (come la barra spaziatrice).": "Actualiser : relit Quip et importe les nouvelles lignes (si Depuis Quip activé), puis actualise la liste POPS. Fonctionne aussi en Auto (comme la barre d'espace).", "Aggiornamento non disponibile": "Mise à jour non disponible", "Aggiornamento non riuscito": "Échec de la mise à jour", "Aggiorno dal Quip...": "Mise à jour depuis Quip...", "Aspetta che finisca l'operazione in corso": "Attends la fin de l'opération en cours", "Attiva (scrive sul Quip)": "Actif (écrit sur Quip)", "Auto (da orario)": "Auto (selon l'heure)", "Auto attivo: in attesa di nuovi send runner": "Auto activé : en attente de nouveaux send runner", "Auto non si e' fermato in tempo, riprova": "Auto ne s'est pas arrêté à temps, réessaie", "Auto spento": "Auto désactivé", "Avvia registrazione": "Démarrer l'enregistrement", "Aztec non creato": "Aztec non créé", "Bin nel codice": "Bin dans le code", "COPIA": "COPIER", "Cambia Quip / token": "Changer Quip / token", "Cancella token salvato": "Supprimer le token enregistré", "Carico la lista...": "Chargement de la liste...", "Cerco gli articoli senza descrizione...": "Recherche des articles sans description...", "Cerco i send runner...": "Recherche des send runner...", "Clicca di nuovo per tornare a Da Quip": "Clique de nouveau pour revenir à Depuis Quip", "Collega il Quip": "Connecter Quip", "Colonne riconosciute: ": "Colonnes reconnues : ", "Colori nelle copie (bin verde o arancione, m su arancione)": "Couleurs dans les copies (bin vert ou orange, m sur orange)", "Con Aztec scrivi il login nel Quip (lo chiede la prima volta nel turno)": "Avec Aztec tu écris le login dans Quip (il le demande au premier Aztec de l'équipe)", "Connessione persa: riprovo tra ": "Connexion perdue : nouvel essai dans ", "Copia del foglio": "Copie de la feuille", "Copiato": "Copié", "Crea il token": "Créer le token", "Da fare: ": "À faire : ", "Di default sceglie da sola in base all'orario; qui la forzi a mano.": "Par défaut elle choisit seule selon l'heure ; ici tu la forces à la main.", "Dimentica le righe gia' lavorate": "Oublier les lignes déjà traitées", "Dopo Clear lo script non riprende le righe del Quip che ha gia' lavorato: questo pulsante le rende di nuovo importabili": "Après Clear le script ne reprend pas les lignes Quip déjà traitées : ce bouton les rend de nouveau importables", "Drive non raggiungibile": "Drive injoignable", "Drive troppo lento": "Drive trop lent", "Errore durante la ricerca": "Erreur pendant la recherche", "Errore: ": "Erreur : ", "Errore: motore fermo": "Erreur : moteur arrêté", "Hai gia' l'ultima versione": "Tu as déjà la dernière version", "Il pannello Quip ha foglio, importazione, Simulazione / Attiva, Scrivi ora e il registro.": "Le panneau Quip contient la feuille, l'import, Simulation / Actif, Écrire maintenant et le journal.", "Il token si crea da questa pagina di Quip (se non si apre, dimmelo):": "Le token se crée depuis cette page Quip (dis-moi si elle ne s'ouvre pas) :", "Importa da solo ogni": "Importe tout seul toutes les", "In corso...": "En cours...", "Incolla le righe dal Quip": "Colle les lignes depuis Quip", "Incolla qui il link del Quip (quip-amazon.com/...)": "Colle ici le lien Quip (quip-amazon.com/...)", "Incolla qui il token": "Colle ici le token", "Legge le righe dal documento FORCEPICKS e (se attivato) ci scrive i risultati": "Lit les lignes du document FORCEPICKS et (si activé) y écrit les résultats", "Leggere non modifica il Quip. La scrittura resta spenta finche' non la attivi qui sotto.": "La lecture ne modifie pas Quip. L'écriture reste désactivée jusqu'à ce que tu l'actives ci-dessous.", "Link del documento Quip": "Lien du document Quip", "Link del documento Quip (quip-amazon.com/...)": "Lien du document Quip (quip-amazon.com/...)", "Login per l'Aztec": "Login pour l'Aztec", "Menu a tendina sul pulsante Copia (scegli tra bin+mod+login+status, bin+mod, status, note)": "Menu déroulant sur le bouton Copier (choisis parmi bin+mod+login+status, bin+mod, status, notes)", "Mi basta sapere l’orario di inizio.": "Il me suffit de l'heure de début.", "Modalita' notte": "Mode nuit", "Mostro le prime 15 righe da fare su ": "Affichage des 15 premières lignes à faire sur ", "Non lavorata dallo script: ": "Non traitée par le script : ", "Ottimizza bin...": "Optimisation bin...", "Premi il pulsante: si apre la pagina di Quip. Crea il token, copialo e incollalo qui sotto.": "Appuie sur le bouton : la page Quip s'ouvre. Crée le token, copie-le et colle-le ci-dessous.", "Pulizia in corso...": "Nettoyage...", "QUALE SARÀ IL CONTAINER DI DESTINAZIONE DEL SEND RUNNER?": "QUEL EST LE CONTAINER DE DESTINATION DU SEND RUNNER ?", "QUALI SONO GLI ORARI DEI TUOI TURNI?": "QUELS SONT LES HORAIRES DE TES ÉQUIPES ?", "Questa scheda non viene letta: scegline il nome in alto e premi Leggi.": "Cette feuille n'est pas lue : choisis son nom en haut et appuie sur Lire.", "Quip: link del documento": "Quip : lien du document", "Registra POPS (per analizzare un problema)": "Enregistrer POPS (pour analyser un problème)", "Registrazione POPS accesa: clicca per fermarla": "Enregistrement POPS activé : clique pour l'arrêter", "Riaccendo Auto": "Réactivation d'Auto", "Riaccendo Da Quip": "Réactivation de Depuis Quip", "Riconfigura turni / container": "Reconfigurer équipes / containers", "SCEGLI IL TUO FC": "CHOISIS TON FC", "SU QUANTI TURNI LAVORI?": "SUR COMBIEN D'ÉQUIPES TRAVAILLES-TU ?", "Salta le righe gia' presenti quando incolli (no doppioni)": "Ignore les lignes déjà présentes quand tu colles (pas de doublons)", "Salva e riprova": "Enregistrer et réessayer", "Salva quello che POPS risponde mentre SRA lavora. Si spegne se ricarichi la pagina: scarica prima il file.": "Enregistre ce que POPS répond pendant que SRA travaille. S'éteint si tu recharges la page : télécharge d'abord le fichier.", "Scarica dal Drive l'ultima versione caricata. Finche' non lo premi, resta quella che hai.": "Télécharge depuis le Drive la dernière version chargée. Tant que tu n'appuies pas, tu gardes celle que tu as.", "Scarica registrazione": "Télécharger l'enregistrement", "Scarica risposta grezza": "Télécharger la réponse brute", "Scaricala da Impostazioni › Scarica nuova versione": "Télécharge-la depuis Paramètres › Télécharger la nouvelle version", "Scheda Quip (Da Quip)": "Feuille Quip (Depuis Quip)", "Scheda:": "Feuille :", "Scrittura sul Quip:": "Écriture sur Quip :", "Scrive BIN (se cambia), mod e status (m). Serve il token. Non tocca le righe che nel Quip hanno gia' uno status diverso da m, e non cambia un BIN modificato da altri.": "Écrit BIN (s'il change), mod et status (m). Nécessite le token. Ne touche pas les lignes qui ont déjà un status autre que m dans Quip, et ne change pas un BIN modifié par d'autres.", "Scrivi sul Quip (bin, mod, status e descrizioni mancanti). Spento = solo lettura": "Écrire sur Quip (bin, mod, status et descriptions manquantes). Désactivé = lecture seule", "Simulazione (non scrive)": "Simulation (n'écrit pas)", "Sostituisce i bin messi da PS con un bin UNOWNED di piano migliore, quando disponibile (non tocca i send runner, le righe con login o con bin di default)": "Remplace les bin mis par PS par un bin UNOWNED d'un meilleur étage, quand disponible (ne touche pas les send runner, les lignes avec login ou avec bin par défaut)", "Spunta = usa il bin scritto nella riga (se POPS lo offre), altrimenti segue l'ordine dei piani": "Coché = utilise le bin écrit dans la ligne (si POPS le propose), sinon suit l'ordre des étages", "Svuota le righe fatte": "Vider les lignes faites", "Svuota tutta la tabella": "Vider toute la table", "Tabella svuotata": "Table vidée", "Test colore status: scrive \"m\" in 8 modi su 8 righe vuote consecutive (dalla riga che scegli) e guarda quale diventa arancione e dopo quanto. Prima prova a mano: una m scritta su quelle righe deve colorarsi.": "Test de couleur du status : écrit « m » de 8 façons sur 8 lignes vides consécutives (à partir de la ligne choisie) et regarde laquelle devient orange et après combien de temps. Essaie d'abord à la main : un m écrit sur ces lignes doit se colorer.", "Token di Quip": "Token Quip", "Turni e container del send runner": "Équipes et containers du send runner", "Tutti": "Tous", "Uno per ogni turno": "Un par équipe", "Uno solo per tutti": "Un seul pour tous", "dalla riga": "à partir de la ligne", "descrizione dell'articolo": "description de l'article", "era acceso prima di ricaricare la pagina": "était activé avant le rechargement de la page", "il Drive non ha dato lo script (stato ": "le Drive n'a pas renvoyé le script (statut ", "lista dei bin": "liste des bin", "riga": "ligne", "search bin…": "rechercher bin…", "serve il loader SmartRunnerAssistant_loader.js": "le loader SmartRunnerAssistant_loader.js est nécessaire", "— Scegli il tuo FC —": "— Choisis ton FC —", "← Indietro": "← Retour", "Avanti": "Suivant", "Turno": "Équipe", "Versione v": "Version v", "Quip: ultima lettura ": "Quip : dernière lecture ", "⚠ Quip: lettura non riuscita alle ": "⚠ Quip : échec de lecture à ", " - apri Impostazioni > Apri Quip": " - ouvre Paramètres > Ouvrir Quip", "⚠ È passato il turno: clicca \"Da Quip\" per passare a ": "⚠ L'équipe a changé : clique sur « Depuis Quip » pour passer à ", " (ora legge ancora ": " (il lit encore ", "⚠ Quip: nessuna lettura riuscita dalle ": "⚠ Quip : aucune lecture réussie depuis ", " - controlla il token e la pagina": " - vérifie le token et la page", " (questo turno)": " (cette équipe)", " (turno passato: lo richiede al prossimo Aztec)": " (équipe passée : il le demande au prochain Aztec)", "Login: lo chiede al primo Aztec del turno": "Login : demandé au premier Aztec de l'équipe", "su": "sur", " · lo scrivo nel Quip": " · je l'écris dans Quip", " · Quip in simulazione": " · Quip en simulation", " · scrittura sul Quip spenta": " · écriture sur Quip désactivée", "Login non scritto (annullato)": "Login non écrit (annulé)", "Nuova versione v": "Nouvelle version v", " disponibile": " disponible", "\nAuto resta acceso e riparte da solo (Stop per fermarlo).": "\nAuto reste activé et redémarre tout seul (Stop pour l'arrêter).", "\nControlla in POPS prima di riprovare.": "\nVérifie dans POPS avant de réessayer.", " ancora visibili in POPS": " encore visibles dans POPS", " da scrivere nel Quip)": " à écrire dans Quip)", " fatti finora": " faits jusqu'ici", " non disponibile, send runner fatto da ": " non disponible, send runner fait depuis ", " non disponibile, uso ": " non disponible, j'utilise ", " non e' vuota (": " n'est pas vide (", " non esiste nel foglio ": " n'existe pas dans la feuille ", " non in inventario (nessun bin P-)": " pas en inventaire (aucun bin P-)", " non letto (": " non lu (", " per ": " pour ", " per riscriverlo.": " pour le réécrire.", " pezzi insufficienti: riga marcata Not in inv.": " unités insuffisantes : ligne marquée Not in inv.", " riga spostata": " ligne déplacée", " righe": " lignes", " righe aggiunte": " lignes ajoutées", " righe ricaricate": " lignes rechargées", " righe spostate": " lignes déplacées", " send runner fatti. ": " send runner faits. ", " send runner fatti. Auto resta acceso: aspetta nuove righe (Stop per fermarlo)": " send runner faits. Auto reste activé : en attente de nouvelles lignes (Stop pour l'arrêter)", "): rifai l'Aztec sul bin ": "): refais l'Aztec sur le bin ", "): scegli righe vuote": "): choisis des lignes vides", ", non un bin": ", pas un bin", "3 errori di fila: mi fermo (controlla POPS)": "3 erreurs d'affilée : j'arrête (vérifie POPS)", "Apro l'articolo...": "Ouverture de l'article...", "Articolo non accettato (provati: ": "Article non accepté (essayés : ", "Articolo...": "Article...", "Cart ": "Cart ", "ERRORE pulizia ": "ERREUR nettoyage ", "ERRORE riga ": "ERREUR ligne ", "Errore di rete verso POPS": "Erreur réseau vers POPS", "FC Research: descrizione trovata per ": "FC Research : description trouvée pour ", "Fatto": "Terminé", "In attesa del bin: ": "En attente du bin : ", "Login rimosso per lo swap (era ": "Login retiré pour le swap (était ", "Nessuna posizione disponibile per questo articolo": "Aucune position disponible pour cet article", "Nessuna riga caricata": "Aucune ligne chargée", "Non riesco a tornare alla lista: controlla POPS": "Impossible de revenir à la liste : vérifie POPS", "Ottimizza bin: errore ": "Optimiser bin : erreur ", "POPS indica ": "POPS indique ", "POPS non risponde (timeout)": "POPS ne répond pas (timeout)", "Premi Da Quip (o ALL SR / Auto) per iniziare": "Appuie sur Depuis Quip (ou ALL SR / Auto) pour commencer", "Pulizia: in attesa del bin: ": "Nettoyage : en attente du bin : ", "Quip: lettura non riuscita": "Quip : échec de lecture", "Quip: nessuna lettura riuscita da piu' di ": "Quip : aucune lecture réussie depuis plus de ", "RICONCILIATO: il move era passato (connessione persa sulla conferma)": "RÉCONCILIÉ : le move était passé (connexion perdue à la confirmation)", "Ricerca per codice: ": "Recherche par code : ", "Risposta di POPS non valida su ": "Réponse POPS invalide sur ", "Roboscout: bin non trovato": "Roboscout : bin introuvable", "Roboscout: risposta non valida": "Roboscout : réponse invalide", "Scaricata la versione v": "Version téléchargée v", "Tutte le righe sono complete": "Toutes les lignes sont terminées", "Vantage: risposta non valida": "Vantage : réponse invalide", "avvio Send Runner": "démarrage Send Runner", "erano accesi prima di ricaricare la pagina": "étaient activés avant le rechargement de la page", "errore di rete": "erreur réseau", "la riga ": "la ligne ", "libreria caricata ma non raggiungibile": "bibliothèque chargée mais injoignable", "nessun bin valido (POPS offre solo ": "aucun bin valide (POPS propose seulement ", "nessun testo": "aucun texte", "non riesco a leggere il Quip": "impossible de lire Quip", "non riesco a rileggere il Quip": "impossible de relire Quip", "non riesco a scaricare la libreria bwip-js": "impossible de télécharger la bibliothèque bwip-js", "non trovo la colonna status in ": "colonne status introuvable dans ", "non trovo la scheda ": "feuille introuvable ", "parte alla prossima apertura della pagina": "démarre à la prochaine ouverture de la page", "per scrivere serve il token di Quip": "pour écrire il faut le token Quip", "rete/CORS: controlla di essere loggato": "réseau/CORS : vérifie que tu es connecté", "scansione articolo": "scan article", "scansione bin": "scan bin", "scansione cart": "scan cart", "scelta articolo": "sélection article", "selezione posizione": "sélection position", "token Quip non valido": "token Quip invalide", "Pulizia SR": "Nettoyage SR", "QUANTI PIANI HA IL MAGAZZINO?": "COMBIEN D'ÉTAGES A L'ENTREPÔT ?", "La Palletland è sempre inclusa. Potrai riordinare le priorità in Impostazioni.": "La Palletland est toujours incluse. Tu pourras réordonner les priorités dans les Paramètres.", "Potrai riordinare le priorità in Impostazioni.": "Tu pourras réordonner les priorités dans les Paramètres.", "➕ Aggiungi magazzino…": "➕ Ajouter un entrepôt…", "Codice FC (es. ABC1)": "Code FC (ex. ABC1)", "Sorgente dati (questo magazzino)": "Source des données (cet entrepôt)", "Usa": "Utiliser", "Sorgente:": "Source :", "SharePoint: link del file Excel": "SharePoint : lien du fichier Excel", "Link del file SharePoint (Excel)": "Lien du fichier SharePoint (Excel)", "Legge e scrive il file Excel su SharePoint.": "Lit et écrit le fichier Excel sur SharePoint.", "Manca il link del file Excel: incollalo in Impostazioni > Avanzate o nel pannello SharePoint.": "Il manque le lien du fichier Excel : colle-le dans Paramètres > Avancé ou dans le panneau SharePoint.", "Legge e scrive il documento Quip.": "Lit et écrit le document Quip.", "Scrive BIN (se cambia), mod e status nel file Excel con il tuo login del browser (devi avere il permesso di modifica). Cambia solo quelle celle: colori e formule restano. Non funziona se il file e' aperto in Excel sul PC di qualcuno (nel browser va bene).": "Écrit BIN (s'il change), mod et status dans le fichier Excel avec ton login du navigateur (il faut le droit de modification). Seules ces cellules changent : couleurs et formules restent. Ne fonctionne pas si le fichier est ouvert dans Excel sur le PC de quelqu'un (dans le navigateur, ça va).", "Legge direttamente il file Excel da SharePoint (serve essere loggati nel browser). La scrittura resta spenta finche' non la attivi qui sotto.": "Lit directement le fichier Excel depuis SharePoint (il faut être connecté dans le navigateur). L'écriture reste désactivée jusqu'à ce que tu l'actives ci-dessous.", "Test scrittura SharePoint: scrive \"SRA test\" in una cella VUOTA, rilegge il file per vedere se c'e' davvero, poi la svuota. Funziona anche con la scrittura spenta.": "Test d'écriture SharePoint : écrit « SRA test » dans une cellule VIDE, relit le fichier pour vérifier qu'il y est vraiment, puis la vide. Fonctionne même avec l'écriture désactivée.", "Foglio": "Feuille", "cella": "cellule", "es. EARLY": "ex. EARLY", "es. Z1": "ex. Z1", "Prova scrittura": "Tester l'écriture", "Lascia il testo nella cella (per vederlo in Excel)": "Laisser le texte dans la cellule (pour le voir dans Excel)", "Manca il link del file SharePoint (Excel).": "Il manque le lien du fichier SharePoint (Excel).", "Scrivi una cella valida, per esempio Z1.": "Écris une cellule valide, par exemple Z1.", "Il link non punta a un file Excel (.xlsx).": "Le lien ne pointe pas vers un fichier Excel (.xlsx).", "Scarico il file...": "Téléchargement du fichier...", "Lettura del file riuscita": "Lecture du fichier réussie", "fogli:": "feuilles :", "Foglio non trovato nel file:": "Feuille introuvable dans le fichier :", "La cella non e' vuota, scegline una vuota:": "La cellule n'est pas vide, choisis-en une vide :", "Scrivo \"SRA test\" nella cella (vuota), controllo che ci sia e poi la svuoto. Procedo?": "J'écris « SRA test » dans la cellule (vide), je vérifie qu'il y est, puis je la vide. Je continue ?", "Test annullato.": "Test annulé.", "Chiedo a SharePoint il permesso di scrivere...": "Je demande à SharePoint l'autorisation d'écrire...", "SharePoint accetta richieste di modifica dal tuo login": "SharePoint accepte les demandes de modification de ton login", "Scrivo la cella di prova...": "J'écris la cellule de test...", "Non scritto:": "Non écrit :", "motivo sconosciuto": "raison inconnue", "File salvato su SharePoint": "Fichier enregistré sur SharePoint", "Rileggo il file per controllare...": "Je relis le fichier pour vérifier...", "Riletto: nella cella c'e' un valore diverso:": "Relu : la cellule contient une autre valeur :", "Verificato: nel file su SharePoint la cella contiene il testo di prova": "Vérifié : dans le fichier sur SharePoint, la cellule contient le texte de test", "TEST RIUSCITO. Ho lasciato il testo nella cella: aprila in Excel per vederlo, poi cancellalo.": "TEST RÉUSSI. J'ai laissé le texte dans la cellule : ouvre-la dans Excel pour le voir, puis efface-le.", "Svuoto la cella di prova...": "Je vide la cellule de test...", "Scrittura OK, ma non riesco a svuotare la cella: cancellala a mano.": "Écriture OK, mais je n'arrive pas à vider la cellule : efface-la à la main.", "Cella svuotata. TEST RIUSCITO: lo script scrive su SharePoint.": "Cellule vidée. TEST RÉUSSI : le script écrit sur SharePoint.", "Errore:": "Erreur :", "Aggiorno dal Quip (pulsante aggiorna)": "Mise à jour depuis Quip (bouton actualiser)", "Aggiorno dal Quip (barra spaziatrice)": "Mise à jour depuis Quip (barre d'espace)", "Scrittura attivata dalla finestra guidata.": "Écriture activée depuis l'assistant.", "SharePoint: {0}, riscarico e riprovo": "SharePoint : {0}, je retélécharge et je réessaie", "Test SharePoint riuscito ({0})": "Test SharePoint réussi ({0})", "Test SharePoint: {0}": "Test SharePoint : {0}", "Passo al foglio {0}": "Je passe à la feuille {0}", "Import: non trovo la scheda {0}": "Import : feuille {0} introuvable", "Import: {0}": "Import : {0}", "Import {0}: {1} nuove, {2} aggiornate, {3} tolte": "Import {0} : {1} nouvelles, {2} mises à jour, {3} retirées", " · {0} gia' lavorate (non riprese)": " · {0} déjà traitées (non reprises)", "Test riga {0}: {1}": "Test ligne {0} : {1}", "Test colore: {0}": "Test couleur : {0}", "errore": "erreur", "bianca": "blanche", "Scrittura spenta: scegli Simulazione o Attiva nel menu qui accanto.": "Écriture désactivée : choisis Simulation ou Actif dans le menu à côté.", "Scrittura gia' in corso, aspetta un momento.": "Écriture déjà en cours, attends un instant.", "Niente da scrivere": "Rien à écrire", "Non scrivo {0}: {1}": "Je n'écris pas {0} : {1}", "riga non trovata nel Quip": "ligne introuvable dans Quip", "nel Quip ha gia' status \"{0}\"": "elle a déjà le status « {0} » dans Quip", "il BIN nel Quip e' stato cambiato da qualcuno": "quelqu'un a changé le BIN dans Quip", "manca l'id della cella {0}": "l'id de la cellule {0} manque", "[simulazione]": "[simulation]", "Scrivo {0} ({1}) cella {2} = {3}": "J'écris {0} ({1}) cellule {2} = {3}", "Risposta Quip ({0}): {1}": "Réponse Quip ({0}) : {1}", "Login: riga non trovata nel Quip, salto": "Login : ligne introuvable dans Quip, je passe", "Login: nel Quip c'e' gia' \"{0}\", non lo cambio": "Login : Quip contient déjà « {0} », je ne le change pas", "Login: manca la colonna login nel Quip": "Login : la colonne login manque dans Quip", "Scrivo login {0} ({1})": "J'écris le login {0} ({1})", "Salvo {0} celle nel file SharePoint...": "J'enregistre {0} cellules dans le fichier SharePoint...", "Non scrivo {0} ({1}): {2}": "Je n'écris pas {0} ({1}) : {2}", "File SharePoint salvato ({0} celle)": "Fichier SharePoint enregistré ({0} cellules)", "Controllo che la cella sia cambiata...": "Je vérifie que la cellule a changé...", "Login scritto e verificato: {0}": "Login écrit et vérifié : {0}", "Riletto dal Quip: {0} = \"{1}\" invece di \"{2}\"": "Relu dans Quip : {0} = « {1} » au lieu de « {2} »", "(riga non trovata)": "(ligne introuvable)", "Il testo non e' al centro: la prossima volta provo un altro modo ({0}/{1})": "Le texte n'est pas centré : la prochaine fois j'essaie une autre façon ({0}/{1})", "Non riesco a mettere il testo al centro: scrivo normale": "Je n'arrive pas à centrer le texte : j'écris normalement", "Scritto e verificato: {0}": "Écrit et vérifié : {0}", "La cella non e' cambiata col formato {0}: provo {1}": "La cellule n'a pas changé avec le format {0} : j'essaie {1}", "ERRORE: SharePoint ha salvato ma {0} celle risultano diverse. Mandami il log qui sopra.": "ERREUR : SharePoint a enregistré mais {0} cellules sont différentes. Envoie-moi le journal ci-dessus.", "ERRORE: Quip risponde ok ma {0} celle non cambiano (formato {1}). Mandami il log qui sopra.": "ERREUR : Quip répond ok mais {0} cellules ne changent pas (format {1}). Envoie-moi le journal ci-dessus.", "ERRORE: {0}": "ERREUR : {0}", "Scheda impostata: {0}": "Feuille choisie : {0}", "Righe gia' lavorate dimenticate: tornano importabili.": "Lignes déjà traitées oubliées : elles redeviennent importables.", "Scrittura sul Quip attivata.": "Écriture sur Quip activée.", "Scrittura sul Quip spenta.": "Écriture sur Quip désactivée.", "il file e' stato cambiato da qualcuno nel frattempo": "quelqu'un a modifié le fichier entre-temps", "il file e' bloccato (probabilmente e' aperto in Excel sul PC di qualcuno, non nel browser)": "le fichier est verrouillé (probablement ouvert dans Excel sur le PC de quelqu'un, pas dans le navigateur)", "SharePoint non ti permette di modificare il file (403)": "SharePoint ne te permet pas de modifier le fichier (403)", "SharePoint ha risposto {0}: {1}": "SharePoint a répondu {0} : {1}", " (non hai il permesso di modificare il file?)": " (tu n'as pas le droit de modifier le fichier ?)", "riga {0} del file in un formato che non so modificare": "la ligne {0} du fichier est dans un format que je ne sais pas modifier", "la cella {0} contiene una formula: non la tocco": "la cellule {0} contient une formule : je n'y touche pas", "cella senza indirizzo": "cellule sans adresse", "foglio {0} non trovato": "feuille {0} introuvable", "la riga si e' spostata nel file (rileggo e riprovo)": "la ligne s'est déplacée dans le fichier (je relis et je réessaie)", "link SharePoint non valido": "lien SharePoint invalide", "il file continua a cambiare, riprovo piu' tardi": "le fichier change sans arrêt, je réessaierai plus tard", "il file non sembra un xlsx": "le fichier ne semble pas être un xlsx", "XML del file Excel non leggibile": "XML du fichier Excel illisible", "non riesco a rileggere il file SharePoint ({0})": "impossible de relire le fichier SharePoint ({0})", "Non trovo la riga dei titoli (CPT, chute, FNSku...) in questa scheda.": "Impossible de trouver la ligne des titres (CPT, chute, FNSku...) dans cette feuille.", "Collegato a: {0}.": "Connecté à : {0}.", "documento Quip": "document Quip", "Incolla il link del file SharePoint (Excel) qui sopra.": "Colle le lien du fichier SharePoint (Excel) ci-dessus.", "Leggo SharePoint...": "Lecture de SharePoint...", "Non riesco a leggere il file SharePoint ({0}). Controlla il link e di essere loggato a SharePoint in questo browser.": "Impossible de lire le fichier SharePoint ({0}). Vérifie le lien et que tu es connecté à SharePoint dans ce navigateur.", "nessun foglio": "aucune feuille", "Letto, ma il file non ha fogli.": "Lu, mais le fichier n'a aucune feuille.", "Letto da SharePoint · scheda {0}": "Lu depuis SharePoint · feuille {0}", "Letto da SharePoint, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Lu depuis SharePoint, mais la feuille {0} est introuvable. Choisis-en une dans la liste.", "Incolla il link del documento Quip (quip-amazon.com/<codice>/...).": "Colle le lien du document Quip (quip-amazon.com/<code>/...).", "Leggo il Quip...": "Lecture de Quip...", "serve il token": "token nécessaire", "risposta non valida": "réponse invalide", "Quip ha rifiutato il token. Incollane uno nuovo qui sotto.": "Quip a refusé le token. Colles-en un nouveau ci-dessous.", "Quip chiede il token. Incollalo qui sotto (una volta sola).": "Quip demande le token. Colle-le ci-dessous (une seule fois).", "Non riesco a leggere il Quip (vedi i tentativi sotto). Scarica la risposta e mandamela.": "Impossible de lire Quip (voir les tentatives ci-dessous). Télécharge la réponse et envoie-la-moi.", "nessuna tabella nel documento": "aucun tableau dans le document", "Letto, ma non trovo nessuna tabella nel documento. Scarica la risposta e mandamela.": "Lu, mais je ne trouve aucun tableau dans le document. Télécharge la réponse et envoie-la-moi.", "Letto con il token · scheda {0}": "Lu avec le token · feuille {0}", "Letto con il tuo login · scheda {0}": "Lu avec ton login · feuille {0}", "Letto con il token, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Lu avec le token, mais la feuille {0} est introuvable. Choisis-en une dans la liste.", "Letto con il tuo login, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Lu avec ton login, mais la feuille {0} est introuvable. Choisis-en une dans la liste.", "Sorgente: SharePoint. Incolla il link del file Excel e premi Leggi.": "Source : SharePoint. Colle le lien du fichier Excel et appuie sur Lire.", "Sorgente: Quip.": "Source : Quip.", "Token cancellato.": "Token supprimé.", "Incolla il link del file SharePoint (Excel) e premi Leggi.": "Colle le lien du fichier SharePoint (Excel) et appuie sur Lire.", "Nome scheda": "Nom de la feuille", "Il nome della scheda del turno nel Quip o SharePoint. Vuoto = EARLY / LATE / NIGHT in base all'orario.": "Le nom de la feuille de l'équipe dans Quip ou SharePoint. Vide = EARLY / LATE / NIGHT selon l'heure.", " (al posto di un Customer Shipment)": " (à la place d'un Customer Shipment)", "il bin non ha la forma P-numero-codice: RoboScout non viene interrogato": "le bin n'a pas la forme P-numéro-code : RoboScout n'est pas interrogé", "RoboScout non conosce questo bin": "RoboScout ne connaît pas ce bin", "RoboScout non da' il piano di questo bin": "RoboScout ne donne pas l'étage de ce bin", "piano di RoboScout non riconosciuto: \"{0}\"": "étage RoboScout non reconnu : « {0} »", "RoboScout ha risposto con errore {0}": "RoboScout a répondu avec l'erreur {0}", "(fai login su RoboScout in un'altra scheda)": "(connecte-toi à RoboScout dans un autre onglet)", "risposta di RoboScout non leggibile (forse serve il login)": "réponse de RoboScout illisible (connexion peut-être nécessaire)", "RoboScout non raggiungibile (rete)": "RoboScout injoignable (réseau)", "RoboScout non risponde (timeout)": "RoboScout ne répond pas (timeout)", "Piano non trovato per {0}: {1}": "Étage introuvable pour {0} : {1}", "Piano non trovato: {0}. Riprovo da solo ogni pochi secondi.": "Étage introuvable : {0}. Je réessaie tout seul toutes les quelques secondes.", "Pezzo {0}/{1} ({2}): POPS offre {3} → {4}": "Pièce {0}/{1} ({2}) : POPS propose {3} → {4}", "Pezzo {0}/{1} ({2}): POPS impone il bin {3}": "Pièce {0}/{1} ({2}) : POPS impose le bin {3}", "Usa al massimo 2 piani": "Utiliser au maximum 2 étages", "Con Ottimizza bin sceglie i 2 piani che bastano per tutte le righe, seguendo l'ordine sopra; poi ricerca bin e send runner restano su quei piani. Solo per questo magazzino.": "Avec Optimiser bin il choisit les 2 étages qui suffisent pour toutes les lignes, selon l'ordre ci-dessus ; ensuite la recherche de bin et le send runner restent sur ces étages. Seulement pour cet entrepôt.", "Leggo l'inventario {0}/{1}": "Lecture de l'inventaire {0}/{1}", "Piani scelti: {0}": "Étages choisis : {0}", "(non bastano 2 piani per tutte le righe)": "(2 étages ne suffisent pas pour toutes les lignes)", "Ottimizza bin: {0} su {1} (piani {2})": "Optimiser bin : {0} vers {1} (étages {2})", "Piani {0}: {1} righe spostate": "Étages {0} : {1} lignes déplacées", "POPS ha risposto {0} su {1}": "POPS a répondu {0} sur {1}", "(sessione scaduta? riapri POPS)": "(session expirée ? rouvre POPS)", "Passo imprevisto ({0}):": "Étape inattendue ({0}) :", "Inventario FC Research: ": "Inventaire FC Research : ", "Inventario: ": "Inventaire : ", "Inventario: {0} per {1}": "Inventaire : {0} pour {1}", "[solo {0}/{1} in inventario]": "[seulement {0}/{1} en inventaire]", "Ottimizza bin: {0} su {1}": "Optimiser bin : {0} vers {1}", " (piano migliore)": " (meilleur étage)", " (su {0} controllate)": " (sur {0} contrôlées)", "{0} / {1} articoli da controllare": "{0} / {1} articles à vérifier", "titolo ambiguo: nessun codice combacia con {0}": "titre ambigu : aucun code ne correspond à {0}", "articolo non piu' in lista": "article plus dans la liste", "(vuoto)": "(vide)", "Bin di default: {0} non disponibile, uso {1}": "Bin par défaut : {0} non disponible, j'utilise {1}", "ATTENZIONE: {0} non disponibile, send runner fatto da {1} | {2} - chiama {1}": "ATTENTION : {0} non disponible, send runner fait depuis {1} | {2} - appelle {1}", "PULIZIA OK": "NETTOYAGE OK", "Connessione persa: riprovo tra {0} s": "Connexion perdue : nouvel essai dans {0} s", "Connessione: {0} - riprovo tra {1} s": "Connexion : {0} - nouvel essai dans {1} s", "{0} send runner visibili in POPS": "{0} send runners visibles dans POPS", "{0} righe | {1} da fare | {2} selezionate | {3} fatte | {4} visibili in POPS": "{0} lignes | {1} à faire | {2} sélectionnées | {3} faites | {4} visibles dans POPS", "{0} ignorate (non in un bin)": "{0} ignorées (pas dans un bin)", "Incolla: riconosciute colonne ": "Coller : colonnes reconnues ", "{0} gia' presenti (saltate)": "{0} déjà présentes (ignorées)", "Incolla: +{0}": "Coller : +{0}", "{0} gia' presenti": "{0} déjà présentes", "Copia da \"{0}\" fino a status: clicca la riga da cui iniziare (quella riga compresa)": "Copier de « {0} » jusqu'à status : clique sur la ligne de départ (cette ligne comprise)", "Scegli cosa copiare": "Choisis quoi copier", "Copia bin, mod, login e status: poi clicca la riga da cui partire": "Copier bin, mod, login et status : puis clique sur la ligne de départ", "Copia da una colonna: scegli prima la colonna di partenza": "Copier depuis une colonne : choisis d'abord la colonne de départ", "Copia {0}: clicca la riga da cui iniziare (quella riga compresa)": "Copier {0} : clique sur la ligne de départ (cette ligne comprise)", "Ricerca in corso...": "Recherche en cours...", "Faccia {0} · bin {1} · lettera {2}": "Face {0} · bin {1} · lettre {2}", "COPIATO!": "COPIÉ !", "Da fare: {0}": "À faire : {0}", "non considerate: {0}": "non prises en compte : {0}", "Saltata: ": "Ignorée : ", "Mostro le prime 15 righe da fare su {0}.": "J'affiche les 15 premières lignes à faire sur {0}.", "Si importa dalla riga {0} in poi (le righe sopra restano visibili, scorri in su).": "Import à partir de la ligne {0} (les lignes au-dessus restent visibles, fais défiler vers le haut).", "Nessuna riga da importare in questa scheda.": "Aucune ligne à importer dans cette feuille.", "Il token non funziona più": "Le token ne fonctionne plus", "Per scrivere sul Quip serve il token": "Pour écrire sur Quip il faut le token", "Il token è scaduto o non è valido. Creane uno nuovo, incollalo qui e premi Prosegui.": "Le token a expiré ou n'est pas valide. Crée-en un nouveau, colle-le ici et appuie sur Continuer.", "Crea il token, incollalo qui e premi Prosegui: la scrittura sul Quip si accende da sola.": "Crée le token, colle-le ici et appuie sur Continuer : l'écriture sur Quip s'active toute seule.", "Si fa una sola volta. Lo script sceglie da solo la scheda (EARLY, LATE o NIGHT) in base all'orario.": "Ça se fait une seule fois. Le script choisit tout seul la feuille (EARLY, LATE ou NIGHT) selon l'heure.", "foglio {0} non trovato nel file": "feuille {0} introuvable dans le fichier", "foglio {0}: percorso non trovato": "feuille {0} : chemin introuvable", "XML del foglio {0} mancante": "XML de la feuille {0} manquant", "{0} ({1} righe)": "{0} ({1} lignes)", "(non letta)": "(non lue)", "Ferma registrazione": "Arrêter l'enregistrement", "Sta registrando": "Enregistrement en cours", "Ferma": "Arrêté", "risposte di POPS salvate: {0}": "réponses POPS enregistrées : {0}", "(tiene le ultime {0})": "(garde les {0} dernières)", "Registrazione POPS accesa": "Enregistrement POPS activé", "Registrazione POPS fermata": "Enregistrement POPS arrêté", "lavora normalmente, poi Ferma e Scarica": "travaille normalement, puis Arrête et Télécharge", "{0} risposte salvate: premi Scarica registrazione": "{0} réponses enregistrées : appuie sur Télécharger l'enregistrement", "Quip ha risposto {0}: {1}": "Quip a répondu {0} : {1}", "Scrivo \"m\" nella colonna status del foglio {0}, righe {1}-{2} (devono essere vuote). Procedo?": "J'écris « m » dans la colonne status de la feuille {0}, lignes {1}-{2} (elles doivent être vides). Je continue ?", " - controlla di essere loggato a SharePoint e il link del file": " - vérifie que tu es connecté à SharePoint et le lien du fichier", "Quip: nessuna lettura riuscita da più di {0} minuti": "Quip : aucune lecture réussie depuis plus de {0} minutes", "Clicca per scrivere la descrizione": "Clique pour écrire la description", "Login di chi preleva questi bin (turno {0}).\nLo scrivo nella colonna login del Quip.": "Login de qui prélève ces bins (équipe {0}).\nJe l'écris dans la colonne login de Quip.", "Login non valido: scrivi solo lettere e numeri (es. pregnm).": "Login non valide : écris seulement des lettres et des chiffres (ex. pregnm).", "Aztec: bin di default su {0} righe": "Aztec : bin par défaut sur {0} lignes", "{0} bin sostituiti richiamati": "{0} bins remplacés rappelés", "Aztec: login {0} su {1} righe": "Aztec : login {0} sur {1} lignes", "Aztec {0}: {1} bin selezionati": "Aztec {0} : {1} bins sélectionnés", "({0} tolti)": "({0} retirés)", "clicca un bin evidenziato per toglierlo o rimetterlo": "clique sur un bin surligné pour le retirer ou le remettre", "Tolto: clicca per rimetterlo": "Retiré : clique pour le remettre", "Nel codice Aztec: clicca per toglierlo": "Dans le code Aztec : clique pour le retirer", "Bin di default su {0} righe": "Bin par défaut sur {0} lignes", "Avevi chiamato {0} ma POPS non lo offriva: usato {1}. Chiama questo bin (puoi rifare l'Aztec).": "Tu avais appelé {0} mais POPS ne le proposait pas : utilisé {1}. Appelle ce bin (tu peux refaire l'Aztec).", "Bin trovati in inventario per coprire la quantita' (provvisori finche' non fai il send runner)": "Bins trouvés en inventaire pour couvrir la quantité (provisoires jusqu'au send runner)", "Bin trovato in inventario ({0}), provvisorio finche' non fai il send runner": "Bin trouvé en inventaire ({0}), provisoire jusqu'au send runner", "piano trovato da RoboScout": "étage trouvé par RoboScout", "piano?": "étage ?", "Aggiorno da SharePoint...": "Mise à jour depuis SharePoint...", "Cancello le {0} righe fatte?": "Je supprime les {0} lignes faites ?", "Modalita' giorno": "Mode jour", " e Auto": " et Auto", " (Auto resta spento)": " (Auto reste éteint)", "Bin + mod + login + status": "Bin + mod + login + status", "annullata": "annulée", "move normale": "move normal", "senza FNSku": "sans FNSku", "gia' con status": "déjà avec status", "gia' lavorata": "déjà traitée", "separatore": "séparateur", "rete": "réseau", "Titolo": "Titre", "Scegli magazzino": "Choisir l'entrepôt"}, "es": {"{0} righe in FC Research scartate: {1}": "{0} filas de FC Research descartadas: {1}", "FNSku da provare su FC Research": "FNSku para probar en FC Research", "Scrive nel log lo stato della ricerca bin e cosa risponde FC Research (fai una foto del log)": "Escribe en el registro el estado de la búsqueda de bin y lo que responde FC Research (haz una foto del registro)", "Diagnosi ricerca bin": "Diagnóstico búsqueda de bin", "Inventario: errore nella ricerca bin ({0})": "Inventario: error en la búsqueda de bin ({0})", "Inventario: cerco il bin di {0} su FC Research": "Inventario: busco el bin de {0} en FC Research", "operazione in corso: ": "operación en curso: ", "ricerca precedente ancora in corso": "búsqueda anterior aún en curso", "Inventario: ricerca bin in attesa ({0})": "Inventario: búsqueda de bin en espera ({0})", "Ricerca dei bin su FC Research gia' in corso, aspetta": "Búsqueda de bins en FC Research ya en curso, espera", "Bin trovato per {0} righe su {1}": "Bin encontrado para {0} de {1} filas", "{0} righe senza bin: le cerco su FC Research": "{0} filas sin bin: las busco en FC Research", "Inventario FC Research: ricerca bloccata da 3 minuti, riparto": "Inventario FC Research: búsqueda bloqueada desde hace 3 minutos, reinicio", "Da Quip": "Desde Quip", "Clear": "Borrar", "Copia": "Copiar", "Impostazioni": "Ajustes", "Bin Lookup": "Buscar bin", "Ottimizza bin": "Optimizar bin", "Crea Aztec": "Crear Aztec", "Scrivi ora": "Escribir ahora", "Ripristina": "Restablecer", "Cambia magazzino": "Cambiar almacén", "Salva tote": "Guardar totes", "Conferma e inizia": "Confirmar y empezar", "Aggiorna lista": "Actualizar lista", "Avanzate": "Avanzado", "Prosegui": "Continuar", "Annulla": "Cancelar", "Chiudi": "Cerrar", "Chiudi e finisci": "Cerrar y terminar", "Svuota": "Vaciar", "Leggi": "Leer", "Prova": "Probar", "Cambia": "Cambiar", "Inserisci / Cambia": "Introducir / Cambiar", "Nessuno": "Ninguno", "Pronto": "Listo", "Prova colore": "Prueba de color", "Avvia test": "Iniciar prueba", "Svuota righe di prova": "Vaciar filas de prueba", "Seleziona tutti": "Seleccionar todo", "Fai tutti": "Hacer todos", "Fai selezionati": "Hacer seleccionados", "Solo righe da fare": "Solo filas por hacer", "Vai alla prima da fare": "Ir a la primera por hacer", "Copia righe": "Copiar filas", "Copia lista bin": "Copiar lista de bin", "Copia e incolla": "Copiar y pegar", "Da una colonna…": "Desde una columna…", "Importa righe da fare": "Importar filas por hacer", "Dimentica le righe gia’ fatte": "Olvidar filas ya hechas", "Scarica nuova versione": "Descargar nueva versión", "Versione dello script": "Versión del script", "Vista:": "Vista:", "Suoni": "Sonidos", "Suoni attivi": "Sonidos activados", "Suoni per evento": "Sonidos por evento", "Spenta": "Apagado", "Note": "Notas", "Faccia ": "Cara ", "Welcome to SRA": "Bienvenido a SRA", "Prima di iniziare ho bisogno di un paio di informazioni sul tuo magazzino. Le chiedo una volta sola: dopo riparte già pronto. Potrai cambiarle da Impostazioni.": "Antes de empezar necesito un par de datos sobre tu almacén. Lo pregunto solo una vez: después arranca listo. Podrás cambiarlos en Ajustes.", "MAGAZZINO": "ALMACÉN", "Magazzino": "Almacén", "LINGUA": "IDIOMA", "Lingua": "Idioma", "— Scegli il tuo magazzino —": "— Elige tu almacén —", "TOTE DEL MOVE (per turno)": "TOTE DEL MOVE (por turno)", "Tote per il move": "Tote para el move", "Il codice del tote che scansioni per confermare il move. Se nel tuo FC sono diversi, correggili qui.": "El código del tote que escaneas para confirmar el move. Si en tu FC son distintos, corrígelos aquí.", "Mattino": "Mañana", "Pomeriggio": "Tarde", "Notte": "Noche", "Mostra la scheda \"Pulizia SR\"": "Mostrar la pestaña \"Limpieza SR\"", "Inventario auto": "Inventario auto", "Cerca il bin mancante su FC Research": "Buscar el bin que falta en FC Research", "Bin UNOWNED azzurro, CUSTOMER SHIPMENT viola, Not in inv. rosso": "Bin UNOWNED azul claro, CUSTOMER SHIPMENT morado, Not in inv. rojo", "Codici tote (cambiali se nel tuo FC sono diversi)": "Códigos de tote (cámbialos si en tu FC son distintos)", "Ordine dei piani: trascina (vale dal prossimo send runner)": "Orden de los pisos: arrastra (vale desde el próximo send runner)", "Controllo della lista in Auto: ogni quanti secondi": "Comprobación de la lista en Auto: cada cuántos segundos", "Volume": "Volumen", "Lista aggiornata": "Lista actualizada", "Nessun send runner in POPS": "Ningún send runner en POPS", "Niente da ottimizzare": "Nada que optimizar", "Niente da ottimizzare (Auto resta acceso)": "Nada que optimizar (Auto sigue activo)", "Nessuna riga da ottimizzare": "Ninguna fila que optimizar", "Metto in pausa Auto (finisco il send runner in corso)...": "Pausando Auto (termino el send runner en curso)...", "Riprendo Auto...": "Reanudando Auto...", "Fermato": "Detenido", "Aspetta che finisca l’operazione in corso": "Espera a que termine la operación en curso", "Auto non si e’ fermato in tempo, riprova": "Auto no se detuvo a tiempo, reinténtalo", "Aspetta: ottimizzazione in corso": "Espera: optimización en curso", "Auto": "Auto", "Tote salvati": "Totes guardados", "Usa il bin scritto nella riga (se POPS lo offre)": "Usar el bin escrito en la fila (si POPS lo ofrece)", "Togli questa riga": "Quitar esta fila", "Mostra / nascondi": "Mostrar / ocultar", "Torna alla pagina principale": "Volver a la página principal", "Impostazioni: cart e ordine dei piani": "Ajustes: cart y orden de los pisos", "Bin trovato in inventario con questo codice": "Bin encontrado en inventario con este código", "Piano, pod e nome di un bin": "Piso, pod y nombre de un bin", "Codice Aztec dei bin di un piano": "Código Aztec de los bin de un piso", "Sto cercando il bin in inventario (FC Research)...": "Buscando el bin en inventario (FC Research)...", "Scansiona o scrivi il bin...": "Escanea o escribe el bin...", "Inserisci un bin (es. P-6-M739C466)": "Introduce un bin (ej. P-6-M739C466)", "Sei sicuro di voler svuotare tutto?": "¿Seguro que quieres vaciarlo todo?", "Cancello la registrazione?": "¿Borrar la grabación?", "Vuoi cambiare magazzino?\nTornerai alla scelta iniziale (magazzino, piani e tote). Le righe restano salvate.": "¿Quieres cambiar de almacén?\nVolverás a la elección inicial (almacén, pisos y totes). Las filas quedan guardadas.", "righe": "filas", "azzurre": "azules", "complete": "completas", "nella lista POPS": "en la lista POPS", "righe azzurre": "filas azules", "send runner visibili in POPS": "send runner visibles en POPS", "CPT finito nascosto (tutto ok nel Quip)": "CPT terminado oculto (todo ok en Quip)", "CPT finiti nascosti (tutto ok nel Quip)": "CPT terminados ocultos (todo ok en Quip)", "Bin di default": "Bin por defecto", "Ora": "Hora", "Incolla qui le righe dal Quip (da CPT a mod, oppure da CPT a login). Le righe nuove vanno nella posizione in cui sono nel testo incollato.": "Pega aquí las filas desde Quip (de CPT a mod, o de CPT a login). Las filas nuevas van en la posición que tienen en el texto pegado.", "Copia ▾": "Copiar ▾", "Piani:": "Pisos:", "Pannello Quip": "Panel Quip", "Search…": "Buscar…", "(da orario)": "(por horario)", "(manuale)": "(manual)", "Auto: ON (clicca per fermare)": "Auto: ON (clic para parar)", "Auto: riprovo... (clicca per fermare)": "Auto: reintentando... (clic para parar)", "Mi fermo dopo questo...": "Me detengo después de este...", "Stop (dopo questo)": "Stop (después de este)", "Scarico...": "Descargando...", "Creo...": "Creando...", "1. Incolla il link del Quip FORCEPICKS": "1. Pega el enlace del Quip FORCEPICKS", "2. Crea il token": "2. Crea el token", "3. Incolla il token e premi Prosegui": "3. Pega el token y pulsa Continuar", "Aggiorna: rilegge il Quip e importa le righe nuove (se Da Quip acceso), poi aggiorna la lista di POPS. Funziona anche in Auto (come la barra spaziatrice).": "Actualizar: vuelve a leer Quip e importa las filas nuevas (si Desde Quip está activo), luego actualiza la lista de POPS. Funciona también en Auto (como la barra espaciadora).", "Aggiornamento non disponibile": "Actualización no disponible", "Aggiornamento non riuscito": "Actualización fallida", "Aggiorno dal Quip...": "Actualizando desde Quip...", "Aspetta che finisca l'operazione in corso": "Espera a que termine la operación en curso", "Attiva (scrive sul Quip)": "Activo (escribe en Quip)", "Auto (da orario)": "Auto (por horario)", "Auto attivo: in attesa di nuovi send runner": "Auto activo: esperando nuevos send runner", "Auto non si e' fermato in tempo, riprova": "Auto no se detuvo a tiempo, reinténtalo", "Auto spento": "Auto apagado", "Avvia registrazione": "Iniciar grabación", "Aztec non creato": "Aztec no creado", "Bin nel codice": "Bin en el código", "COPIA": "COPIAR", "Cambia Quip / token": "Cambiar Quip / token", "Cancella token salvato": "Borrar token guardado", "Carico la lista...": "Cargando la lista...", "Cerco gli articoli senza descrizione...": "Buscando los artículos sin descripción...", "Cerco i send runner...": "Buscando los send runner...", "Clicca di nuovo per tornare a Da Quip": "Haz clic de nuevo para volver a Desde Quip", "Collega il Quip": "Conectar Quip", "Colonne riconosciute: ": "Columnas reconocidas: ", "Colori nelle copie (bin verde o arancione, m su arancione)": "Colores en las copias (bin verde o naranja, m sobre naranja)", "Con Aztec scrivi il login nel Quip (lo chiede la prima volta nel turno)": "Con Aztec escribes el login en Quip (lo pide la primera vez en el turno)", "Connessione persa: riprovo tra ": "Conexión perdida: reintento en ", "Copia del foglio": "Copia de la hoja", "Copiato": "Copiado", "Crea il token": "Crear el token", "Da fare: ": "Por hacer: ", "Di default sceglie da sola in base all'orario; qui la forzi a mano.": "Por defecto elige sola según el horario; aquí la fuerzas a mano.", "Dimentica le righe gia' lavorate": "Olvidar filas ya procesadas", "Dopo Clear lo script non riprende le righe del Quip che ha gia' lavorato: questo pulsante le rende di nuovo importabili": "Tras Clear el script no retoma las filas de Quip ya procesadas: este botón las vuelve a hacer importables", "Drive non raggiungibile": "Drive inaccesible", "Drive troppo lento": "Drive demasiado lento", "Errore durante la ricerca": "Error durante la búsqueda", "Errore: ": "Error: ", "Errore: motore fermo": "Error: motor detenido", "Hai gia' l'ultima versione": "Ya tienes la última versión", "Il pannello Quip ha foglio, importazione, Simulazione / Attiva, Scrivi ora e il registro.": "El panel Quip tiene la hoja, la importación, Simulación / Activo, Escribir ahora y el registro.", "Il token si crea da questa pagina di Quip (se non si apre, dimmelo):": "El token se crea desde esta página de Quip (dime si no se abre):", "Importa da solo ogni": "Importa automáticamente cada", "In corso...": "En curso...", "Incolla le righe dal Quip": "Pega las filas desde Quip", "Incolla qui il link del Quip (quip-amazon.com/...)": "Pega aquí el enlace Quip (quip-amazon.com/...)", "Incolla qui il token": "Pega aquí el token", "Legge le righe dal documento FORCEPICKS e (se attivato) ci scrive i risultati": "Lee las filas del documento FORCEPICKS y (si está activado) escribe los resultados en él", "Leggere non modifica il Quip. La scrittura resta spenta finche' non la attivi qui sotto.": "Leer no modifica Quip. La escritura queda apagada hasta que la actives abajo.", "Link del documento Quip": "Enlace del documento Quip", "Link del documento Quip (quip-amazon.com/...)": "Enlace del documento Quip (quip-amazon.com/...)", "Login per l'Aztec": "Login para el Aztec", "Menu a tendina sul pulsante Copia (scegli tra bin+mod+login+status, bin+mod, status, note)": "Menú desplegable en el botón Copiar (elige entre bin+mod+login+status, bin+mod, status, notas)", "Mi basta sapere l’orario di inizio.": "Me basta con la hora de inicio.", "Modalita' notte": "Modo noche", "Mostro le prime 15 righe da fare su ": "Mostrando las primeras 15 filas por hacer de ", "Non lavorata dallo script: ": "No procesada por el script: ", "Ottimizza bin...": "Optimizando bin...", "Premi il pulsante: si apre la pagina di Quip. Crea il token, copialo e incollalo qui sotto.": "Pulsa el botón: se abre la página de Quip. Crea el token, cópialo y pégalo abajo.", "Pulizia in corso...": "Limpiando...", "QUALE SARÀ IL CONTAINER DI DESTINAZIONE DEL SEND RUNNER?": "¿CUÁL ES EL CONTAINER DE DESTINO DEL SEND RUNNER?", "QUALI SONO GLI ORARI DEI TUOI TURNI?": "¿CUÁLES SON LOS HORARIOS DE TUS TURNOS?", "Questa scheda non viene letta: scegline il nome in alto e premi Leggi.": "Esta hoja no se lee: elige su nombre arriba y pulsa Leer.", "Quip: link del documento": "Quip: enlace del documento", "Registra POPS (per analizzare un problema)": "Grabar POPS (para analizar un problema)", "Registrazione POPS accesa: clicca per fermarla": "Grabación POPS activa: clic para detenerla", "Riaccendo Auto": "Reactivando Auto", "Riaccendo Da Quip": "Reactivando Desde Quip", "Riconfigura turni / container": "Reconfigurar turnos / containers", "SCEGLI IL TUO FC": "ELIGE TU FC", "SU QUANTI TURNI LAVORI?": "¿EN CUÁNTOS TURNOS TRABAJAS?", "Salta le righe gia' presenti quando incolli (no doppioni)": "Omite las filas ya presentes al pegar (sin duplicados)", "Salva e riprova": "Guardar y reintentar", "Salva quello che POPS risponde mentre SRA lavora. Si spegne se ricarichi la pagina: scarica prima il file.": "Guarda lo que POPS responde mientras SRA trabaja. Se apaga si recargas la página: descarga antes el archivo.", "Scarica dal Drive l'ultima versione caricata. Finche' non lo premi, resta quella che hai.": "Descarga del Drive la última versión subida. Hasta que lo pulses, mantienes la que tienes.", "Scarica registrazione": "Descargar grabación", "Scarica risposta grezza": "Descargar respuesta en bruto", "Scaricala da Impostazioni › Scarica nuova versione": "Descárgala desde Ajustes › Descargar nueva versión", "Scheda Quip (Da Quip)": "Hoja Quip (Desde Quip)", "Scheda:": "Hoja:", "Scrittura sul Quip:": "Escritura en Quip:", "Scrive BIN (se cambia), mod e status (m). Serve il token. Non tocca le righe che nel Quip hanno gia' uno status diverso da m, e non cambia un BIN modificato da altri.": "Escribe BIN (si cambia), mod y status (m). Necesita el token. No toca las filas que ya tienen un status distinto de m en Quip, y no cambia un BIN modificado por otros.", "Scrivi sul Quip (bin, mod, status e descrizioni mancanti). Spento = solo lettura": "Escribir en Quip (bin, mod, status y descripciones que faltan). Apagado = solo lectura", "Simulazione (non scrive)": "Simulación (no escribe)", "Sostituisce i bin messi da PS con un bin UNOWNED di piano migliore, quando disponibile (non tocca i send runner, le righe con login o con bin di default)": "Sustituye los bin puestos por PS con un bin UNOWNED de mejor piso, cuando está disponible (no toca los send runner, las filas con login o con bin por defecto)", "Spunta = usa il bin scritto nella riga (se POPS lo offre), altrimenti segue l'ordine dei piani": "Marcado = usa el bin escrito en la fila (si POPS lo ofrece), si no sigue el orden de los pisos", "Svuota le righe fatte": "Vaciar filas hechas", "Svuota tutta la tabella": "Vaciar toda la tabla", "Tabella svuotata": "Tabla vaciada", "Test colore status: scrive \"m\" in 8 modi su 8 righe vuote consecutive (dalla riga che scegli) e guarda quale diventa arancione e dopo quanto. Prima prova a mano: una m scritta su quelle righe deve colorarsi.": "Prueba de color del status: escribe «m» de 8 formas en 8 filas vacías consecutivas (desde la fila que elijas) y observa cuál se pone naranja y tras cuánto. Primero prueba a mano: una m escrita en esas filas debe colorearse.", "Token di Quip": "Token de Quip", "Turni e container del send runner": "Turnos y containers del send runner", "Tutti": "Todos", "Uno per ogni turno": "Uno por turno", "Uno solo per tutti": "Uno para todos", "dalla riga": "desde la fila", "descrizione dell'articolo": "descripción del artículo", "era acceso prima di ricaricare la pagina": "estaba activo antes de recargar la página", "il Drive non ha dato lo script (stato ": "el Drive no dio el script (estado ", "lista dei bin": "lista de bin", "riga": "fila", "search bin…": "buscar bin…", "serve il loader SmartRunnerAssistant_loader.js": "hace falta el loader SmartRunnerAssistant_loader.js", "— Scegli il tuo FC —": "— Elige tu FC —", "← Indietro": "← Atrás", "Avanti": "Siguiente", "Turno": "Turno", "Versione v": "Versión v", "Quip: ultima lettura ": "Quip: última lectura ", "⚠ Quip: lettura non riuscita alle ": "⚠ Quip: lectura fallida a las ", " - apri Impostazioni > Apri Quip": " - abre Ajustes > Abrir Quip", "⚠ È passato il turno: clicca \"Da Quip\" per passare a ": "⚠ Ha cambiado el turno: haz clic en «Desde Quip» para pasar a ", " (ora legge ancora ": " (aún lee ", "⚠ Quip: nessuna lettura riuscita dalle ": "⚠ Quip: ninguna lectura correcta desde ", " - controlla il token e la pagina": " - revisa el token y la página", " (questo turno)": " (este turno)", " (turno passato: lo richiede al prossimo Aztec)": " (turno pasado: lo pide en el próximo Aztec)", "Login: lo chiede al primo Aztec del turno": "Login: se pide en el primer Aztec del turno", "su": "en", " · lo scrivo nel Quip": " · lo escribo en Quip", " · Quip in simulazione": " · Quip en simulación", " · scrittura sul Quip spenta": " · escritura en Quip apagada", "Login non scritto (annullato)": "Login no escrito (cancelado)", "Nuova versione v": "Nueva versión v", " disponibile": " disponible", "\nAuto resta acceso e riparte da solo (Stop per fermarlo).": "\nAuto sigue activo y se reinicia solo (Stop para detenerlo).", "\nControlla in POPS prima di riprovare.": "\nRevisa en POPS antes de reintentar.", " ancora visibili in POPS": " aún visibles en POPS", " da scrivere nel Quip)": " por escribir en Quip)", " fatti finora": " hechos hasta ahora", " non disponibile, send runner fatto da ": " no disponible, send runner hecho desde ", " non disponibile, uso ": " no disponible, uso ", " non e' vuota (": " no está vacía (", " non esiste nel foglio ": " no existe en la hoja ", " non in inventario (nessun bin P-)": " no en inventario (ningún bin P-)", " non letto (": " no leído (", " per ": " para ", " per riscriverlo.": " para reescribirlo.", " pezzi insufficienti: riga marcata Not in inv.": " unidades insuficientes: fila marcada Not in inv.", " riga spostata": " fila movida", " righe": " filas", " righe aggiunte": " filas añadidas", " righe ricaricate": " filas recargadas", " righe spostate": " filas movidas", " send runner fatti. ": " send runner hechos. ", " send runner fatti. Auto resta acceso: aspetta nuove righe (Stop per fermarlo)": " send runner hechos. Auto sigue activo: esperando nuevas filas (Stop para detenerlo)", "): rifai l'Aztec sul bin ": "): rehaz el Aztec en el bin ", "): scegli righe vuote": "): elige filas vacías", ", non un bin": ", no un bin", "3 errori di fila: mi fermo (controlla POPS)": "3 errores seguidos: me detengo (revisa POPS)", "Apro l'articolo...": "Abriendo el artículo...", "Articolo non accettato (provati: ": "Artículo no aceptado (probados: ", "Articolo...": "Artículo...", "Cart ": "Cart ", "ERRORE pulizia ": "ERROR limpieza ", "ERRORE riga ": "ERROR fila ", "Errore di rete verso POPS": "Error de red hacia POPS", "FC Research: descrizione trovata per ": "FC Research: descripción encontrada para ", "Fatto": "Hecho", "In attesa del bin: ": "Esperando el bin: ", "Login rimosso per lo swap (era ": "Login quitado por el swap (era ", "Nessuna posizione disponibile per questo articolo": "Ninguna posición disponible para este artículo", "Nessuna riga caricata": "Ninguna fila cargada", "Non riesco a tornare alla lista: controlla POPS": "No puedo volver a la lista: revisa POPS", "Ottimizza bin: errore ": "Optimizar bin: error ", "POPS indica ": "POPS indica ", "POPS non risponde (timeout)": "POPS no responde (timeout)", "Premi Da Quip (o ALL SR / Auto) per iniziare": "Pulsa Desde Quip (o ALL SR / Auto) para empezar", "Pulizia: in attesa del bin: ": "Limpieza: esperando el bin: ", "Quip: lettura non riuscita": "Quip: lectura fallida", "Quip: nessuna lettura riuscita da piu' di ": "Quip: ninguna lectura correcta desde hace más de ", "RICONCILIATO: il move era passato (connessione persa sulla conferma)": "RECONCILIADO: el move había pasado (conexión perdida en la confirmación)", "Ricerca per codice: ": "Búsqueda por código: ", "Risposta di POPS non valida su ": "Respuesta de POPS no válida en ", "Roboscout: bin non trovato": "Roboscout: bin no encontrado", "Roboscout: risposta non valida": "Roboscout: respuesta no válida", "Scaricata la versione v": "Versión descargada v", "Tutte le righe sono complete": "Todas las filas están completas", "Vantage: risposta non valida": "Vantage: respuesta no válida", "avvio Send Runner": "inicio Send Runner", "erano accesi prima di ricaricare la pagina": "estaban activos antes de recargar la página", "errore di rete": "error de red", "la riga ": "la fila ", "libreria caricata ma non raggiungibile": "biblioteca cargada pero inaccesible", "nessun bin valido (POPS offre solo ": "ningún bin válido (POPS ofrece solo ", "nessun testo": "ningún texto", "non riesco a leggere il Quip": "no puedo leer Quip", "non riesco a rileggere il Quip": "no puedo volver a leer Quip", "non riesco a scaricare la libreria bwip-js": "no puedo descargar la biblioteca bwip-js", "non trovo la colonna status in ": "no encuentro la columna status en ", "non trovo la scheda ": "no encuentro la hoja ", "parte alla prossima apertura della pagina": "arranca la próxima vez que se abra la página", "per scrivere serve il token di Quip": "para escribir hace falta el token de Quip", "rete/CORS: controlla di essere loggato": "red/CORS: comprueba que has iniciado sesión", "scansione articolo": "escaneo artículo", "scansione bin": "escaneo bin", "scansione cart": "escaneo cart", "scelta articolo": "selección artículo", "selezione posizione": "selección posición", "token Quip non valido": "token de Quip no válido", "Pulizia SR": "Limpieza SR", "QUANTI PIANI HA IL MAGAZZINO?": "¿CUÁNTAS PLANTAS TIENE EL ALMACÉN?", "La Palletland è sempre inclusa. Potrai riordinare le priorità in Impostazioni.": "La Palletland siempre está incluida. Podrás reordenar las prioridades en Ajustes.", "Potrai riordinare le priorità in Impostazioni.": "Podrás reordenar las prioridades en Ajustes.", "➕ Aggiungi magazzino…": "➕ Añadir almacén…", "Codice FC (es. ABC1)": "Código FC (ej. ABC1)", "Sorgente dati (questo magazzino)": "Fuente de datos (este almacén)", "Usa": "Usar", "Sorgente:": "Fuente:", "SharePoint: link del file Excel": "SharePoint: enlace del archivo Excel", "Link del file SharePoint (Excel)": "Enlace del archivo SharePoint (Excel)", "Legge e scrive il file Excel su SharePoint.": "Lee y escribe el archivo Excel en SharePoint.", "Manca il link del file Excel: incollalo in Impostazioni > Avanzate o nel pannello SharePoint.": "Falta el enlace del archivo Excel: pégalo en Ajustes > Avanzado o en el panel SharePoint.", "Legge e scrive il documento Quip.": "Lee y escribe el documento Quip.", "Scrive BIN (se cambia), mod e status nel file Excel con il tuo login del browser (devi avere il permesso di modifica). Cambia solo quelle celle: colori e formule restano. Non funziona se il file e' aperto in Excel sul PC di qualcuno (nel browser va bene).": "Escribe BIN (si cambia), mod y status en el archivo Excel con tu login del navegador (necesitas permiso de edición). Solo cambian esas celdas: colores y fórmulas se mantienen. No funciona si el archivo está abierto en Excel en el PC de alguien (en el navegador sí).", "Legge direttamente il file Excel da SharePoint (serve essere loggati nel browser). La scrittura resta spenta finche' non la attivi qui sotto.": "Lee directamente el archivo Excel desde SharePoint (hay que estar conectado en el navegador). La escritura queda apagada hasta que la actives abajo.", "Test scrittura SharePoint: scrive \"SRA test\" in una cella VUOTA, rilegge il file per vedere se c'e' davvero, poi la svuota. Funziona anche con la scrittura spenta.": "Prueba de escritura SharePoint: escribe «SRA test» en una celda VACÍA, vuelve a leer el archivo para ver si está de verdad y luego la vacía. Funciona también con la escritura apagada.", "Foglio": "Hoja", "cella": "celda", "es. EARLY": "p. ej. EARLY", "es. Z1": "p. ej. Z1", "Prova scrittura": "Probar escritura", "Lascia il testo nella cella (per vederlo in Excel)": "Dejar el texto en la celda (para verlo en Excel)", "Manca il link del file SharePoint (Excel).": "Falta el enlace del archivo SharePoint (Excel).", "Scrivi una cella valida, per esempio Z1.": "Escribe una celda válida, por ejemplo Z1.", "Il link non punta a un file Excel (.xlsx).": "El enlace no apunta a un archivo Excel (.xlsx).", "Scarico il file...": "Descargando el archivo...", "Lettura del file riuscita": "Archivo leído correctamente", "fogli:": "hojas:", "Foglio non trovato nel file:": "Hoja no encontrada en el archivo:", "La cella non e' vuota, scegline una vuota:": "La celda no está vacía, elige una vacía:", "Scrivo \"SRA test\" nella cella (vuota), controllo che ci sia e poi la svuoto. Procedo?": "Escribo «SRA test» en la celda (vacía), compruebo que está y luego la vacío. ¿Sigo?", "Test annullato.": "Prueba cancelada.", "Chiedo a SharePoint il permesso di scrivere...": "Pido a SharePoint permiso para escribir...", "SharePoint accetta richieste di modifica dal tuo login": "SharePoint acepta solicitudes de modificación de tu login", "Scrivo la cella di prova...": "Escribo la celda de prueba...", "Non scritto:": "No escrito:", "motivo sconosciuto": "motivo desconocido", "File salvato su SharePoint": "Archivo guardado en SharePoint", "Rileggo il file per controllare...": "Vuelvo a leer el archivo para comprobar...", "Riletto: nella cella c'e' un valore diverso:": "Releído: la celda tiene otro valor:", "Verificato: nel file su SharePoint la cella contiene il testo di prova": "Verificado: en el archivo de SharePoint la celda contiene el texto de prueba", "TEST RIUSCITO. Ho lasciato il testo nella cella: aprila in Excel per vederlo, poi cancellalo.": "PRUEBA SUPERADA. He dejado el texto en la celda: ábrela en Excel para verlo y luego bórralo.", "Svuoto la cella di prova...": "Vacío la celda de prueba...", "Scrittura OK, ma non riesco a svuotare la cella: cancellala a mano.": "Escritura OK, pero no consigo vaciar la celda: bórrala a mano.", "Cella svuotata. TEST RIUSCITO: lo script scrive su SharePoint.": "Celda vaciada. PRUEBA SUPERADA: el script escribe en SharePoint.", "Errore:": "Error:", "Aggiorno dal Quip (pulsante aggiorna)": "Actualizando desde Quip (botón actualizar)", "Aggiorno dal Quip (barra spaziatrice)": "Actualizando desde Quip (barra espaciadora)", "Scrittura attivata dalla finestra guidata.": "Escritura activada desde el asistente.", "SharePoint: {0}, riscarico e riprovo": "SharePoint: {0}, vuelvo a descargar y reintento", "Test SharePoint riuscito ({0})": "Prueba de SharePoint superada ({0})", "Test SharePoint: {0}": "Prueba de SharePoint: {0}", "Passo al foglio {0}": "Paso a la hoja {0}", "Import: non trovo la scheda {0}": "Importación: no encuentro la hoja {0}", "Import: {0}": "Importación: {0}", "Import {0}: {1} nuove, {2} aggiornate, {3} tolte": "Importación {0}: {1} nuevas, {2} actualizadas, {3} quitadas", " · {0} gia' lavorate (non riprese)": " · {0} ya procesadas (no retomadas)", "Test riga {0}: {1}": "Prueba fila {0}: {1}", "Test colore: {0}": "Prueba de color: {0}", "errore": "error", "bianca": "blanca", "Scrittura spenta: scegli Simulazione o Attiva nel menu qui accanto.": "Escritura apagada: elige Simulación o Activo en el menú de al lado.", "Scrittura gia' in corso, aspetta un momento.": "Escritura ya en curso, espera un momento.", "Niente da scrivere": "Nada que escribir", "Non scrivo {0}: {1}": "No escribo {0}: {1}", "riga non trovata nel Quip": "fila no encontrada en Quip", "nel Quip ha gia' status \"{0}\"": "ya tiene status «{0}» en Quip", "il BIN nel Quip e' stato cambiato da qualcuno": "alguien cambió el BIN en Quip", "manca l'id della cella {0}": "falta el id de la celda {0}", "[simulazione]": "[simulación]", "Scrivo {0} ({1}) cella {2} = {3}": "Escribo {0} ({1}) celda {2} = {3}", "Risposta Quip ({0}): {1}": "Respuesta de Quip ({0}): {1}", "Login: riga non trovata nel Quip, salto": "Login: fila no encontrada en Quip, la salto", "Login: nel Quip c'e' gia' \"{0}\", non lo cambio": "Login: en Quip ya está «{0}», no lo cambio", "Login: manca la colonna login nel Quip": "Login: falta la columna login en Quip", "Scrivo login {0} ({1})": "Escribo el login {0} ({1})", "Salvo {0} celle nel file SharePoint...": "Guardo {0} celdas en el archivo SharePoint...", "Non scrivo {0} ({1}): {2}": "No escribo {0} ({1}): {2}", "File SharePoint salvato ({0} celle)": "Archivo SharePoint guardado ({0} celdas)", "Controllo che la cella sia cambiata...": "Compruebo que la celda ha cambiado...", "Login scritto e verificato: {0}": "Login escrito y verificado: {0}", "Riletto dal Quip: {0} = \"{1}\" invece di \"{2}\"": "Releído de Quip: {0} = «{1}» en lugar de «{2}»", "(riga non trovata)": "(fila no encontrada)", "Il testo non e' al centro: la prossima volta provo un altro modo ({0}/{1})": "El texto no está centrado: la próxima vez pruebo otra forma ({0}/{1})", "Non riesco a mettere il testo al centro: scrivo normale": "No consigo centrar el texto: escribo normal", "Scritto e verificato: {0}": "Escrito y verificado: {0}", "La cella non e' cambiata col formato {0}: provo {1}": "La celda no cambió con el formato {0}: pruebo {1}", "ERRORE: SharePoint ha salvato ma {0} celle risultano diverse. Mandami il log qui sopra.": "ERROR: SharePoint guardó pero {0} celdas son distintas. Envíame el registro de arriba.", "ERRORE: Quip risponde ok ma {0} celle non cambiano (formato {1}). Mandami il log qui sopra.": "ERROR: Quip responde ok pero {0} celdas no cambian (formato {1}). Envíame el registro de arriba.", "ERRORE: {0}": "ERROR: {0}", "Scheda impostata: {0}": "Hoja elegida: {0}", "Righe gia' lavorate dimenticate: tornano importabili.": "Filas ya procesadas olvidadas: vuelven a ser importables.", "Scrittura sul Quip attivata.": "Escritura en Quip activada.", "Scrittura sul Quip spenta.": "Escritura en Quip apagada.", "il file e' stato cambiato da qualcuno nel frattempo": "alguien cambió el archivo mientras tanto", "il file e' bloccato (probabilmente e' aperto in Excel sul PC di qualcuno, non nel browser)": "el archivo está bloqueado (probablemente abierto en Excel en el PC de alguien, no en el navegador)", "SharePoint non ti permette di modificare il file (403)": "SharePoint no te permite modificar el archivo (403)", "SharePoint ha risposto {0}: {1}": "SharePoint respondió {0}: {1}", " (non hai il permesso di modificare il file?)": " (¿no tienes permiso para modificar el archivo?)", "riga {0} del file in un formato che non so modificare": "la fila {0} del archivo está en un formato que no sé modificar", "la cella {0} contiene una formula: non la tocco": "la celda {0} contiene una fórmula: no la toco", "cella senza indirizzo": "celda sin dirección", "foglio {0} non trovato": "hoja {0} no encontrada", "la riga si e' spostata nel file (rileggo e riprovo)": "la fila se ha movido en el archivo (vuelvo a leer y reintento)", "link SharePoint non valido": "enlace de SharePoint no válido", "il file continua a cambiare, riprovo piu' tardi": "el archivo sigue cambiando, reintentaré más tarde", "il file non sembra un xlsx": "el archivo no parece un xlsx", "XML del file Excel non leggibile": "XML del archivo Excel ilegible", "non riesco a rileggere il file SharePoint ({0})": "no puedo volver a leer el archivo SharePoint ({0})", "Non trovo la riga dei titoli (CPT, chute, FNSku...) in questa scheda.": "No encuentro la fila de títulos (CPT, chute, FNSku...) en esta hoja.", "Collegato a: {0}.": "Conectado a: {0}.", "documento Quip": "documento Quip", "Incolla il link del file SharePoint (Excel) qui sopra.": "Pega arriba el enlace del archivo SharePoint (Excel).", "Leggo SharePoint...": "Leyendo SharePoint...", "Non riesco a leggere il file SharePoint ({0}). Controlla il link e di essere loggato a SharePoint in questo browser.": "No puedo leer el archivo SharePoint ({0}). Revisa el enlace y que has iniciado sesión en SharePoint en este navegador.", "nessun foglio": "ninguna hoja", "Letto, ma il file non ha fogli.": "Leído, pero el archivo no tiene hojas.", "Letto da SharePoint · scheda {0}": "Leído de SharePoint · hoja {0}", "Letto da SharePoint, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Leído de SharePoint, pero no encuentro la hoja {0}. Elige una de la lista.", "Incolla il link del documento Quip (quip-amazon.com/<codice>/...).": "Pega el enlace del documento Quip (quip-amazon.com/<código>/...).", "Leggo il Quip...": "Leyendo Quip...", "serve il token": "hace falta el token", "risposta non valida": "respuesta no válida", "Quip ha rifiutato il token. Incollane uno nuovo qui sotto.": "Quip ha rechazado el token. Pega uno nuevo abajo.", "Quip chiede il token. Incollalo qui sotto (una volta sola).": "Quip pide el token. Pégalo abajo (solo una vez).", "Non riesco a leggere il Quip (vedi i tentativi sotto). Scarica la risposta e mandamela.": "No puedo leer Quip (mira los intentos abajo). Descarga la respuesta y envíamela.", "nessuna tabella nel documento": "ninguna tabla en el documento", "Letto, ma non trovo nessuna tabella nel documento. Scarica la risposta e mandamela.": "Leído, pero no encuentro ninguna tabla en el documento. Descarga la respuesta y envíamela.", "Letto con il token · scheda {0}": "Leído con el token · hoja {0}", "Letto con il tuo login · scheda {0}": "Leído con tu login · hoja {0}", "Letto con il token, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Leído con el token, pero no encuentro la hoja {0}. Elige una de la lista.", "Letto con il tuo login, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Leído con tu login, pero no encuentro la hoja {0}. Elige una de la lista.", "Sorgente: SharePoint. Incolla il link del file Excel e premi Leggi.": "Fuente: SharePoint. Pega el enlace del archivo Excel y pulsa Leer.", "Sorgente: Quip.": "Fuente: Quip.", "Token cancellato.": "Token borrado.", "Incolla il link del file SharePoint (Excel) e premi Leggi.": "Pega el enlace del archivo SharePoint (Excel) y pulsa Leer.", "Nome scheda": "Nombre de la hoja", "Il nome della scheda del turno nel Quip o SharePoint. Vuoto = EARLY / LATE / NIGHT in base all'orario.": "El nombre de la hoja del turno en Quip o SharePoint. Vacío = EARLY / LATE / NIGHT según el horario.", " (al posto di un Customer Shipment)": " (en lugar de un Customer Shipment)", "il bin non ha la forma P-numero-codice: RoboScout non viene interrogato": "el bin no tiene la forma P-número-código: no se consulta RoboScout", "RoboScout non conosce questo bin": "RoboScout no conoce este bin", "RoboScout non da' il piano di questo bin": "RoboScout no da la planta de este bin", "piano di RoboScout non riconosciuto: \"{0}\"": "planta de RoboScout no reconocida: \"{0}\"", "RoboScout ha risposto con errore {0}": "RoboScout respondió con el error {0}", "(fai login su RoboScout in un'altra scheda)": "(inicia sesión en RoboScout en otra pestaña)", "risposta di RoboScout non leggibile (forse serve il login)": "respuesta de RoboScout ilegible (quizá hay que iniciar sesión)", "RoboScout non raggiungibile (rete)": "RoboScout no disponible (red)", "RoboScout non risponde (timeout)": "RoboScout no responde (timeout)", "Piano non trovato per {0}: {1}": "Planta no encontrada para {0}: {1}", "Piano non trovato: {0}. Riprovo da solo ogni pochi secondi.": "Planta no encontrada: {0}. Lo reintento solo cada pocos segundos.", "Pezzo {0}/{1} ({2}): POPS offre {3} → {4}": "Pieza {0}/{1} ({2}): POPS ofrece {3} → {4}", "Pezzo {0}/{1} ({2}): POPS impone il bin {3}": "Pieza {0}/{1} ({2}): POPS impone el bin {3}", "Usa al massimo 2 piani": "Usar como máximo 2 plantas", "Con Ottimizza bin sceglie i 2 piani che bastano per tutte le righe, seguendo l'ordine sopra; poi ricerca bin e send runner restano su quei piani. Solo per questo magazzino.": "Con Optimizar bin elige las 2 plantas que bastan para todas las filas, según el orden de arriba; después la búsqueda de bin y el send runner se quedan en esas plantas. Solo para este almacén.", "Leggo l'inventario {0}/{1}": "Leyendo el inventario {0}/{1}", "Piani scelti: {0}": "Plantas elegidas: {0}", "(non bastano 2 piani per tutte le righe)": "(2 plantas no bastan para todas las filas)", "Ottimizza bin: {0} su {1} (piani {2})": "Optimizar bin: {0} a {1} (plantas {2})", "Piani {0}: {1} righe spostate": "Plantas {0}: {1} filas movidas", "POPS ha risposto {0} su {1}": "POPS respondió {0} en {1}", "(sessione scaduta? riapri POPS)": "(¿sesión caducada? vuelve a abrir POPS)", "Passo imprevisto ({0}):": "Paso inesperado ({0}):", "Inventario FC Research: ": "Inventario FC Research: ", "Inventario: ": "Inventario: ", "Inventario: {0} per {1}": "Inventario: {0} para {1}", "[solo {0}/{1} in inventario]": "[solo {0}/{1} en inventario]", "Ottimizza bin: {0} su {1}": "Optimizar bin: {0} a {1}", " (piano migliore)": " (mejor planta)", " (su {0} controllate)": " (de {0} revisadas)", "{0} / {1} articoli da controllare": "{0} / {1} artículos por revisar", "titolo ambiguo: nessun codice combacia con {0}": "título ambiguo: ningún código coincide con {0}", "articolo non piu' in lista": "el artículo ya no está en la lista", "(vuoto)": "(vacío)", "Bin di default: {0} non disponibile, uso {1}": "Bin por defecto: {0} no disponible, uso {1}", "ATTENZIONE: {0} non disponibile, send runner fatto da {1} | {2} - chiama {1}": "ATENCIÓN: {0} no disponible, send runner hecho desde {1} | {2} - llama {1}", "PULIZIA OK": "LIMPIEZA OK", "Connessione persa: riprovo tra {0} s": "Conexión perdida: reintento en {0} s", "Connessione: {0} - riprovo tra {1} s": "Conexión: {0} - reintento en {1} s", "{0} send runner visibili in POPS": "{0} send runners visibles en POPS", "{0} righe | {1} da fare | {2} selezionate | {3} fatte | {4} visibili in POPS": "{0} filas | {1} por hacer | {2} seleccionadas | {3} hechas | {4} visibles en POPS", "{0} ignorate (non in un bin)": "{0} ignoradas (no están en un bin)", "Incolla: riconosciute colonne ": "Pegar: columnas reconocidas ", "{0} gia' presenti (saltate)": "{0} ya presentes (omitidas)", "Incolla: +{0}": "Pegar: +{0}", "{0} gia' presenti": "{0} ya presentes", "Copia da \"{0}\" fino a status: clicca la riga da cui iniziare (quella riga compresa)": "Copiar de \"{0}\" hasta status: haz clic en la fila desde la que empezar (incluida)", "Scegli cosa copiare": "Elige qué copiar", "Copia bin, mod, login e status: poi clicca la riga da cui partire": "Copiar bin, mod, login y status: luego haz clic en la fila de inicio", "Copia da una colonna: scegli prima la colonna di partenza": "Copiar desde una columna: elige primero la columna de inicio", "Copia {0}: clicca la riga da cui iniziare (quella riga compresa)": "Copiar {0}: haz clic en la fila desde la que empezar (incluida)", "Ricerca in corso...": "Buscando...", "Faccia {0} · bin {1} · lettera {2}": "Cara {0} · bin {1} · letra {2}", "COPIATO!": "¡COPIADO!", "Da fare: {0}": "Por hacer: {0}", "non considerate: {0}": "no consideradas: {0}", "Saltata: ": "Omitida: ", "Mostro le prime 15 righe da fare su {0}.": "Muestro las primeras 15 filas por hacer de {0}.", "Si importa dalla riga {0} in poi (le righe sopra restano visibili, scorri in su).": "Se importa desde la fila {0} (las filas de arriba siguen visibles, desplázate hacia arriba).", "Nessuna riga da importare in questa scheda.": "No hay filas para importar en esta hoja.", "Il token non funziona più": "El token ya no funciona", "Per scrivere sul Quip serve il token": "Para escribir en Quip hace falta el token", "Il token è scaduto o non è valido. Creane uno nuovo, incollalo qui e premi Prosegui.": "El token ha caducado o no es válido. Crea uno nuevo, pégalo aquí y pulsa Continuar.", "Crea il token, incollalo qui e premi Prosegui: la scrittura sul Quip si accende da sola.": "Crea el token, pégalo aquí y pulsa Continuar: la escritura en Quip se activa sola.", "Si fa una sola volta. Lo script sceglie da solo la scheda (EARLY, LATE o NIGHT) in base all'orario.": "Se hace una sola vez. El script elige solo la hoja (EARLY, LATE o NIGHT) según el horario.", "foglio {0} non trovato nel file": "hoja {0} no encontrada en el archivo", "foglio {0}: percorso non trovato": "hoja {0}: ruta no encontrada", "XML del foglio {0} mancante": "falta el XML de la hoja {0}", "{0} ({1} righe)": "{0} ({1} filas)", "(non letta)": "(no leída)", "Ferma registrazione": "Detener grabación", "Sta registrando": "Grabando", "Ferma": "Detenida", "risposte di POPS salvate: {0}": "respuestas de POPS guardadas: {0}", "(tiene le ultime {0})": "(guarda las últimas {0})", "Registrazione POPS accesa": "Grabación de POPS activada", "Registrazione POPS fermata": "Grabación de POPS detenida", "lavora normalmente, poi Ferma e Scarica": "trabaja normalmente, luego Detén y Descarga", "{0} risposte salvate: premi Scarica registrazione": "{0} respuestas guardadas: pulsa Descargar grabación", "Quip ha risposto {0}: {1}": "Quip respondió {0}: {1}", "Scrivo \"m\" nella colonna status del foglio {0}, righe {1}-{2} (devono essere vuote). Procedo?": "Escribo \"m\" en la columna status de la hoja {0}, filas {1}-{2} (deben estar vacías). ¿Continúo?", " - controlla di essere loggato a SharePoint e il link del file": " - comprueba que has iniciado sesión en SharePoint y el enlace del archivo", "Quip: nessuna lettura riuscita da più di {0} minuti": "Quip: ninguna lectura correcta desde hace más de {0} minutos", "Clicca per scrivere la descrizione": "Haz clic para escribir la descripción", "Login di chi preleva questi bin (turno {0}).\nLo scrivo nella colonna login del Quip.": "Login de quien recoge estos bins (turno {0}).\nLo escribo en la columna login de Quip.", "Login non valido: scrivi solo lettere e numeri (es. pregnm).": "Login no válido: escribe solo letras y números (p. ej. pregnm).", "Aztec: bin di default su {0} righe": "Aztec: bin por defecto en {0} filas", "{0} bin sostituiti richiamati": "{0} bins sustituidos recuperados", "Aztec: login {0} su {1} righe": "Aztec: login {0} en {1} filas", "Aztec {0}: {1} bin selezionati": "Aztec {0}: {1} bins seleccionados", "({0} tolti)": "({0} quitados)", "clicca un bin evidenziato per toglierlo o rimetterlo": "haz clic en un bin resaltado para quitarlo o volver a ponerlo", "Tolto: clicca per rimetterlo": "Quitado: haz clic para volver a ponerlo", "Nel codice Aztec: clicca per toglierlo": "En el código Aztec: haz clic para quitarlo", "Bin di default su {0} righe": "Bin por defecto en {0} filas", "Avevi chiamato {0} ma POPS non lo offriva: usato {1}. Chiama questo bin (puoi rifare l'Aztec).": "Habías llamado {0} pero POPS no lo ofrecía: usado {1}. Llama este bin (puedes rehacer el Aztec).", "Bin trovati in inventario per coprire la quantita' (provvisori finche' non fai il send runner)": "Bins encontrados en inventario para cubrir la cantidad (provisionales hasta que hagas el send runner)", "Bin trovato in inventario ({0}), provvisorio finche' non fai il send runner": "Bin encontrado en inventario ({0}), provisional hasta que hagas el send runner", "piano trovato da RoboScout": "planta encontrada por RoboScout", "piano?": "¿planta?", "Aggiorno da SharePoint...": "Actualizando desde SharePoint...", "Cancello le {0} righe fatte?": "¿Borro las {0} filas hechas?", "Modalita' giorno": "Modo día", " e Auto": " y Auto", " (Auto resta spento)": " (Auto sigue apagado)", "Bin + mod + login + status": "Bin + mod + login + status", "annullata": "anulada", "move normale": "move normal", "senza FNSku": "sin FNSku", "gia' con status": "ya con status", "gia' lavorata": "ya trabajada", "separatore": "separador", "rete": "red", "Titolo": "Título", "Scegli magazzino": "Elegir almacén"}, "de": {"{0} righe in FC Research scartate: {1}": "{0} FC-Research-Zeilen verworfen: {1}", "FNSku da provare su FC Research": "FNSku zum Testen in FC Research", "Scrive nel log lo stato della ricerca bin e cosa risponde FC Research (fai una foto del log)": "Schreibt den Status der Bin-Suche und die Antwort von FC Research ins Log (mach ein Foto vom Log)", "Diagnosi ricerca bin": "Diagnose Bin-Suche", "Inventario: errore nella ricerca bin ({0})": "Inventar: Fehler bei der Bin-Suche ({0})", "Inventario: cerco il bin di {0} su FC Research": "Inventar: suche Bin für {0} in FC Research", "operazione in corso: ": "Vorgang läuft: ", "ricerca precedente ancora in corso": "vorherige Suche läuft noch", "Inventario: ricerca bin in attesa ({0})": "Inventar: Bin-Suche wartet ({0})", "Ricerca dei bin su FC Research gia' in corso, aspetta": "Bin-Suche in FC Research läuft bereits, bitte warten", "Bin trovato per {0} righe su {1}": "Bin für {0} von {1} Zeilen gefunden", "{0} righe senza bin: le cerco su FC Research": "{0} Zeilen ohne Bin: suche sie in FC Research", "Inventario FC Research: ricerca bloccata da 3 minuti, riparto": "FC Research Inventar: Suche seit 3 Minuten blockiert, starte neu", "Da Quip": "Aus Quip", "Clear": "Löschen", "Copia": "Kopieren", "Impostazioni": "Einstellungen", "Bin Lookup": "Bin-Suche", "Ottimizza bin": "Bin optimieren", "Crea Aztec": "Aztec erstellen", "Scrivi ora": "Jetzt schreiben", "Ripristina": "Zurücksetzen", "Cambia magazzino": "Lager wechseln", "Salva tote": "Totes speichern", "Conferma e inizia": "Bestätigen und starten", "Aggiorna lista": "Liste aktualisieren", "Avanzate": "Erweitert", "Prosegui": "Weiter", "Annulla": "Abbrechen", "Chiudi": "Schließen", "Chiudi e finisci": "Schließen und beenden", "Svuota": "Leeren", "Leggi": "Lesen", "Prova": "Testen", "Cambia": "Ändern", "Inserisci / Cambia": "Eingeben / Ändern", "Nessuno": "Keiner", "Pronto": "Bereit", "Prova colore": "Farbtest", "Avvia test": "Test starten", "Svuota righe di prova": "Testzeilen leeren", "Seleziona tutti": "Alle auswählen", "Fai tutti": "Alle machen", "Fai selezionati": "Ausgewählte machen", "Solo righe da fare": "Nur offene Zeilen", "Vai alla prima da fare": "Zur ersten offenen", "Copia righe": "Zeilen kopieren", "Copia lista bin": "Bin-Liste kopieren", "Copia e incolla": "Kopieren und einfügen", "Da una colonna…": "Aus einer Spalte…", "Importa righe da fare": "Offene Zeilen importieren", "Dimentica le righe gia’ fatte": "Erledigte Zeilen vergessen", "Scarica nuova versione": "Neue Version herunterladen", "Versione dello script": "Skript-Version", "Vista:": "Ansicht:", "Suoni": "Töne", "Suoni attivi": "Töne an", "Suoni per evento": "Töne pro Ereignis", "Spenta": "Aus", "Note": "Notizen", "Faccia ": "Seite ", "Welcome to SRA": "Willkommen bei SRA", "Prima di iniziare ho bisogno di un paio di informazioni sul tuo magazzino. Le chiedo una volta sola: dopo riparte già pronto. Potrai cambiarle da Impostazioni.": "Bevor es losgeht, brauche ich ein paar Infos zu deinem Lager. Ich frage nur einmal: danach startet es bereit. Du kannst sie in den Einstellungen ändern.", "MAGAZZINO": "LAGER", "Magazzino": "Lager", "LINGUA": "SPRACHE", "Lingua": "Sprache", "— Scegli il tuo magazzino —": "— Wähle dein Lager —", "TOTE DEL MOVE (per turno)": "MOVE-TOTE (pro Schicht)", "Tote per il move": "Tote für den Move", "Il codice del tote che scansioni per confermare il move. Se nel tuo FC sono diversi, correggili qui.": "Der Tote-Code, den du zum Bestätigen des Move scannst. Wenn sie in deinem FC anders sind, hier korrigieren.", "Mattino": "Morgen", "Pomeriggio": "Nachmittag", "Notte": "Nacht", "Mostra la scheda \"Pulizia SR\"": "Tab \"SR-Bereinigung\" anzeigen", "Inventario auto": "Auto-Inventar", "Cerca il bin mancante su FC Research": "Fehlenden Bin auf FC Research suchen", "Bin UNOWNED azzurro, CUSTOMER SHIPMENT viola, Not in inv. rosso": "Bin UNOWNED hellblau, CUSTOMER SHIPMENT violett, Not in inv. rot", "Codici tote (cambiali se nel tuo FC sono diversi)": "Tote-Codes (ändern, wenn sie in deinem FC anders sind)", "Ordine dei piani: trascina (vale dal prossimo send runner)": "Etagen-Reihenfolge: ziehen (gilt ab dem nächsten send runner)", "Controllo della lista in Auto: ogni quanti secondi": "Listenprüfung in Auto: alle wie viele Sekunden", "Volume": "Lautstärke", "Lista aggiornata": "Liste aktualisiert", "Nessun send runner in POPS": "Kein send runner in POPS", "Niente da ottimizzare": "Nichts zu optimieren", "Niente da ottimizzare (Auto resta acceso)": "Nichts zu optimieren (Auto bleibt an)", "Nessuna riga da ottimizzare": "Keine Zeile zu optimieren", "Metto in pausa Auto (finisco il send runner in corso)...": "Auto wird pausiert (laufenden send runner beenden)...", "Riprendo Auto...": "Auto wird fortgesetzt...", "Fermato": "Gestoppt", "Aspetta che finisca l’operazione in corso": "Warte, bis der laufende Vorgang endet", "Auto non si e’ fermato in tempo, riprova": "Auto hat nicht rechtzeitig gestoppt, versuche es erneut", "Aspetta: ottimizzazione in corso": "Warte: Optimierung läuft", "Auto": "Auto", "Tote salvati": "Totes gespeichert", "Usa il bin scritto nella riga (se POPS lo offre)": "Den in der Zeile angegebenen Bin verwenden (falls POPS ihn anbietet)", "Togli questa riga": "Diese Zeile entfernen", "Mostra / nascondi": "Ein-/ausblenden", "Torna alla pagina principale": "Zurück zur Hauptseite", "Impostazioni: cart e ordine dei piani": "Einstellungen: Cart und Etagen-Reihenfolge", "Bin trovato in inventario con questo codice": "Bin im Inventar mit diesem Code gefunden", "Piano, pod e nome di un bin": "Etage, Pod und Name eines Bin", "Codice Aztec dei bin di un piano": "Aztec-Code der Bins einer Etage", "Sto cercando il bin in inventario (FC Research)...": "Bin wird im Inventar gesucht (FC Research)...", "Scansiona o scrivi il bin...": "Bin scannen oder eingeben...", "Inserisci un bin (es. P-6-M739C466)": "Einen Bin eingeben (z. B. P-6-M739C466)", "Sei sicuro di voler svuotare tutto?": "Willst du wirklich alles leeren?", "Cancello la registrazione?": "Aufnahme löschen?", "Vuoi cambiare magazzino?\nTornerai alla scelta iniziale (magazzino, piani e tote). Le righe restano salvate.": "Möchtest du das Lager wechseln?\nDu kehrst zur ursprünglichen Auswahl zurück (Lager, Etagen und Totes). Die Zeilen bleiben gespeichert.", "righe": "Zeilen", "azzurre": "blau", "complete": "fertig", "nella lista POPS": "in der POPS-Liste", "righe azzurre": "blaue Zeilen", "send runner visibili in POPS": "send runner in POPS sichtbar", "CPT finito nascosto (tutto ok nel Quip)": "fertiger CPT ausgeblendet (alles ok in Quip)", "CPT finiti nascosti (tutto ok nel Quip)": "fertige CPTs ausgeblendet (alles ok in Quip)", "Bin di default": "Standard-Bin", "Ora": "Zeit", "Incolla qui le righe dal Quip (da CPT a mod, oppure da CPT a login). Le righe nuove vanno nella posizione in cui sono nel testo incollato.": "Füge hier die Zeilen aus Quip ein (von CPT bis mod, oder von CPT bis login). Neue Zeilen kommen an die Position, die sie im eingefügten Text haben.", "Copia ▾": "Kopieren ▾", "Piani:": "Etagen:", "Pannello Quip": "Quip-Panel", "Search…": "Suche…", "(da orario)": "(nach Uhrzeit)", "(manuale)": "(manuell)", "Auto: ON (clicca per fermare)": "Auto: ON (zum Stoppen klicken)", "Auto: riprovo... (clicca per fermare)": "Auto: erneuter Versuch... (zum Stoppen klicken)", "Mi fermo dopo questo...": "Stoppe nach diesem...", "Stop (dopo questo)": "Stopp (nach diesem)", "Scarico...": "Wird heruntergeladen...", "Creo...": "Wird erstellt...", "1. Incolla il link del Quip FORCEPICKS": "1. Füge den FORCEPICKS-Quip-Link ein", "2. Crea il token": "2. Token erstellen", "3. Incolla il token e premi Prosegui": "3. Token einfügen und auf Weiter drücken", "Aggiorna: rilegge il Quip e importa le righe nuove (se Da Quip acceso), poi aggiorna la lista di POPS. Funziona anche in Auto (come la barra spaziatrice).": "Aktualisieren: liest Quip erneut und importiert neue Zeilen (wenn Aus Quip an ist), dann aktualisiert es die POPS-Liste. Funktioniert auch in Auto (wie die Leertaste).", "Aggiornamento non disponibile": "Update nicht verfügbar", "Aggiornamento non riuscito": "Update fehlgeschlagen", "Aggiorno dal Quip...": "Aktualisierung aus Quip...", "Aspetta che finisca l'operazione in corso": "Warte, bis der laufende Vorgang endet", "Attiva (scrive sul Quip)": "Aktiv (schreibt auf Quip)", "Auto (da orario)": "Auto (nach Uhrzeit)", "Auto attivo: in attesa di nuovi send runner": "Auto an: warte auf neue send runner", "Auto non si e' fermato in tempo, riprova": "Auto hat nicht rechtzeitig gestoppt, versuche es erneut", "Auto spento": "Auto aus", "Avvia registrazione": "Aufnahme starten", "Aztec non creato": "Aztec nicht erstellt", "Bin nel codice": "Bin im Code", "COPIA": "KOPIEREN", "Cambia Quip / token": "Quip / Token ändern", "Cancella token salvato": "Gespeicherten Token löschen", "Carico la lista...": "Liste wird geladen...", "Cerco gli articoli senza descrizione...": "Suche nach Artikeln ohne Beschreibung...", "Cerco i send runner...": "Suche nach send runner...", "Clicca di nuovo per tornare a Da Quip": "Klicke erneut, um zu Aus Quip zurückzukehren", "Collega il Quip": "Quip verbinden", "Colonne riconosciute: ": "Erkannte Spalten: ", "Colori nelle copie (bin verde o arancione, m su arancione)": "Farben in den Kopien (bin grün oder orange, m auf orange)", "Con Aztec scrivi il login nel Quip (lo chiede la prima volta nel turno)": "Mit Aztec schreibst du das Login in Quip (es fragt beim ersten Mal in der Schicht)", "Connessione persa: riprovo tra ": "Verbindung verloren: neuer Versuch in ", "Copia del foglio": "Kopie des Blatts", "Copiato": "Kopiert", "Crea il token": "Token erstellen", "Da fare: ": "Zu tun: ", "Di default sceglie da sola in base all'orario; qui la forzi a mano.": "Standardmäßig wählt sie selbst nach Uhrzeit; hier erzwingst du es von Hand.", "Dimentica le righe gia' lavorate": "Bereits bearbeitete Zeilen vergessen", "Dopo Clear lo script non riprende le righe del Quip che ha gia' lavorato: questo pulsante le rende di nuovo importabili": "Nach Clear nimmt das Skript die bereits bearbeiteten Quip-Zeilen nicht zurück: dieser Knopf macht sie wieder importierbar", "Drive non raggiungibile": "Drive nicht erreichbar", "Drive troppo lento": "Drive zu langsam", "Errore durante la ricerca": "Fehler bei der Suche", "Errore: ": "Fehler: ", "Errore: motore fermo": "Fehler: Motor gestoppt", "Hai gia' l'ultima versione": "Du hast bereits die neueste Version", "Il pannello Quip ha foglio, importazione, Simulazione / Attiva, Scrivi ora e il registro.": "Das Quip-Panel hat das Blatt, den Import, Simulation / Aktiv, Jetzt schreiben und das Protokoll.", "Il token si crea da questa pagina di Quip (se non si apre, dimmelo):": "Der Token wird auf dieser Quip-Seite erstellt (sag mir, wenn sie nicht aufgeht):", "Importa da solo ogni": "Importiert selbstständig alle", "In corso...": "Läuft...", "Incolla le righe dal Quip": "Füge die Zeilen aus Quip ein", "Incolla qui il link del Quip (quip-amazon.com/...)": "Füge hier den Quip-Link ein (quip-amazon.com/...)", "Incolla qui il token": "Füge hier den Token ein", "Legge le righe dal documento FORCEPICKS e (se attivato) ci scrive i risultati": "Liest die Zeilen aus dem FORCEPICKS-Dokument und schreibt (falls aktiviert) die Ergebnisse hinein", "Leggere non modifica il Quip. La scrittura resta spenta finche' non la attivi qui sotto.": "Lesen ändert Quip nicht. Das Schreiben bleibt aus, bis du es unten einschaltest.", "Link del documento Quip": "Quip-Dokument-Link", "Link del documento Quip (quip-amazon.com/...)": "Quip-Dokument-Link (quip-amazon.com/...)", "Login per l'Aztec": "Login für den Aztec", "Menu a tendina sul pulsante Copia (scegli tra bin+mod+login+status, bin+mod, status, note)": "Dropdown am Kopieren-Knopf (wähle zwischen bin+mod+login+status, bin+mod, status, Notizen)", "Mi basta sapere l’orario di inizio.": "Mir genügt die Startzeit.", "Modalita' notte": "Nachtmodus", "Mostro le prime 15 righe da fare su ": "Zeige die ersten 15 offenen Zeilen von ", "Non lavorata dallo script: ": "Vom Skript nicht bearbeitet: ", "Ottimizza bin...": "Bin wird optimiert...", "Premi il pulsante: si apre la pagina di Quip. Crea il token, copialo e incollalo qui sotto.": "Drücke den Knopf: die Quip-Seite öffnet sich. Erstelle den Token, kopiere ihn und füge ihn unten ein.", "Pulizia in corso...": "Bereinigung läuft...", "QUALE SARÀ IL CONTAINER DI DESTINAZIONE DEL SEND RUNNER?": "WELCHER IST DER ZIEL-CONTAINER FÜR DEN SEND RUNNER?", "QUALI SONO GLI ORARI DEI TUOI TURNI?": "WAS SIND DEINE SCHICHTZEITEN?", "Questa scheda non viene letta: scegline il nome in alto e premi Leggi.": "Dieses Blatt wird nicht gelesen: wähle oben seinen Namen und drücke Lesen.", "Quip: link del documento": "Quip: Dokument-Link", "Registra POPS (per analizzare un problema)": "POPS aufnehmen (um ein Problem zu analysieren)", "Registrazione POPS accesa: clicca per fermarla": "POPS-Aufnahme an: zum Stoppen klicken", "Riaccendo Auto": "Auto wird wieder eingeschaltet", "Riaccendo Da Quip": "Aus Quip wird wieder eingeschaltet", "Riconfigura turni / container": "Schichten / Container neu einrichten", "SCEGLI IL TUO FC": "WÄHLE DEIN FC", "SU QUANTI TURNI LAVORI?": "IN WIE VIELEN SCHICHTEN ARBEITEST DU?", "Salta le righe gia' presenti quando incolli (no doppioni)": "Überspringt beim Einfügen bereits vorhandene Zeilen (keine Duplikate)", "Salva e riprova": "Speichern und erneut versuchen", "Salva quello che POPS risponde mentre SRA lavora. Si spegne se ricarichi la pagina: scarica prima il file.": "Speichert, was POPS antwortet, während SRA arbeitet. Geht aus, wenn du die Seite neu lädst: lade zuerst die Datei herunter.", "Scarica dal Drive l'ultima versione caricata. Finche' non lo premi, resta quella che hai.": "Lädt die zuletzt auf Drive hochgeladene Version herunter. Bis du drückst, behältst du deine.", "Scarica registrazione": "Aufnahme herunterladen", "Scarica risposta grezza": "Rohantwort herunterladen", "Scaricala da Impostazioni › Scarica nuova versione": "Herunterladen unter Einstellungen › Neue Version herunterladen", "Scheda Quip (Da Quip)": "Quip-Blatt (Aus Quip)", "Scheda:": "Blatt:", "Scrittura sul Quip:": "Schreiben auf Quip:", "Scrive BIN (se cambia), mod e status (m). Serve il token. Non tocca le righe che nel Quip hanno gia' uno status diverso da m, e non cambia un BIN modificato da altri.": "Schreibt BIN (wenn er sich ändert), mod und status (m). Braucht den Token. Rührt Zeilen nicht an, die in Quip bereits einen anderen Status als m haben, und ändert keinen von anderen bearbeiteten BIN.", "Scrivi sul Quip (bin, mod, status e descrizioni mancanti). Spento = solo lettura": "Auf Quip schreiben (bin, mod, status und fehlende Beschreibungen). Aus = nur lesen", "Simulazione (non scrive)": "Simulation (schreibt nicht)", "Sostituisce i bin messi da PS con un bin UNOWNED di piano migliore, quando disponibile (non tocca i send runner, le righe con login o con bin di default)": "Ersetzt von PS gesetzte Bins durch einen UNOWNED-Bin einer besseren Etage, wenn verfügbar (rührt send runner, Zeilen mit Login oder mit Standard-Bin nicht an)", "Spunta = usa il bin scritto nella riga (se POPS lo offre), altrimenti segue l'ordine dei piani": "Angehakt = den in der Zeile angegebenen Bin verwenden (falls POPS ihn anbietet), sonst der Etagen-Reihenfolge folgen", "Svuota le righe fatte": "Erledigte Zeilen leeren", "Svuota tutta la tabella": "Ganze Tabelle leeren", "Tabella svuotata": "Tabelle geleert", "Test colore status: scrive \"m\" in 8 modi su 8 righe vuote consecutive (dalla riga che scegli) e guarda quale diventa arancione e dopo quanto. Prima prova a mano: una m scritta su quelle righe deve colorarsi.": "Status-Farbtest: schreibt „m“ auf 8 Arten in 8 aufeinanderfolgende leere Zeilen (ab der gewählten Zeile) und schaut, welche orange wird und nach wie lange. Probiere es zuerst von Hand: ein m in diesen Zeilen muss sich färben.", "Token di Quip": "Quip-Token", "Turni e container del send runner": "Send-runner-Schichten und -Container", "Tutti": "Alle", "Uno per ogni turno": "Eins pro Schicht", "Uno solo per tutti": "Eins für alle", "dalla riga": "ab Zeile", "descrizione dell'articolo": "Artikelbeschreibung", "era acceso prima di ricaricare la pagina": "war vor dem Neuladen der Seite an", "il Drive non ha dato lo script (stato ": "Drive hat das Skript nicht geliefert (Status ", "lista dei bin": "Bin-Liste", "riga": "Zeile", "search bin…": "Bin suchen…", "serve il loader SmartRunnerAssistant_loader.js": "der Loader SmartRunnerAssistant_loader.js wird benötigt", "— Scegli il tuo FC —": "— Wähle dein FC —", "← Indietro": "← Zurück", "Avanti": "Weiter", "Turno": "Schicht", "Versione v": "Version v", "Quip: ultima lettura ": "Quip: zuletzt gelesen ", "⚠ Quip: lettura non riuscita alle ": "⚠ Quip: Lesen fehlgeschlagen um ", " - apri Impostazioni > Apri Quip": " - öffne Einstellungen > Quip öffnen", "⚠ È passato il turno: clicca \"Da Quip\" per passare a ": "⚠ Die Schicht hat gewechselt: klicke auf „Aus Quip“ zum Wechseln zu ", " (ora legge ancora ": " (liest noch ", "⚠ Quip: nessuna lettura riuscita dalle ": "⚠ Quip: kein erfolgreiches Lesen seit ", " - controlla il token e la pagina": " - prüfe den Token und die Seite", " (questo turno)": " (diese Schicht)", " (turno passato: lo richiede al prossimo Aztec)": " (vergangene Schicht: fragt beim nächsten Aztec)", "Login: lo chiede al primo Aztec del turno": "Login: wird beim ersten Aztec der Schicht abgefragt", "su": "auf", " · lo scrivo nel Quip": " · ich schreibe es in Quip", " · Quip in simulazione": " · Quip in Simulation", " · scrittura sul Quip spenta": " · Schreiben auf Quip aus", "Login non scritto (annullato)": "Login nicht geschrieben (abgebrochen)", "Nuova versione v": "Neue Version v", " disponibile": " verfügbar", "\nAuto resta acceso e riparte da solo (Stop per fermarlo).": "\nAuto bleibt an und startet von selbst neu (Stop zum Stoppen).", "\nControlla in POPS prima di riprovare.": "\nPrüfe in POPS, bevor du es erneut versuchst.", " ancora visibili in POPS": " noch in POPS sichtbar", " da scrivere nel Quip)": " in Quip zu schreiben)", " fatti finora": " bisher erledigt", " non disponibile, send runner fatto da ": " nicht verfügbar, send runner erledigt von ", " non disponibile, uso ": " nicht verfügbar, ich verwende ", " non e' vuota (": " ist nicht leer (", " non esiste nel foglio ": " existiert nicht im Blatt ", " non in inventario (nessun bin P-)": " nicht im Inventar (kein Bin mit P-)", " non letto (": " nicht gelesen (", " per ": " für ", " per riscriverlo.": " um es neu zu schreiben.", " pezzi insufficienti: riga marcata Not in inv.": " nicht genug Einheiten: Zeile als Not in inv. markiert", " riga spostata": " Zeile verschoben", " righe": " Zeilen", " righe aggiunte": " Zeilen hinzugefügt", " righe ricaricate": " Zeilen neu geladen", " righe spostate": " Zeilen verschoben", " send runner fatti. ": " send runner erledigt. ", " send runner fatti. Auto resta acceso: aspetta nuove righe (Stop per fermarlo)": " send runner erledigt. Auto bleibt an: wartet auf neue Zeilen (Stop zum Stoppen)", "): rifai l'Aztec sul bin ": "): erstelle den Aztec neu für Bin ", "): scegli righe vuote": "): wähle leere Zeilen", ", non un bin": ", kein Bin", "3 errori di fila: mi fermo (controlla POPS)": "3 Fehler in Folge: ich stoppe (prüfe POPS)", "Apro l'articolo...": "Artikel wird geöffnet...", "Articolo non accettato (provati: ": "Artikel nicht akzeptiert (versucht: ", "Articolo...": "Artikel...", "Cart ": "Cart ", "ERRORE pulizia ": "BEREINIGUNGSFEHLER ", "ERRORE riga ": "ZEILENFEHLER ", "Errore di rete verso POPS": "Netzwerkfehler zu POPS", "FC Research: descrizione trovata per ": "FC Research: Beschreibung gefunden für ", "Fatto": "Fertig", "In attesa del bin: ": "Warte auf den Bin: ", "Login rimosso per lo swap (era ": "Login für den Swap entfernt (war ", "Nessuna posizione disponibile per questo articolo": "Keine Position für diesen Artikel verfügbar", "Nessuna riga caricata": "Keine Zeilen geladen", "Non riesco a tornare alla lista: controlla POPS": "Zurück zur Liste nicht möglich: prüfe POPS", "Ottimizza bin: errore ": "Bin optimieren: Fehler ", "POPS indica ": "POPS zeigt ", "POPS non risponde (timeout)": "POPS antwortet nicht (Timeout)", "Premi Da Quip (o ALL SR / Auto) per iniziare": "Drücke Aus Quip (oder ALL SR / Auto) zum Starten", "Pulizia: in attesa del bin: ": "Bereinigung: warte auf den Bin: ", "Quip: lettura non riuscita": "Quip: Lesen fehlgeschlagen", "Quip: nessuna lettura riuscita da piu' di ": "Quip: kein erfolgreiches Lesen seit mehr als ", "RICONCILIATO: il move era passato (connessione persa sulla conferma)": "ABGEGLICHEN: der Move war durch (Verbindung bei der Bestätigung verloren)", "Ricerca per codice: ": "Suche nach Code: ", "Risposta di POPS non valida su ": "Ungültige POPS-Antwort bei ", "Roboscout: bin non trovato": "Roboscout: Bin nicht gefunden", "Roboscout: risposta non valida": "Roboscout: ungültige Antwort", "Scaricata la versione v": "Version heruntergeladen v", "Tutte le righe sono complete": "Alle Zeilen sind fertig", "Vantage: risposta non valida": "Vantage: ungültige Antwort", "avvio Send Runner": "Send-Runner-Start", "erano accesi prima di ricaricare la pagina": "waren vor dem Neuladen der Seite an", "errore di rete": "Netzwerkfehler", "la riga ": "die Zeile ", "libreria caricata ma non raggiungibile": "Bibliothek geladen, aber nicht erreichbar", "nessun bin valido (POPS offre solo ": "kein gültiger Bin (POPS bietet nur ", "nessun testo": "kein Text", "non riesco a leggere il Quip": "Quip kann nicht gelesen werden", "non riesco a rileggere il Quip": "Quip kann nicht erneut gelesen werden", "non riesco a scaricare la libreria bwip-js": "Bibliothek bwip-js kann nicht heruntergeladen werden", "non trovo la colonna status in ": "Status-Spalte nicht gefunden in ", "non trovo la scheda ": "Blatt nicht gefunden ", "parte alla prossima apertura della pagina": "startet beim nächsten Öffnen der Seite", "per scrivere serve il token di Quip": "zum Schreiben wird der Quip-Token benötigt", "rete/CORS: controlla di essere loggato": "Netzwerk/CORS: prüfe, ob du angemeldet bist", "scansione articolo": "Artikel-Scan", "scansione bin": "Bin-Scan", "scansione cart": "Cart-Scan", "scelta articolo": "Artikelauswahl", "selezione posizione": "Positionsauswahl", "token Quip non valido": "ungültiger Quip-Token", "Pulizia SR": "SR-Bereinigung", "QUANTI PIANI HA IL MAGAZZINO?": "WIE VIELE STOCKWERKE HAT DAS LAGER?", "La Palletland è sempre inclusa. Potrai riordinare le priorità in Impostazioni.": "Palletland ist immer dabei. Die Prioritäten kannst du in den Einstellungen umsortieren.", "Potrai riordinare le priorità in Impostazioni.": "Die Prioritäten kannst du in den Einstellungen umsortieren.", "➕ Aggiungi magazzino…": "➕ Lager hinzufügen…", "Codice FC (es. ABC1)": "FC-Code (z. B. ABC1)", "Sorgente dati (questo magazzino)": "Datenquelle (dieses Lager)", "Usa": "Verwenden", "Sorgente:": "Quelle:", "SharePoint: link del file Excel": "SharePoint: Link zur Excel-Datei", "Link del file SharePoint (Excel)": "Link zur SharePoint-Datei (Excel)", "Legge e scrive il file Excel su SharePoint.": "Liest und schreibt die Excel-Datei auf SharePoint.", "Manca il link del file Excel: incollalo in Impostazioni > Avanzate o nel pannello SharePoint.": "Der Link zur Excel-Datei fehlt: füge ihn unter Einstellungen > Erweitert oder im SharePoint-Panel ein.", "Legge e scrive il documento Quip.": "Liest und schreibt das Quip-Dokument.", "Scrive BIN (se cambia), mod e status nel file Excel con il tuo login del browser (devi avere il permesso di modifica). Cambia solo quelle celle: colori e formule restano. Non funziona se il file e' aperto in Excel sul PC di qualcuno (nel browser va bene).": "Schreibt BIN (wenn er sich ändert), mod und status in die Excel-Datei, mit deinem Browser-Login (du brauchst Bearbeitungsrechte). Nur diese Zellen ändern sich: Farben und Formeln bleiben. Funktioniert nicht, wenn die Datei auf dem PC von jemandem in Excel geöffnet ist (im Browser geht es).", "Legge direttamente il file Excel da SharePoint (serve essere loggati nel browser). La scrittura resta spenta finche' non la attivi qui sotto.": "Liest die Excel-Datei direkt aus SharePoint (du musst im Browser angemeldet sein). Das Schreiben bleibt aus, bis du es unten einschaltest.", "Test scrittura SharePoint: scrive \"SRA test\" in una cella VUOTA, rilegge il file per vedere se c'e' davvero, poi la svuota. Funziona anche con la scrittura spenta.": "SharePoint-Schreibtest: schreibt „SRA test“ in eine LEERE Zelle, liest die Datei erneut, um zu sehen, ob es wirklich drin ist, und leert sie dann. Funktioniert auch bei ausgeschaltetem Schreiben.", "Foglio": "Blatt", "cella": "Zelle", "es. EARLY": "z. B. EARLY", "es. Z1": "z. B. Z1", "Prova scrittura": "Schreiben testen", "Lascia il testo nella cella (per vederlo in Excel)": "Text in der Zelle lassen (um ihn in Excel zu sehen)", "Manca il link del file SharePoint (Excel).": "Der Link zur SharePoint-Datei (Excel) fehlt.", "Scrivi una cella valida, per esempio Z1.": "Gib eine gültige Zelle ein, zum Beispiel Z1.", "Il link non punta a un file Excel (.xlsx).": "Der Link zeigt nicht auf eine Excel-Datei (.xlsx).", "Scarico il file...": "Datei wird heruntergeladen...", "Lettura del file riuscita": "Datei erfolgreich gelesen", "fogli:": "Blätter:", "Foglio non trovato nel file:": "Blatt in der Datei nicht gefunden:", "La cella non e' vuota, scegline una vuota:": "Die Zelle ist nicht leer, wähle eine leere:", "Scrivo \"SRA test\" nella cella (vuota), controllo che ci sia e poi la svuoto. Procedo?": "Ich schreibe „SRA test“ in die (leere) Zelle, prüfe, ob es da ist, und leere sie dann. Fortfahren?", "Test annullato.": "Test abgebrochen.", "Chiedo a SharePoint il permesso di scrivere...": "SharePoint wird um Schreibrecht gebeten...", "SharePoint accetta richieste di modifica dal tuo login": "SharePoint akzeptiert Änderungsanfragen von deinem Login", "Scrivo la cella di prova...": "Testzelle wird geschrieben...", "Non scritto:": "Nicht geschrieben:", "motivo sconosciuto": "unbekannter Grund", "File salvato su SharePoint": "Datei auf SharePoint gespeichert", "Rileggo il file per controllare...": "Datei wird zur Kontrolle erneut gelesen...", "Riletto: nella cella c'e' un valore diverso:": "Erneut gelesen: die Zelle hat einen anderen Wert:", "Verificato: nel file su SharePoint la cella contiene il testo di prova": "Geprüft: in der Datei auf SharePoint enthält die Zelle den Testtext", "TEST RIUSCITO. Ho lasciato il testo nella cella: aprila in Excel per vederlo, poi cancellalo.": "TEST BESTANDEN. Ich habe den Text in der Zelle gelassen: öffne sie in Excel, um ihn zu sehen, und lösche ihn dann.", "Svuoto la cella di prova...": "Testzelle wird geleert...", "Scrittura OK, ma non riesco a svuotare la cella: cancellala a mano.": "Schreiben OK, aber ich kann die Zelle nicht leeren: lösche sie von Hand.", "Cella svuotata. TEST RIUSCITO: lo script scrive su SharePoint.": "Zelle geleert. TEST BESTANDEN: das Skript schreibt auf SharePoint.", "Errore:": "Fehler:", "Aggiorno dal Quip (pulsante aggiorna)": "Aktualisierung aus Quip (Aktualisieren-Knopf)", "Aggiorno dal Quip (barra spaziatrice)": "Aktualisierung aus Quip (Leertaste)", "Scrittura attivata dalla finestra guidata.": "Schreiben über den Assistenten eingeschaltet.", "SharePoint: {0}, riscarico e riprovo": "SharePoint: {0}, lade neu herunter und versuche es erneut", "Test SharePoint riuscito ({0})": "SharePoint-Test bestanden ({0})", "Test SharePoint: {0}": "SharePoint-Test: {0}", "Passo al foglio {0}": "Wechsle zu Blatt {0}", "Import: non trovo la scheda {0}": "Import: Blatt {0} nicht gefunden", "Import: {0}": "Import: {0}", "Import {0}: {1} nuove, {2} aggiornate, {3} tolte": "Import {0}: {1} neu, {2} aktualisiert, {3} entfernt", " · {0} gia' lavorate (non riprese)": " · {0} bereits bearbeitet (nicht erneut übernommen)", "Test riga {0}: {1}": "Test Zeile {0}: {1}", "Test colore: {0}": "Farbtest: {0}", "errore": "Fehler", "bianca": "weiß", "Scrittura spenta: scegli Simulazione o Attiva nel menu qui accanto.": "Schreiben ist aus: wähle Simulation oder Aktiv im Menü daneben.", "Scrittura gia' in corso, aspetta un momento.": "Schreiben läuft bereits, warte einen Moment.", "Niente da scrivere": "Nichts zu schreiben", "Non scrivo {0}: {1}": "Schreibe {0} nicht: {1}", "riga non trovata nel Quip": "Zeile in Quip nicht gefunden", "nel Quip ha gia' status \"{0}\"": "hat in Quip schon den Status „{0}“", "il BIN nel Quip e' stato cambiato da qualcuno": "jemand hat den BIN in Quip geändert", "manca l'id della cella {0}": "die ID der Zelle {0} fehlt", "[simulazione]": "[Simulation]", "Scrivo {0} ({1}) cella {2} = {3}": "Schreibe {0} ({1}) Zelle {2} = {3}", "Risposta Quip ({0}): {1}": "Quip-Antwort ({0}): {1}", "Login: riga non trovata nel Quip, salto": "Login: Zeile in Quip nicht gefunden, übersprungen", "Login: nel Quip c'e' gia' \"{0}\", non lo cambio": "Login: in Quip steht schon „{0}“, ich ändere es nicht", "Login: manca la colonna login nel Quip": "Login: die Login-Spalte fehlt in Quip", "Scrivo login {0} ({1})": "Schreibe Login {0} ({1})", "Salvo {0} celle nel file SharePoint...": "Speichere {0} Zellen in der SharePoint-Datei...", "Non scrivo {0} ({1}): {2}": "Schreibe {0} ({1}) nicht: {2}", "File SharePoint salvato ({0} celle)": "SharePoint-Datei gespeichert ({0} Zellen)", "Controllo che la cella sia cambiata...": "Prüfe, ob sich die Zelle geändert hat...", "Login scritto e verificato: {0}": "Login geschrieben und geprüft: {0}", "Riletto dal Quip: {0} = \"{1}\" invece di \"{2}\"": "Aus Quip erneut gelesen: {0} = „{1}“ statt „{2}“", "(riga non trovata)": "(Zeile nicht gefunden)", "Il testo non e' al centro: la prossima volta provo un altro modo ({0}/{1})": "Der Text ist nicht zentriert: nächstes Mal versuche ich einen anderen Weg ({0}/{1})", "Non riesco a mettere il testo al centro: scrivo normale": "Ich kann den Text nicht zentrieren: schreibe normal", "Scritto e verificato: {0}": "Geschrieben und geprüft: {0}", "La cella non e' cambiata col formato {0}: provo {1}": "Die Zelle hat sich mit Format {0} nicht geändert: versuche {1}", "ERRORE: SharePoint ha salvato ma {0} celle risultano diverse. Mandami il log qui sopra.": "FEHLER: SharePoint hat gespeichert, aber {0} Zellen sind anders. Schick mir das Protokoll oben.", "ERRORE: Quip risponde ok ma {0} celle non cambiano (formato {1}). Mandami il log qui sopra.": "FEHLER: Quip antwortet ok, aber {0} Zellen ändern sich nicht (Format {1}). Schick mir das Protokoll oben.", "ERRORE: {0}": "FEHLER: {0}", "Scheda impostata: {0}": "Blatt eingestellt: {0}", "Righe gia' lavorate dimenticate: tornano importabili.": "Bearbeitete Zeilen vergessen: sie sind wieder importierbar.", "Scrittura sul Quip attivata.": "Schreiben auf Quip eingeschaltet.", "Scrittura sul Quip spenta.": "Schreiben auf Quip ausgeschaltet.", "il file e' stato cambiato da qualcuno nel frattempo": "jemand hat die Datei inzwischen geändert", "il file e' bloccato (probabilmente e' aperto in Excel sul PC di qualcuno, non nel browser)": "die Datei ist gesperrt (wahrscheinlich auf dem PC von jemandem in Excel geöffnet, nicht im Browser)", "SharePoint non ti permette di modificare il file (403)": "SharePoint erlaubt dir nicht, die Datei zu ändern (403)", "SharePoint ha risposto {0}: {1}": "SharePoint hat {0} geantwortet: {1}", " (non hai il permesso di modificare il file?)": " (hast du keine Bearbeitungsrechte für die Datei?)", "riga {0} del file in un formato che non so modificare": "Zeile {0} der Datei hat ein Format, das ich nicht ändern kann", "la cella {0} contiene una formula: non la tocco": "Zelle {0} enthält eine Formel: ich lasse sie unverändert", "cella senza indirizzo": "Zelle ohne Adresse", "foglio {0} non trovato": "Blatt {0} nicht gefunden", "la riga si e' spostata nel file (rileggo e riprovo)": "die Zeile wurde in der Datei verschoben (lese neu und versuche es erneut)", "link SharePoint non valido": "ungültiger SharePoint-Link", "il file continua a cambiare, riprovo piu' tardi": "die Datei ändert sich ständig, ich versuche es später erneut", "il file non sembra un xlsx": "die Datei scheint keine xlsx zu sein", "XML del file Excel non leggibile": "XML der Excel-Datei nicht lesbar", "non riesco a rileggere il file SharePoint ({0})": "SharePoint-Datei kann nicht erneut gelesen werden ({0})", "Non trovo la riga dei titoli (CPT, chute, FNSku...) in questa scheda.": "Kopfzeile (CPT, chute, FNSku...) in diesem Blatt nicht gefunden.", "Collegato a: {0}.": "Verbunden mit: {0}.", "documento Quip": "Quip-Dokument", "Incolla il link del file SharePoint (Excel) qui sopra.": "Füge oben den Link zur SharePoint-Datei (Excel) ein.", "Leggo SharePoint...": "Lese SharePoint...", "Non riesco a leggere il file SharePoint ({0}). Controlla il link e di essere loggato a SharePoint in questo browser.": "SharePoint-Datei kann nicht gelesen werden ({0}). Prüfe den Link und ob du in diesem Browser bei SharePoint angemeldet bist.", "nessun foglio": "keine Blätter", "Letto, ma il file non ha fogli.": "Gelesen, aber die Datei hat keine Blätter.", "Letto da SharePoint · scheda {0}": "Aus SharePoint gelesen · Blatt {0}", "Letto da SharePoint, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Aus SharePoint gelesen, aber Blatt {0} nicht gefunden. Wähle eines aus der Liste.", "Incolla il link del documento Quip (quip-amazon.com/<codice>/...).": "Füge den Link zum Quip-Dokument ein (quip-amazon.com/<Code>/...).", "Leggo il Quip...": "Lese Quip...", "serve il token": "Token nötig", "risposta non valida": "ungültige Antwort", "Quip ha rifiutato il token. Incollane uno nuovo qui sotto.": "Quip hat den Token abgelehnt. Füge unten einen neuen ein.", "Quip chiede il token. Incollalo qui sotto (una volta sola).": "Quip verlangt den Token. Füge ihn unten ein (nur einmal).", "Non riesco a leggere il Quip (vedi i tentativi sotto). Scarica la risposta e mandamela.": "Quip kann nicht gelesen werden (siehe Versuche unten). Lade die Antwort herunter und schick sie mir.", "nessuna tabella nel documento": "keine Tabelle im Dokument", "Letto, ma non trovo nessuna tabella nel documento. Scarica la risposta e mandamela.": "Gelesen, aber ich finde keine Tabelle im Dokument. Lade die Antwort herunter und schick sie mir.", "Letto con il token · scheda {0}": "Mit dem Token gelesen · Blatt {0}", "Letto con il tuo login · scheda {0}": "Mit deinem Login gelesen · Blatt {0}", "Letto con il token, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Mit dem Token gelesen, aber Blatt {0} nicht gefunden. Wähle eines aus der Liste.", "Letto con il tuo login, ma non trovo la scheda {0}. Scegline una dall'elenco.": "Mit deinem Login gelesen, aber Blatt {0} nicht gefunden. Wähle eines aus der Liste.", "Sorgente: SharePoint. Incolla il link del file Excel e premi Leggi.": "Quelle: SharePoint. Füge den Link zur Excel-Datei ein und drücke Lesen.", "Sorgente: Quip.": "Quelle: Quip.", "Token cancellato.": "Token gelöscht.", "Incolla il link del file SharePoint (Excel) e premi Leggi.": "Füge den Link zur SharePoint-Datei (Excel) ein und drücke Lesen.", "Nome scheda": "Blattname", "Il nome della scheda del turno nel Quip o SharePoint. Vuoto = EARLY / LATE / NIGHT in base all'orario.": "Der Blattname der Schicht in Quip oder SharePoint. Leer = EARLY / LATE / NIGHT nach Uhrzeit.", " (al posto di un Customer Shipment)": " (statt eines Customer Shipment)", "il bin non ha la forma P-numero-codice: RoboScout non viene interrogato": "der Bin hat nicht die Form P-Nummer-Code: RoboScout wird nicht abgefragt", "RoboScout non conosce questo bin": "RoboScout kennt diesen Bin nicht", "RoboScout non da' il piano di questo bin": "RoboScout liefert keine Etage für diesen Bin", "piano di RoboScout non riconosciuto: \"{0}\"": "RoboScout-Etage nicht erkannt: „{0}“", "RoboScout ha risposto con errore {0}": "RoboScout hat mit Fehler {0} geantwortet", "(fai login su RoboScout in un'altra scheda)": "(melde dich in einem anderen Tab bei RoboScout an)", "risposta di RoboScout non leggibile (forse serve il login)": "RoboScout-Antwort nicht lesbar (evtl. Anmeldung nötig)", "RoboScout non raggiungibile (rete)": "RoboScout nicht erreichbar (Netzwerk)", "RoboScout non risponde (timeout)": "RoboScout antwortet nicht (Timeout)", "Piano non trovato per {0}: {1}": "Etage nicht gefunden für {0}: {1}", "Piano non trovato: {0}. Riprovo da solo ogni pochi secondi.": "Etage nicht gefunden: {0}. Ich versuche es alle paar Sekunden selbst erneut.", "Pezzo {0}/{1} ({2}): POPS offre {3} → {4}": "Stück {0}/{1} ({2}): POPS bietet {3} → {4}", "Pezzo {0}/{1} ({2}): POPS impone il bin {3}": "Stück {0}/{1} ({2}): POPS gibt den Bin {3} vor", "Usa al massimo 2 piani": "Höchstens 2 Etagen verwenden", "Con Ottimizza bin sceglie i 2 piani che bastano per tutte le righe, seguendo l'ordine sopra; poi ricerca bin e send runner restano su quei piani. Solo per questo magazzino.": "Mit Bin optimieren wählt es die 2 Etagen, die für alle Zeilen reichen, nach der Reihenfolge oben; danach bleiben Bin-Suche und Send Runner auf diesen Etagen. Nur für dieses Lager.", "Leggo l'inventario {0}/{1}": "Lese Bestand {0}/{1}", "Piani scelti: {0}": "Gewählte Etagen: {0}", "(non bastano 2 piani per tutte le righe)": "(2 Etagen reichen nicht für alle Zeilen)", "Ottimizza bin: {0} su {1} (piani {2})": "Bin optimieren: {0} auf {1} (Etagen {2})", "Piani {0}: {1} righe spostate": "Etagen {0}: {1} Zeilen verschoben", "POPS ha risposto {0} su {1}": "POPS hat mit {0} geantwortet auf {1}", "(sessione scaduta? riapri POPS)": "(Sitzung abgelaufen? POPS neu öffnen)", "Passo imprevisto ({0}):": "Unerwarteter Schritt ({0}):", "Inventario FC Research: ": "FC-Research-Bestand: ", "Inventario: ": "Bestand: ", "Inventario: {0} per {1}": "Bestand: {0} für {1}", "[solo {0}/{1} in inventario]": "[nur {0}/{1} im Bestand]", "Ottimizza bin: {0} su {1}": "Bin optimieren: {0} auf {1}", " (piano migliore)": " (bessere Etage)", " (su {0} controllate)": " (von {0} geprüften)", "{0} / {1} articoli da controllare": "{0} / {1} Artikel zu prüfen", "titolo ambiguo: nessun codice combacia con {0}": "mehrdeutiger Titel: kein Code passt zu {0}", "articolo non piu' in lista": "Artikel nicht mehr in der Liste", "(vuoto)": "(leer)", "Bin di default: {0} non disponibile, uso {1}": "Standard-Bin: {0} nicht verfügbar, verwende {1}", "ATTENZIONE: {0} non disponibile, send runner fatto da {1} | {2} - chiama {1}": "ACHTUNG: {0} nicht verfügbar, Send Runner aus {1} gemacht | {2} - {1} aufrufen", "PULIZIA OK": "BEREINIGUNG OK", "Connessione persa: riprovo tra {0} s": "Verbindung verloren: neuer Versuch in {0} s", "Connessione: {0} - riprovo tra {1} s": "Verbindung: {0} - neuer Versuch in {1} s", "{0} send runner visibili in POPS": "{0} Send Runner in POPS sichtbar", "{0} righe | {1} da fare | {2} selezionate | {3} fatte | {4} visibili in POPS": "{0} Zeilen | {1} offen | {2} ausgewählt | {3} erledigt | {4} in POPS sichtbar", "{0} ignorate (non in un bin)": "{0} ignoriert (nicht in einem Bin)", "Incolla: riconosciute colonne ": "Einfügen: erkannte Spalten ", "{0} gia' presenti (saltate)": "{0} schon vorhanden (übersprungen)", "Incolla: +{0}": "Einfügen: +{0}", "{0} gia' presenti": "{0} schon vorhanden", "Copia da \"{0}\" fino a status: clicca la riga da cui iniziare (quella riga compresa)": "Von „{0}“ bis status kopieren: klicke auf die Startzeile (diese Zeile eingeschlossen)", "Scegli cosa copiare": "Wähle, was kopiert wird", "Copia bin, mod, login e status: poi clicca la riga da cui partire": "Bin, mod, login und status kopieren: dann auf die Startzeile klicken", "Copia da una colonna: scegli prima la colonna di partenza": "Ab einer Spalte kopieren: wähle zuerst die Startspalte", "Copia {0}: clicca la riga da cui iniziare (quella riga compresa)": "{0} kopieren: klicke auf die Startzeile (diese Zeile eingeschlossen)", "Ricerca in corso...": "Suche läuft...", "Faccia {0} · bin {1} · lettera {2}": "Seite {0} · Bin {1} · Buchstabe {2}", "COPIATO!": "KOPIERT!", "Da fare: {0}": "Offen: {0}", "non considerate: {0}": "nicht berücksichtigt: {0}", "Saltata: ": "Übersprungen: ", "Mostro le prime 15 righe da fare su {0}.": "Ich zeige die ersten 15 offenen Zeilen von {0}.", "Si importa dalla riga {0} in poi (le righe sopra restano visibili, scorri in su).": "Import ab Zeile {0} (die Zeilen darüber bleiben sichtbar, nach oben scrollen).", "Nessuna riga da importare in questa scheda.": "Keine Zeilen zum Importieren in diesem Blatt.", "Il token non funziona più": "Der Token funktioniert nicht mehr", "Per scrivere sul Quip serve il token": "Zum Schreiben in Quip brauchst du den Token", "Il token è scaduto o non è valido. Creane uno nuovo, incollalo qui e premi Prosegui.": "Der Token ist abgelaufen oder ungültig. Erstelle einen neuen, füge ihn hier ein und drücke Weiter.", "Crea il token, incollalo qui e premi Prosegui: la scrittura sul Quip si accende da sola.": "Erstelle den Token, füge ihn hier ein und drücke Weiter: das Schreiben in Quip schaltet sich von selbst ein.", "Si fa una sola volta. Lo script sceglie da solo la scheda (EARLY, LATE o NIGHT) in base all'orario.": "Das machst du nur einmal. Das Skript wählt das Blatt (EARLY, LATE oder NIGHT) selbst nach Uhrzeit.", "foglio {0} non trovato nel file": "Blatt {0} nicht in der Datei gefunden", "foglio {0}: percorso non trovato": "Blatt {0}: Pfad nicht gefunden", "XML del foglio {0} mancante": "XML von Blatt {0} fehlt", "{0} ({1} righe)": "{0} ({1} Zeilen)", "(non letta)": "(nicht gelesen)", "Ferma registrazione": "Aufnahme stoppen", "Sta registrando": "Aufnahme läuft", "Ferma": "Gestoppt", "risposte di POPS salvate: {0}": "gespeicherte POPS-Antworten: {0}", "(tiene le ultime {0})": "(behält die letzten {0})", "Registrazione POPS accesa": "POPS-Aufnahme an", "Registrazione POPS fermata": "POPS-Aufnahme gestoppt", "lavora normalmente, poi Ferma e Scarica": "arbeite normal, dann Stoppen und Herunterladen", "{0} risposte salvate: premi Scarica registrazione": "{0} Antworten gespeichert: drücke Aufnahme herunterladen", "Quip ha risposto {0}: {1}": "Quip hat mit {0} geantwortet: {1}", "Scrivo \"m\" nella colonna status del foglio {0}, righe {1}-{2} (devono essere vuote). Procedo?": "Ich schreibe „m“ in die Spalte status von Blatt {0}, Zeilen {1}-{2} (müssen leer sein). Fortfahren?", " - controlla di essere loggato a SharePoint e il link del file": " - prüfe, ob du bei SharePoint angemeldet bist, und den Link der Datei", "Quip: nessuna lettura riuscita da più di {0} minuti": "Quip: seit mehr als {0} Minuten kein erfolgreiches Lesen", "Clicca per scrivere la descrizione": "Klicke, um die Beschreibung zu schreiben", "Login di chi preleva questi bin (turno {0}).\nLo scrivo nella colonna login del Quip.": "Login der Person, die diese Bins entnimmt (Schicht {0}).\nIch schreibe es in die Spalte login in Quip.", "Login non valido: scrivi solo lettere e numeri (es. pregnm).": "Ungültiges Login: nur Buchstaben und Zahlen (z. B. pregnm).", "Aztec: bin di default su {0} righe": "Aztec: Standard-Bin in {0} Zeilen", "{0} bin sostituiti richiamati": "{0} ersetzte Bins zurückgerufen", "Aztec: login {0} su {1} righe": "Aztec: Login {0} in {1} Zeilen", "Aztec {0}: {1} bin selezionati": "Aztec {0}: {1} Bins ausgewählt", "({0} tolti)": "({0} entfernt)", "clicca un bin evidenziato per toglierlo o rimetterlo": "klicke auf einen markierten Bin, um ihn zu entfernen oder wieder hinzuzufügen", "Tolto: clicca per rimetterlo": "Entfernt: klicken, um ihn wieder hinzuzufügen", "Nel codice Aztec: clicca per toglierlo": "Im Aztec-Code: klicken, um ihn zu entfernen", "Bin di default su {0} righe": "Standard-Bin in {0} Zeilen", "Avevi chiamato {0} ma POPS non lo offriva: usato {1}. Chiama questo bin (puoi rifare l'Aztec).": "Du hattest {0} aufgerufen, aber POPS bot ihn nicht an: {1} verwendet. Rufe diesen Bin auf (du kannst den Aztec neu erstellen).", "Bin trovati in inventario per coprire la quantita' (provvisori finche' non fai il send runner)": "Bins im Bestand gefunden, um die Menge abzudecken (vorläufig bis zum Send Runner)", "Bin trovato in inventario ({0}), provvisorio finche' non fai il send runner": "Bin im Bestand gefunden ({0}), vorläufig bis zum Send Runner", "piano trovato da RoboScout": "Etage von RoboScout gefunden", "piano?": "Etage?", "Aggiorno da SharePoint...": "Aktualisiere aus SharePoint...", "Cancello le {0} righe fatte?": "Die {0} erledigten Zeilen löschen?", "Modalita' giorno": "Tagmodus", " e Auto": " und Auto", " (Auto resta spento)": " (Auto bleibt aus)", "Bin + mod + login + status": "Bin + mod + login + status", "annullata": "storniert", "move normale": "normaler Move", "senza FNSku": "ohne FNSku", "gia' con status": "schon mit status", "gia' lavorata": "schon bearbeitet", "separatore": "Trenner", "rete": "Netzwerk", "Titolo": "Titel", "Scegli magazzino": "Lager wählen"}};
    function t(s) { if (s == null) { return s; } var d = I18N[LANG]; if (!d) { return s; } if (d[s] !== undefined) { return d[s]; } if (typeof s === 'string' && s.normalize) { var nc = s.normalize('NFC'), nd = s.normalize('NFD'); if (d[nc] !== undefined) { return d[nc]; } if (d[nd] !== undefined) { return d[nd]; } } return s; }
    function tf(s) { var a = arguments; return t(s).replace(/\{(\d)\}/g, function (m, i) { var v = a[Number(i) + 1]; return v == null ? '' : String(v); }); }
    function langName(code) { for (var i = 0; i < LANGS.length; i++) { if (LANGS[i][0] === code) { return LANGS[i][1]; } } return code; }
    // ===========================================================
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
                    if (r.status !== 200) { reject(new Error(tf('POPS ha risposto {0} su {1}', r.status, path) + (r.status === 401 || r.status === 403 ? ' ' + t('(sessione scaduta? riapri POPS)') : ''))); return; }
                    try { resolve(JSON.parse(r.responseText)); }
                    catch (e) { reject(new Error(t('Risposta di POPS non valida su ') + path)); }
                },
                onerror: function () { recAdd(path, body, 0, t('errore di rete')); reject(new Error(t('Errore di rete verso POPS'))); },
                ontimeout: function () { recAdd(path, body, 0, 'timeout'); reject(new Error(t('POPS non risponde (timeout)'))); }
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
        return new Error(tf('Passo imprevisto ({0}):', where) + ' ' + (lmsKeys(res).join(', ') || t('nessun testo')) +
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
    var floorCache = {}, floorPending = {}, floorFail = {}, floorWhy = {}, floorLogged = {}, rsActive = 0, rsWait = [];   // floorWhy: perche' il piano di un bin non e' arrivato (v2.4)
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
    function cartAuto() { var sh = curShiftObj(); return sh ? sh.cont : ''; }   // container del turno in corso (orari configurati)
    function shiftNow() { var sh = curShiftObj(); return sh ? sheetOfShift(sh) : 'EARLY'; }   // scheda del turno in corso (di default EARLY / LATE / NIGHT)
    function currentCart() { return cartMode === 'auto' ? cartAuto() : (CARTS[cartMode] || cartAuto()); }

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
    var FCR_PRODUCT = FCR + '/' + BUILDING + '/results/product?s=';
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
            var fin = false, wd = setTimeout(function () { resolve([]); }, 25000);   // v2.6: se la richiesta resta appesa (nessuna risposta, nessun timeout) non blocco la ricerca bin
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
                    if (fcrFail[code] === 1) { addLog('FC Research: ' + code + t(' non letto (') + t(res.err) + ')'); }
                    continue;
                }
                fcrCache[code] = { t: res.title || '', at: Date.now() };
                fcrSave();
                if (res.title) {
                    var n = fcrApply();
                    addLog(t('FC Research: descrizione trovata per ') + code);
                    if (n) { save(); computeClaims(); renderTable(); }
                }
            }
        } finally { fcrBusy = false; }
    }

    // ---- v2.90: bin mancante da FC Research (inventario) ----
    var FCR_INV = FCR + '/' + BUILDING + '/results/inventory?s=';
    var binBusy = false, binBusyAt = 0, binWaitLog = 0;
    var optBusy = false;   // "Ottimizza bin" in corso
    var optEverRun = false;   // true dopo la prima ricerca di "Ottimizza bin" (serve per il colore verde)
    var optPausedAuto = false;   // true se Ottimizza ha messo in pausa l'Auto e deve riprenderlo a fine ricerca (Stop lo annulla)
    function invClean(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
    // v3.4: FC Research manda l'inventario a pezzi (in fondo alla pagina c'e' un "pagination-token" se ce ne sono altri):
    // con molti codici X00... i bin UNOWNED stanno nei pezzi successivi, che il browser carica scorrendo.
    // Qui leggo anche quelli. Il modo di chiedere il pezzo dopo non e' documentato: provo piu' modi e ricordo quello che funziona.
    var fcrPageMode = '';
    try { fcrPageMode = String(GM_getValue('sra_fcr_pagemode', '') || ''); } catch (e) { fcrPageMode = ''; }
    var fcrPageLog = [];   // tentativi dell'ultima lettura (per la diagnosi)
    function fcrReq(o) {
        return new Promise(function (res) {
            var done = false, wd = setTimeout(function () { fin({ status: 0, text: '', err: 'timeout' }); }, 25000);
            function fin(v) { if (done) { return; } done = true; clearTimeout(wd); res(v); }
            try {
                GM_xmlhttpRequest(Object.assign({ method: 'GET', timeout: 20000,
                    onload: function (r) { fin({ status: r.status, text: String(r.responseText || ''), url: String(r.finalUrl || '') }); },
                    onerror: function () { fin({ status: 0, text: '', err: 'rete' }); },
                    onabort: function () { fin({ status: 0, text: '', err: 'abort' }); },
                    ontimeout: function () { fin({ status: 0, text: '', err: 'timeout' }); } }, o));
            } catch (e) { fin({ status: 0, text: '', err: e.message }); }
        });
    }
    // legge un pezzo di inventario: intestazioni (se ci sono), righe (celle) e segnalibro per il pezzo dopo
    function invParse(html) {
        html = String(html || '');
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var table = doc.querySelector('table#table-inventory');
        if (!table && /<tr[\s>]/i.test(html) && !/<table[\s>]/i.test(html)) { table = new DOMParser().parseFromString('<table><tbody>' + html + '</tbody></table>', 'text/html').querySelector('table'); }
        var tk = doc.querySelector('.pagination-token');
        var out = { doc: doc, table: !!table, hs: [], rows: [], token: tk ? String(tk.textContent || '').trim() : null };
        if (!table) {
            // risposta in JSON con dentro l'HTML delle righe
            try { var j = JSON.parse(html); var hj = j && (j.html || j.content || j.rows || j.data); if (typeof hj === 'string' && /<tr/i.test(hj)) { var o2 = invParse(hj); if (j.nextToken !== undefined && o2.token === null) { o2.token = typeof j.nextToken === 'string' ? j.nextToken : JSON.stringify(j.nextToken); } return o2; } } catch (e) { /* non e' JSON */ }
            return out;
        }
        out.hs = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) { return invClean(th.textContent); });
        var trs = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
        if (!trs.length) { trs = Array.prototype.slice.call(table.querySelectorAll('tr')).filter(function (tr) { return tr.querySelector('td'); }); }
        out.rows = trs.map(function (tr) { return Array.prototype.map.call(tr.querySelectorAll('td'), function (td) { return invClean(td.textContent); }); }).filter(function (c) { return c.length; });
        return out;
    }
    function tokMore(tok) {
        if (tok === null || tok === undefined) { return false; }
        var t = String(tok).trim();
        if (!t || /^(false|null|undefined)$/i.test(t)) { return false; }
        if (/^true$/i.test(t)) { return true; }
        try { var j = JSON.parse(t); var r = (j && j.request) || j; return !!(r && r.nextToken); } catch (e) { return true; }
    }
    // modi di chiedere il pezzo successivo
    function nextReqs(code, tok) {
        var base = FCR + '/' + BUILDING + '/results/inventory', q = FCR_INV + encodeURIComponent(code), j = null, rq = null;
        try { j = JSON.parse(tok); rq = (j && j.request) || j; } catch (e) { j = null; }
        var nt = rq && rq.nextToken ? (typeof rq.nextToken === 'string' ? rq.nextToken : JSON.stringify(rq.nextToken)) : '';
        var L = [];
        if (nt) {
            L.push({ m: 'get-nextToken', o: { method: 'GET', url: q + '&nextToken=' + encodeURIComponent(nt) } });
            L.push({ m: 'post-json', o: { method: 'POST', url: base, headers: { 'Content-Type': 'application/json' }, data: JSON.stringify(rq) } });
            L.push({ m: 'post-json-s', o: { method: 'POST', url: q, headers: { 'Content-Type': 'application/json' }, data: JSON.stringify(rq) } });
            L.push({ m: 'post-form', o: { method: 'POST', url: q, headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, data: 'nextToken=' + encodeURIComponent(nt) } });
            L.push({ m: 'get-token', o: { method: 'GET', url: q + '&token=' + encodeURIComponent(nt) } });
        }
        L.push({ m: 'repeat', o: { method: 'GET', url: q } });   // segnalibro "true": a volte basta richiedere la stessa pagina
        if (fcrPageMode) { L.sort(function (a, b) { return (a.m === fcrPageMode ? 0 : 1) - (b.m === fcrPageMode ? 0 : 1); }); }
        return L;
    }
    async function fcrInv(code) {
        var dbg = fcrInvDbg = { code: code };
        fcrPageLog = []; fcrInvRaw = '';
        var r = null;
        for (var tries = 0; tries < 2; tries++) {
            r = await fcrReq({ url: FCR_INV + encodeURIComponent(code) });
            if (r.status === 200) { break; }
            await qwSleep(800);
        }
        dbg.http = r.status; dbg.url = String(r.url || '').slice(0, 90); dbg.len = r.text.length; fcrInvRaw = r.text;
        if (r.status !== 200) { dbg.err = r.err || ('HTTP ' + r.status); return { ok: false, err: r.err || ('HTTP ' + r.status) }; }
        try {
            var p = invParse(r.text);
            dbg.title = String(p.doc.title || '').slice(0, 60); dbg.table = p.table; dbg.tables = p.doc.querySelectorAll('table').length;
            dbg.ids = Array.prototype.map.call(p.doc.querySelectorAll('table[id]'), function (x) { return x.id; }).join(',').slice(0, 80);
            if (!p.table) { return { ok: true, bins: [] }; }
            var hs = p.hs, rows = p.rows.slice(), seenRow = {};
            rows.forEach(function (c) { seenRow[c.join('\u0001')] = (seenRow[c.join('\u0001')] || 0) + 1; });
            fcrPageLog.push('pezzo 1: ' + p.rows.length + ' righe, segnalibro ' + (p.token === null ? 'nessuno' : String(p.token).slice(0, 40)));
            // pezzi successivi
            var tok = p.token, t0 = Date.now();
            for (var pg = 2; pg <= 15 && tokMore(tok) && Date.now() - t0 < 40000; pg++) {
                var got = null, reqs = nextReqs(code, tok);
                for (var k = 0; k < reqs.length && !got; k++) {
                    if (reqs[k].m === 'repeat') { await qwSleep(1200); }
                    var rr = await fcrReq(reqs[k].o);
                    var pp = rr.status === 200 ? invParse(rr.text) : null;
                    var fresh = pp ? pp.rows.filter(function (c) { var kk = c.join('\u0001'); return !seenRow[kk]; }) : [];
                    fcrPageLog.push('pezzo ' + pg + ' ' + reqs[k].m + ': http ' + rr.status + (rr.err ? ' ' + rr.err : '') + ', ' + rr.text.length + ' car., ' + (pp ? pp.rows.length + ' righe (' + fresh.length + ' nuove)' : '-') + (pp && pp.token !== null ? ', segnalibro ' + String(pp.token).slice(0, 30) : ''));
                    if (fcrInvPages.length < 6) { fcrInvPages.push('--- pezzo ' + pg + ' ' + reqs[k].m + ' http ' + rr.status + ' ---\n' + rr.text.slice(0, 4000)); }
                    if (fresh.length) {
                        got = pp;
                        fresh.forEach(function (c) { seenRow[c.join('\u0001')] = 1; rows.push(c); });
                        if (fcrPageMode !== reqs[k].m) { fcrPageMode = reqs[k].m; try { GM_setValue('sra_fcr_pagemode', fcrPageMode); } catch (e) { /* niente */ } }
                    }
                }
                if (!got) { break; }   // nessun modo ha dato righe nuove: mi fermo con quelle che ho
                tok = got.token;
            }
            dbg.pages = fcrPageLog.length;
            function col(re, fb) { var i = hs.findIndex(function (h) { return re.test(h); }); return i >= 0 ? i : fb; }
            var iC = col(/^(container|contenitore)/i, 0), iQ = col(/^(quantit|qty|quantity|units?)/i, 5), iD = col(/^dispos/i, 6), iO = col(/^(owner|propriet|cliente|consumer)/i, 7);
            var iL = col(/^(lpn|licen|targa)/i, 4);
            dbg.hs = hs.join(' | ').slice(0, 200); dbg.n = rows.length; dbg.idx = [iC, iQ, iD, iO, iL].join(',');
            dbg.first = rows[0] ? rows[0].map(function (x) { return x.slice(0, 25); }).join(' | ').slice(0, 220) : '';
            var out = [], skip = [];   // righe scartate: perche' (per il log)
            rows.forEach(function (c) {
                var cont = c[iC] || '', disp = String(c[iD] || '').toUpperCase(), own = String(c[iO] || '').toUpperCase();
                var qty = parseInt(String(c[iQ] || '1').replace(/[^\d]/g, ''), 10) || 1;   // pezzi in quel bin
                var lpn = String(c[iL] || '').trim();                                      // LPN del pezzo (se presente)
                if (!/^P-/i.test(cont)) { skip.push(cont + ' (non P-)'); return; }           // solo bin veri P-
                if (disp !== 'SELLABLE') { skip.push(cont + ' ' + disp); return; }           // solo SELLABLE
                if (own !== 'UNOWNED' && own !== 'CUSTOMER_SHIPMENT') { skip.push(cont + ' ' + own); return; }
                out.push({ bin: cont.toUpperCase(), owner: own === 'UNOWNED' ? 'unow' : 'cust', qty: qty, lpn: lpn });
            });
            // bin unici PER OWNER, sommando le quantita' e raccogliendo gli LPN
            // (prima un bin con pezzi sia UNOWNED sia CUSTOMER_SHIPMENT prendeva l'owner della prima riga)
            var seen = {}, uniq = [];
            out.forEach(function (b) {
                var key = b.bin + '|' + b.owner;
                if (!seen[key]) { seen[key] = { bin: b.bin, owner: b.owner, qty: 0, lpns: [] }; uniq.push(seen[key]); }
                seen[key].qty += b.qty;
                if (b.lpn && seen[key].lpns.indexOf(b.lpn) < 0) { seen[key].lpns.push(b.lpn); }
            });
            dbg.rows = out.length; dbg.bins = uniq.length;
            return { ok: true, bins: uniq, skip: skip, nrows: rows.length };
        } catch (e) { return { ok: false, err: e.message }; }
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
    var fcrInvDbg = null, fcrInvRaw = '', fcrInvPages = [];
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
        var code = window.prompt(t('FNSku da provare su FC Research'), nb[0] ? nb[0].fnsku : '');
        if (!code) { return; }
        code = String(code).trim().toUpperCase();
        D('leggo FC Research per ' + code + ' (' + FCR_INV + code + ')');
        fcrInvDbg = null; fcrInvRaw = ''; fcrInvPages = [];
        var res = await fcrInv(code);
        fcrPageLog.forEach(function (x) { D(x); });
        if (fcrPageMode) { D('modo per i pezzi successivi: ' + fcrPageMode); }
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
        // come chiede FC Research i pezzi successivi: cerco "pagination" negli script della pagina dei risultati
        var jsInfo = [];
        try {
            var rp = await fcrReq({ url: FCR + '/' + BUILDING + '/results?s=' + encodeURIComponent(code) });
            var srcs = [], m, re = /<script[^>]+src=["']([^"']+)["']/gi;
            while ((m = re.exec(rp.text))) { srcs.push(m[1]); }
            jsInfo.push('pagina risultati: http ' + rp.status + ', ' + rp.text.length + ' car., script: ' + srcs.length);
            var inl = rp.text.match(/[^\n]{0,300}pagination[^\n]{0,600}/gi) || [];
            inl.slice(0, 5).forEach(function (x) { jsInfo.push('[pagina] ' + x); });
            for (var si = 0; si < srcs.length && si < 25; si++) {
                var u = srcs[si]; if (/^\/\//.test(u)) { u = 'https:' + u; } else if (/^\//.test(u)) { u = FCR + u; } else if (!/^https?:/i.test(u)) { u = FCR + '/' + BUILDING + '/' + u; }
                var rs = await fcrReq({ url: u });
                var hits = [], idx = -1, tx = rs.text;
                while ((idx = tx.search(/pagination|nextToken/i)) >= 0 && hits.length < 6) { hits.push(tx.slice(Math.max(0, idx - 500), idx + 900)); tx = tx.slice(idx + 900); }
                jsInfo.push('script ' + u + ' -> http ' + rs.status + (rs.err ? ' ' + rs.err : '') + ', ' + rs.text.length + ' car., trovati ' + hits.length);
                hits.forEach(function (x) { jsInfo.push('    ...' + x + '...'); });
            }
        } catch (e) { jsInfo.push('errore: ' + e.message); }
        // file da scaricare: righe DIAG + pagina di FC Research cosi' come l'ha ricevuta lo script
        var txt = 'SRA diagnosi ricerca bin - ' + new Date().toString() + '\n\n' + lines.join('\n') + '\n\n===== PAGINA RICEVUTA DA FC RESEARCH (' + code + ') =====\n' + (fcrInvRaw || '(niente)') +
            '\n\n===== PEZZI SUCCESSIVI =====\n' + (fcrInvPages.join('\n\n') || '(nessuno)') + '\n\n===== SCRIPT DI FC RESEARCH =====\n' + jsInfo.join('\n');
        var blob = new Blob([txt], { type: 'text/plain' }), a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = 'sra_diagnosi_' + code + '_' + new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19) + '.txt';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
        D('file scaricato: ' + a.download);
    }
    async function binKick(force) {   // force: da Ottimizza bin, cerca anche se "Cerca il bin mancante" e' spento
        if (binBusy && Date.now() - binBusyAt > 180000) { binBusy = false; addLog(t('Inventario FC Research: ricerca bloccata da 3 minuti, riparto')); }   // v2.6: mai bloccata per sempre
        if ((binBusy || running) && (binSearchOn || force) && rows.some(needsBin) && Date.now() - binWaitLog > 60000) {   // diagnostica: perche' non cerca
            binWaitLog = Date.now();
            addLog(tf('Inventario: ricerca bin in attesa ({0})', binBusy ? t('ricerca precedente ancora in corso') : (t('operazione in corso: ') + mode)));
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

                addLog(tf('Inventario: cerco il bin di {0} su FC Research', startCode));
                var res = await fcrInv(startCode);
                if (!res.ok) { group.forEach(function (x) { x.binTried = false; x.binSearching = false; }); renderTable(); addLog(t('Inventario FC Research: ') + startCode + t(' non letto (') + t(res.err) + ')'); break; }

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
                function byFloor(a, b) { return ((floorCache[a.bin] === undefined ? 999 : floorRank(floorCache[a.bin])) - (floorCache[b.bin] === undefined ? 999 : floorRank(floorCache[b.bin]))) || ((b.qty || 1) - (a.qty || 1)); }   // v2.4: stesso piano -> prima il bin con piu' pezzi (con quantita' 2 un bin da 2 invece di due bin da 1)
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
                        addLog(tf('Inventario: {0} per {1}', pbins.map(function (b) { return b.bin; }).join(', '), row.title || row.fnsku) + (pvia ? ' (via ' + pvia + ')' : '') + (need > 0 ? ' ' + tf('[solo {0}/{1} in inventario]', need0 - need, need0) : ''));
                    } else {
                        // nessun pezzo per questa riga: o l'articolo non c'e' (0 bin), o i pezzi non bastano per tutte le righe -> Not in inv.
                        row.notInInv = true; row.preBins = []; row.foundVia = ''; row.invShort = null; row.onlyCust = onlyCust; row.invLpn = '';
                        addLog(t('Inventario: ') + startCode + (anyInInv ? t(' pezzi insufficienti: riga marcata Not in inv.') : t(' non in inventario (nessun bin P-)')) + (!anyInInv && res.skip && res.skip.length ? ' \u2014 ' + tf('{0} righe in FC Research scartate: {1}', res.skip.length, res.skip.slice(0, 6).join(', ')) : ''));
                    }
                }
                save(); computeClaims(); renderTable();
            }
        } catch (e) { addLog(tf('Inventario: errore nella ricerca bin ({0})', (e && e.message) || e)); }   // prima un errore qui non lasciava traccia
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
    // v2.4: "Usa al massimo 2 piani". Legge l'inventario UNOWNED di tutte le righe aperte, sceglie il gruppo di piani piu'
    // piccolo che basta per tutte (a parita' di numero, il migliore secondo l'ordine dei piani), poi sposta su quei
    // piani i bin che si possono spostare (come Ottimizza bin). Le righe del send runner seguono i piani scelti.
    async function invUnowned(code) {
        var out = { unow: [], owner: {}, lpn: {} }, tried = [code];
        function soak(bb, via) {
            bb.forEach(function (b) {
                var k = b.bin.toUpperCase();
                if (b.owner && out.owner[k] !== 'unow') { out.owner[k] = b.owner; }
                if (b.lpns && b.lpns.length) { out.lpn[k] = (out.lpn[k] || []).concat(b.lpns); }
                if (b.owner === 'unow') { out.unow.push({ bin: k, qty: b.qty || 1, via: via }); }
            });
        }
        var res = await fcrInv(code);
        if (res.ok) { soak(res.bins, ''); }
        var alt = await fcrAltCodes(code);
        for (var i = 0; i < alt.length; i++) {
            if (tried.indexOf(alt[i]) >= 0) { continue; }
            tried.push(alt[i]);
            var r2 = await fcrInv(alt[i]);
            if (r2.ok) { soak(r2.bins, alt[i]); }
        }
        return out;
    }
    async function planTwoFloors() {
        var open = rows.filter(function (r) { return r.fnsku && r.done < r.qty && !isQok(r) && !r.login; });
        if (!open.length) { setMsg('idle', 'Ottimizza bin', 'Nessuna riga da ottimizzare'); return; }
        var codes = []; open.forEach(function (r) { var c = String(r.fnsku).toUpperCase(); if (codes.indexOf(c) < 0) { codes.push(c); } });
        var inv = {};
        for (var i = 0; i < codes.length; i++) {
            setMsg('work', 'Ottimizza bin...', tf('Leggo l\'inventario {0}/{1}', i + 1, codes.length));
            inv[codes[i]] = await invUnowned(codes[i]);
        }
        var allBins = []; codes.forEach(function (c) { inv[c].unow.forEach(function (b) { allBins.push(b.bin); }); });
        open.forEach(function (r) { if (r.bin) { allBins.push(String(r.bin).toUpperCase()); } });
        await ensureFloors(allBins, 10000);
        function fl(bin) { var f = floorCache[String(bin).toUpperCase()]; return f === undefined ? null : f; }
        // piani obbligati: righe con bin di default, o articoli senza UNOWNED da nessuna parte (restano dove sono)
        var fixed = [], need = {};
        open.forEach(function (r) {
            var c = String(r.fnsku).toUpperCase(), f0 = r.bin ? fl(r.bin) : null;
            if (r.forced || !inv[c].unow.length) { if (f0 !== null && f0 !== 1 && fixed.indexOf(f0) < 0) { fixed.push(f0); } return; }
            need[c] = (need[c] || 0) + Math.max(0, r.qty - r.done);
        });
        function covers(S) {
            return Object.keys(need).every(function (c) {
                var tot = 0, inS = 0;
                inv[c].unow.forEach(function (b) { var f = fl(b.bin); tot += b.qty; if (f !== null && (f === 1 || S.indexOf(f) >= 0)) { inS += b.qty; } });
                return inS >= Math.min(need[c], tot);   // se l'UNOWNED non basta comunque, basta coprire quello che c'e'
            });
        }
        var F = prio.filter(function (f) { return f !== 1; }), best = null;   // Palletland non conta tra i 2 piani: resta sempre ammessa
        for (var m = 1; m < (1 << F.length); m++) {
            var S = F.filter(function (f, k) { return m & (1 << k); });
            if (!fixed.every(function (f) { return S.indexOf(f) >= 0; }) || !covers(S)) { continue; }
            var key = S.map(prioRank).sort(function (a, b) { return a - b; });
            if (!best || S.length < best.S.length || (S.length === best.S.length && key.join(',') < best.key.join(','))) { best = { S: S, key: key }; }
        }
        if (best && !best.S.length) { best = null; }
        if (!best) { setMsg('idle', 'Ottimizza bin', 'Niente da ottimizzare'); return; }
        planFloors = best.S.slice().sort(function (a, b) { return prioRank(a) - prioRank(b); });
        planKey = shiftKey(); savePlan();
        var names = planFloors.map(function (f) { return pianoFromFloor(f, 'A'); }).join(' + ') + (prio.indexOf(1) >= 0 ? ' (+ Palletland)' : '');
        addLog(tf('Piani scelti: {0}', names) + (planFloors.length > 2 ? ' ' + t('(non bastano 2 piani per tutte le righe)') : ''));
        // sposto i bin delle righe che si possono spostare (non send runner di SRA, non bin di default, senza login)
        var reserved = {}, moved = 0;
        function left(b) { return b.qty - (reserved[b.bin] || 0); }
        var movable = open.filter(function (r) { return r.bin && !(r.claims && r.claims.length) && !r.forced && inv[String(r.fnsku).toUpperCase()].unow.length; });
        // prima tengo le righe che sono gia' su un piano scelto con un bin UNOWNED che basta
        var todo = [];
        movable.forEach(function (r) {
            var c = String(r.fnsku).toUpperCase(), cur = String(r.bin).toUpperCase(), n = Math.max(0, r.qty - r.done);
            var b = inv[c].unow.filter(function (x) { return x.bin === cur; })[0], f = fl(cur);
            if (b && f !== null && (f === 1 || planFloors.indexOf(f) >= 0) && left(b) >= n) { reserved[cur] = (reserved[cur] || 0) + n; return; }
            todo.push(r);
        });
        todo.forEach(function (r) {
            var c = String(r.fnsku).toUpperCase(), n = Math.max(0, r.qty - r.done), pbins = [], pvia = '';
            var pool = inv[c].unow.filter(function (b) { var f = fl(b.bin); return f !== null && (f === 1 || planFloors.indexOf(f) >= 0); })
                .sort(function (a, b) { return (prioRank(fl(a.bin)) - prioRank(fl(b.bin))) || (b.qty - a.qty); });
            var take0 = [];
            for (var k = 0; k < pool.length && n > 0; k++) {
                var av = left(pool[k]); if (av <= 0) { continue; }
                var tk = Math.min(av, n); n -= tk; take0.push({ b: pool[k], n: tk });
            }
            if (n > 0 || !take0.length) { return; }   // non coperta sui piani scelti: resta com'e'
            take0.forEach(function (x) { reserved[x.b.bin] = (reserved[x.b.bin] || 0) + x.n; pbins.push({ bin: x.b.bin, owner: 'unow', n: x.n }); if (x.b.via && !pvia) { pvia = x.b.via; } });
            if (pbins.length === 1 && pbins[0].bin === String(r.bin).toUpperCase()) { return; }
            r.preBins = pbins; r.bin = pbins[0].bin; r.preOwner = 'unow'; r.notInInv = false; r.foundVia = pvia; r.onlyCust = false;
            r.invLpn = (inv[c].lpn[pbins[0].bin] || []).join(', ');
            r.optimized = true; r.optTried = true;
            var nf = fl(pbins[0].bin); r.mod = nf === null ? '' : pianoFromFloor(nf, 'A'); r.modFound = nf !== null;
            addLog(tf('Ottimizza bin: {0} su {1} (piani {2})', r.title || r.fnsku, pbins.map(function (b) { return b.bin; }).join(', '), names));
            moved++;
        });
        save(); computeClaims(); renderTable();
        setMsg(moved ? 'ok' : 'idle', 'Ottimizza bin', tf('Piani {0}: {1} righe spostate', names, moved));
    }
    async function optimizeBins() {
        if (optBusy) { return; }
        optPausedAuto = false;
        // righe senza bin (es. incollato solo l'FNSku): prima cerco il bin su FC Research, anche se la ricerca automatica e' spenta
        var noBin = rows.filter(function (r) { return r.fnsku && !r.bin && r.done < r.qty && !(r.bins && r.bins.length) && !isQok(r) && !(r.preBins && r.preBins.length); });
        if (noBin.length && !running) {
            if (binBusy) { setMsg('work', 'Ottimizza bin', 'Ricerca dei bin su FC Research gia\' in corso, aspetta'); return; }
            noBin.forEach(function (r) { r.binTried = false; r.notInInv = false; });
            setMsg('work', 'Ottimizza bin', tf('{0} righe senza bin: le cerco su FC Research', noBin.length));
            await binKick(true);
            var got = noBin.filter(function (r) { return r.bin; }).length;
            if (!max2On() && !optTargets().length) { setMsg(got ? 'ok' : 'bad', 'Ottimizza bin', tf('Bin trovato per {0} righe su {1}', got, noBin.length)); return; }
        }
        if (!max2On() && !optTargets().length) { setMsg('idle', 'Ottimizza bin', running ? 'Niente da ottimizzare (Auto resta acceso)' : 'Nessuna riga da ottimizzare'); return; }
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
            if (max2On()) { await planTwoFloors(); optEverRun = true; return; }   // v2.4: "Usa al massimo 2 piani"
            var targets = optTargets();   // ricalcolo dopo la pausa: l'ultimo send runner puo' aver cambiato qualche riga
            if (!targets.length) { setMsg('idle', 'Ottimizza bin', 'Niente da ottimizzare'); return; }
            await ensureFloors(targets.map(function (r) { return r.bin; }), 8000);
            var reserved = {}, moved = 0, checked = 0;
            for (var i = 0; i < targets.length; i++) {
                var r = targets[i];
                if (r.done >= r.qty || isQok(r) || (r.claims && r.claims.length) || r.login || r.forced || !r.bin) { continue; }   // cambiata durante la pausa dell'Auto
                var curFloor = floorCache[String(r.bin).toUpperCase()];
                // v2.4: anche col piano ignoto o gia' in cima controllo l'inventario, perche' un bin Customer Shipment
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
                // Altrimenti solo UNOWNED su piano MIGLIORE del bin attuale. Sempre ordinati per gerarchia.
                var wasCust = binOwner[String(r.bin).toUpperCase()] === 'cust';
                var better = unow.filter(function (b) {
                    if (b.bin.toUpperCase() === String(r.bin).toUpperCase()) { return false; }
                    if (wasCust) { return true; }
                    var f = floorCache[b.bin.toUpperCase()];
                    return curFloor !== undefined && f !== undefined && prioRank(f) < prioRank(curFloor);
                });
                function rk(b) { var f = floorCache[b.bin.toUpperCase()]; return f === undefined ? 999 : prioRank(f); }
                better.sort(function (a, b) { return (rk(a) - rk(b)) || ((b.qty || 1) - (a.qty || 1)); });   // stesso piano: prima il bin con piu' pezzi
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
                    // v2.4: piano del nuovo bin non ancora noto: tolgo il mod del bin di PS (sarebbe sbagliato) e lo cerco.
                    // Finche' manca il mod il bin non si scrive nel Quip / SharePoint.
                    r.mod = ''; r.modFound = false;
                    (function (rr, bb) { lookupFloor(bb).then(function (f) { if (f !== null && rr.bin === bb) { rr.mod = pianoFromFloor(f, 'A'); rr.modFound = true; save(); renderTable(); } }); })(r, r.bin);
                }
                addLog(tf('Ottimizza bin: {0} su {1}', r.title || r.fnsku, pbins.map(function (b) { return b.bin; }).join(', ')) + (wasCust ? t(' (al posto di un Customer Shipment)') : t(' (piano migliore)')) + (pvia ? ' [via ' + pvia + ']' : ''));
                moved++;
            }
            save(); computeClaims(); renderTable();
            setMsg(moved ? 'ok' : 'idle', 'Ottimizza bin', moved + (moved === 1 ? t(' riga spostata') : t(' righe spostate')) + (checked ? tf(' (su {0} controllate)', checked) : ''));
            optEverRun = true;   // da qui il pulsante puo' diventare verde (finche' non arrivano righe nuove)
        } catch (e) {
            addLog(t('Ottimizza bin: errore ') + (e && e.message ? e.message : e)); setMsg('bad', 'Ottimizza bin', 'Errore durante la ricerca');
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
                setMsg('work', 'Cerco gli articoli senza descrizione...', tf('{0} / {1} articoli da controllare', i + 1, cand.length));
                var res = await api.next('selectedItemFieldName', it.uuid);
                var item = comp(res, 'type-item');
                if (item) { titleCodes[normTitle(it.title)] = { asin: item.asin, sub: item.subItemIdentifier, title: it.title }; }
                await cancelToList();
                n++;
            } catch (err) { addLog(t('Ricerca per codice: ') + err.message); break; }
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
    // v2.4: "Usa al massimo 2 piani" (Impostazioni, per magazzino). Ottimizza bin sceglie i piani (planFloors) e
    // da li' in poi ricerca bin e send runner preferiscono quei piani; gli altri restano solo come ultima scelta.
    var planFloors = [], planKey = '';
    function has3Floors() { return prio.filter(function (f) { return f >= 2; }).length >= 3; }   // solo per magazzini con 3 piani (+ Palletland)
    function max2On() { if (!has3Floors()) { return false; } try { return GM_getValue('sra_max2_' + String(SITE_KEY || ''), false) === true; } catch (e) { return false; } }
    function planActive() { return max2On() && planFloors.length > 0 && planKey === shiftKey(); }
    function floorRank(f) { var r = prioRank(f); return (planActive() && f !== 1 && planFloors.indexOf(f) < 0) ? 100 + r : r; }   // Palletland (1) sempre ammessa
    function loadPlan() {
        try { var o = JSON.parse(GM_getValue('sra_plan_' + String(SITE_KEY || ''), 'null')); if (o && Array.isArray(o.f)) { planFloors = o.f; planKey = String(o.k || ''); } } catch (e) { /* niente */ }
    }
    function savePlan() { try { GM_setValue('sra_plan_' + String(SITE_KEY || ''), JSON.stringify({ k: planKey, f: planFloors })); } catch (e) { /* niente */ } }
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
    // v2.4: posizione del bin nei bin trovati in inventario per la riga (preBins: sanno quanti pezzi ha davvero ogni bin).
    // Un bin che da solo copre tutti i pezzi rimasti viene per primo; 99 = bin non previsto.
    function planRank(row, bin, remaining) {
        var pb = row.preBins || [], i;
        for (i = 0; i < pb.length; i++) { if (String(pb[i].bin).toUpperCase() === bin) { return (pb[i].n || 1) >= remaining ? i : 50 + i; } }
        return 99;
    }
    function chooseBin(opts, row, countByBin, remaining) {
        var mine = (row.bin || '').toUpperCase();
        if (row.forced) {
            for (var k = 0; k < opts.length; k++) { if (opts[k].bin === mine) { return opts[k]; } }
        }   // se quel bin non e' offerto si usa la gerarchia dei piani
        var last = row.bins.length ? String(row.bins[row.bins.length - 1]).toUpperCase() : '';
        var dec = opts.map(function (o, i) { return { o: o, i: i }; });
        dec.sort(function (a, b) {
            var ra = floorRank(a.o.floor), rb = floorRank(b.o.floor);
            if (ra !== rb) { return ra - rb; }
            if (remaining > 1) {
                if ((a.o.bin === last) !== (b.o.bin === last)) { return a.o.bin === last ? -1 : 1; }
                var pa = planRank(row, a.o.bin, remaining), pb2 = planRank(row, b.o.bin, remaining);
                if (pa !== pb2) { return pa - pb2; }   // pezzi veri dall'inventario (FC Research)
                // v2.4: poi il bin scritto dal PS (di solito e' quello con tutti i pezzi). Prima veniva dopo il conteggio
                // della lista POPS, che dice dove POPS mette le unita', non quanti pezzi ha il bin: si finiva su due bin.
                if ((a.o.bin === mine) !== (b.o.bin === mine)) { return a.o.bin === mine ? -1 : 1; }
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
                var fin = false, wd;
                function done(v) { if (fin) { return; } fin = true; clearTimeout(wd); rsActive--; resolve(v); if (rsWait.length) { rsWait.shift()(); } }
                // v2.4: se una richiesta non risponde mai (ne' errore ne' timeout) libero comunque il posto dopo 25 s:
                // prima 3 richieste bloccate fermavano la ricerca dei piani fino al ricaricamento della pagina
                wd = setTimeout(function () { done(null); }, 25000);
                try { task(done); } catch (e) { done(null); }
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
        if (!bin) { return Promise.resolve(null); }
        if (!isBin(bin)) { floorNote(bin, t('il bin non ha la forma P-numero-codice: RoboScout non viene interrogato')); return Promise.resolve(null); }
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
                            var ks = (j && typeof j === 'object') ? Object.keys(j) : [];
                            var k = ks.filter(function (x) { return x.toUpperCase().trim() === bin; })[0];
                            var raw = (k && j[k]) ? j[k].floor : null;
                            if (raw !== undefined && raw !== null && raw !== '') { f = floorNum(raw); }
                            // v2.4: i piani dei bin vicini che RoboScout manda insieme: li tengo (meno richieste dopo) e, se manca
                            // il piano del bin cercato, uso quello dei vicini (stesso pod = stesso piano). Come fa gia' Bin Lookup.
                            var vote = {}, bestN = 0, best = null;
                            ks.forEach(function (x) {
                                var e = j[x]; if (!e || typeof e !== 'object') { return; }
                                var fx = (e.floor === undefined || e.floor === null || e.floor === '') ? null : floorNum(e.floor);
                                if (fx === null) { return; }
                                var kx = x.toUpperCase().trim(); if (kx !== bin && isBin(kx) && floorCache[kx] === undefined) { floorCache[kx] = fx; }
                                vote[fx] = (vote[fx] || 0) + 1; if (vote[fx] > bestN) { bestN = vote[fx]; best = fx; }
                            });
                            if (f === null && best !== null) { f = best; }
                            if (f === null) {
                                if (!ks.length) { floorNote(bin, t('RoboScout non conosce questo bin')); }
                                else if (raw !== undefined && raw !== null && raw !== '') { floorNote(bin, tf('piano di RoboScout non riconosciuto: "{0}"', String(raw).slice(0, 40))); }
                                else { floorNote(bin, t('RoboScout non da\' il piano di questo bin')); }
                            }
                        } else { floorNote(bin, tf('RoboScout ha risposto con errore {0}', r.status) + (r.status === 401 || r.status === 403 ? ' ' + t('(fai login su RoboScout in un\'altra scheda)') : '')); }
                    } catch (e) { f = null; floorNote(bin, t('risposta di RoboScout non leggibile (forse serve il login)')); }
                    done(f);
                },
                onerror: function () { floorNote(bin, t('RoboScout non raggiungibile (rete)')); done(null); },
                onabort: function () { done(null); },
                ontimeout: function () { floorNote(bin, t('RoboScout non risponde (timeout)')); done(null); }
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
    // v2.4: motivo per cui il piano di un bin non e' arrivato: resta nel tooltip della cella mod e va nel registro una volta
    function floorNote(bin, why) {
        floorWhy[bin] = why;
        if (floorLogged[bin] === why) { return; }
        floorLogged[bin] = why;
        addLog(tf('Piano non trovato per {0}: {1}', bin, why));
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
            if (!l) { throw new Error(t('Non riesco a tornare alla lista: controlla POPS')); }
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
            return f === undefined ? 50 : floorRank(f);
        }
        var dec = list.map(function (x, i) { return { x: x, i: i }; });
        dec.sort(function (a, b) {
            var ra = rank(a.x), rb = rank(b.x);
            if (ra !== rb) { return ra - rb; }
            var la = a.x.location.toUpperCase(), lb = b.x.location.toUpperCase();
            if (remaining > 1) {
                if ((la === last) !== (lb === last)) { return la === last ? -1 : 1; }
                var pa = planRank(row, la, remaining), pb2 = planRank(row, lb, remaining);
                if (pa !== pb2) { return pa - pb2; }
                if ((la === mine) !== (lb === mine)) { return la === mine ? -1 : 1; }   // v2.4: bin del PS prima del conteggio POPS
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

        progress(t('Apro l\'articolo...'));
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
                if (row.ambiguous) { throw biz(tf('titolo ambiguo: nessun codice combacia con {0}', row.fnsku)); }
                throw biz(t('articolo non piu\' in lista'));
            }
            res = await api.next('selectedItemFieldName', c.uuid);
            item = comp(res, 'type-item');
            if (!item) { throw unexpected(res, t('scelta articolo')); }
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
            if (!allOpts.length) { throw new Error(t('Nessuna posizione disponibile per questo articolo')); }
            var opts = allOpts.filter(function (o) { return isBin(o.bin); });
            if (!opts.length) {
                await cancelToList();
                held[chosen.uuid] = true;
                throw waitErr(t('nessun bin valido (POPS offre solo ') + allOpts.map(function (o) { return o.bin; }).join(', ') + ')');
            }
            opts.forEach(function (o) { if (!isNaN(o.floor)) { floorCache[o.bin] = o.floor; } });
            var pick = chooseBin(opts, row, countByBin, row.qty - row.done);
            bin = pick.bin;
            if (row.qty > 1 && opts.length > 1) {   // v2.4: per capire le scelte con piu' pezzi
                addLog(tf('Pezzo {0}/{1} ({2}): POPS offre {3} \u2192 {4}', row.done + 1, row.qty, shortTitle(row),
                    opts.map(function (o) { return o.bin + (isNaN(o.floor) ? '' : ' P' + o.floor); }).join(', '), bin));
            }
            if (row.forced && bin !== (row.bin || '').toUpperCase()) { addLog(tf('Bin di default: {0} non disponibile, uso {1}', row.bin || t('(vuoto)'), bin)); }
            piano = isNaN(pick.floor) ? '' : pianoFromFloor(pick.floor, pick.mod);
            progress('Bin ' + bin + (piano ? ' (' + piano + ')' : '') + '...');
            var r1 = await api.next('inputField', bin);
            if (lmsKeys(r1).indexOf('ScanPickBin') < 0) { throw unexpected(r1, t('selezione posizione')); }
        } else {
            var box = comp(res, 'type-box-text');
            if (!box || lmsKeys(res).indexOf('ScanPickBin') < 0) { throw unexpected(res, t('scelta articolo')); }
            bin = String(box.boxText || '').toUpperCase();
            if (row.qty > 1) { addLog(tf('Pezzo {0}/{1} ({2}): POPS impone il bin {3}', row.done + 1, row.qty, shortTitle(row), bin)); }
            if (!isBin(bin)) {
                await cancelToList();
                held[chosen.uuid] = true;
                throw waitErr(t('POPS indica ') + bin + t(', non un bin'));
            }
            var mineBin = (row.bin || '').toUpperCase();
            if (row.forced && bin !== mineBin) { addLog(tf('Bin di default: {0} non disponibile, uso {1}', row.bin || t('(vuoto)'), bin)); }
            piano = (row.mod && bin === mineBin) ? row.mod : '';
            if (!piano && floorCache[bin] !== undefined) { piano = pianoFromFloor(floorCache[bin], 'A'); }
            progress('Bin ' + bin + (piano ? ' (' + piano + ')' : '') + '...');
        }
        var r2 = await api.next('inputField', bin);
        if (lmsKeys(r2).indexOf('ScanItemSubtitle') < 0) { throw unexpected(r2, t('scansione bin')); }

        // --- articolo: prova il codice incollato, poi ASIN, poi ZZ, poi quelli suggeriti da POPS
        progress(t('Articolo...'));
        var queue = [], seen = {};
        function add(v) {
            v = String(v || '').trim();
            if (v && !seen[v.toUpperCase()]) { seen[v.toUpperCase()] = true; queue.push(v); }
        }
        orderItemCodes(row, item).forEach(add);
        var tried = [], ok = false, r, usedCode = '';
        while (queue.length) {
            var tc = queue.shift();   // v2.4: era 't' e nascondeva la funzione di traduzione t()
            tried.push(tc);
            r = await api.next('inputField', tc);
            var al = alertOf(r);
            if (!al && lmsKeys(r).indexOf('ScanCollectionToteSubtitle') >= 0) { ok = true; usedCode = tc; break; }
            if (al && al.key === 'SkuDoesNotMatchWarning') {
                al.values.forEach(add);
                continue;
            }
            throw unexpected(r, t('scansione articolo') + (al ? ' [' + al.key + ']' : ''));
        }
        if (!ok) { throw new Error(t('Articolo non accettato (provati: ') + tried.join(', ') + ')'); }

        // --- cart: il move
        progress(t('Cart ') + cart + '...');
        row._committing = chosen.uuid; row._cbin = bin; row._cpiano = piano;   // da qui POPS puo' aver gia' registrato il move
        r = await api.next('inputField', cart);
        var al2 = alertOf(r);
        if (al2 || lmsKeys(r).indexOf('ItemCollected') < 0) { row._committing = null; throw unexpected(r, t('scansione cart') + (al2 ? ' [' + al2.key + ']' : '')); }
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
        addLog(t('RICONCILIATO: il move era passato (connessione persa sulla conferma)') + (cbin ? ' da ' + cbin : '') + ' | ' + shortTitle(row));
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
                addLog(tf('ATTENZIONE: {0} non disponibile, send runner fatto da {1} | {2} - chiama {1}', row.bin, out.bin, shortTitle(row)));
                // v4.22: bin di default sostituito -> tolgo il login (anche dal Quip) cosi' lo swap si nota. L'Aztec del bin nuovo lo riscrivera'.
                var hadLogin = (row.q && row.q.login) || row.login;
                if (hadLogin) {
                    if (row.q) { row.q.login = ''; row.swapClearedLogin = true; }
                    row.login = '';
                    addLog(t('Login rimosso per lo swap (era ') + hadLogin + t('): rifai l\'Aztec sul bin ') + out.bin + t(' per riscriverlo.'));
                }
            }
            save(); qwSoon();
            addLog('OK ' + out.bin + (out.piano ? ' (' + out.piano + ')' : '') + (out.lpn ? ' [LPN ' + out.lpn + ']' : '') + ' | ' + shortTitle(row) + ' | ' + ((Date.now() - t0) / 1000).toFixed(1) + 's');
        } catch (e) {
            if (e.wait) {
                row.state = 'wait';
                addLog(t('In attesa del bin: ') + shortTitle(row) + ' - ' + e.message);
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
            addLog(t('ERRORE riga ') + shortTitle(row) + ': ' + e.message);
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
                                setMsg('ok', rows.length ? t('Tutte le righe sono complete') : t('Nessuna riga caricata'), count + t(' send runner fatti. Auto resta acceso: aspetta nuove righe (Stop per fermarlo)'));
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
                    if (errStreak >= 3) { throw new Error(t('3 errori di fila: mi fermo (controlla POPS)')); }
                }
                if (mode === 'one') { break; }
            }
            if (mode !== 'auto' || stopFlag) {
                setMsg(stopFlag ? 'idle' : 'ok', stopFlag ? 'Fermato' : t('Fatto'), count + t(' send runner fatti. ') + waitingText());
                if (!stopFlag && mode === 'all') { playSound('done'); }
            }
        } catch (e) {
            if (m === 'auto' && autoWanted && !stopFlag && isNetErr(e)) {
                // connessione persa o POPS non risponde: Auto resta acceso e riprova da solo
                retryNet = true; netFails++;
                var wait = Math.min(60, 10 * netFails);
                setMsg('bad', tf('Connessione persa: riprovo tra {0} s', wait), e.message + t('\nAuto resta acceso e riparte da solo (Stop per fermarlo).'));
                addLog(tf('Connessione: {0} - riprovo tra {1} s', e.message, wait));
                if (netFails === 1) { playSound('err'); }
                netRetryT = setTimeout(function () { netRetryT = 0; if (autoWanted && !running) { engine('auto'); } }, wait * 1000);
            } else {
                setMsg('bad', 'Errore: motore fermo', e.message + t('\nControlla in POPS prima di riprovare.'));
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
        if (!l) { throw unexpected(res, t('avvio Send Runner')); }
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
        progress(t('Apro l\'articolo...'));
        var res = await api.next('selectedItemFieldName', e.uuid);
        var item = comp(res, 'type-item');
        if (!item) { throw unexpected(res, t('scelta articolo')); }
        var acc = comp(res, 'type-accordion-selection');
        var bin, piano = '';
        if (acc) {
            var allOpts = parseAcc(acc);
            if (!allOpts.length) { throw new Error(t('Nessuna posizione disponibile per questo articolo')); }
            var opts = allOpts.filter(function (o) { return isBin(o.bin); });
            if (!opts.length) {
                await cancelToList();
                held[e.uuid] = true;
                throw waitErr(t('nessun bin valido (POPS offre solo ') + allOpts.map(function (o) { return o.bin; }).join(', ') + ')');
            }
            opts.forEach(function (o) { if (!isNaN(o.floor)) { floorCache[o.bin] = o.floor; } });
            var pick = chooseBin(opts, { bin: e.bin, bins: [], qty: 1, done: 0, forced: false }, {}, 1);
            bin = pick.bin;
            piano = isNaN(pick.floor) ? '' : pianoFromFloor(pick.floor, pick.mod);
            progress('Bin ' + bin + (piano ? ' (' + piano + ')' : '') + '...');
            var r1 = await api.next('inputField', bin);
            if (lmsKeys(r1).indexOf('ScanPickBin') < 0) { throw unexpected(r1, t('selezione posizione')); }
        } else {
            var box = comp(res, 'type-box-text');
            if (!box || lmsKeys(res).indexOf('ScanPickBin') < 0) { throw unexpected(res, t('scelta articolo')); }
            bin = String(box.boxText || '').toUpperCase();
            if (!isBin(bin)) {
                await cancelToList();
                held[e.uuid] = true;
                throw waitErr(t('POPS indica ') + bin + t(', non un bin'));
            }
            if (floorCache[bin] !== undefined) { piano = pianoFromFloor(floorCache[bin], 'A'); }
            progress('Bin ' + bin + (piano ? ' (' + piano + ')' : '') + '...');
        }
        var r2 = await api.next('inputField', bin);
        if (lmsKeys(r2).indexOf('ScanItemSubtitle') < 0) { throw unexpected(r2, t('scansione bin')); }

        progress(t('Articolo...'));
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
            var tc = queue.shift();   // v2.4: era 't' e nascondeva la funzione di traduzione t()
            tried.push(tc);
            r = await api.next('inputField', tc);
            var al = alertOf(r);
            if (!al && lmsKeys(r).indexOf('ScanCollectionToteSubtitle') >= 0) { ok = true; usedCode = tc; break; }
            if (al && al.key === 'SkuDoesNotMatchWarning') { al.values.forEach(add); continue; }
            throw unexpected(r, t('scansione articolo') + (al ? ' [' + al.key + ']' : ''));
        }
        if (!ok) { throw new Error(t('Articolo non accettato (provati: ') + tried.join(', ') + ')'); }

        progress(t('Cart ') + cart + '...');
        r = await api.next('inputField', cart);
        var al2 = alertOf(r);
        if (al2 || lmsKeys(r).indexOf('ItemCollected') < 0) { throw unexpected(r, t('scansione cart') + (al2 ? ' [' + al2.key + ']' : '')); }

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
            addLog(t('PULIZIA OK') + ' ' + out.bin + (out.piano ? ' (' + out.piano + ')' : '') + (out.lpn ? ' [LPN ' + out.lpn + ']' : '') + ' | ' + (e.title || '').slice(0, 40) + ' | ' + ((Date.now() - t0) / 1000).toFixed(1) + 's');
            return true;
        } catch (err) {
            if (err.wait) {
                e.state = 'wait';
                addLog(t('Pulizia: in attesa del bin: ') + (e.title || '').slice(0, 40) + ' - ' + err.message);
                return false;
            }
            e.err = err.message; e.blocked = true; e.state = 'err';
            addLog(t('ERRORE pulizia ') + (e.title || '').slice(0, 40) + ': ' + err.message);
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
            setMsg('ok', 'Lista aggiornata', lastList.length ? tf('{0} send runner visibili in POPS', lastList.length) : 'Nessun send runner in POPS');
        } catch (err) { setMsg('bad', t('Errore: ') + err.message, ''); }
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
                        setMsg('idle', 'Auto attivo: in attesa di nuovi send runner', count + t(' fatti finora'));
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
                    if (errStreak >= 3) { throw new Error(t('3 errori di fila: mi fermo (controlla POPS)')); }
                }
                if (m === 'one') { break; }
            }
            setMsg(stopFlag ? 'idle' : 'ok', stopFlag ? 'Fermato' : t('Fatto'), count + t(' send runner fatti. ') + lastList.length + t(' ancora visibili in POPS'));
            if (!stopFlag && m !== 'one') { playSound('done'); }
        } catch (err) {
            setMsg('bad', 'Errore: motore fermo', err.message + t('\nControlla in POPS prima di riprovare.'));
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
        el.ccount.textContent = tf('{0} righe | {1} da fare | {2} selezionate | {3} fatte | {4} visibili in POPS', clean.length, nWait, nSel, nDone, lastList.length) +
            (ignoredCount ? ' | ' + tf('{0} ignorate (non in un bin)', ignoredCount) : '');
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
            setMsg('ok', 'Lista aggiornata', lastList.length ? (nA + ' ' + t('righe azzurre') + ', ' + lastList.length + ' ' + t('send runner visibili in POPS')) : 'Nessun send runner in POPS');
        } catch (err) { setMsg('bad', t('Errore: ') + err.message, ''); }
        running = false; mode = ''; renderTable(); setUI();
        setTimeout(binKick, 300);   // subito la ricerca bin, senza aspettare il giro dei 5 secondi (prima poteva restare sempre indietro)
    }
    // Pulsante aggiorna (freccia tonda): se Da Quip e' acceso rilegge il Quip e importa le righe nuove (poi sincronizza POPS da solo); altrimenti aggiorna solo la lista di POPS.
    function fullRefresh() {
        if (srcMode() === 'sp') {
            if (qpOn && !qpBusy && spSavedUrl()) {
                setMsg('work', 'Aggiorno da SharePoint...', '');
                qpWLine(t('Aggiorno dal Quip (pulsante aggiorna)'));
                qpRead({ imp: true });
                return;
            }
            quipRefresh();
            return;
        }
        if (qpOn && !qpBusy && qpThreadId(el.qpUrl.value)) {
            setMsg('work', 'Aggiorno dal Quip...', '');
            qpWLine(t('Aggiorno dal Quip (pulsante aggiorna)'));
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
        if (off > 0 || ncol < 9) { addLog(t('Incolla: riconosciute colonne ') + FIELD_ORDER.slice(off, off + ncol).join(', ')); }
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
        setMsg('idle', added + t(' righe aggiunte'), skipped ? tf('{0} gia\' presenti (saltate)', skipped) : '');
        addLog(tf('Incolla: +{0}', added) + (skipped ? ', ' + tf('{0} gia\' presenti', skipped) : ''));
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
        setMsg('ok', 'Copiato', matrix.length + t(' righe') + (info ? ' \u00b7 ' + info : ''));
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
                el.cpInfo.textContent = tf('Copia da "{0}" fino a status: clicca la riga da cui iniziare (quella riga compresa)', t(c.lab));
                el.tbody.classList.add('cpick');
            } }));
        });
        el.cpCols.style.display = 'flex';
    }
    function updateCopyBtn() {
        if (!el.copyBtn) { return; }
        el.copyBtn.textContent = copyMenuOn ? t('Copia \u25be') : t('Copia');
        el.copyBtn.title = copyMenuOn ? t('Scegli cosa copiare') : t('Copia bin, mod, login e status: poi clicca la riga da cui partire');
    }
    function copyAsk(kind) {
        copyPick = kind; copyCol = null;
        if (kind === 'range') {
            el.cpInfo.textContent = t('Copia da una colonna: scegli prima la colonna di partenza');
            showColButtons();
            el.cpBar.style.display = '';
            el.tbody.classList.remove('cpick');   // la riga si sceglie dopo la colonna
        } else {
            el.cpInfo.textContent = tf('Copia {0}: clicca la riga da cui iniziare (quella riga compresa)', t(COPY_NAMES[kind]));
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
                onerror: function () { rej(new Error(t('rete/CORS: controlla di essere loggato'))); },
                ontimeout: function () { rej(new Error('timeout')); } }, opts));
        });
    }
    function blRobo(bin) {
        return blGm({ method: 'GET', url: 'https://roboscout.amazon.com/ipa/kpps/get_neighboring_bins/?bin_id=' + encodeURIComponent(bin) + '&building=' + BUILDING }).then(function (r) {
            var rt = r.responseText || '';   // v2.4: era 't' e nascondeva la funzione di traduzione t()
            if (/^Bad Request/i.test(rt)) { throw new Error('Roboscout: ' + (rt.substring(12).trim() || 'Bad Request')); }
            if (r.status !== 200) { throw new Error('Roboscout: HTTP ' + r.status); }
            var j; try { j = JSON.parse(rt); } catch (e) { throw new Error(t('Roboscout: risposta non valida')); }
            var kk = Object.keys(j).filter(function (x) { return x.toUpperCase() === bin.toUpperCase(); })[0];
            var e = j[kk || bin] || j[Object.keys(j)[0]];
            if (!e) { throw new Error(t('Roboscout: bin non trovato')); }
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
            var d; try { d = JSON.parse(r.responseText); } catch (e) { throw new Error(t('Vantage: risposta non valida')); }
            blPods[String(podId)] = { t: Date.now(), d: d };
            return d;
        });
    }
    function binLookup(bin) {
        blBusy = true; el.blin.disabled = true;
        el.blres.className = 'blem'; el.blres.textContent = t('Ricerca in corso...');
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
            el.blres.appendChild(h('div', { class: 'blsub', text: tf('Faccia {0} \u00b7 bin {1} \u00b7 lettera {2}', face, num, let_) }));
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
                b.textContent = t('COPIATO!'); setTimeout(function () { b.textContent = t('COPIA'); }, 1500); } }));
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
                sc.onload = function () { var b = bwipNow(); if (b) { resolve(b); } else { reject(new Error(t('libreria caricata ma non raggiungibile'))); } };
                sc.onerror = function () { reject(new Error(t('non riesco a scaricare la libreria bwip-js'))); };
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
            if (k === 'text') { n.textContent = t(props[k]); }                 // traduzione automatica (il gergo senza traduzione resta uguale)
            else if (k === 'class') { n.className = props[k]; }
            else if (k === 'title' || k === 'placeholder') { n.setAttribute(k, t(props[k])); }
            else if (k.indexOf('on') === 0) { n.addEventListener(k.slice(2), props[k]); }
            else if (k === 'checked' || k === 'disabled' || k === 'selected') { n[k] = !!props[k]; }   // v3.5: come attributo erano sempre attivi (anche con false)
            else { n.setAttribute(k, props[k]); }
        });
        (kids || []).forEach(function (c) { n.appendChild(c); });
        return n;
    }
    // ------------------------------------------------------------ Quip (solo lettura)
    // Prova prima con il login del browser; se Quip risponde "non autorizzato" chiede il token una volta e lo ricorda.
    var QP_HOSTS = ['https://quip-amazon.com', 'https://platform.quip-amazon.com'];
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
        if (!hd) { return { err: t('Non trovo la riga dei titoli (CPT, chute, FNSku...) in questa scheda.') }; }
        var list = [], st = { skip: {}, empty: 0, todo: 0, done: 0 };
        function g(r, k) { var c = hd.map[k] === undefined ? null : r[hd.map[k]]; return c ? c.t : ''; }
        function gid(r, k) { var c = hd.map[k] === undefined ? null : r[hd.map[k]]; return c ? c.id : ''; }
        function gst(r, k) { var c = hd.map[k] === undefined ? null : r[hd.map[k]]; return c ? String(c.st || '') + ' ' + String(c.cl || '') + ' ' + String(c.ic || '') : ''; }
        var blank = 0, blankNs = [];   // righe vuote consecutive (per rifarle uguali nella tabella) e i loro numeri di riga
        function rowNo(r) { var t = r[0] ? String(r[0].t || '').trim() : ''; return /^\d+$/.test(t) ? Number(t) : 0; }   // numero di riga mostrato dal Quip
        tb.rows.slice(hd.at + 1).forEach(function (r, i) {
            var o = { n: hd.at + 2 + i, rid: r.rid || '', qn: rowNo(r) };
            Object.keys(QP_COLS).forEach(function (k) { o[k] = g(r, k); });
            o.cid = { bin: gid(r, 'bin'), mod: gid(r, 'mod'), status: gid(r, 'status'), login: gid(r, 'login'), title: gid(r, 'title'), note: gid(r, 'note'), fnsku: gid(r, 'fnsku') };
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
            el.qpStat.className = 'qpstat qsok'; el.qpStat.textContent = srcTxt(t('Quip: ultima lettura ')) + qpHM() + ' \u00b7 ' + qpSheetName();
        } else {
            el.qpStat.className = 'qpstat qsbad'; el.qpStat.textContent = srcTxt(t('\u26A0 Quip: lettura non riuscita alle ')) + qpHM() + (why ? ' (' + why + ')' : '') + srcTxt(t(' - apri Impostazioni > Apri Quip'));
            if (qpFailN++ === 0) { addLog(srcTxt(t('Quip: lettura non riuscita')) + (why ? ' (' + why + ')' : '')); playSound('err'); }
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
        var why = Object.keys(s.skip).map(function (k) { return t(k) + ' ' + s.skip[k]; }).join(', ');
        el.qpPrev.appendChild(h('div', { class: 'qpsum', text: tf('Da fare: {0}', s.todo) + (why ? ' \u00b7 ' + tf('non considerate: {0}', why) : '') }));
        if (qpView() === 'copy' && tb.look) { qpCopyView(tb, rr); return; }
        el.qpPrev.appendChild(h('div', { class: 'pnote', text: t('Colonne riconosciute: ') + names }));
        var cols = ['cpt', 'chute', 'fnsku', 'title', 'qty', 'ora', 'note', 'bin', 'mod', 'login', 'status'];
        var tbl = h('table', { class: 'qpt' }, [h('thead', {}, [h('tr', {}, [h('th', { text: 'riga' })].concat(cols.map(function (k) { return h('th', { text: k }); })))])]);
        var tbody = h('tbody');
        rr.list.filter(function (o) { return !o.skip; }).slice(0, 15).forEach(function (o) {
            var tr = h('tr', { class: '' }, [h('td', { text: o.n })].concat(cols.map(function (k) { return h('td', { text: o[k] || '' }); })));
            if (o.skip) { tr.title = t('Saltata: ') + t(o.skip); }
            tbody.appendChild(tr);
        });
        tbl.appendChild(tbody);
        el.qpPrev.appendChild(h('div', { class: 'qpscroll' }, [tbl]));
        if (s.todo > 15) { el.qpPrev.appendChild(h('div', { class: 'pnote', text: tf('Mostro le prime 15 righe da fare su {0}.', s.todo) })); }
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
            h('span', { class: 'pnote', text: firstTr ? tf('Si importa dalla riga {0} in poi (le righe sopra restano visibili, scorri in su).', firstNo) : t('Nessuna riga da importare in questa scheda.') })]);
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
        el.wzTitle.textContent = t(mode === 'expired' ? 'Il token non funziona più' : mode === 'write' ? 'Per scrivere sul Quip serve il token' : mode === 'change' ? 'Cambia Quip / token' : 'Collega il Quip');
        el.wzIntro.textContent = t(mode === 'expired' ? 'Il token è scaduto o non è valido. Creane uno nuovo, incollalo qui e premi Prosegui.'
            : mode === 'write' ? 'Crea il token, incollalo qui e premi Prosegui: la scrittura sul Quip si accende da sola.'
            : 'Si fa una sola volta. Lo script sceglie da solo la scheda (EARLY, LATE o NIGHT) in base all\'orario.');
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
                if (wzMode === 'write') { setWrite('on'); qpWLine(t('Scrittura attivata dalla finestra guidata.')); }
                if (wzMode === 'change') { qpStatus('blok', tf('Collegato a: {0}.', (nm || t('documento Quip')))); }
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
    // ============================================================ SharePoint (lettura automatica)
    // La sorgente dati e' per magazzino: Quip (come prima) oppure SharePoint (file Excel letto via REST+cookie).
    // SharePoint produce la STESSA struttura di qpTables, cosi' tutto il resto (qpRows, qpImport) resta identico.
    var SP_LIB = 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';
    var SP_SJS = null;
    function curFC() { return String(SITE_KEY || ''); }
    function srcMode() { try { return GM_getValue('sra_src_' + curFC(), 'quip') === 'sp' ? 'sp' : 'quip'; } catch (e) { return 'quip'; } }
    function spSavedUrl() { try { return String(GM_getValue('sra_sp_' + curFC(), '') || ''); } catch (e) { return ''; } }
    function spSetSrc(m) { try { GM_setValue('sra_src_' + curFC(), m === 'sp' ? 'sp' : 'quip'); } catch (e) { /* niente */ } }
    function spSetUrl(u) { try { GM_setValue('sra_sp_' + curFC(), String(u || '').trim()); } catch (e) { /* niente */ } }
    // Dal link di condivisione ricava la web del sito (per /_api) e il percorso server-relative del file.
    function spPaths(u) {
        var m = /^https?:\/\/([^\/]+)(\/[^?#]*)/.exec(String(u || '').trim());
        if (!m) { return null; }
        var origin = 'https://' + m[1], path = m[2];
        path = path.replace(/^\/:[a-z]:\/[a-z]\//i, '/');   // togli il prefisso di condivisione (/:x:/r/ ...)
        try { path = decodeURIComponent(path); } catch (e) { /* niente */ }
        if (!/\.xls[xmb]?$/i.test(path)) { return null; }   // deve puntare a un file Excel
        var seg = path.split('/');   // ['', 'personal', '<utente>', 'Documents', ...]
        var web = origin;
        if (seg[1] === 'personal' || seg[1] === 'sites' || seg[1] === 'teams') { web = origin + '/' + seg[1] + '/' + seg[2]; }
        return { api: web, file: path };
    }
    function spHHMM(v) {   // frazione di giornata (0.6145) -> orario 14:45; lascia stare se e' gia' testo
        var s = String(v == null ? '' : v).trim();
        if (!s) { return ''; }
        if (/^\d*\.\d+$/.test(s) || /^[01](\.\d+)?$/.test(s)) {
            var f = parseFloat(s); if (!isNaN(f) && f >= 0 && f < 1.5) { var mm = Math.round(f * 1440); return ('0' + Math.floor(mm / 60) % 24).slice(-2) + ':' + ('0' + (mm % 60)).slice(-2); }
        }
        return s;
    }
    function spEnsureLib() {
        return new Promise(function (resolve, reject) {
            if (SP_SJS && SP_SJS.read) { resolve(); return; }
            GM_xmlhttpRequest({ method: 'GET', url: SP_LIB, timeout: 30000,
                onload: function (r) {
                    if (r.status !== 200) { reject('libreria xlsx: stato ' + r.status); return; }
                    try {
                        var module = { exports: {} };
                        (new Function('module', 'exports', r.responseText))(module, module.exports);
                        SP_SJS = module.exports;
                        if (!SP_SJS || !SP_SJS.read) { reject('libreria xlsx non caricata'); return; }
                        resolve();
                    } catch (e) { reject('caricamento xlsx: ' + e); }
                },
                onerror: function () { reject('rete libreria xlsx'); }, ontimeout: function () { reject('timeout libreria xlsx'); } });
        });
    }
    function spDownload(p) {
        return new Promise(function (resolve, reject) {
            GM_xmlhttpRequest({ method: 'GET',
                url: p.api + "/_api/web/GetFileByServerRelativeUrl('" + encodeURIComponent(p.file) + "')/$value",
                responseType: 'arraybuffer', timeout: 30000,
                onload: function (r) { (r.status === 200 && r.response) ? resolve(r.response) : reject('stato ' + r.status); },
                onerror: function () { reject('rete/CORS'); }, ontimeout: function () { reject('timeout'); } });
        });
    }
    // Costruisce qpTables (una voce per foglio) dallo stesso workbook, con celle nella forma usata da qpParseFull.
    function spToTables(wb) {
        return wb.SheetNames.map(function (sn) {
            var ws = wb.Sheets[sn], rowsOut = [], look = { tw: 0, cw: [], hidc: [], cf: [] };
            if (ws) {
                // v2.4: blankrows true per sapere la riga vera di ogni riga (per scrivere nella cella giusta), poi tolgo le righe vuote come prima
                var rng = ws['!ref'] ? SP_SJS.utils.decode_range(ws['!ref']) : { s: { r: 0, c: 0 } };
                var grid = SP_SJS.utils.sheet_to_json(ws, { header: 1, blankrows: true, defval: '', raw: false });
                grid.forEach(function (g, gi) { g.xR = rng.s.r + gi; });
                grid = grid.filter(function (g) { return g.some(function (x) { return String(x == null ? '' : x).trim() !== ''; }); });
                var cptC = -1, oraC = -1, fnC = -1, chC = -1, hdI = -1;   // colonne orario (per formattarle come 14:45) e colonne per l'id di riga
                for (var i = 0; i < grid.length; i++) {
                    var low = grid[i].map(function (x) { return String(x == null ? '' : x).trim().toLowerCase(); });
                    if (low.indexOf('cpt') >= 0 && low.indexOf('status') >= 0) { cptC = low.indexOf('cpt'); oraC = low.indexOf('ora'); fnC = low.indexOf('fnsku'); chC = low.indexOf('chute'); hdI = i; break; }
                }
                var seen = {};
                grid.forEach(function (g, ri) {
                    var R = g.xR;   // riga vera nel foglio Excel (0 = riga 1)
                    var cells = g.map(function (v, ci) {
                        var tv = String(v == null ? '' : v);
                        if (ci === cptC || ci === oraC) { tv = spHHMM(tv); }
                        return { t: tv.trim(), href: '', id: 'sp|' + sn + '|' + SP_SJS.utils.encode_cell({ r: R, c: rng.s.c + ci }), st: '', cl: '', mr: '', fm: '', ic: '' };
                    });
                    // v2.4: Excel non ha id di riga come Quip: uso CPT + chute + FNSku (+ n. di ripetizione), cosi' se qualcuno
                    // inserisce o cancella righe sopra, la riga resta la stessa. Le righe senza FNSku usano il numero di riga.
                    var fk = (ri > hdI && fnC >= 0) ? String(g[fnC] == null ? '' : g[fnC]).trim().toUpperCase() : '';
                    var rid = 'sp|' + sn + '|R' + R;
                    if (fk) {
                        var base = 'sp|' + sn + '|' + (cptC >= 0 ? spHHMM(String(g[cptC] == null ? '' : g[cptC])) : '') + '|' + (chC >= 0 ? String(g[chC] == null ? '' : g[chC]).trim() : '') + '|' + fk;
                        seen[base] = (seen[base] || 0) + 1; rid = base + '#' + seen[base];
                    }
                    cells.rid = rid; cells.head = false; cells.hid = false;
                    rowsOut.push(cells);
                });
            }
            return { name: sn, rows: rowsOut, look: look };
        });
    }
    function spFetch() {
        var p = spPaths(spSavedUrl());
        if (!p) { return Promise.resolve({ ok: false, why: t('link SharePoint non valido') }); }
        return spEnsureLib().then(function () { return spDownload(p); }).then(function (buf) {
            var wb = SP_SJS.read(new Uint8Array(buf), { type: 'array' });
            return { ok: true, how: 'sharepoint', tables: spToTables(wb) };
        }).catch(function (e) { return { ok: false, why: String(e && e.message || e).slice(0, 80) }; });
    }
    // ============================================================ SharePoint (scrittura) - v2.4
    // Scarica il file, cambia SOLO le celle da scrivere dentro l'xlsx (formati, colori, formule e formattazione
    // condizionale restano come sono) e lo ricarica con il tuo login del browser. Si usa If-Match con l'ETag:
    // se nel frattempo qualcuno ha salvato il file, non lo sovrascrivo ma lo riscarico e riprovo.
    var SP_ZIP_LIB = 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js';
    var SP_ZIP = null;
    var SP_XML_NS = 'http://www.w3.org/XML/1998/namespace';
    function spIsThread(th) { return /^SP:/.test(String(th || '')); }
    function spCellRef(id) {   // 'sp|FOGLIO|C12' -> { sheet: 'FOGLIO', addr: 'C12' }
        var s = String(id || '');
        if (s.indexOf('sp|') !== 0) { return null; }
        var k = s.lastIndexOf('|'), a = s.slice(k + 1);
        if (!/^[A-Z]{1,3}\d+$/.test(a)) { return null; }
        return { sheet: s.slice(3, k), addr: a };
    }
    function spEnsureZip() {
        return new Promise(function (resolve, reject) {
            if (SP_ZIP && SP_ZIP.loadAsync) { resolve(); return; }
            GM_xmlhttpRequest({ method: 'GET', url: SP_ZIP_LIB, timeout: 30000,
                onload: function (r) {
                    if (r.status !== 200) { reject('libreria zip: stato ' + r.status); return; }
                    try {
                        var module = { exports: {} };
                        (new Function('module', 'exports', r.responseText))(module, module.exports);
                        SP_ZIP = module.exports;
                        if (!SP_ZIP || !SP_ZIP.loadAsync) { reject('libreria zip non caricata'); return; }
                        resolve();
                    } catch (e) { reject('caricamento zip: ' + e); }
                },
                onerror: function () { reject('rete libreria zip'); }, ontimeout: function () { reject('timeout libreria zip'); } });
        });
    }
    function spFileApi(p) { return p.api + "/_api/web/GetFileByServerRelativeUrl('" + encodeURIComponent(p.file.replace(/'/g, "''")) + "')"; }
    function spDigest(p) {   // token anti-falsificazione chiesto da SharePoint per scrivere
        return new Promise(function (resolve, reject) {
            GM_xmlhttpRequest({ method: 'POST', url: p.api + '/_api/contextinfo', data: '', timeout: 30000,
                headers: { 'Accept': 'application/json;odata=verbose' },
                onload: function (r) {
                    var j = qpJson(r.responseText), d = j && ((j.d && j.d.GetContextWebInformation) || j);
                    if (r.status === 200 && d && d.FormDigestValue) { resolve(d.FormDigestValue); }
                    else { reject('contextinfo: stato ' + r.status + (r.status === 403 ? t(' (non hai il permesso di modificare il file?)') : '')); }
                },
                onerror: function () { reject('rete/CORS (contextinfo)'); }, ontimeout: function () { reject('timeout (contextinfo)'); } });
        });
    }
    function spDownloadE(p) {   // come spDownload, ma tiene anche l'ETag (versione del file)
        return new Promise(function (resolve, reject) {
            GM_xmlhttpRequest({ method: 'GET', url: spFileApi(p) + '/$value', responseType: 'arraybuffer', timeout: 30000,
                onload: function (r) {
                    if (r.status !== 200 || !r.response) { reject('download: stato ' + r.status); return; }
                    var m = /^etag:\s*(.+?)\s*$/im.exec(String(r.responseHeaders || ''));
                    resolve({ buf: r.response, etag: m ? m[1] : '' });
                },
                onerror: function () { reject('rete/CORS'); }, ontimeout: function () { reject('timeout'); } });
        });
    }
    function spEtag(p) {   // se il download non ha dato l'ETag, lo chiedo a parte
        return new Promise(function (resolve) {
            GM_xmlhttpRequest({ method: 'GET', url: spFileApi(p) + '?$select=ETag', timeout: 30000, headers: { 'Accept': 'application/json;odata=nometadata' },
                onload: function (r) { var j = qpJson(r.responseText); resolve(r.status === 200 && j && j.ETag ? j.ETag : ''); },
                onerror: function () { resolve(''); }, ontimeout: function () { resolve(''); } });
        });
    }
    function spUpload(p, buf, etag, digest) {
        return new Promise(function (resolve, reject) {
            GM_xmlhttpRequest({ method: 'POST', url: spFileApi(p) + '/$value', timeout: 60000,
                data: new Blob([buf], { type: 'application/octet-stream' }),
                headers: { 'X-HTTP-Method': 'PUT', 'If-Match': etag || '*', 'X-RequestDigest': digest, 'Accept': 'application/json;odata=nometadata' },
                onload: function (r) {
                    if (r.status >= 200 && r.status < 300) { resolve(); return; }
                    var txt = String(r.responseText || '');
                    if (r.status === 412) { reject({ conflict: true, msg: t('il file e\' stato cambiato da qualcuno nel frattempo') }); return; }
                    if (r.status === 423 || /locked|SPFileLockException|bloccat/i.test(txt)) { reject({ msg: t('il file e\' bloccato (probabilmente e\' aperto in Excel sul PC di qualcuno, non nel browser)') }); return; }
                    if (r.status === 403) { reject({ msg: t('SharePoint non ti permette di modificare il file (403)') }); return; }
                    reject({ msg: tf('SharePoint ha risposto {0}: {1}', r.status, txt.replace(/\s+/g, ' ').slice(0, 200)) });
                },
                onerror: function () { reject({ msg: 'rete/CORS (upload)' }); }, ontimeout: function () { reject({ msg: 'timeout (upload)' }); } });
        });
    }
    function spColNum(L) { var n = 0; for (var i = 0; i < L.length; i++) { n = n * 26 + (L.charCodeAt(i) - 64); } return n; }
    function spXmlDoc(txt) {
        var doc = new DOMParser().parseFromString(txt, 'application/xml');
        if (doc.getElementsByTagName('parsererror').length) { throw new Error(t('XML del file Excel non leggibile')); }
        return doc;
    }
    function spXmlOut(doc, orig) {
        var out = new XMLSerializer().serializeToString(doc);
        var decl = /^\s*<\?xml[^>]*\?>/.exec(orig);
        if (decl && !/^\s*<\?xml/.test(out)) { out = decl[0] + '\r\n' + out; }
        return out;
    }
    async function spSheetPath(zip, name) {   // nome del foglio -> percorso del suo XML dentro l'xlsx
        var wbf = zip.file('xl/workbook.xml'), rlf = zip.file('xl/_rels/workbook.xml.rels');
        if (!wbf || !rlf) { throw new Error(t('il file non sembra un xlsx')); }
        var wd = spXmlDoc(await wbf.async('string')), rd = spXmlDoc(await rlf.async('string'));
        var sh = wd.getElementsByTagNameNS('*', 'sheet'), rid = '';
        for (var i = 0; i < sh.length; i++) {
            if (sh[i].getAttribute('name') === name) {
                rid = sh[i].getAttribute('r:id') || sh[i].getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || '';
                break;
            }
        }
        if (!rid) { throw new Error(tf('foglio {0} non trovato nel file', name)); }
        var rl = rd.getElementsByTagNameNS('*', 'Relationship');
        for (i = 0; i < rl.length; i++) {
            if (rl[i].getAttribute('Id') === rid) {
                var tg = rl[i].getAttribute('Target') || '';
                return tg.charAt(0) === '/' ? tg.slice(1) : 'xl/' + tg.replace(/^\.\//, '');
            }
        }
        throw new Error(tf('foglio {0}: percorso non trovato', name));
    }
    function spPatchSheet(xml, edits) {   // scrive le celle come testo; non tocca le celle con una formula
        var doc = spXmlDoc(xml), NS = doc.documentElement.namespaceURI;
        var sd = doc.getElementsByTagNameNS(NS, 'sheetData')[0];
        if (!sd) { throw new Error('sheetData mancante'); }
        var rowsBy = {};
        Array.prototype.forEach.call(sd.childNodes, function (n) { if (n.nodeType === 1 && n.localName === 'row') { rowsBy[n.getAttribute('r')] = n; } });
        var n = 0;
        edits.forEach(function (e) {
            var m = /^([A-Z]+)(\d+)$/.exec(e.ref.addr), rn = Number(m[2]), cn = spColNum(m[1]);
            var row = rowsBy[String(rn)];
            if (!row) {
                row = doc.createElementNS(NS, 'row'); row.setAttribute('r', String(rn));
                var after = null;
                Array.prototype.some.call(sd.childNodes, function (x) { if (x.nodeType === 1 && x.localName === 'row' && Number(x.getAttribute('r')) > rn) { after = x; return true; } return false; });
                sd.insertBefore(row, after); rowsBy[String(rn)] = row;
            }
            var cell = null, before = null, noRef = false;
            Array.prototype.some.call(row.childNodes, function (x) {
                if (x.nodeType !== 1 || x.localName !== 'c') { return false; }
                var cr = x.getAttribute('r');
                if (!cr) { noRef = true; return true; }
                if (cr === e.ref.addr) { cell = x; return true; }
                if (spColNum(cr.replace(/\d+$/, '')) > cn) { before = x; return true; }
                return false;
            });
            if (noRef) { e.err = tf('riga {0} del file in un formato che non so modificare', rn); return; }
            if (cell && cell.getElementsByTagNameNS(NS, 'f').length) { e.err = tf('la cella {0} contiene una formula: non la tocco', e.ref.addr); e.hard = true; return; }
            var nc = doc.createElementNS(NS, 'c'); nc.setAttribute('r', e.ref.addr);
            var sAttr = cell ? cell.getAttribute('s') : (row.getAttribute('customFormat') === '1' ? row.getAttribute('s') : '');
            if (sAttr) { nc.setAttribute('s', sAttr); }   // tengo lo stile della cella (colori, bordi, allineamento)
            var val = String(e.val == null ? '' : e.val);
            if (val !== '') {
                nc.setAttribute('t', 'inlineStr');
                var is = doc.createElementNS(NS, 'is'), tt = doc.createElementNS(NS, 't');
                tt.setAttributeNS(SP_XML_NS, 'xml:space', 'preserve'); tt.textContent = val;
                is.appendChild(tt); nc.appendChild(is);
            }
            if (cell) { row.replaceChild(nc, cell); } else { row.insertBefore(nc, before); row.removeAttribute('spans'); }
            n++;
        });
        return { xml: spXmlOut(doc, xml), n: n };
    }
    function spCellText(ws, addr) {
        var c = ws && ws[addr];
        if (!c) { return ''; }
        return String(c.w != null ? c.w : (c.v == null ? '' : c.v)).replace(/​/g, '').replace(/\s+/g, ' ').trim().toUpperCase();
    }
    // edits: [{ ref: {sheet, addr}, val, chk: { ref, val } }]. Mette e.err sulle celle non scritte.
    async function spCommit(edits) {
        var p = spPaths(spSavedUrl());
        if (!p) { throw new Error(t('link SharePoint non valido')); }
        await spEnsureLib(); await spEnsureZip();
        for (var tryN = 0; tryN < 3; tryN++) {
            edits.forEach(function (e) { if (!e.hard) { delete e.err; } });
            var d = await spDownloadE(p);
            var etag = d.etag || await spEtag(p);
            // la riga e' ancora quella giusta? (stesso FNSku nella stessa riga del file)
            var wb = SP_SJS.read(new Uint8Array(d.buf), { type: 'array' });
            edits.forEach(function (e) {
                if (e.err) { return; }
                if (!e.ref) { e.err = t('cella senza indirizzo'); return; }
                if (!wb.Sheets[e.ref.sheet]) { e.err = tf('foglio {0} non trovato', e.ref.sheet); return; }
                if (e.chk && e.chk.ref) {
                    var now = spCellText(wb.Sheets[e.chk.ref.sheet], e.chk.ref.addr), want = String(e.chk.val || '').replace(/​/g, '').replace(/\s+/g, ' ').trim().toUpperCase();
                    if (now !== want) { e.err = t('la riga si e\' spostata nel file (rileggo e riprovo)'); }
                }
            });
            var good = edits.filter(function (e) { return !e.err; });
            if (!good.length) { return { n: 0 }; }
            var zip = await SP_ZIP.loadAsync(d.buf), bySheet = {}, n = 0;
            good.forEach(function (e) { (bySheet[e.ref.sheet] = bySheet[e.ref.sheet] || []).push(e); });
            for (var sn in bySheet) {
                var path = await spSheetPath(zip, sn), f = zip.file(path);
                if (!f) { throw new Error(tf('XML del foglio {0} mancante', sn)); }
                var res = spPatchSheet(await f.async('string'), bySheet[sn]);
                zip.file(path, res.xml); n += res.n;
            }
            if (!n) { return { n: 0 }; }
            var wbf = zip.file('xl/workbook.xml');   // fa ricalcolare le formule quando il file viene aperto
            if (wbf) {
                var wbx = await wbf.async('string');
                if (/<calcPr\b/.test(wbx) && !/fullCalcOnLoad/.test(wbx)) { zip.file('xl/workbook.xml', wbx.replace(/<calcPr\b/, '<calcPr fullCalcOnLoad="1"')); }
            }
            var out = await zip.generateAsync({ type: 'arraybuffer', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            var digest = await spDigest(p);
            try { await spUpload(p, out, etag, digest); return { n: n }; }
            catch (e) {
                if (e && e.conflict && tryN < 2) { qpWLine(tf('SharePoint: {0}, riscarico e riprovo', e.msg)); await qwSleep(2000); continue; }
                throw new Error(e && e.msg ? e.msg : String(e));
            }
        }
        throw new Error(t('il file continua a cambiare, riprovo piu\' tardi'));
    }
    // ------------------------------------------------------------ v2.4: test di scrittura SharePoint
    // Scrive "SRA test hh:mm:ss" in una cella VUOTA scelta da te, rilegge il file per vedere se c'e' davvero, poi la svuota.
    var spt = { busy: false };
    function sptShow(lines) {
        el.spTestOut.innerHTML = lines.map(function (x) {
            var c = x[0] === 'ok' ? '#1e8449' : x[0] === 'err' ? '#c0392b' : '#667';
            var ic = x[0] === 'ok' ? '✓ ' : x[0] === 'err' ? '✗ ' : '… ';
            return '<div style="color:' + c + '">' + ic + esc(x[1]) + '</div>';
        }).join('');
    }
    async function spTest() {
        if (spt.busy) { return; }
        var L = [], step = function (k, m) { if (L.length && L[L.length - 1][0] === 'run') { L.pop(); } L.push([k, m]); sptShow(L); };
        var sheetIn = String(el.spTestSheet.value || '').trim(), addr = String(el.spTestCell.value || '').trim().toUpperCase();
        if (!spSavedUrl()) { step('err', t('Manca il link del file SharePoint (Excel).')); return; }
        if (!/^[A-Z]{1,3}[1-9]\d*$/.test(addr)) { step('err', t('Scrivi una cella valida, per esempio Z1.')); return; }
        var p = spPaths(spSavedUrl());
        if (!p) { step('err', t('Il link non punta a un file Excel (.xlsx).')); return; }
        spt.busy = true; el.spTestGo.disabled = true;
        try {
            step('run', t('Scarico il file...'));
            await spEnsureLib(); await spEnsureZip();
            var d = await spDownloadE(p);
            var wb = SP_SJS.read(new Uint8Array(d.buf), { type: 'array' });
            step('ok', t('Lettura del file riuscita') + ' (' + Math.round(d.buf.byteLength / 1024) + ' KB, ' + t('fogli:') + ' ' + wb.SheetNames.join(', ') + ')');
            var sheet = wb.SheetNames.filter(function (n) { return qpNorm(n) === qpNorm(sheetIn || qpSheetName()); })[0];
            if (!sheet) { step('err', t('Foglio non trovato nel file:') + ' ' + (sheetIn || qpSheetName())); return; }
            var before = spCellText(wb.Sheets[sheet], addr);
            if (before) { step('err', t('La cella non e\' vuota, scegline una vuota:') + ' ' + sheet + '!' + addr + ' ("' + before.slice(0, 30) + '")'); return; }
            if (!confirm(sheet + '!' + addr + '\n' + t('Scrivo "SRA test" nella cella (vuota), controllo che ci sia e poi la svuoto. Procedo?'))) { step('err', t('Test annullato.')); return; }
            step('run', t('Chiedo a SharePoint il permesso di scrivere...'));
            await spDigest(p);
            step('ok', t('SharePoint accetta richieste di modifica dal tuo login'));
            var val = 'SRA test ' + qpHM() + ':' + ('0' + new Date().getSeconds()).slice(-2);
            step('run', t('Scrivo la cella di prova...') + ' ' + sheet + '!' + addr + ' = "' + val + '"');
            var ed = [{ ref: { sheet: sheet, addr: addr }, val: val }];
            var r1 = await spCommit(ed);
            if (!r1.n) { step('err', t('Non scritto:') + ' ' + (ed[0].err || t('motivo sconosciuto'))); return; }
            step('ok', t('File salvato su SharePoint'));
            step('run', t('Rileggo il file per controllare...'));
            await qwSleep(2500);
            var d2 = await spDownloadE(p), wb2 = SP_SJS.read(new Uint8Array(d2.buf), { type: 'array' });
            var now = spCellText(wb2.Sheets[sheet], addr);
            if (now !== val.toUpperCase()) { step('err', t('Riletto: nella cella c\'e\' un valore diverso:') + ' "' + now + '" \u2260 "' + val + '"'); return; }
            step('ok', t('Verificato: nel file su SharePoint la cella contiene il testo di prova') + ' (' + addr + ': "' + val + '")');
            if (el.spTestKeep.checked) { step('ok', t('TEST RIUSCITO. Ho lasciato il testo nella cella: aprila in Excel per vederlo, poi cancellalo.')); qpWLine(tf('Test SharePoint riuscito ({0})', sheet + '!' + addr)); return; }
            step('run', t('Svuoto la cella di prova...'));
            var ed2 = [{ ref: { sheet: sheet, addr: addr }, val: '' }];
            var r2 = await spCommit(ed2);
            if (!r2.n) { step('err', t('Scrittura OK, ma non riesco a svuotare la cella: cancellala a mano.') + ' (' + (ed2[0].err || '?') + ')'); return; }
            step('ok', t('Cella svuotata. TEST RIUSCITO: lo script scrive su SharePoint.'));
            qpWLine(tf('Test SharePoint riuscito ({0})', sheet + '!' + addr));
        } catch (e) {
            step('err', t('Errore:') + ' ' + (e && (e.message || e.msg) || e));
            qpWLine(tf('Test SharePoint: {0}', (e && (e.message || e.msg) || e)));
        } finally { spt.busy = false; el.spTestGo.disabled = false; }
    }
    // Stesso flusso di qpRead ma da SharePoint. Riusa qpPick/qpShowTable/qpDoImport invariati.
    function spRead(opts) {
        if (qpBusy) { return; }
        var imp = !!(opts && opts.imp === true);
        if (imp) { qpLast = Date.now(); }
        var url = spSavedUrl();
        if (!url) { qpFailStart(true, false); qpStatus('blerr', t('Incolla il link del file SharePoint (Excel) qui sopra.')); return; }
        qpBusy = true; el.qpGo.disabled = true; if (el.spGo) { el.spGo.disabled = true; } el.qpTokBox.style.display = 'none'; el.qpTab.innerHTML = ''; qpTables = [];
        qpStatus('blem', t('Leggo SharePoint...')); el.qpPrev.innerHTML = '';
        spFetch().then(function (r) {
            if (!r.ok) {
                qpFailStart(true, true);
                qpMark(false, r.why || 'lettura non riuscita');
                qpStatus('blerr', tf('Non riesco a leggere il file SharePoint ({0}). Controlla il link e di essere loggato a SharePoint in questo browser.', (r.why || t('errore'))));
                return;
            }
            qpTables = r.tables;
            el.qpTab.innerHTML = '';
            qpTables.forEach(function (tb, i) { el.qpTab.appendChild(h('option', { value: String(i), text: tf('{0} ({1} righe)', tb.name, tb.rows.length) })); });
            if (!qpTables.length) { qpFailStart(); qpMark(false, t('nessun foglio')); qpStatus('blerr', t('Letto, ma il file non ha fogli.')); return; }
            qpMark(true); wzErrShown = false;
            if (qpOn && autoWanted && !running && !netRetryT && !qpStarting) { qpAutoOn(0); }
            var pi = qpPick(qpSheetName());
            if (pi >= 0) { el.qpTab.value = String(pi); qpStatus('blok', tf('Letto da SharePoint \u00b7 scheda {0}', qpSheetName())); }
            else { qpStatus('blwarn', tf('Letto da SharePoint, ma non trovo la scheda {0}. Scegline una dall\'elenco.', qpSheetName())); }
            qpShowTable();
            if (imp) { qpDoImport(pi, 'SP:' + curFC()); }
            if (qpStarting) { if (pi < 0) { qpFailStart(); } else { qpStarting = false; qpAutoOn(0); } }
        }).catch(function (e) { qpFailStart(true, true); qpMark(false, String(e && e.message || e).slice(0, 60)); qpStatus('blerr', t('Errore: ') + (e && e.message || e)); })
          .then(function () { qpBusy = false; el.qpGo.disabled = false; if (el.spGo) { el.spGo.disabled = false; } });
    }

    // Mostra/nasconde i pezzi giusti secondo la sorgente scelta (Quip o SharePoint).
    function spApplyUI() {
        var sp = srcMode() === 'sp';
        if (el.qpLinkRow) { el.qpLinkRow.style.display = sp ? 'none' : ''; }
        if (el.spLinkRow) { el.spLinkRow.style.display = sp ? '' : 'none'; }
        if (el.qpTitle) { el.qpTitle.textContent = sp ? 'SharePoint' : 'Quip'; }
        if (el.qpBtn) { el.qpBtn.textContent = srcTxt(t('Pannello Quip')); }
        if (el.wrHead) { el.wrHead.textContent = srcName(); }
        if (el.wrTxt) { el.wrTxt.textContent = srcTxt(' ' + t('Scrivi sul Quip (bin, mod, status e descrizioni mancanti). Spento = solo lettura')); }
        if (el.azlTxt) { el.azlTxt.textContent = srcTxt(' ' + t('Con Aztec scrivi il login nel Quip (lo chiede la prima volta nel turno)')); }
        if (el.avQuipBox) { el.avQuipBox.style.display = sp ? 'none' : ''; }
        if (el.avSpBox) { el.avSpBox.style.display = sp ? '' : 'none'; }
        if (el.avPanelNote) { el.avPanelNote.textContent = srcTxt(t('Il pannello Quip ha foglio, importazione, Simulazione / Attiva, Scrivi ora e il registro.')); }
        if (el.qtBox) { el.qtBox.style.display = sp ? 'none' : ''; }
        if (el.spTestBox) { el.spTestBox.style.display = sp ? '' : 'none'; }
        if (el.daQpHead) { el.daQpHead.textContent = srcTxt(t('Da Quip')); }
        if (el.qpSheetHead) { el.qpSheetHead.textContent = srcTxt(t('Scheda Quip (Da Quip)')); }
        setTogUI();
        if (el.srcSelSet) { el.srcSelSet.value = sp ? 'sp' : 'quip'; }
        if (el.srcSel) { el.srcSel.value = sp ? 'sp' : 'quip'; }
        if (el.srcHint) { el.srcHint.textContent = sp
            ? (spSavedUrl() ? t('Legge e scrive il file Excel su SharePoint.') : t('Manca il link del file Excel: incollalo in Impostazioni > Avanzate o nel pannello SharePoint.'))
                : t('Legge e scrive il documento Quip.'); }
        if (el.qpWLabel) { el.qpWLabel.textContent = srcTxt(t('Scrittura sul Quip:')); }
        if (el.qpWMode && el.qpWMode.options[2]) { el.qpWMode.options[2].textContent = srcTxt(t('Attiva (scrive sul Quip)')); }
        if (el.qpWNote) { el.qpWNote.textContent = sp
            ? t('Scrive BIN (se cambia), mod e status nel file Excel con il tuo login del browser (devi avere il permesso di modifica). Cambia solo quelle celle: colori e formule restano. Non funziona se il file e\' aperto in Excel sul PC di qualcuno (nel browser va bene).')
            : t('Scrive BIN (se cambia), mod e status (m). Serve il token. Non tocca le righe che nel Quip hanno gia\' uno status diverso da m, e non cambia un BIN modificato da altri.'); }
        if (el.qpTokBox && sp) { el.qpTokBox.style.display = 'none'; }
        if (el.qpMsg) {
            el.qpMsg.textContent = sp
                ? t('Legge direttamente il file Excel da SharePoint (serve essere loggati nel browser). La scrittura resta spenta finche\' non la attivi qui sotto.')
                : t('Leggere non modifica il Quip. La scrittura resta spenta finche\' non la attivi qui sotto.');
        }
    }

    function qpRead(opts) {
        if (srcMode() === 'sp') { spRead(opts); return; }   // sorgente SharePoint: percorso dedicato
        if (qpBusy) { return; }
        var imp = !!(opts && opts.imp === true);
        if (imp) { qpLast = Date.now(); }
        var id = qpThreadId(el.qpUrl.value);
        try { GM_setValue('sra_quip_url', el.qpUrl.value.trim()); GM_setValue('sra_quip_sheet', el.qpSheet.value); } catch (e) { /* niente */ }
        if (!id) { qpStatus('blerr', t('Incolla il link del documento Quip (quip-amazon.com/<codice>/...).')); return; }
        qpBusy = true; el.qpGo.disabled = true; el.qpTokBox.style.display = 'none'; el.qpTab.innerHTML = ''; qpTables = [];
        qpStatus('blem', t('Leggo il Quip...')); el.qpPrev.innerHTML = '';
        qpFetch(id).then(function (r) {
            qpShowLog(); el.qpRawBtn.style.display = qpRaw ? '' : 'none';
            if (!r.ok) {
                var wasStarting = qpStarting;
                qpFailStart(!!r.auth, !r.auth);
                qpMark(false, r.auth ? t('serve il token') : t('risposta non valida'));
                if (r.auth && (wasStarting || (qpOn && !wzErrShown))) { wzErrShown = true; showWizard(qpToken() ? 'expired' : 'new'); }
                if (r.auth) {
                    el.qpTokBox.style.display = '';
                    qpStatus('blerr', qpToken() ? t('Quip ha rifiutato il token. Incollane uno nuovo qui sotto.') : t('Quip chiede il token. Incollalo qui sotto (una volta sola).'));
                } else { qpStatus('blerr', t('Non riesco a leggere il Quip (vedi i tentativi sotto). Scarica la risposta e mandamela.')); }
                return;
            }
            qpTables = qpParse(r.j.html || '', qpSheetName());
            el.qpTab.innerHTML = '';
            qpTables.forEach(function (t, i) { el.qpTab.appendChild(h('option', { value: String(i), text: t.skipped ? t.name + ' ' + tf('(non letta)') : tf('{0} ({1} righe)', t.name, t.rows.length) })); });
            if (!qpTables.length) { qpFailStart(); qpMark(false, t('nessuna tabella nel documento')); qpStatus('blerr', t('Letto, ma non trovo nessuna tabella nel documento. Scarica la risposta e mandamela.')); return; }
            qpMark(true); wzErrShown = false;
            if (qpOn && autoWanted && !running && !netRetryT && !qpStarting) { qpAutoOn(0); }   // la connessione e' tornata: se Auto si era spento, riparte
            var pi = qpPick(qpSheetName());
            if (pi >= 0) { el.qpTab.value = String(pi); qpStatus('blok', tf(r.how === 'token' ? 'Letto con il token \u00b7 scheda {0}' : 'Letto con il tuo login \u00b7 scheda {0}', qpSheetName())); }
            else { qpStatus('blwarn', tf(r.how === 'token' ? 'Letto con il token, ma non trovo la scheda {0}. Scegline una dall\'elenco.' : 'Letto con il tuo login, ma non trovo la scheda {0}. Scegline una dall\'elenco.', qpSheetName())); }
            qpShowTable();
            if (imp) { qpDoImport(pi, id); }
            if (qpStarting) { if (pi < 0) { qpFailStart(); } else { qpStarting = false; qpAutoOn(0); } }
        }).catch(function (e) { qpFailStart(true, true); qpMark(false, String(e && e.message || e).slice(0, 60)); qpStatus('blerr', t('Errore: ') + (e && e.message || e)); })
          .then(function () { qpBusy = false; el.qpGo.disabled = false; });
    }
    // ---- "Da Quip": interruttore (arancione = spento, verde = acceso)
    // v2.4: nome della sorgente scelta, per i testi della Dashboard (Da Quip / Da SharePoint)
    function srcName() { return srcMode() === 'sp' ? 'SharePoint' : 'Quip'; }
    function srcTxt(s) {
        if (srcMode() !== 'sp') { return s; }
        return String(s)   // in italiano anche la preposizione: sul Quip -> su SharePoint, nel Quip -> in SharePoint ...
            .replace(/\bsul Quip\b/g, 'su SharePoint').replace(/\bnel Quip\b/g, 'in SharePoint').replace(/\bdal Quip\b/g, 'da SharePoint')
            .replace(/\bdel Quip\b/g, 'di SharePoint').replace(/\bal Quip\b/g, 'a SharePoint').replace(/\bil Quip\b/g, 'SharePoint')
            .replace(/\bQuip\b/g, 'SharePoint');
    }
    function setTogUI() {
        if (!el.tabQ) { return; }
        el.tabQ.textContent = srcTxt(t('Da Quip'));
        el.tabQ.className = 'tab qtog' + (qpOn ? ' qon' : '') + (view === 'quip' ? ' cur' : '');
        el.tabQ.title = srcTxt(qpOn ? 'Acceso: legge e importa dal Quip. Per fare i send runner usa ALL SR o accendi Auto. Clicca per spegnere. (barra spaziatrice = aggiorna)' : 'Spento: clicca per leggere il Quip e importare (NON accende Auto da solo).');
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
        if (srcMode() === 'sp') { if (!spSavedUrl()) { openQp(t('Incolla il link del file SharePoint (Excel) e premi Leggi.')); return; } }
        else if (!qpThreadId(el.qpUrl.value)) { showWizard('new'); return; }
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
        if (running && mode === 'auto') { stopFlag = true; el.auto.textContent = t('Mi fermo dopo questo...'); }
        setTogUI();
    }
    function qpTogClick() {
        if (view !== 'quip') { setView('quip'); if (qpOn) { return; } qpStart(true); return; }
        if (!qpOn) { qpStart(true); return; }
        if (qpTurnChanged()) {   // e' passato il turno: passa al foglio nuovo e resta acceso
            qpActive = shiftNow(); el.qpTurn.style.display = 'none';
            qpWLine(tf('Passo al foglio {0}', qpActive));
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
        el.recBtn.textContent = t(rec.on ? 'Ferma registrazione' : 'Avvia registrazione');
        el.recBtn.className = rec.on ? 'stopb' : 'cp';
        el.recInfo.textContent = t(rec.on ? 'Sta registrando' : 'Ferma') + ' \u00b7 ' + tf('risposte di POPS salvate: {0}', n) + (n >= rec.max ? ' ' + tf('(tiene le ultime {0})', rec.max) : '');
        el.recDl.disabled = !n; el.recClr.disabled = !n;
        el.recBadge.style.display = rec.on ? '' : 'none';
    }
    function recToggle() {
        rec.on = !rec.on; recUI();
        setMsg(rec.on ? 'work' : 'ok', rec.on ? 'Registrazione POPS accesa' : 'Registrazione POPS fermata', rec.on ? 'lavora normalmente, poi Ferma e Scarica' : tf('{0} risposte salvate: premi Scarica registrazione', rec.data.length));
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
        m = srcTxt(m);
        var d = new Date(), z = function (n) { return ('0' + n).slice(-2); };
        qw.log.unshift(z(d.getHours()) + ':' + z(d.getMinutes()) + ':' + z(d.getSeconds()) + ' ' + m);
        qw.log = qw.log.slice(0, 10);
        if (el.qpWLog) { el.qpWLog.textContent = qw.log.join('\n'); }
        addLog(srcName() + ': ' + m);
    }
    function qpFirstBin(t) { return String(t || '').trim().split(/\s+/)[0] || ''; }
    function qpDoImport(pi, id) {
        if (pi < 0) { qpWLine(tf('Import: non trovo la scheda {0}', qpSheetName())); return; }
        var rr = qpRows(qpTables[pi]);
        if (rr.err) { qpWLine(tf('Import: {0}', rr.err)); return; }
        var n = qpImport(rr.list, qpSheetName(), id);
        qpWLine(tf('Import {0}: {1} nuove, {2} aggiornate, {3} tolte', qpSheetName(), n.added, n.upd, n.removed) + (n.worked ? tf(' \u00b7 {0} gia\' lavorate (non riprese)', n.worked) : ''));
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
        if (!tok) { return Promise.reject(new Error(t('per scrivere serve il token di Quip'))); }
        var enc = encodeURIComponent, content = v.w(text), cv = qwCVar();
        if (center && v.f === 'html' && cv >= 0 && cv < QW_CENTER.length) { content = QW_CENTER[cv](content); }
        return qwPost(thread, v.id(sectionId), v.f, content);
    }
    function qwPost(thread, sid, fmt, content) {
        var tok = qpToken(), enc = encodeURIComponent;
        if (!tok) { return Promise.reject(new Error(t('per scrivere serve il token di Quip'))); }
        var body = 'thread_id=' + enc(thread) + '&section_id=' + enc(sid) + '&format=' + fmt + '&location=4&content=' + enc(content);   // location 4 = REPLACE_SECTION (sostituisce la cella)
        return new Promise(function (res, rej) {
            GM_xmlhttpRequest({ method: 'POST', url: QP_HOSTS[1] + '/1/threads/edit-document', data: body, timeout: 30000,
                headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Authorization': 'Bearer ' + tok, 'Accept': 'application/json' },
                onload: function (r) {
                    var j = qpJson(r.responseText);
                    if (r.status === 200 && j && !j.error) { res({ j: j, text: String(r.responseText || '') }); }
                    else { rej(new Error(tf('Quip ha risposto {0}: {1}', r.status, String(r.responseText || '').slice(0, 200)))); }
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
            if (spIsThread(th)) {   // v2.4: sorgente SharePoint
                var sf = await spFetch();
                if (!sf.ok) { throw new Error(tf('non riesco a rileggere il file SharePoint ({0})', (sf.why || t('errore')))); }
                sf.tables.forEach(function (tb) {
                    var rr = qpRows(tb);
                    if (!rr.err) { rr.list.forEach(function (o) { fresh[th + '|' + tb.name.toUpperCase() + '|' + o.rid] = o; }); }
                });
                continue;
            }
            var f = await qpFetch(th, cacheMs);
            if (!f.ok) { throw new Error(t('non riesco a rileggere il Quip')); }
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
        if (!f.ok) { throw new Error(f.auth ? t('token Quip non valido') : t('non riesco a leggere il Quip')); }
        var tb = (qpParse(f.j.html || '', sheet) || []).filter(function (x) { return !x.skipped && x.name.toUpperCase() === sheet.toUpperCase(); })[0];
        if (!tb) { throw new Error(t('non trovo la scheda ') + sheet); }
        var hd = qpHeader(tb.rows);
        if (!hd || hd.map.status === undefined) { throw new Error(t('non trovo la colonna status in ') + sheet); }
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
        if (!confirm(tf('Scrivo "m" nella colonna status del foglio {0}, righe {1}-{2} (devono essere vuote). Procedo?', sheet, start, start + QT_VARS.length - 1))) { return; }
        qt.busy = true; qt.stop = false; qt.res = [];
        el.qtGo.disabled = true; el.qtClr.disabled = true;
        try {
            qtShow('Controllo che le righe siano vuote...');
            var rd = await qtRows(thread, sheet), sids = [];
            for (var k = 0; k < QT_VARS.length; k++) {
                var r = rd.by[start + k];
                if (!r) { throw new Error(t('la riga ') + (start + k) + t(' non esiste nel foglio ') + sheet); }
                var full = r.slice(1).filter(function (c) { return String(c.t || '').trim(); });
                if (full.length) { throw new Error(t('la riga ') + (start + k) + t(' non e\' vuota (') + String(full[0].t).slice(0, 20) + t('): scegli righe vuote')); }
                sids.push(r[rd.si].id);
            }
            qtSave({ thread: thread, sheet: sheet, start: start, sids: sids, at: Date.now() });
            var t0 = Date.now();
            for (k = 0; k < QT_VARS.length; k++) {
                var v = QT_VARS[k], x = { qn: start + k, n: v.n, sid: sids[k] };
                qt.res.push(x);
                qtShow('Scrivo la riga ' + x.qn + ' (' + v.n + ')...');
                try { await qwPost(thread, v.id1 ? QW_ID1(sids[k]) : sids[k], v.f, v.c()); x.at = Date.now(); }
                catch (e) { x.err = e.message; qpWLine(tf('Test riga {0}: {1}', x.qn, e.message)); }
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
            qpWLine(tf('Test colore: {0}', qt.res.map(function (x) { return x.qn + ' ' + x.n + ' = ' + (x.err ? t('errore') : x.bgAt ? x.bgAt + 's' : t('bianca')); }).join(' | ')));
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
        if (mode === 'off') { if (force) { qpWLine(tf('Scrittura spenta: scegli Simulazione o Attiva nel menu qui accanto.')); } return; }
        if (qw.busy) { if (force) { qpWLine(tf('Scrittura gia\' in corso, aspetta un momento.')); } return; }
        if (!force && Date.now() - qw.errAt < 60000) { return; }
        var todo = rows.filter(function (r) { var p = qwPending(r); return p && p.pending.length; });
        var lq = azLoginQueue(), lkeys = Object.keys(lq);
        if (!todo.length && !lkeys.length) { if (force) { qpWLine(tf('Niente da scrivere')); } return; }
        qw.busy = true;
        try {
            var threads = {}, sheets = {};
            todo.forEach(function (r) { threads[r.q.thread] = 1; sheets[r.q.sheet] = 1; });
            lkeys.forEach(function (k) { threads[lq[k].thread] = 1; sheets[lq[k].sheet] = 1; });
            var only = Object.keys(sheets).length === 1 ? Object.keys(sheets)[0] : '';
            var fresh = await qwRead(threads, only, 30000);
            var vi = qwVarIdx(), written = [], first = true, spEd = [];
            var anySP = Object.keys(threads).some(spIsThread);
            for (var i = 0; i < todo.length; i++) {
                var r = todo[i], pr = qwPending(r);
                if (!pr || !pr.pending.length) { continue; }
                var t = pr.t, o = fresh[r.q.thread + '|' + String(r.q.sheet).toUpperCase() + '|' + r.q.rid];
                if (!o) { r.qskip = 'riga non trovata nel Quip'; qpWLine(tf('Non scrivo {0}: {1}', shortTitle(r), tf('riga non trovata nel Quip'))); continue; }
                var st = String(o.status || '').trim().toLowerCase();
                if (st && !/^(mx?\d*|p)$/.test(st)) { r.qskip = 'status ' + o.status; qpWLine(tf('Non scrivo {0}: {1}', shortTitle(r), tf('nel Quip ha gia\' status "{0}"', o.status))); continue; }
                var cur = String(o.bin || '').trim(), ob = String(r.q.orig.bin || '').trim();
                if (r.done && cur !== ob && cur !== t.bin && cur !== String((r.qw && r.qw.bin) || '')) {
                    r.qskip = 'bin cambiato nel Quip'; qpWLine(tf('Non scrivo {0}: {1}', shortTitle(r), tf('il BIN nel Quip e\' stato cambiato da qualcuno'))); continue;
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
                        qpWLine(tf('[simulazione]') + ' ' + shortTitle(r) + ' → ' + pr.pending.map(function (k) { return k + '=' + String(t[k]).replace(/\n/g, ' + '); }).join(', '));
                    }
                    continue;
                }
                for (var j = 0; j < pr.pending.length; j++) {
                    var k = pr.pending[j], cid = r.q.cid[k];
                    if (!cid) { r.qskip = 'cella ' + k + ' senza id'; qpWLine(tf('Non scrivo {0}: {1}', shortTitle(r), tf('manca l\'id della cella {0}', k))); break; }
                    if (qwNorm(String((o[k] === undefined ? '' : o[k])).replace(/\u200b/g, '')) === qwNorm(t[k])) {   // v2.83: gia' giusto nel Quip, non riscrivo (risparmia il download della risposta)
                        r.qw = r.qw || {}; r.qw[k] = t[k]; continue;
                    }
                    qpWLine(tf('Scrivo {0} ({1}) cella {2} = {3}', k, shortTitle(r), String(cid).slice(-30), String(t[k]).replace(/\n/g, ' + ')));
                    if (spIsThread(r.q.thread)) {   // SharePoint: le celle si raccolgono e si salvano tutte insieme alla fine
                        var wE = { r: r, k: k, val: t[k] };
                        spEd.push({ ref: spCellRef(cid), val: t[k], chk: o.cid && o.cid.fnsku ? { ref: spCellRef(o.cid.fnsku), val: o.fnsku } : null, w: wE });
                        r.qw = r.qw || {}; r.qw[k] = t[k]; written.push(wE);
                        continue;
                    }
                    var resp = await qwEdit(r.q.thread, cid, t[k], vi, !!QW_CKEYS[k]);
                    if (first) { first = false; qpWLine(tf('Risposta Quip ({0}): {1}', QW_VARS[vi].n, resp.text.replace(/\s+/g, ' ').slice(0, 160))); }
                    r.qw = r.qw || {}; r.qw[k] = t[k]; written.push({ r: r, k: k, val: t[k] });
                    await qwSleep(1500);
                }
            }
            // login scritto dal codice Aztec (solo nelle celle login ancora vuote)
            for (var li = 0; li < lkeys.length; li++) {
                var L = lq[lkeys[li]], lo = fresh[L.thread + '|' + String(L.sheet).toUpperCase() + '|' + L.rid];
                if (!lo) { qpWLine(tf('Login: riga non trovata nel Quip, salto')); azLoginDone(lkeys[li]); continue; }
                var curL = String(lo.login || '').replace(/\u200b/g, '').trim();
                if (curL) { if (curL.toLowerCase() !== L.login.toLowerCase()) { qpWLine(tf('Login: nel Quip c\'e\' gia\' "{0}", non lo cambio', curL)); } azLoginDone(lkeys[li]); continue; }
                if (!lo.cid || !lo.cid.login) { qpWLine(tf('Login: manca la colonna login nel Quip')); azLoginDone(lkeys[li]); continue; }
                if (mode === 'sim') {
                    if (!L.sim) { qpWLine(tf('[simulazione]') + ' login ' + L.login + ' → ' + String(lo.title || lo.fnsku || L.rid).slice(0, 30)); var qs = azLoginQueue(); if (qs[lkeys[li]]) { qs[lkeys[li]].sim = 1; azLoginSetQ(qs); } }
                    continue;
                }
                qpWLine(tf('Scrivo login {0} ({1})', L.login, String(lo.title || lo.fnsku || '').slice(0, 30)));
                if (spIsThread(L.thread)) {
                    var wL = { L: L, lkey: lkeys[li], k: 'login', val: L.login };
                    spEd.push({ ref: spCellRef(lo.cid.login), val: L.login, chk: lo.cid.fnsku ? { ref: spCellRef(lo.cid.fnsku), val: lo.fnsku } : null, w: wL });
                    written.push(wL);
                    continue;
                }
                await qwEdit(L.thread, lo.cid.login, L.login, vi, true);
                written.push({ L: L, lkey: lkeys[li], k: 'login', val: L.login });
                await qwSleep(1500);
            }
            if (spEd.length) {   // v2.4: un solo salvataggio del file SharePoint con tutte le celle
                var spUndo = function (w) { if (w.r && w.r.qw) { delete w.r.qw[w.k]; } written = written.filter(function (x) { return x !== w; }); };
                qpWLine(tf('Salvo {0} celle nel file SharePoint...', spEd.length));
                var sres;
                try { sres = await spCommit(spEd); }
                catch (e) { spEd.forEach(function (x) { spUndo(x.w); }); throw e; }
                spEd.forEach(function (x) {
                    if (!x.err) { return; }
                    qpWLine(tf('Non scrivo {0} ({1}): {2}', (x.w.r ? shortTitle(x.w.r) : 'login ' + x.w.val), x.w.k, x.err));
                    if (x.hard && x.w.r) { x.w.r.qskip = x.err; }
                    spUndo(x.w);
                });
                if (sres.n) { qpWLine(tf('File SharePoint salvato ({0} celle)', sres.n)); }
            }
            if (written.length) {
                // controllo: la cella nel Quip e' davvero cambiata?
                qpWLine(tf('Controllo che la cella sia cambiata...'));
                await qwSleep(2500);
                var chk = await qwRead(threads, only), bad = [], okRows = {}, cIn = 0, cOut = 0;
                written.forEach(function (w) {
                    var o2 = w.L ? chk[w.L.thread + '|' + String(w.L.sheet).toUpperCase() + '|' + w.L.rid] : chk[w.r.q.thread + '|' + String(w.r.q.sheet).toUpperCase() + '|' + w.r.q.rid];
                    var okv = o2 && qwNorm(String(o2[w.k] || '').replace(/\u200b/g, '')) === qwNorm(w.val);
                    if (okv && QW_CKEYS[w.k] && !anySP) { if (/text-align:\s*center|align-center/i.test((o2.cst || {})[w.k] || '')) { cIn++; } else { cOut++; } }
                    if (w.L) {
                        if (okv) { azLoginDone(w.lkey); qpWLine(tf('Login scritto e verificato: {0}', w.val)); }
                        else { bad.push(w); qpWLine(tf('Riletto dal Quip: {0} = "{1}" invece di "{2}"', 'login', (o2 ? qwNorm(o2.login) : tf('(riga non trovata)')), w.val)); }
                        return;
                    }
                    if (okv) { okRows[w.r.id] = w.r; }
                    else { bad.push(w); delete w.r.qw[w.k]; qpWLine(tf('Riletto dal Quip: {0} = "{1}" invece di "{2}"', w.k, (o2 ? qwNorm(o2[w.k]) : tf('(riga non trovata)')), qwNorm(w.val))); }
                });
                // al centro? se il modo usato non centra, la prossima volta si prova il successivo
                var cv0 = qwCVar(), cok = false; try { cok = GM_getValue('sra_quip_cok', false) === true; } catch (e) { cok = false; }
                if (cIn) { try { GM_setValue('sra_quip_cok', true); } catch (e) { /* niente */ } }
                else if (cOut && !cok && cv0 >= 0) {
                    var nx = cv0 + 1 < QW_CENTER.length ? cv0 + 1 : -1;
                    try { GM_setValue('sra_quip_cvar', nx); } catch (e) { /* niente */ }
                    qpWLine(nx >= 0 ? tf('Il testo non e\' al centro: la prossima volta provo un altro modo ({0}/{1})', nx + 1, QW_CENTER.length) : tf('Non riesco a mettere il testo al centro: scrivo normale'));
                }
                Object.keys(okRows).forEach(function (id) { qpWLine(tf('Scritto e verificato: {0}', shortTitle(okRows[id]))); });
                var wok = false; try { wok = GM_getValue('sra_quip_wok', false) === true; } catch (e) { wok = false; }
                if (!bad.length) { try { GM_setValue('sra_quip_wok', true); } catch (e) { /* niente */ } }
                else if (!wok && !anySP && vi < QW_VARS.length - 1) {
                    try { GM_setValue('sra_quip_wvar', vi + 1); } catch (e) { /* niente */ }
                    qpWLine(tf('La cella non e\' cambiata col formato {0}: provo {1}', QW_VARS[vi].n, QW_VARS[vi + 1].n));
                    qw.errAt = 0; qwSoon();
                } else {
                    qw.errAt = Date.now();
                    qpWLine(anySP ? tf('ERRORE: SharePoint ha salvato ma {0} celle risultano diverse. Mandami il log qui sopra.', bad.length)
                        : tf('ERRORE: Quip risponde ok ma {0} celle non cambiano (formato {1}). Mandami il log qui sopra.', bad.length, QW_VARS[vi].n));
                    playSound('err');
                }
            }
        } catch (e) { qw.errAt = Date.now(); qpWLine(tf('ERRORE: {0}', (e && e.message || e))); playSound('err'); }
        qw.busy = false; save();
    }
    function qpTick() {
        if (qpTurnChanged()) { el.qpTurn.textContent = srcTxt(t('\u26A0 \u00c8 passato il turno: clicca "Da Quip" per passare a ')) + shiftNow() + t(' (ora legge ancora ') + qpActive + ')'; el.qpTurn.style.display = ''; }
        else { el.qpTurn.style.display = 'none'; }
        if (!el.qpAuto || !el.qpAuto.checked || qpBusy) { return; }
        var ev = Math.max(30, Number(el.qpEvery.value) || 180) * 1000;
        if (qpLastOk && !qpStale && Date.now() - qpLastOk > Math.max(180000, 3 * ev)) {
            qpStale = true;
            el.qpStat.className = 'qpstat qsbad'; el.qpStat.textContent = srcTxt(t('\u26A0 Quip: nessuna lettura riuscita dalle ')) + new Date(qpLastOk).toTimeString().slice(0, 5) + (srcMode() === 'sp' ? t(' - controlla di essere loggato a SharePoint e il link del file') : t(' - controlla il token e la pagina'));
            addLog(srcTxt(tf('Quip: nessuna lettura riuscita da più di {0} minuti', Math.round((Date.now() - qpLastOk) / 60000)))); playSound('err');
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
        el.cardBig.textContent = t(big);
        el.cardSmall.textContent = small ? t(small) : '';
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
        var cats = []; shiftList().forEach(function (sh) { if (cats.indexOf(sh.cat) < 0) { cats.push(sh.cat); } });
        if (cartMode !== 'auto' && cats.indexOf(cartMode) < 0) { cartMode = 'auto'; }   // turno non piu' configurato -> torna ad Auto
        var defs = [['auto', 'Auto']]; cats.forEach(function (c) { defs.push([c, c]); });
        defs.forEach(function (p) {
            el.carts.appendChild(h('button', {
                class: 'cart' + (cartMode === p[0] ? ' on' : ''), text: p[1],
                onclick: function () {
                    cartMode = p[0];
                    try { GM_setValue('sra_cart', cartMode); } catch (e) { /* niente */ }
                    renderCarts();
                }
            }));
        });
        el.cartName.textContent = 'Tote: ' + currentCart() + ' ' + t(cartMode === 'auto' ? '(da orario)' : '(manuale)');
    }
    var titleEditing = false, renderLater = false;
    // descrizione mancante: basta cliccare nella cella e scrivere (Invio per confermare, Esc per annullare)
    function titleTd(r) {
        // descrizione trovata da SRA (FC Research, codici POPS o scritta a mano): in tabella corta come nel Quip, intera nel tooltip
        var found = !!(r.tfr || r.tfc || r.tman), shown = found ? qwShortTitle(r.title) : r.title;
        var td = h('td', { class: 'ttl' + (found ? ' found' : ''), text: shown, title: r.title });
        if (r.title || r.done >= r.qty) { return td; }
        td.className = 'ttl tedit'; td.title = t('Clicca per scrivere la descrizione');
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
        var d = new Date(), sh = shiftNow(), cso = curShiftObj();
        var L = shiftList(), firstStart = L.length ? L[0].start : 390;   // inizio del primo turno = confine notte/giorno
        if (cso && cso.cat === 'Night' && d.getHours() * 60 + d.getMinutes() < firstStart) { d = new Date(d.getTime() - 86400000); }
        return sh + ' ' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    }
    function advUnlocked() { try { return GM_getValue('sra_adv_unlock', '') === shiftKey(); } catch (e) { return false; } }   // Avanzate sbloccate per il turno corrente
    function advSetUnlocked() { try { GM_setValue('sra_adv_unlock', shiftKey()); } catch (e) { /* niente */ } }
    function azLoginGet() { var o = null; try { o = JSON.parse(GM_getValue('sra_az_login', 'null')); } catch (e) { o = null; } return o && o.login ? o : null; }
    function azLoginAsk(force) {
        var o = azLoginGet();
        if (!force && o && o.key === shiftKey()) { return o.login; }
        var v = window.prompt(srcTxt(tf('Login di chi preleva questi bin (turno {0}).\nLo scrivo nella colonna login del Quip.', shiftNow())), o ? o.login : '');
        if (v === null) { return ''; }
        v = String(v).trim().toLowerCase();
        if (!/^[a-z0-9]{2,15}$/.test(v)) { window.alert(t('Login non valido: scrivi solo lettere e numeri (es. pregnm).')); return ''; }
        try { GM_setValue('sra_az_login', JSON.stringify({ login: v, key: shiftKey() })); } catch (e) { /* niente */ }
        azLoginUI();
        return v;
    }
    function azLoginUI() {
        var o = azLoginGet();
        var txt = o ? 'Login: ' + o.login + (o.key === shiftKey() ? t(' (questo turno)') : t(' (turno passato: lo richiede al prossimo Aztec)')) : t('Login: lo chiede al primo Aztec del turno');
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
        if (f || sw) { addLog(tf('Aztec: bin di default su {0} righe', f) + (sw ? ', ' + tf('{0} bin sostituiti richiamati', sw) : '')); }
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
        addLog(tf('Aztec: login {0} su {1} righe', login, n) + (nq ? ' (' + nq + srcTxt(t(' da scrivere nel Quip)')) : ''));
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
        el.azInfo.textContent = tf('Aztec {0}: {1} bin selezionati', azLabel(azFloor), on.length) + (all.length > on.length ? ' ' + tf('({0} tolti)', all.length - on.length) : '') + ' \u00b7 ' + t('clicca un bin evidenziato per toglierlo o rimetterlo');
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
        el.azGo.disabled = true; el.azGo.textContent = t('Creo...');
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
                    el.azLoginNote.textContent = 'Login ' + lg + ' ' + t('su') + ' ' + lm.n + ' ' + t('righe') + (lm.nq ? (lm.wm === 'on' ? t(' \u00b7 lo scrivo nel Quip') : lm.wm === 'sim' ? t(' \u00b7 Quip in simulazione') : t(' \u00b7 scrittura sul Quip spenta')) : '');
                } else { el.azLoginNote.textContent = t('Login non scritto (annullato)'); }
                renderTable();
            } else { el.azLoginNote.textContent = ''; }
            if (af.f || af.s) { el.azLoginNote.textContent += (el.azLoginNote.textContent ? ' \u00b7 ' : '') + (af.f ? tf('Bin di default su {0} righe', af.f) : '') + (af.f && af.s ? ', ' : '') + (af.s ? tf('{0} bin sostituiti richiamati', af.s) : ''); }
            renderTable(); save();
        }).catch(function (e) {
            setMsg('bad', 'Aztec non creato', (e && e.message ? e.message : String(e)) + t('. Se continua, aggiungi al loader: // @require ') + BWIP_URL);
            addLog('Aztec: ' + (e && e.message ? e.message : e));
        }).then(function () { el.azGo.textContent = t('Crea Aztec'); azUpdateBar(); });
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
        var tr = h('tr', { class: 'ghost', title: t('Non lavorata dallo script: ') + t(it.why) }, [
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
    function cmpVer(a, b) {   // >0 se a e' piu' recente di b (confronto numerico: 3.10 > 3.9)
        var pa = String(a).split('.'), pb = String(b).split('.');
        for (var i = 0; i < Math.max(pa.length, pb.length); i++) {
            var x = parseInt(pa[i] || '0', 10), y = parseInt(pb[i] || '0', 10);
            if (x !== y) { return x - y; }
        }
        return 0;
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
                    title: swapOn ? tf('Avevi chiamato {0} ma POPS non lo offriva: usato {1}. Chiama questo bin (puoi rifare l\'Aztec).', r.swap.called, r.swap.used.join(', ')) : '' }), r.bins)
                    : (function () {
                        var pbs = (r.preBins && r.preBins.length) ? r.preBins : (r.bin ? [{ bin: r.bin, owner: r.preOwner }] : []);
                        var binsTxt = pbs.map(function (b) { return b.bin; });
                        return azBinTd(h('td', { class: 'mono' + (r.preOwner ? ' pre' + r.preOwner : ''), text: binsTxt.join('\n'), style: 'white-space:pre',
                            title: pbs.length > 1 ? t('Bin trovati in inventario per coprire la quantita\' (provvisori finche\' non fai il send runner)') : (r.preOwner ? tf('Bin trovato in inventario ({0}), provvisorio finche\' non fai il send runner', r.preOwner === 'cust' ? 'customer shipment' : 'unowned') : '') }), binsTxt);
                    })();
            }
            var modWhy = (!r.mod && r.bin && r.done < r.qty) ? floorWhy[String(r.bin).toUpperCase().trim()] : '';
            var modTd = used ? h('td', { class: pcCls, text: pc, style: 'white-space:pre' })
                : (modWhy ? h('td', { class: 'modwhy', text: '?', title: tf('Piano non trovato: {0}. Riprovo da solo ogni pochi secondi.', modWhy) })
                : h('td', { class: (r.modFound && r.mod) ? 'found' : '', text: r.mod, title: (r.modFound && r.mod) ? 'piano trovato da RoboScout' : '' }));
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
        el.count.textContent = rows.length + ' ' + t('righe') + ' | ' + nAvail + ' ' + t('azzurre') + ' | ' + nDone + ' ' + t('complete') + ' | ' + lastList.length + ' ' + t('nella lista POPS') + (hid.n ? ' | ' + hid.n + ' ' + t(hid.n === 1 ? 'CPT finito nascosto (tutto ok nel Quip)' : 'CPT finiti nascosti (tutto ok nel Quip)') : '');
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
            el.optBtn.textContent = t('Search…');
            el.optBtn.classList.add('optbusy'); el.optBtn.classList.remove('optok');
            el.optBtn.disabled = true;
        } else {
            el.optBtn.disabled = false;
            el.optBtn.classList.remove('optbusy');
            el.optBtn.textContent = t('Ottimizza bin');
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
        el.all.textContent = (running && mode === 'all') ? t('In corso...') : 'ALL SR';
        el.auto.disabled = running && mode !== 'auto';
        var aOn = (running && mode === 'auto') || (!running && !!netRetryT);
        el.auto.textContent = (running && mode === 'auto') ? t('Auto: ON (clicca per fermare)') : (aOn ? t('Auto: riprovo... (clicca per fermare)') : 'Auto: OFF');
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
            el.cSel.textContent = t((running && mode === 'csel') ? 'In corso...' : 'Fai selezionati');
            el.cAll.disabled = running || !nW;
            el.cAll.textContent = t((running && mode === 'call') ? 'In corso...' : 'Fai tutti');
            el.cAuto.disabled = running && mode !== 'cauto';
            el.cAuto.textContent = cauto ? t('Auto: ON (clicca per fermare)') : 'Auto: OFF';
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
        el.prioInfo.textContent = t('Piani:') + ' ' + prio.map(labelFloor).join(' \u203A ');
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
            '.brand{margin:0 12px 0 0;line-height:1.1;} .brand{display:flex;align-items:center;gap:9px;} .sralogo{background:#e3f1fb;border-radius:9px;width:44px;height:36px;display:flex;align-items:center;justify-content:center;flex:0 0 auto;cursor:default;} .sralogo img{height:27px;display:block;} .sralogo{user-select:none;} .bsub{display:grid;font-size:13px;color:#f0f4ff;margin-top:3px;letter-spacing:.3px;white-space:nowrap;} .bsub span{grid-area:1/1;} .bsub .s2{visibility:hidden;color:#d6deef;} .sralogo:hover + .btxt .s1{visibility:hidden;} .sralogo:hover + .btxt .s2{visibility:visible;}' +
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
            '.ob{color:#ff7a00;font-weight:bold;} .found{font-style:italic;color:#0b5ed7;} td.modwhy{color:#c2410c;font-weight:bold;cursor:help;text-align:center;} td.wt{color:#777;font-style:italic;}' +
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
        // riconfigurazione turni + container (riapre la procedura al passo 2, con i valori attuali)
        el.toteEdit = h('div', { style: 'margin:4px 0 2px' }, [
            h('button', { class: 'clr', style: 'padding:2px 10px', text: 'Riconfigura turni / container', onclick: function () { showWelcome(true); } })
        ]);
        el.all = h('button', { class: 'allb', text: 'ALL SR', onclick: function () { engine('all'); } });
        el.auto = h('button', { class: 'auto', text: 'Auto: OFF', onclick: function () {
            if (running && mode === 'auto') { optPausedAuto = false; stopFlag = true; setAutoWanted(false); el.auto.textContent = t('Mi fermo dopo questo...'); }
            else if (netRetryT) { optPausedAuto = false; setAutoWanted(false); setMsg('idle', 'Auto spento', ''); setUI(); }
            else if (optBusy) { optPausedAuto = false; setMsg('idle', 'Auto', 'Aspetta: ottimizzazione in corso'); }
            else if (!running) { engine('auto'); } } });
        el.stop = h('button', { class: 'stopb', text: 'Stop', onclick: function () {
            optPausedAuto = false;   // Stop manuale: l'Auto non deve riprendere dopo Ottimizza
            stopFlag = true; setAutoWanted(false); el.stop.textContent = t('Stop (dopo questo)'); setTimeout(function () { el.stop.textContent = 'Stop'; }, 4000); } });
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
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.colors, document.createTextNode(' ' + t('Colori nelle copie (bin verde o arancione, m su arancione)'))]),
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.dd, document.createTextNode(' ' + t('Salta le righe gia\' presenti quando incolli (no doppioni)'))]),
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.copyMenuCb = h('input', { type: 'checkbox', onchange: function () {
                copyMenuOn = el.copyMenuCb.checked; try { GM_setValue('sra_copy_menu', copyMenuOn); } catch (e) { /* niente */ }
                el.copyMenu.classList.remove('open'); updateCopyBtn();
            } }), document.createTextNode(' ' + t('Menu a tendina sul pulsante Copia (scegli tra bin+mod+login+status, bin+mod, status, note)'))]),
            h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Registra POPS (per analizzare un problema)' }),
            el.recInfo = h('div', { style: 'font-size:12px;margin:3px 0' }),
            h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap' }, [
                el.recBtn = h('button', { class: 'cp', text: 'Avvia registrazione', onclick: recToggle }),
                el.recDl = h('button', { class: 'clr', text: 'Scarica registrazione', onclick: recDownload }),
                el.recClr = h('button', { class: 'clr', text: 'Svuota', onclick: function () { if (confirm(t('Cancello la registrazione?'))) { rec.data = []; recUI(); } } })]),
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
        el.langSel = h('select', { style: 'font-size:13px;padding:2px 6px' });
        LANGS.forEach(function (L) { var o = h('option', { value: L[0], text: L[1] }); if (L[0] === LANG) { o.selected = true; } el.langSel.appendChild(o); });
        el.langSel.addEventListener('change', function () { try { GM_setValue('sra_lang', el.langSel.value); } catch (e) { /* niente */ } location.reload(); });
        el.prioPanel = h('div', { class: 'ppanel' }, [
            h('div', { class: 'ptitle', text: 'Impostazioni' }),
            h('div', { class: 'pnote', text: 'Lingua' }),
            h('div', { style: 'margin:3px 0 10px' }, [el.langSel]),
            h('div', { class: 'pnote', text: 'Magazzino' }),
            h('div', { style: 'display:flex;align-items:center;gap:8px;margin:3px 0 10px' }, [
                h('span', { style: 'font-weight:600;font-size:13px', text: SITE ? SITE.name : '—' }),
                h('button', { class: 'clr', style: 'padding:2px 8px', text: 'Cambia magazzino', onclick: function () {
                    if (confirm(t('Vuoi cambiare magazzino?\nTornerai alla scelta iniziale (magazzino, piani e tote). Le righe restano salvate.'))) {
                        try { GM_setValue('sra_site', ''); GM_setValue('sra_shiftcfg', 'null'); GM_setValue('sra_floors', 'null'); } catch (e) { /* niente */ }
                        location.reload();
                    }
                } })
            ]),
            h('label', { style: 'display:block;font-size:12px;margin:0 0 8px' }, [el.puliziaCb, document.createTextNode(' ' + t('Mostra la scheda "Pulizia SR"'))]),
            h('div', { class: 'pnote', text: 'Inventario auto' }),
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.binSearchCb = h('input', { type: 'checkbox', checked: binSearchOn, onchange: function () {
                binSearchOn = el.binSearchCb.checked; try { GM_setValue('sra_bin_search', binSearchOn); } catch (e) { /* niente */ }
                if (binSearchOn) { rows.forEach(function (r) { r.binTried = false; if (r.notInInv) { r.notInInv = false; } }); setTimeout(binKick, 300); }
                renderTable();
            } }), document.createTextNode(' ' + t('Cerca il bin mancante su FC Research'))]),
            h('div', { class: 'pnote', style: 'margin:0 0 8px 20px;color:#889', text: 'Bin UNOWNED azzurro, CUSTOMER SHIPMENT viola, Not in inv. rosso' }),
            h('button', { class: 'clr', style: 'margin:0 0 8px 20px;font-size:12px', text: 'Diagnosi ricerca bin', title: 'Scrive nel log lo stato della ricerca bin e cosa risponde FC Research (fai una foto del log)', onclick: function () { binDiag(); } }),
            h('div', { class: 'pnote', text: 'Tote per il move' }),
            el.carts,
            el.cartName,
            h('div', { class: 'pnote', style: 'margin-top:6px;color:#889', text: 'Turni e container del send runner' }),
            el.toteEdit,
            h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Ordine dei piani: trascina (vale dal prossimo send runner)' }),
            el.prioList,
            h('button', { class: 'clr', text: 'Ripristina', onclick: function () { prio = DEFAULT_PRIO.slice(); savePrio(); renderPrio(); } }),
            el.max2Box = h('div', {}, [h('label', { style: 'display:block;font-size:12px;margin:8px 0 2px' }, [
                el.max2Cb = h('input', { type: 'checkbox', onchange: function () {
                    try { GM_setValue('sra_max2_' + String(SITE_KEY || ''), el.max2Cb.checked); } catch (e) { /* niente */ }
                    if (!el.max2Cb.checked) { planFloors = []; planKey = ''; savePlan(); }
                    renderTable();
                } }), document.createTextNode(' ' + t('Usa al massimo 2 piani'))]),
            h('div', { class: 'pnote', style: 'margin:0 0 8px 20px;color:#889', text: 'Con Ottimizza bin sceglie i 2 piani che bastano per tutte le righe, seguendo l\'ordine sopra; poi ricerca bin e send runner restano su quei piani. Solo per questo magazzino.' })]),
            h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Suoni' }),
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.sndOn, document.createTextNode(' ' + t('Suoni attivi'))]),
            h('div', { style: 'font-size:12px;margin:3px 0' }, [document.createTextNode(t('Volume') + ' '), el.sndVol]),
            el.azLoginBase,
            el.qpSheetHead = h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Scheda Quip (Da Quip)' }),
            h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [
                (el.qpSheetS = h('select', { onchange: function () {
                    if (!el.qpSheet) { return; }
                    el.qpSheet.value = el.qpSheetS.value;
                    try { GM_setValue('sra_quip_sheet', el.qpSheet.value); } catch (e) { /* niente */ }
                    if (qpOn && !qpBusy) { qpWLine(tf('Scheda impostata: {0}', '') + (el.qpSheet.value === 'AUTO' ? ('Auto (' + shiftNow() + ')') : el.qpSheet.value)); qpRead({ imp: true }); }
                } }, [h('option', { value: 'AUTO', text: 'Auto (da orario)' })].concat(qpSheets().map(function (x) { return h('option', { value: x, text: x }); }))))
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
            el.dark.title = t(d ? 'Modalita\' giorno' : 'Modalita\' notte');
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
        el.qpSheet = h('select', {}, [h('option', { value: 'AUTO', text: 'Auto (da orario)' })].concat(qpSheets().map(function (x) { return h('option', { value: x, text: x }); })));
        var sheetV2 = false; try { sheetV2 = GM_getValue('sra_quip_sheet_v2', false) === true; } catch (e) { /* niente */ }
        if (!sheetV2) { qpSavedSheet = 'AUTO'; try { GM_setValue('sra_quip_sheet', 'AUTO'); GM_setValue('sra_quip_sheet_v2', true); } catch (e) { /* niente */ } }
        el.qpSheet.value = (qpSavedSheet === 'AUTO' || qpSheets().indexOf(qpSavedSheet) >= 0) ? qpSavedSheet : 'AUTO';
        el.qpGo = h('button', { class: 'cp', text: 'Leggi', onclick: function () { qpRead(); } });
        // --- Sorgente dati: Quip oppure SharePoint (per magazzino) ---
        // v2.4: la sorgente (Quip o SharePoint) si sceglie sia nel pannello Quip sia in Impostazioni: i due menu restano uguali
        function srcChange(v) {
            spSetSrc(v); el.srcSel.value = srcMode(); if (el.srcSelSet) { el.srcSelSet.value = srcMode(); }
            spApplyUI();
            qpStatus('blem', srcMode() === 'sp' ? t('Sorgente: SharePoint. Incolla il link del file Excel e premi Leggi.') : t('Sorgente: Quip.'));
            if (el.srcHint) { el.srcHint.textContent = srcMode() === 'sp'
                ? (spSavedUrl() ? t('Legge e scrive il file Excel su SharePoint.') : t('Manca il link del file Excel: incollalo in Impostazioni > Avanzate o nel pannello SharePoint.'))
                : t('Legge e scrive il documento Quip.'); }
        }
        el.srcSel = h('select', { style: 'width:auto;flex:none', onchange: function () { srcChange(el.srcSel.value); } },
            [h('option', { value: 'quip', text: 'Quip' }), h('option', { value: 'sp', text: 'SharePoint' })]);
        el.srcSel.value = srcMode();
        el.srcSelSet = h('select', { style: 'width:auto;flex:none', onchange: function () { srcChange(el.srcSelSet.value); } },
            [h('option', { value: 'quip', text: 'Quip' }), h('option', { value: 'sp', text: 'SharePoint' })]);
        el.srcSelSet.value = srcMode();
        el.srcHint = h('div', { class: 'pnote', style: 'color:#889;margin:2px 0 0 0', text: '' });
        el.spUrl = h('input', { type: 'text', placeholder: 'Link del file SharePoint (Excel)', spellcheck: 'false', autocomplete: 'off' });
        el.spUrl.value = spSavedUrl();
        el.spUrl.addEventListener('change', function () { spSetUrl(el.spUrl.value); spApplyUI(); });
        el.spUrl.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { spSetUrl(el.spUrl.value); qpRead(); } });
        el.spGo = h('button', { class: 'cp', text: 'Leggi', onclick: function () { spSetUrl(el.spUrl.value); qpRead(); } });
        var svA = ''; try { svA = GM_getValue('sra_quip_auto', false) === true; } catch (e) { /* niente */ }
        var svE = 180; try { svE = Number(GM_getValue('sra_quip_every', 180)) || 180; } catch (e) { /* niente */ }
        var svW = qwMode();
        el.qpImp = h('button', { class: 'cp', text: 'Importa righe da fare', onclick: function () { qpRead({ imp: true }); } });
        el.qpAuto = h('input', { type: 'checkbox', onchange: function () { try { GM_setValue('sra_quip_auto', el.qpAuto.checked); } catch (e) { /* niente */ } } });
        var qaDef = true; try { qaDef = GM_getValue('sra_quip_auto', true) === true; } catch (e) { qaDef = true; }
        el.qpAuto.checked = qaDef;   // "Importa da solo" attivo di default
        el.qpEvery = h('input', { type: 'number', min: '30', max: '600', style: 'width:64px', onchange: function () { try { GM_setValue('sra_quip_every', Math.max(30, Number(el.qpEvery.value) || 60)); } catch (e) { /* niente */ } } });
        el.qpEvery.value = String(svE);
        el.qpAutoBase.appendChild(h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Sorgente dati (questo magazzino)' }));
        el.qpAutoBase.appendChild(h('label', { style: 'font-size:12px;display:flex;align-items:center;gap:6px;margin:2px 0' }, [document.createTextNode(t('Usa')), el.srcSelSet]));
        el.qpAutoBase.appendChild(el.srcHint);
        el.qpAutoBase.appendChild(el.daQpHead = h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Da Quip' }));
        el.qpAutoBase.appendChild(h('label', { style: 'font-size:12px;display:flex;align-items:center;gap:4px;margin:2px 0' }, [el.qpAuto, document.createTextNode(t('Importa da solo ogni') + ' '), el.qpEvery, document.createTextNode(' s')]));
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
            el.qpDel.style.display = 'none'; qpStatus('blem', t('Token cancellato.')); } });
        el.qpDel.style.display = qpToken() ? '' : 'none';
        el.qpFg = h('button', { class: 'clr', text: 'Dimentica le righe gia\' lavorate', style: 'margin-top:8px', title: 'Dopo Clear lo script non riprende le righe del Quip che ha gia\' lavorato: questo pulsante le rende di nuovo importabili', onclick: function () {
            qworked = {}; try { GM_setValue('sra_qworked', '{}'); } catch (e) { /* niente */ } qpWLine(t('Righe gia\' lavorate dimenticate: tornano importabili.')); } });
        el.qpTokBox = h('div', { style: 'display:none;margin-top:8px' }, [
            h('div', { class: 'pnote', style: 'color:#666', text: 'Il token si crea da questa pagina di Quip (se non si apre, dimmelo):' }),
            h('a', { href: 'https://quip-amazon.com/dev/token', target: '_blank', rel: 'noopener', text: 'quip-amazon.com/dev/token' }),
            el.qpTok,
            h('button', { class: 'cp', text: 'Salva e riprova', onclick: qpSaveToken })]);
        el.qpRawBtn = h('button', { class: 'clr', text: 'Scarica risposta grezza', style: 'display:none;margin-top:8px', onclick: qpDownload });
        el.qtSheet = h('select', { style: 'width:auto;flex:none' }, qpSheets().map(function (x) { return h('option', { value: x, text: x }); }));
        el.qtSheet.value = qpSheets().indexOf(shiftNow()) >= 0 ? shiftNow() : qpSheets()[0];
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
        el.qpTitle = h('h3', { text: 'Quip' });
        el.qpLinkRow = h('div', { class: 'qprow' }, [el.qpUrl, el.qpGo]);
        el.spLinkRow = h('div', { class: 'qprow' }, [el.spUrl, el.spGo]);
        el.qpWrapWrite = h('div', {}, [
            h('div', { class: 'qprow', style: 'margin-top:8px' }, [el.qpWLabel = h('span', { class: 'pnote', text: 'Scrittura sul Quip:' }), el.qpWMode, el.qpWNow]),
            el.qpWNote = h('div', { class: 'pnote', text: 'Scrive BIN (se cambia), mod e status (m). Serve il token. Non tocca le righe che nel Quip hanno gia\' uno status diverso da m, e non cambia un BIN modificato da altri.' }),
            el.qpWLog,
            el.spTestBox = h('div', { style: 'margin-top:10px;border-top:1px dashed #9aa5b5;padding-top:8px;display:none' }, [
                h('div', { class: 'pnote', text: 'Test scrittura SharePoint: scrive "SRA test" in una cella VUOTA, rilegge il file per vedere se c\'e\' davvero, poi la svuota. Funziona anche con la scrittura spenta.' }),
                h('div', { style: 'display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:4px' }, [
                    h('span', { text: 'Foglio', style: 'font-size:12px' }),
                    el.spTestSheet = h('input', { type: 'text', placeholder: 'es. EARLY', style: 'width:90px;flex:none', spellcheck: 'false' }),
                    h('span', { text: 'cella', style: 'font-size:12px' }),
                    el.spTestCell = h('input', { type: 'text', placeholder: 'es. Z1', style: 'width:60px;flex:none', spellcheck: 'false' }),
                    el.spTestGo = h('button', { class: 'cp', text: 'Prova scrittura', onclick: function () { spTest(); } })]),
                h('label', { style: 'display:block;font-size:12px;margin:4px 0' }, [
                    el.spTestKeep = h('input', { type: 'checkbox' }), document.createTextNode(' ' + t('Lascia il testo nella cella (per vederlo in Excel)'))]),
                el.spTestOut = h('div', { class: 'qtout' })])]);
        el.spTestSheet.value = qpSheetName();
        el.qp = h('div', { id: 'qp' }, [
            h('button', { class: 'x', text: '\u00d7', onclick: function () { el.qp.classList.remove('open'); } }),
            el.qpTitle,
            h('div', { class: 'qprow' }, [h('span', { class: 'pnote', text: 'Sorgente:' }), el.srcSel, h('span', { class: 'pnote', text: 'Scheda:' }), el.qpSheet]),
            el.qpLinkRow, el.spLinkRow,
            el.qpMsg, el.qpTokBox,
            h('div', { class: 'qprow', style: 'margin-top:8px;flex-wrap:wrap' }, [el.qpImp]),
            el.qpWrapWrite,
            h('div', { class: 'qprow', style: 'margin-top:6px' }, [h('span', { class: 'pnote', text: 'Scheda:' }), el.qpTab, h('span', { class: 'pnote', text: 'Vista:' }), el.qpViewSel]),
            el.qpPrev, el.qpLog,
            h('details', { style: 'margin-top:10px' }, [h('summary', { class: 'pnote', style: 'cursor:pointer', text: 'Avanzate' }), h('div', {}, [el.qpRawBtn, document.createTextNode(' '), el.qpDel, document.createTextNode(' '), el.qpFg, el.qtBox])])]);
        el.qpUrl.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { qpRead(); } });
        spApplyUI();   // allinea l'interfaccia alla sorgente salvata per questo magazzino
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
        spApplyUI();   // v2.4: il pulsante si chiama Quip o SharePoint secondo la sorgente
        el.wrOn = h('input', { type: 'checkbox', onchange: function () {
            if (el.wrOn.checked) { if (!qpToken() && srcMode() !== 'sp') { el.wrOn.checked = false; showWizard('write'); return; } setWrite('on'); qpWLine(t('Scrittura sul Quip attivata.')); }
            else { setWrite('off'); qpWLine(t('Scrittura sul Quip spenta.')); } } });
        el.wrOn.checked = (qwMode() === 'on');
        el.qpWMode.addEventListener('change', function () { el.wrOn.checked = (el.qpWMode.value === 'on'); });
        el.wrBox.appendChild(el.wrHead = h('div', { class: 'pnote', style: 'margin-top:10px', text: 'Quip' }));
        // "Scrivi sul Quip" spostato nelle Impostazioni base, subito dopo "Mostra la scheda Pulizia SR"
        var wrLabel = h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.wrOn, el.wrTxt = document.createTextNode(' ' + t('Scrivi sul Quip (bin, mod, status e descrizioni mancanti). Spento = solo lettura'))]);
        var pulLabel = el.puliziaCb && el.puliziaCb.parentNode;
        if (pulLabel && pulLabel.parentNode === el.prioPanel) { el.prioPanel.insertBefore(wrLabel, pulLabel.nextSibling); } else { el.prioPanel.appendChild(wrLabel); }
        el.azlOn = h('input', { type: 'checkbox', onchange: function () { try { GM_setValue('sra_az_login_on', el.azlOn.checked); } catch (e) { /* niente */ } } });
        el.azlOn.checked = azLoginOn();
        el.azlInfo = h('span', { style: 'font-size:12px;color:#667' });
        el.wrBox.appendChild(h('label', { style: 'display:block;font-size:12px;margin:3px 0' }, [el.azlOn, el.azlTxt = document.createTextNode(' ' + t('Con Aztec scrivi il login nel Quip (lo chiede la prima volta nel turno)'))]));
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
        // v2.4: link del file SharePoint anche qui (stesso valore del pannello)
        el.avSp = h('input', { type: 'text', placeholder: 'Link del file SharePoint (Excel)', spellcheck: 'false', autocomplete: 'off' });
        el.avSp.value = spSavedUrl();
        el.avSp.addEventListener('change', function () { spSetUrl(el.avSp.value); el.spUrl.value = spSavedUrl(); spApplyUI(); });
        el.spUrl.addEventListener('change', function () { el.avSp.value = spSavedUrl(); });
        el.avQuipBox = h('div', {}, [
            h('div', { class: 'pnote', text: 'Quip: link del documento' }), el.avUrl,
            h('div', { class: 'pnote', style: 'margin-top:6px', text: 'Token' }), h('div', { style: 'display:flex;gap:4px;align-items:center' }, [el.avTok, eyeBtn(el.avTok)]),
            h('div', { style: 'margin-top:8px;display:flex;gap:6px;flex-wrap:wrap' }, [
                h('button', { class: 'cp', text: 'Cambia Quip / token', onclick: function () { showWizard('change'); } })])]);
        el.avSpBox = h('div', {}, [h('div', { class: 'pnote', text: 'SharePoint: link del file Excel' }), el.avSp]);
        el.avPanelNote = h('div', { class: 'pnote', style: 'margin-top:6px', text: 'Il pannello Quip ha foglio, importazione, Simulazione / Attiva, Scrivi ora e il registro.' });
        el.advBody.insertBefore(h('div', {}, [
            el.avQuipBox, el.avSpBox,
            h('div', { style: 'margin-top:8px;display:flex;gap:6px;flex-wrap:wrap' }, [el.qpBtn]),
            el.avPanelNote
        ]), el.advBody.firstChild);
        el.advBody.insertBefore(el.wrBox, el.advBody.firstChild);   // "Scrivi sul Quip" e "Con Aztec login" in cima ad Avanzate
        el.qpBtn.textContent = t('Pannello Quip');
        spApplyUI();   // v2.4: testi di Impostazioni secondo la sorgente
        el.gear = h('button', { class: 'gear', text: 'Impostazioni', title: 'Impostazioni: cart e ordine dei piani', onclick: function () { syncAdv(); el.prioPanel.classList.toggle('open'); } });
        el.clear = h('button', { class: 'clr', text: 'Clear', title: 'Svuota tutta la tabella', onclick: function () {
            if (!rows.length || !confirm(t('Sei sicuro di voler svuotare tutto?'))) { return; }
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
        setTogUI();   // v2.4: "Da Quip" o "Da SharePoint" secondo la sorgente scelta
        el.back = h('button', { class: 'tab back co', text: '\u2190 Indietro', title: 'Torna alla pagina principale', onclick: function () { setView('quip'); } });
        el.tabC = h('button', { class: 'tab pul', text: t('Pulizia SR'), title: 'Clicca di nuovo per tornare a Da Quip', onclick: function () { setView(view === 'clean' ? 'quip' : 'clean'); } });
        el.cRefresh = h('button', { class: 'cp co', text: 'Aggiorna lista', onclick: cleanRefresh });
        el.cSelAll = h('button', { class: 'clr co', text: 'Seleziona tutti', onclick: function () {
            clean.forEach(function (e) { if (e.state === 'wait') { e.sel = true; } }); renderClean(); setUI(); } });
        el.cNone = h('button', { class: 'clr co', text: 'Nessuno', onclick: function () {
            clean.forEach(function (e) { e.sel = false; }); renderClean(); setUI(); } });
        el.cSel = h('button', { class: 'allb co', text: 'Fai selezionati', onclick: function () { cleanEngine('sel'); } });
        el.cAll = h('button', { class: 'allb co', text: 'Fai tutti', onclick: function () { cleanEngine('all'); } });
        el.cAuto = h('button', { class: 'auto co', text: 'Auto: OFF', onclick: function () {
            if (running && mode === 'cauto') { stopFlag = true; el.cAuto.textContent = t('Mi fermo dopo questo...'); }
            else if (!running) { cleanEngine('auto'); } } });
        el.cCopy = h('button', { class: 'cp co', text: 'Copia righe', onclick: copyCleanRows });
        el.cClear = h('button', { class: 'clr co', text: 'Clear', title: 'Svuota le righe fatte', onclick: function () {
            var n = clean.filter(function (e) { return e.state === 'done'; }).length;
            if (!n || !confirm(tf('Cancello le {0} righe fatte?', n))) { return; }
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
                    h('div', { class: 'sralogo' }, [h('img', { src: SRA_LOGO, alt: 'SRA' })]),
                    h('div', { class: 'btxt' }, [h('h1', { text: 'SRA' + (SITE ? '  ·  ' + SITE.name : '') }), h('div', { class: 'bsub' }, [
                        h('span', { class: 's1', text: 'Smart Runner Assistant' }), h('span', { class: 's2', text: 'thx carleval & olexandl' })])]), el.recBadge]), el.tabQ, el.back, el.tabC, el.all, el.auto, el.stop,
                el.clear,
                el.copyWrap, el.azWrap,
                el.cRefresh, el.cSelAll, el.cNone, el.cSel, el.cAll, el.cAuto, el.cCopy, el.cClear,
                el.gear, el.bin, el.dark, el.prioPanel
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
            qpWLine(t('Aggiorno dal Quip (barra spaziatrice)'));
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

        loadPlan(); if (el.max2Cb) { el.max2Cb.checked = max2On(); el.max2Box.style.display = has3Floors() ? '' : 'none'; }   // solo con 3 piani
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
        setTimeout(binKick, 1500);
        setInterval(function () {   // controllo automatico della lista anche con Auto spento
            if (!running && view === 'quip' && !qpBusy && Date.now() - lastListAt > 45000 && rows.some(function (r) { return r.done < r.qty; })) { quipRefresh(); }
        }, 5000);
        setInterval(function () { qwFlush(false); }, 30000);
        setInterval(function () { if (cartMode === 'auto') { el.cartName.textContent = 'Tote: ' + currentCart() + ' ' + t('(da orario)'); } }, 30000);
        if (rows.length) { setMsg('idle', rows.length + t(' righe ricaricate'), t('Premi Da Quip (o ALL SR / Auto) per iniziare')); }
        // v2.72: se prima di ricaricare Da Quip o Auto erano accesi, si riaccendono da soli
        var wasQp = false, wasAuto = false;
        try { wasQp = GM_getValue('sra_qp_on', false) === true; wasAuto = GM_getValue('sra_auto_on', false) === true; } catch (e) { /* niente */ }
        if (wasQp && qpThreadId(el.qpUrl.value)) {
            setMsg('work', srcTxt(t('Riaccendo Da Quip')) + t(wasAuto ? ' e Auto' : ' (Auto resta spento)'), t('erano accesi prima di ricaricare la pagina'));
            setTimeout(function () { if (!qpOn) { qpStart(!wasAuto); } }, 1500);
        } else if (wasAuto) {
            setMsg('work', 'Riaccendo Auto', 'era acceso prima di ricaricare la pagina');
            setTimeout(function () { if (!running) { engine('auto'); } }, 1500);
        }
    }

    // ------------------------------------------------------------ Welcome: scelta del magazzino al primo avvio
    function showWelcome(reconfig) {
        document.querySelectorAll('link[rel="stylesheet"], style').forEach(function (n) { n.remove(); });
        document.title = 'SRA - ' + t('Scegli magazzino');
        try { var fav = document.createElement('link'); fav.rel = 'icon'; fav.type = 'image/png'; fav.href = SRA_LOGO; (document.head || document.documentElement).appendChild(fav); } catch (e) { /* niente */ }
        document.body.innerHTML = ''; document.body.removeAttribute('class');
        document.head.appendChild(h('style', { text:
            'html,body{margin:0;height:100%;background:#14213d;color:#fff;font:14px Arial,sans-serif;}' +
            '.wbox{max-width:460px;margin:0 auto;padding:48px 24px;text-align:center;}' +
            '.wlogo{background:#e3f1fb;border-radius:14px;width:76px;height:60px;display:inline-flex;align-items:center;justify-content:center;margin-bottom:18px;}' +
            '.wlogo img{height:44px;display:block;}' +
            '.wbox h1{font-size:26px;margin:0 0 6px;}' +
            '.wbox p{color:#c9d4ec;margin:0 0 26px;font-size:14px;line-height:1.5;}' +
            '.wlab{display:block;text-align:center;color:#aebbd6;font-size:12px;margin:0 0 6px;letter-spacing:.3px;}' +
            '.wsel{width:100%;box-sizing:border-box;padding:13px 12px;font-size:16px;border:0;border-radius:9px;background:#223154;color:#fff;margin-bottom:22px;cursor:pointer;}' +
            '.wbtn{width:100%;box-sizing:border-box;padding:14px;font-size:16px;font-weight:600;border:1.5px solid #ff9900;border-radius:9px;background:#232f3e;color:#fff;cursor:pointer;transition:background .15s,color .15s;}' +
            '.wbtn:hover{background:#ff9900;color:#131921;}' +
            '.wbtn:hover{background:#ffb733;}' +
            '.wfoot{margin-top:22px;color:#8595b5;font-size:12px;}' +
            '.wnote{text-align:left;color:#8595b5;font-size:11px;margin:0 0 12px;line-height:1.4;}' +
            '.wtrow{display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:10px;}' +
            '.wtrow label{flex:0 0 84px;text-align:left;color:#c9d4ec;font-size:13px;}' +
            '.wtin{flex:1;box-sizing:border-box;padding:10px 11px;font-size:14px;border:0;border-radius:8px;background:#223154;color:#fff;}' +
            '.wrad{display:flex;gap:10px;margin:0 0 18px;}' +
            '.wrad button{flex:1;padding:10px;border:1px solid #2d3f63;border-radius:8px;background:#223154;color:#fff;cursor:pointer;font-size:14px;}' +
            '.wrad button.on{background:#232f3e;color:#ff9900;border-color:#ff9900;font-weight:700;box-shadow:inset 0 0 0 1px #ff9900;}' +
            '.wtime{width:118px;box-sizing:border-box;padding:9px 10px;font-size:14px;border:0;border-radius:8px;background:#223154;color:#fff;}' +
            '.wtag{color:#9fb0d0;font-size:12px;}' +
            '.whint{color:#9fb0d0;font-size:12px;margin:0 0 12px;line-height:1.4;}' +
            '.wtitle{margin:2px 0 0;letter-spacing:2px;}' +
            '.wsub{font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#9fb0d0;margin:0 0 6px;}' +
            '.whello{position:absolute;left:0;right:0;top:56%;transform:translateY(-50%);text-align:center;white-space:nowrap;font-family:"Amazon Ember","Amazon Ember Display","Helvetica Neue",Arial,sans-serif;font-weight:700;letter-spacing:.5px;font-size:clamp(24px,6vw,46px);color:#dfe8ff;opacity:0;}' +
            '.whello.anim{animation:helloHand 2.4s ease both;}' +
            '@keyframes helloHand{0%{opacity:0;transform:translateY(-50%) scale(.95);}20%{opacity:.5;transform:translateY(-50%) scale(1);}80%{opacity:.5;transform:translateY(-50%) scale(1);}100%{opacity:0;transform:translateY(-50%) scale(1.03);}}' +
            '.wbg{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:0;}' +
            '.wglow{position:absolute;left:50%;top:32%;width:480px;height:480px;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(252,163,17,.16),rgba(252,163,17,0) 70%);animation:wglowPulse 6s ease-in-out infinite;}' +
            '@keyframes wglowPulse{0%,100%{opacity:.55;transform:translate(-50%,-50%) scale(1);}50%{opacity:1;transform:translate(-50%,-50%) scale(1.14);}}' +
            '.wfloat{position:absolute;left:0;white-space:nowrap;font-weight:700;opacity:0;animation-name:wdrift;animation-timing-function:ease-in-out;animation-iteration-count:1;animation-fill-mode:both;will-change:transform,opacity;}' +
            '@keyframes wdrift{0%{transform:translate(-62vw,var(--y0)) rotate(var(--r));opacity:0;}12%{opacity:var(--o);}88%{opacity:var(--o);}100%{transform:translate(114vw,var(--y1)) rotate(calc(var(--r) * -1));opacity:0;}}' +
            '.wbox{position:relative;z-index:1;}' +
            '.wbg.plain{background:radial-gradient(1000px 720px at 50% 32%, #121a2e 0%, #0a0e1a 70%, #070a14 100%);}' +
            '.wcode{position:absolute;color:#fff;font-weight:700;letter-spacing:1px;opacity:0;pointer-events:none;animation-name:wcodeFade;animation-timing-function:ease-in-out;animation-iteration-count:1;animation-fill-mode:both;}' +
            '@keyframes wcodeFade{0%{opacity:0;transform:scale(.9);}22%{opacity:.16;transform:scale(1);}78%{opacity:.16;transform:scale(1);}100%{opacity:0;transform:scale(1.05);}}' +
            '.wlogo.big{width:auto;height:auto;padding:18px 22px;border-radius:30px;margin-bottom:22px;}' +
            '.wlogo.big img{height:92px;width:auto;display:block;}' +
            '.wtitle{margin:2px 0 0;letter-spacing:7px;font-size:46px;}' +
            '.wsub{font-size:12px;letter-spacing:4px;text-transform:uppercase;color:#9fb0d0;margin:4px 0 0;}' +
            '.startbtn{margin-top:26px;background:#232f3e;color:#fff;border:1.5px solid #ff9900;transition:background .15s,color .15s;}' +
            '.startbtn:hover{background:#ff9900;color:#131921;}' +
            '.wbg.sw{background:radial-gradient(ellipse at 50% 120%, #0a1024 0%, #000 72%);}' +
            '.wstars{position:absolute;inset:0;}' +
            '.wstars i{position:absolute;background:#fff;border-radius:50%;opacity:.7;animation:twinkle 3s ease-in-out infinite;}' +
            '@keyframes twinkle{0%,100%{opacity:.18;}50%{opacity:.95;}}' +
            '.wpersp{position:absolute;inset:0;overflow:hidden;perspective:300px;-webkit-perspective:300px;}' +
            '.wcrawl{position:absolute;left:50%;top:70%;width:92%;max-width:720px;color:#FFE81F;text-align:center;font-weight:800;transform-origin:50% 0;animation:swcrawl 24s linear infinite;text-shadow:0 0 12px rgba(255,232,31,.35);}' +
            '@keyframes swcrawl{0%{transform:translateX(-50%) rotateX(34deg) translateY(12%);opacity:0;}7%{opacity:1;}86%{opacity:1;}100%{transform:translateX(-50%) rotateX(34deg) translateY(-265%);opacity:0;}}' +
            '.swlogo{width:84px;height:84px;margin:0 auto 10px;display:block;border-radius:16px;}' +
            '.swtitle{font-size:56px;letter-spacing:6px;line-height:1;margin-bottom:4px;}' +
            '.swsub{font-size:18px;letter-spacing:4px;opacity:.9;margin-bottom:22px;}' +
            '.swline{font-size:30px;line-height:1.55;}' +
            '.wfade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(to top, rgba(0,0,0,0) 48%, #000 90%);}' +
            '.swbar{position:absolute;left:0;right:0;bottom:26px;display:flex;justify-content:center;pointer-events:auto;padding:0 20px;box-sizing:border-box;}' +
            '.swbar .wbtn{max-width:420px;width:100%;}' +
            '.wback{background:none;border:0;color:#9fb0d0;cursor:pointer;font-size:13px;margin-top:14px;}'
        }));
        var W = (reconfig && SITE_KEY) ? { lang: LANG, site: SITE_KEY, n: SHIFTCFG.n, starts: SHIFTCFG.starts.slice(), mode: SHIFTCFG.oneCont ? 'one' : 'per', conts: SHIFTCFG.conts.slice(), sheets: (SHIFTCFG.sheets || []).slice(), single: SHIFTCFG.single || (SHIFTCFG.conts[0] || 'tsXFPEarly'), nfloors: (DEFAULT_PRIO.indexOf(4) >= 0 ? 3 : 2), floors: DEFAULT_PRIO.slice(), step: 4 }
            : { lang: LANG, site: SITE_KEY || '', n: 3, starts: ['06:30', '14:30', '22:30'], mode: 'per', conts: ['tsXFPEarly', 'tsXFPLate', 'tsXFPNight'], sheets: [], single: 'tsXFPEarly', nfloors: 3, floors: [2, 3, 4, 1], step: 1 };
        var box = h('div', { class: 'wbox' });
        document.body.appendChild(box);
        function wlogo() { var d = h('div', { class: 'wlogo' }); var im = document.createElement('img'); im.src = SRA_LOGO; d.appendChild(im); return d; }
        function wName(hhmm) { return catOfMin(toMin(hhmm)); }   // Early / Late / Night in tutte le lingue
        function foot() { return document.createTextNode(''); }   // nessuna scritta in basso
        function head2(sub) { box.appendChild(wlogo()); box.appendChild(h('h1', { text: SITES[W.site] ? SITES[W.site].name : 'SRA' })); if (sub) { box.appendChild(h('p', { text: sub })); } }
        function nav(nextLabel, onNext, backStep) {
            box.appendChild(h('button', { class: 'wbtn', text: nextLabel, onclick: onNext }));
            if (backStep) { box.appendChild(h('button', { class: 'wback', text: '← Indietro', onclick: function () { W.step = backStep; render(); } })); }
            box.appendChild(foot());
        }
        // v2.4: sfondo animato (sigle dei magazzini + ringraziamenti) creato una volta e tenuto per tutti i passi
        function wBg() {
            if (W._bg && W._bg.parentNode) { return W._bg; }
            var CODES = Object.keys(SITES).sort().concat(['thx carleval', 'thx olexandl']);
            var bg = h('div', { class: 'wbg plain' }); document.body.appendChild(bg); W._bg = bg;
            function spawnCode(initial) {
                if (bg.querySelectorAll('.wcode').length > 13) { return; }
                // zone protette: il riquadro del passo (logo, testi, campi, pulsanti) e, nella prima schermata, il saluto
                var vw = window.innerWidth || 1, vh = window.innerHeight || 1, r = box.getBoundingClientRect();
                var bx1 = (r.left / vw) * 100 - 4, bx2 = (r.right / vw) * 100 + 4, by1 = (r.top / vh) * 100 - 3, by2 = (r.bottom / vh) * 100 + 3;
                var greet = !!(W._helloEl && W._helloEl.parentNode);
                var x, y, n = 0, bad;
                do {
                    x = 3 + Math.random() * 92; y = 4 + Math.random() * 90; n++;
                    bad = (x > bx1 && x < bx2 && y > by1 && y < by2) || (greet && x > 12 && x < 88 && y > 49 && y < 65);
                } while (bad && n < 14);
                if (bad) { return; }   // non ho trovato posto libero: salta questo
                var txt = CODES[Math.floor(Math.random() * CODES.length)];
                var c = h('span', { class: 'wcode', text: txt });
                c.style.left = x + '%';
                c.style.top = y + '%';
                c.style.fontSize = (15 + Math.random() * (txt.length > 6 ? 10 : 24)).toFixed(0) + 'px';
                c.style.whiteSpace = 'nowrap';
                var dur = 4 + Math.random() * 3;
                c.style.animationDuration = dur.toFixed(1) + 's';
                if (initial) { c.style.animationDelay = '-' + (Math.random() * dur).toFixed(1) + 's'; }
                c.addEventListener('animationend', function () { if (c.parentNode) { c.parentNode.removeChild(c); } });
                bg.appendChild(c);
                var over = c.offsetLeft + c.offsetWidth - (vw - 8); if (over > 0) { c.style.left = Math.max(4, c.offsetLeft - over) + 'px'; }   // non tagliarla sul bordo destro
            }
            setTimeout(function () { var k; for (k = 0; k < 11; k++) { spawnCode(true); } }, 0);
            W._bgT = setInterval(function () { if (!bg.isConnected) { clearInterval(W._bgT); W._bgT = 0; return; } spawnCode(false); }, 650);
            return bg;
        }
        function renderSplash() {
            var GREET = ['Benvenuto', 'Welcome', 'Willkommen', 'Bienvenue', 'Bienvenido', 'Welkom', 'Välkommen', 'Witamy', 'Fáilte', 'Vítejte', 'Vitajte'];
            var bg = wBg();
            var hello = h('div', { class: 'whello' }); bg.appendChild(hello); W._helloEl = hello;   // saluto centrale (colorato)
            var PAL = ['#fca311', '#5aa9ff', '#49d0bd', '#ff8fb3', '#ffd27a', '#b79bff', '#7ee0a0'];
            var gi = 0;
            function showGreet() {
                hello.textContent = GREET[gi];
                hello.style.color = PAL[gi % PAL.length];
                hello.classList.remove('anim'); void hello.offsetWidth; hello.classList.add('anim');
                gi = (gi + 1) % GREET.length;
            }
            showGreet();
            W._hello = setInterval(showGreet, 2400);
            var lg = wlogo(); lg.classList.add('big'); box.appendChild(lg);
            box.appendChild(h('h1', { class: 'wtitle', text: 'SRA' }));
            box.appendChild(h('div', { class: 'wsub', text: 'Smart Runner Assistant' }));
            box.appendChild(h('button', { class: 'wbtn startbtn', text: 'Start', onclick: function () { W.step = 2; render(); } }));
            box.appendChild(foot());
        }
        function renderPick() {
            var lsel = h('select', { class: 'wsel' });
            LANGS.forEach(function (L) { var o = h('option', { value: L[0], text: L[1] }); if (L[0] === W.lang) { o.selected = true; } lsel.appendChild(o); });
            lsel.addEventListener('change', function () { W.lang = lsel.value; LANG = lsel.value; try { GM_setValue('sra_lang', LANG); } catch (e) { /* niente */ } render(); });
            var sel = h('select', { class: 'wsel' });
            sel.appendChild(h('option', { value: '', text: '— Scegli il tuo FC —' }));
            var _ks = Object.keys(SITES).sort(); _ks = ['MXP6'].concat(_ks.filter(function (x) { return x !== 'MXP6'; }));   // MXP6 in cima, poi alfabetico
            _ks.forEach(function (k) { var o = h('option', { value: k, text: SITES[k].name }); if (!W.customMode && k === W.site) { o.selected = true; } sel.appendChild(o); });
            var optAdd = h('option', { value: '__add__', text: '➕ Aggiungi magazzino…' }); if (W.customMode) { optAdd.selected = true; } sel.appendChild(optAdd);
            sel.addEventListener('change', function () {
                var add = (sel.value === '__add__');
                if (!add) { W.site = sel.value; }              // ricorda la scelta (senza ricostruire: la tendina resta sul magazzino scelto)
                if (add !== W.customMode) { W.customMode = add; render(); }   // ricostruisce solo per mostrare/nascondere il campo "Aggiungi"
            });
            var cin = h('input', { class: 'wtin', type: 'text', spellcheck: 'false', autocomplete: 'off', placeholder: 'Codice FC (es. ABC1)' });
            cin.value = W.customCode || '';
            cin.addEventListener('input', function () { W.customCode = cin.value.toUpperCase(); cin.value = W.customCode; });
            box.appendChild(wlogo());
            box.appendChild(h('span', { class: 'wlab', text: 'LINGUA' }));
            box.appendChild(lsel);
            box.appendChild(h('span', { class: 'wlab', text: 'SCEGLI IL TUO FC' }));
            box.appendChild(sel);
            if (W.customMode) { box.appendChild(cin); }
            nav('Avanti', function () {
                var code;
                if (W.customMode) {
                    code = (W.customCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
                    if (!code) { cin.style.outline = '2px solid #ff9900'; cin.focus(); return; }
                } else {
                    if (!SITES[sel.value]) { sel.style.outline = '2px solid #ff9900'; sel.focus(); return; }
                    code = sel.value;
                }
                W.site = code;
                if (!reconfig) {
                    var c = SITES[code] ? SITES[code].carts : DEFAULT_CARTS; W.conts = [c.Early, c.Late, c.Night]; W.single = c.Early;
                    W.nfloors = SITES[code] ? (SITES[code].floors.indexOf(4) >= 0 ? 3 : 2) : 3;   // FC nuovo: default 3 piani (poi lo scegli)
                }
                W.step = 3; render();
            }, 1);
        }
        function renderFloors() {
            head2('Ora alcune domande prima di iniziare.');
            box.appendChild(h('span', { class: 'wlab', text: 'QUANTI PIANI HA IL MAGAZZINO?' }));
            var rn = h('div', { class: 'wrad' });
            [2, 3].forEach(function (nn) { var bb = h('button', { text: String(nn) }); if (W.nfloors === nn) { bb.className = 'on'; } bb.addEventListener('click', function () { W.nfloors = nn; render(); }); rn.appendChild(bb); });
            box.appendChild(rn);
            nav('Avanti', function () { W.floors = (W.nfloors === 3 ? [2, 3, 4, 1] : [2, 3, 1]); W.step = 4; render(); }, 2);
        }
        function renderStep2() {
            head2('');
            box.appendChild(h('span', { class: 'wlab', text: 'SU QUANTI TURNI LAVORI?' }));
            var rn = h('div', { class: 'wrad' });
            [2, 3].forEach(function (nn) { var bb = h('button', { text: String(nn) }); if (W.n === nn) { bb.className = 'on'; } bb.addEventListener('click', function () { W.n = nn; render(); }); rn.appendChild(bb); });
            box.appendChild(rn);
            nav('Avanti', function () { W.step = 5; render(); }, 3);
        }
        function renderStep3() {
            head2('');
            box.appendChild(h('span', { class: 'wlab', text: 'QUALI SONO GLI ORARI DEI TUOI TURNI?' }));
            box.appendChild(h('p', { class: 'whint', text: 'Mi basta sapere l’orario di inizio.' }));
            var i;
            for (i = 0; i < W.n; i++) { (function (i) {
                var inp = h('input', { class: 'wtime', type: 'time' }); inp.value = W.starts[i] || '06:00';
                var tag = h('span', { class: 'wtag', text: '(' + wName(inp.value) + ')' });
                // v2.4: nome della scheda del turno nel Quip / SharePoint (vuoto = EARLY / LATE / NIGHT dall'orario)
                var sn = h('input', { class: 'wtin wsheet', type: 'text', spellcheck: 'false', autocomplete: 'off', title: 'Nome scheda' });
                sn.value = (W.sheets && W.sheets[i]) || ''; sn.placeholder = wName(inp.value).toUpperCase();
                sn.addEventListener('input', function () { W.sheets = W.sheets || []; W.sheets[i] = sn.value.trim(); });
                inp.addEventListener('input', function () { W.starts[i] = inp.value; tag.textContent = '(' + wName(inp.value) + ')'; sn.placeholder = wName(inp.value).toUpperCase(); });
                box.appendChild(h('div', { class: 'wtrow' }, [h('label', { text: t('Turno') + ' ' + (i + 1) }), inp, tag]));
                box.appendChild(h('div', { class: 'wtrow' }, [h('label', { text: t('Nome scheda') }), sn]));
            })(i); }
            box.appendChild(h('p', { class: 'whint', text: 'Il nome della scheda del turno nel Quip o SharePoint. Vuoto = EARLY / LATE / NIGHT in base all\'orario.' }));
            nav('Avanti', function () { W.step = 6; render(); }, 4);
        }
        function renderStep4() {
            head2('');
            box.appendChild(h('span', { class: 'wlab', text: 'QUALE SARÀ IL CONTAINER DI DESTINAZIONE DEL SEND RUNNER?' }));
            var rm = h('div', { class: 'wrad' });
            var bp = h('button', { text: 'Uno per ogni turno' }); if (W.mode === 'per') { bp.className = 'on'; } bp.addEventListener('click', function () { W.mode = 'per'; render(); });
            var bo = h('button', { text: 'Uno solo per tutti' }); if (W.mode === 'one') { bo.className = 'on'; } bo.addEventListener('click', function () { W.mode = 'one'; render(); });
            rm.appendChild(bp); rm.appendChild(bo); box.appendChild(rm);
            if (W.mode === 'per') {
                var j;
                for (j = 0; j < W.n; j++) { (function (j) {
                    var ci = h('input', { class: 'wtin', type: 'text', spellcheck: 'false', autocomplete: 'off' }); ci.value = W.conts[j] || '';
                    ci.addEventListener('input', function () { W.conts[j] = ci.value; });
                    box.appendChild(h('div', { class: 'wtrow' }, [h('label', { text: t('Turno') + ' ' + (j + 1) }), ci]));
                })(j); }
            } else {
                var si = h('input', { class: 'wtin', type: 'text', spellcheck: 'false', autocomplete: 'off' }); si.value = W.single || '';
                si.addEventListener('input', function () { W.single = si.value; });
                box.appendChild(h('div', { class: 'wtrow' }, [h('label', { text: 'Tutti' }), si]));
            }
            nav('Conferma e inizia', function () {
                var isNew = !SITES[W.site];   // FC aggiunto a mano (non in elenco)
                applySite(W.site);
                var conts = W.conts.slice(0, W.n).map(function (x) { return (x || '').trim() || DEFAULT_CARTS.Early; });
                SHIFTCFG = { n: W.n, starts: W.starts.slice(0, W.n), sheets: (W.sheets || []).slice(0, W.n).map(function (x) { return String(x || '').trim(); }), oneCont: (W.mode === 'one'), conts: conts, single: (W.single || '').trim() || conts[0] };
                saveShiftCfg();
                try { GM_setValue('sra_site', W.site); GM_setValue('sra_lang', W.lang); } catch (e) { /* niente */ }
                if (!reconfig) {   // prima configurazione: imposta i piani scelti e la priorità
                    DEFAULT_PRIO = W.floors.slice();
                    try { GM_setValue('sra_floors', JSON.stringify(W.floors)); } catch (e) { /* niente */ }
                    prio = W.floors.slice(); savePrio();
                    SITE.floors = W.floors.slice();
                    if (isNew) {   // salva il nuovo FC così ricompare nel menù le prossime volte
                        try { var cs = JSON.parse(GM_getValue('sra_customsites', 'null')) || {}; cs[W.site] = { name: W.site, building: W.site, floors: W.floors.slice(), carts: cartsFrom(DEFAULT_CARTS) }; GM_setValue('sra_customsites', JSON.stringify(cs)); } catch (e) { /* niente */ }
                    }
                }
                build();
            }, 5);
        }
        function render() { if (W._hello) { clearInterval(W._hello); W._hello = 0; } if (W._helloEl && W._helloEl.parentNode) { W._helloEl.parentNode.removeChild(W._helloEl); } W._helloEl = null; box.style.display = ''; box.innerHTML = ''; if (W.step === 1) { renderSplash(); } else if (W.step === 2) { renderPick(); } else if (W.step === 3) { renderFloors(); } else if (W.step === 4) { renderStep2(); } else if (W.step === 5) { renderStep3(); } else { renderStep4(); } wBg(); }
        render();
    }

    load();
    if (!SITE) { showWelcome(); } else { build(); }
})();
