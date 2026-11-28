/* Fundly — sdílená API/cache vrstva pro odds-api.io + stav portfolia
   (balíček, zůstatek, tikety). Načítá se před dashboard.js (a main.js),
   obojí sdílí tyto globální funkce/objekty. */

const API_BASE = "https://api.odds-api.io/v3";
// POZOR: klíč je v klientském JS viditelný, pro produkci patří za vlastní proxy.
const API_KEY = "ce3091bbbb4c283c68c0d51cee36f37bd259db6d6931c81ec214e518cb79ae0b";
// Plán odds-api.io je omezený na max 2 bookmakery zvolené na účtu (Bet365 +
// iFortuna CZ od 23. 11. 2026 — celé karty UFC i Oktagon; předtím Tipsport.cz, jehož MMA
// odds-api nestahuje, a do 22. 11. Sportsbet.com.au). Srovnání viz docs/odds-analysis/.
// Výběr na účtu jde měnit jen 1× za 12 h. BOOKMAKERS je
// prioritní seznam pro fallback (loadSportEvents v dashboard.js), BOOKMAKER
// zůstává pro místa, co čekají jediný bookmaker (value-bets endpoint).
const BOOKMAKERS = ["Bet365", "iFortuna CZ"];
const BOOKMAKER = BOOKMAKERS[0];
const CACHE_TTL = 5 * 60 * 1000; // 5 min, free tier má 100 requestů/hod

// Texty pro hráče přes i18n (klíče dashjs.val.* v js/i18n-dash-js.js, načítá se jen na
// dashboard.html). Jinde (index.html…) klíč chybí → použije se anglický výchozí text.
function portfolioT(key, fallback, vars) {
  let s = typeof window !== "undefined" && typeof window.t === "function" ? window.t(key) : null;
  if (typeof s !== "string" || !s || s === key) s = fallback;
  return String(s).replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] !== undefined ? vars[k] : m));
}
// Locale pro data/časy podle zvoleného jazyka (cs → cs-CZ, sk → sk-SK, jinak en-US).
function portfolioLocale() {
  const lang = typeof window !== "undefined" && window.FUNDLY_I18N && typeof window.FUNDLY_I18N.getLang === "function"
    ? window.FUNDLY_I18N.getLang() : "en";
  return lang === "cs" ? "cs-CZ" : lang === "sk" ? "sk-SK" : "en-US";
}

function cacheGet(key, ttl) {
  try {
    const raw = localStorage.getItem("bf2:" + key);
    if (!raw) return null;
    const { t, d } = JSON.parse(raw);
    if (Date.now() - t > (ttl || CACHE_TTL)) return null;
    return d;
  } catch (e) { return null; }
}
function cacheSet(key, d) {
  try { localStorage.setItem("bf2:" + key, JSON.stringify({ t: Date.now(), d })); } catch (e) {}
}
function cacheDrop(key) {
  try { localStorage.removeItem("bf2:" + key); } catch (e) {}
}

// ---------- vlastní zápasy (tabulka custom_events, migrace 036) ----------
// Zápasy, které odds-api nenabízí (např. RAF wrestling). V DB jsou uložené ve
// stejném tvaru jako odds-api eventy (kurzy pod bookmakerem "Fundly", ID "fx-…"),
// takže se do apiGet jen přimíchají a zbytek dashboardu s nimi pracuje stejně.
const CUSTOM_BOOKMAKER = "Fundly";
const isCustomEventId = (id) => String(id == null ? "" : id).startsWith("fx-");

// js/config.js se načítá s "defer", tedy AŽ po portfolio.js/dashboard.js — první načtení
// dashboardu by jinak backend (cache kurzů, vlastní zápasy) nevidělo a šlo přímo na odds-api.
// Deferred skripty doběhnou před DOMContentLoaded, takže stačí počkat na něj.
function configReady() {
  if (typeof FUNDLY_SUPABASE_URL !== "undefined" || document.readyState !== "loading") return Promise.resolve();
  return new Promise((resolve) => document.addEventListener("DOMContentLoaded", resolve, { once: true }));
}

async function fetchCustomEvents(filter) {
  await configReady();
  if (typeof FUNDLY_SUPABASE_URL === "undefined" || typeof FUNDLY_SUPABASE_ANON_KEY === "undefined") return [];
  if (typeof fundlyBackendEnabled === "function" && !fundlyBackendEnabled()) return [];
  try {
    const q = new URLSearchParams({ select: "id,event" });
    if (filter.sport) q.set("sport", "eq." + filter.sport);
    if (filter.ids) q.set("id", "in.(" + filter.ids.map((id) => `"${String(id).replace(/"/g, "")}"`).join(",") + ")");
    const res = await fetch(`${FUNDLY_SUPABASE_URL}/rest/v1/custom_events?${q}`, {
      headers: { apikey: FUNDLY_SUPABASE_ANON_KEY, Authorization: `Bearer ${FUNDLY_SUPABASE_ANON_KEY}` },
    });
    if (!res.ok) return [];
    return (await res.json()).map((r) => ({ ...r.event, id: r.id }));
  } catch (e) {
    return [];
  }
}

async function apiGet(path, params) {
  params = params || {};
  // jediný vlastní zápas
  const one = /^\/events\/([^/]+)$/.exec(path);
  if (one && isCustomEventId(decodeURIComponent(one[1]))) {
    const [ev] = await fetchCustomEvents({ ids: [decodeURIComponent(one[1])] });
    if (!ev) { const err = new Error("HTTP 404"); err.status = 404; throw err; }
    return ev;
  }
  // kurzy: vlastní ID z DB, zbytek z odds-api
  if (path === "/odds/multi" && params.eventIds) {
    const ids = String(params.eventIds).split(",").filter(Boolean);
    const custom = ids.filter(isCustomEventId);
    if (custom.length) {
      const rest = ids.filter((id) => !isCustomEventId(id));
      const [mine, theirs] = await Promise.all([
        fetchCustomEvents({ ids: custom }),
        rest.length ? apiGetRaw(path, { ...params, eventIds: rest.join(",") }) : Promise.resolve([]),
      ]);
      return [...(Array.isArray(theirs) ? theirs : []), ...mine];
    }
  }
  const data = await apiGetRaw(path, params);
  // seznam zápasů sportu: přimíchat vlastní zápasy (bez filtru ligy — ty jsou jen odds-api)
  if ((path === "/events" || path === "/events/live") && params.sport && !params.league && Array.isArray(data)) {
    const want = path === "/events/live" ? "live" : "pending";
    const now = Date.now();
    const mine = (await fetchCustomEvents({ sport: params.sport }))
      .filter((e) => String(e.status) === want && (want === "live" || new Date(e.date).getTime() > now));
    const seen = new Set(data.map((e) => String(e.id)));
    return [...data, ...mine.filter((e) => !seen.has(String(e.id)))];
  }
  return data;
}

// ---------- sdílená cache kurzů (edge funkce odds-feed, migrace 037) ----------
// Hráči nečtou odds-api přímo: hodinová kvóta se dělí mezi všechny, takže při náporu
// by došla. odds-feed stáhne data jednou a všichni čtou totéž. Když funkce není
// dostupná (výpadek / síť), spadne se zpátky na přímé volání odds-api.
function oddsFeedUrl(params) {
  if (typeof FUNDLY_SUPABASE_URL === "undefined" || typeof fundlyBackendEnabled !== "function" || !fundlyBackendEnabled()) return null;
  return `${FUNDLY_SUPABASE_URL}/functions/v1/odds-feed?${new URLSearchParams(params)}`;
}
async function oddsFeedGet(params) {
  await configReady();
  const url = oddsFeedUrl(params);
  if (!url) return { ok: false };
  try {
    const res = await fetch(url, { headers: { apikey: FUNDLY_SUPABASE_ANON_KEY } });
    if (res.ok) return { ok: true, data: await res.json() };
    if (res.status === 404) {
      // 404 od odds-api (zápas už neexistuje) vs. 404 od Supabase (funkce není nasazená → záloha)
      const body = await res.json().catch(() => ({}));
      return body && body.error === "odds-api HTTP 404" ? { ok: true, notFound: true } : { ok: false };
    }
    return { ok: false };
  } catch (e) {
    return { ok: false };
  }
}
// Živé kurzy z WebSocket relé (edge funkce odds-stream → tabulka live_odds, migrace 038).
// Vrací řádky { event_id, bookie, ml, [markets], updated_at } změněné po sinceIso
// (bez since = aktuální stav všech zadaných zápasů). null = backend nedostupný.
async function fetchLiveOdds(ids, sinceIso, withMarkets) {
  await configReady();
  if (typeof FUNDLY_SUPABASE_URL === "undefined" || typeof fundlyBackendEnabled !== "function" || !fundlyBackendEnabled()) return null;
  const clean = ids.map(String).filter((id) => /^\d{1,15}$/.test(id));
  if (!clean.length) return [];
  const out = [];
  try {
    for (let i = 0; i < clean.length; i += 150) {
      const q = new URLSearchParams({
        select: withMarkets ? "event_id,bookie,ml,markets,updated_at" : "event_id,bookie,ml,updated_at",
        event_id: "in.(" + clean.slice(i, i + 150).join(",") + ")",
        order: "updated_at.asc",
      });
      if (sinceIso) q.set("updated_at", "gt." + sinceIso);
      const res = await fetch(`${FUNDLY_SUPABASE_URL}/rest/v1/live_odds?${q}`, {
        headers: { apikey: FUNDLY_SUPABASE_ANON_KEY, Authorization: `Bearer ${FUNDLY_SUPABASE_ANON_KEY}` },
      });
      if (!res.ok) return null;
      out.push(...(await res.json()));
    }
    return out;
  } catch (e) {
    return null;
  }
}

// celý sport najednou ({ events, odds }) — viz loadSportEvents v dashboard.js
async function fetchOddsBundle(sport, live) {
  const r = await oddsFeedGet({ bundle: "1", sport, live: live ? "1" : "0" });
  if (!r.ok || !r.data || !Array.isArray(r.data.events) || !Array.isArray(r.data.odds)) return null;
  const events = r.data.events.slice();
  const odds = r.data.odds.slice();
  // vlastní zápasy (custom_events) se přimíchají stejně jako v apiGet
  const want = live ? "live" : "pending";
  const now = Date.now();
  const mine = (await fetchCustomEvents({ sport }))
    .filter((e) => String(e.status) === want && (want === "live" || new Date(e.date).getTime() > now));
  const seen = new Set(events.map((e) => String(e.id)));
  for (const e of mine) if (!seen.has(String(e.id))) { events.push(e); odds.push(e); }
  return { events, odds };
}

const FEED_PATHS = /^\/(events\/\d+|odds\/multi|value-bets)$/;
async function apiGetRaw(path, params) {
  if (FEED_PATHS.test(path)) {
    const r = await oddsFeedGet({ path, ...params });
    if (r.ok && r.notFound) { const err = new Error("HTTP 404"); err.status = 404; throw err; }
    if (r.ok) return r.data;
  }
  return apiGetDirect(path, params);
}

async function apiGetDirect(path, params) {
  const { fresh: _fresh, ...rest } = params || {}; // "fresh" zná jen odds-feed
  const q = new URLSearchParams({ ...rest, apiKey: API_KEY });
  const res = await fetch(`${API_BASE}${path}?${q}`);
  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

// ---------- value-bet detection (forbidden strategy flag) ----------
// odds-api /value-bets pro Betano — cache 5 min ve sdílené cache vrstvě.
// Endpoint je volitelný: při jakékoli chybě vrátíme prázdné pole a
// flagování se tiše přeskočí.
async function fetchValueBets() {
  const key = "value-bets:" + BOOKMAKER;
  const cached = cacheGet(key, CACHE_TTL);
  if (cached) return cached;
  try {
    const data = await apiGet("/value-bets", { bookmaker: BOOKMAKER });
    cacheSet(key, data);
    return data;
  } catch (e) {
    return [];
  }
}

// Matches a slip selection against the value-bet list (same event, ML, same
// side). Payload shape is read defensively — the docs don't pin field names.
function isValueBetSelection(valueBets, sel) {
  if (!sel || sel.marketName !== "ML") return false;
  const list = Array.isArray(valueBets) ? valueBets : (valueBets && valueBets.data) || [];
  return list.some((vb) => {
    const evId = vb.id ?? vb.event_id ?? vb.eventId;
    if (String(evId) !== String(sel.eventId)) return false;
    const market = vb.market ?? vb.market_name ?? vb.marketName ?? "ML";
    if (market && String(market).toLowerCase() !== "ml") return false;
    const side = vb.side ?? vb.field ?? vb.outcome ?? vb.pick ?? null;
    return side ? String(side).toLowerCase() === String(sel.field).toLowerCase() : true;
  });
}

const Portfolio = (() => {
  const STORAGE_KEY = "bf2:portfolio";
  // odds-api.io drží data zápasu jen ~24-48h — stejná bezpečná rezerva
  // jako server-side pojistka v settle-tickets/index.ts.
  const STALE_AFTER_MS = 30 * 3600 * 1000;

  function get() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const state = raw ? JSON.parse(raw) : null;
      // fáze 1 vždy začíná na kapitálu balíčku (stejně jako server v sync-account) — starší stav
      // v prohlížeči mohl mít začátek z jiného balíčku (Starter s 25 000)
      if (state && state.phase === 1 && Number(state.cap) > 0 && state.phaseBaseline !== state.cap) {
        state.phaseBaseline = state.cap;
      }
      return state;
    } catch (e) { return null; }
  }

  function save(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  // Pozn.: sem se záměrně NEukládají odvozené hodnoty pravidel (cíle, max.
  // ztráta, max. sázka, profit split) — ty se vždy počítají čerstvě přes
  // ruleMeta() z aktuálního packages.js. Kdyby se sem znovu přidaly a někde
  // se z nich zase četlo, vrátí se přesně tenhle bug (staré účty by navždy
  // běžely na pravidlech platných v den založení).
  function init(packageKey, accountId) {
    const pkg = packageByKey(packageKey);
    const now = new Date().toISOString();
    const state = {
      accountId: accountId ?? null,
      packageKey: pkg.key,
      packageName: pkg.name,
      cap: pkg.cap,
      price: pkg.price,
      phase: 1,
      phaseBaseline: pkg.cap,
      phaseStartedAt: now,
      pendingPhase: null, // 2 nebo "funded" — cíl fáze splněn, čeká na schválení adminem
      balance: pkg.cap,
      hwm: pkg.cap,
      dayStartDate: now.slice(0, 10), // UTC den pro denní limit ztráty
      dayStartBalance: pkg.cap,
      lastPayoutAt: null, // kvalifikační tikety se před každým payoutem resetují
      tickets: [],
      equityHistory: [{ t: now, balance: pkg.cap }],
      syncedAt: null, // ještě nikdy nebyl odeslán na server (viz syncChallengeAccount)
    };
    save(state);
    return state;
  }

  // Obnoví lokální stav ze serverového snapshotu (viz restore-account) místo
  // zakládání čerstvého účtu — používá se, když klientovi zmizí localStorage
  // (Safari ITP, soukromé okno, jiné zařízení), ale server má reálný placený
  // účet s historií. account = řádek z challenge_accounts, tickets = řádky
  // z tabulky tickets (nejnovější první).
  function restore(account, tickets) {
    const pkg = packageByKey(account.package_key);
    const now = new Date().toISOString();
    const state = {
      accountId: account.id ?? null,
      packageKey: pkg.key,
      packageName: pkg.name,
      cap: pkg.cap,
      price: pkg.price,
      phase: account.phase === 3 ? "funded" : account.phase,
      phaseBaseline: account.phase_baseline ?? pkg.cap,
      phaseStartedAt: account.phase_started_at ?? now,
      bonusDays: Number(account.phase_bonus_days) || 0, // admin-added days on top of the 30 (see migration 027)
      pendingPhase: account.pending_phase === 3 ? "funded" : (account.pending_phase ?? null),
      balance: account.phase_balance ?? pkg.cap,
      hwm: account.hwm ?? account.phase_balance ?? pkg.cap,
      dayStartDate: account.day_start_date ?? now.slice(0, 10),
      dayStartBalance: account.day_start_balance ?? account.phase_balance ?? pkg.cap,
      lastPayoutAt: account.last_payout_at ?? null,
      tickets: (tickets || []).map((t) => ({
        id: t.client_ticket_id,
        placedAt: t.placed_at,
        stake: Number(t.stake) || 0,
        combinedOdds: Number(t.combined_odds) || 1,
        status: t.status,
        settledAt: t.settled_at,
        payout: t.payout == null ? null : Number(t.payout),
        selections: t.selections || [],
        // Deník tipů (migrace 041) — starší tikety / server bez sloupců pole nemají
        ...(t.note ? { note: String(t.note) } : {}),
        ...(Array.isArray(t.note_tags) && t.note_tags.length ? { noteTags: t.note_tags.map(String) } : {}),
      })),
      // historii equity server nedrží — graf se od obnovy dál doplňuje nanovo,
      // zůstatek/pravidla jsou ale plně přesné.
      equityHistory: [{ t: now, balance: account.phase_balance ?? pkg.cap }],
      // umožňuje syncChallengeAccount() poznat, jestli mezitím na server
      // nepřibyla novější verze z jiného zařízení (viz jeho serverHasNewerData)
      syncedAt: account.synced_at ?? now,
    };
    reconcileWithTickets(state);
    save(state);
    return state;
  }

  // Zůstatek uložený na serveru (challenge_accounts.phase_balance) mění jen push
  // z klienta, kdežto tikety mění i settle-tickets cron. Když cron vyhodnotí
  // výhru v době, kdy nebyla otevřená žádná karta hráče, tiket je na serveru
  // "won", ale výplata není v uloženém zůstatku — a obnova (nové zařízení,
  // vymazané úložiště) pak složí "won" tiket + starý zůstatek, applyServer
  // Settlements ho už nezpracuje (není "pending") a výplata chybí NAVŽDY
  // (reálně nahlášeno 28.9.: tiket $375 → výhra $625, zůstatek −$1 757 místo
  // −$1 132; zůstatek se pak dál posílal zpět a chybu udržoval).
  // Oprava: zůstatek fáze je dokázatelný z tiketů — fáze baseline − vklady
  // + výplaty vyřízených tiketů zadaných v aktuální fázi. Zvedáme ho jen
  // NAHORU (nikdy nesnižujeme) a jen ve fázích 1–2 bez výplaty (funded účty
  // mají výběry, které se v tiketech neprojeví).
  function reconcileWithTickets(state) {
    if (state.phase === "funded" || state.lastPayoutAt) return;
    const start = new Date(state.phaseStartedAt).getTime();
    if (!Number.isFinite(start)) return;
    let proven = Number(state.phaseBaseline);
    if (!Number.isFinite(proven)) return;
    state.tickets.forEach((t) => {
      if (new Date(t.placedAt).getTime() < start) return;
      proven -= Number(t.stake) || 0;
      if (t.status === "won" || t.status === "cashedout" || t.status === "push") proven += Number(t.payout) || 0;
    });
    const stored = Number(state.balance);
    if (Number.isFinite(stored) && proven > stored + 1) {
      state.balance = proven;
      if (proven > Number(state.hwm)) state.hwm = proven;
      state.equityHistory = [{ t: state.equityHistory[0].t, balance: proven }];
    }
  }

  function ensure(defaultPackageKey) {
    return get() || init(defaultPackageKey);
  }

  // Jediný zdroj pravdy pro odvozená pravidla (cíle, max. ztráta, denní
  // limit, max. sázka, profit split) — VŽDY počítáno čerstvě z aktuálního
  // packageMeta(), nikdy z hodnot zamrzlých na účtu při jeho založení.
  // Díky tomu se každá úprava procent v packages.js promítne i do účtů
  // založených dřív (dřív se používaly hodnoty uložené v state.* a při
  // změně pravidel v kódu zůstaly staré účty navždy na starých číslech —
  // proto se mohlo stát, že denní ztráta vyšla vyšší než celková).
  function ruleMeta(state) {
    return packageMeta(packageByKey(state.packageKey));
  }

  function phaseTarget(state) {
    const meta = ruleMeta(state);
    return state.phase === 1 ? meta.target1 : state.phase === 2 ? meta.target2 : 0;
  }

  // Celková délka lhůty aktuální fáze: 30 dní + bonusové dny přidané adminem
  // (např. kompenzace výpadku zdroje kurzů). Bonus drží server (phase_bonus_days),
  // klient ho jen zobrazuje.
  function phaseLengthDays(state) {
    return 30 + (Number(state.bonusDays) || 0);
  }

  function daysRemaining(state) {
    const started = new Date(state.phaseStartedAt).getTime();
    const elapsedDays = Math.floor((Date.now() - started) / 86400000);
    return Math.max(0, phaseLengthDays(state) - elapsedDays);
  }

  // Max. celková ztráta: ve fázích 1–2 STATICKÁ (pevný floor = kapitál − 10 %),
  // na funded účtu TRAILING (floor = high-water mark − 10 % kapitálu).
  // remaining = kolik zbývá do spálení účtu.
  function drawdownInfo(state) {
    const meta = ruleMeta(state);
    const trailing = state.phase === "funded";
    const floor = trailing ? state.hwm - meta.drawdown : state.cap - meta.drawdown;
    const span = (trailing ? state.hwm : state.cap) - floor;
    const pct = span > 0 ? Math.max(0, Math.min(100, ((state.balance - floor) / span) * 100)) : 100;
    return { hwm: state.hwm, floor, trailing, remaining: Math.max(0, state.balance - floor), pct, limit: meta.drawdown };
  }

  // Max. denní ztráta −4 % kapitálu. Start dne se fixuje na první přístup
  // v daném UTC dni (reset o půlnoci UTC), loss = pokles od startu dne.
  //
  // DŮLEŽITÉ: state.balance se sníží o vklad hned při ZADÁNÍ tiketu (viz
  // placeBet níž), ne až při vyhodnocení — takže samotné "dayStartBalance -
  // balance" počítá i vklady tiketů, které ještě vůbec neskončily. Nahlášený
  // reálný incident: hráč měl víc současně otevřených tiketů, jejich součet
  // vkladů na chvíli přesáhl -4 % limit, a účet se AUTOMATICKY (breachInfo
  // níž) prohlásil za spálený a poslal se e-mail o uzavření — i když hráč
  // byl reálně v mínusu jen $23 a žádný z těch tiketů ještě nebyl prohraný.
  // Oprava: vklady dnes zadaných tiketů, které ještě čekají na vyhodnocení,
  // se pro účely limitu/breach přičtou zpátky (nejsou to prohry, dokud
  // nedoběhnou) — skutečné otevřené riziko dál hlásí worstCaseInfo() níž,
  // to je jen varování, nikdy důvod k uzavření účtu.
  function dailyLossInfo(state) {
    const today = new Date().toISOString().slice(0, 10);
    if (state.dayStartDate !== today) {
      state.dayStartDate = today;
      state.dayStartBalance = state.balance;
      save(state);
    }
    const meta = ruleMeta(state);
    const limit = meta.dailyLoss;
    const pendingStakesToday = state.tickets
      .filter((t) => t.status === "pending" && t.placedAt && t.placedAt.slice(0, 10) === today)
      .reduce((sum, t) => sum + t.stake, 0);
    const loss = Math.max(0, (state.dayStartBalance ?? state.cap) - (state.balance + pendingStakesToday));
    return { limit, loss, remaining: Math.max(0, limit - loss) };
  }

  // Porušení pravidel: celková ztráta pod floor (statický / trailing dle fáze)
  // nebo denní ztráta nad limitem. Jen detekce — žádné blokování.
  function breachInfo(state) {
    const dd = drawdownInfo(state);
    // Vklady čekajících tiketů už jsou z balance odečtené (viz placeBet), ale prohrou
    // se stanou až po vyhodnocení — do limitu se proto přičtou zpět (stejně jako u denního
    // limitu níž). Bez toho účet padl, jakmile součet otevřených vkladů stlačil balance pod
    // floor, i když se ještě nic neprohrálo (reálně nahlášeno 25. 10.: Advanced účet
    // s balance $23 543 byl uzavřen pro "−10 %" při floor $22 500; server počítá stejně).
    if (state.balance + openExposure(state) <= dd.floor) {
      return {
        breached: true,
        reason: dd.trailing
          ? "Max. loss exceeded (trailing -10 %)"
          : "Max. loss exceeded (static -10 %)",
      };
    }
    const dl = dailyLossInfo(state);
    if (dl.loss > dl.limit) {
      return { breached: true, reason: "Max. daily loss exceeded (-4 %)" };
    }
    return { breached: false, reason: null };
  }

  // Kvalifikační tiket = výherný tiket s čistým ziskem (payout − stake)
  // ≥ 0,5 % kapitálu. sinceIso omezí počítání na aktuální fázi.
  function countQualifyingTickets(state, sinceIso) {
    const meta = packageMeta(packageByKey(state.packageKey));
    const minProfit = state.cap * (meta.qualifyingTicketProfitPct / 100);
    return state.tickets.filter((t) =>
      t.status === "won" &&
      (t.payout || 0) - t.stake >= minProfit &&
      (!sinceIso || (t.settledAt && t.settledAt >= sinceIso))
    ).length;
  }

  function summary(state) {
    const settled = state.tickets.filter((t) => t.status !== "pending");
    const won = settled.filter((t) => t.status === "won").length;
    const lost = settled.filter((t) => t.status === "lost").length;
    const pending = state.tickets.filter((t) => t.status === "pending").length;
    const staked = state.tickets.reduce((a, t) => a + t.stake, 0);
    const returned = state.tickets.reduce((a, t) => a + (t.payout || 0), 0);
    const avgOdds = state.tickets.length
      ? state.tickets.reduce((a, t) => a + t.combinedOdds, 0) / state.tickets.length
      : 0;
    const winRate = won + lost ? Math.round((won / (won + lost)) * 100) : 0;
    return { won, lost, pending, staked, returned, netProfit: returned - staked, avgOdds, winRate, total: state.tickets.length };
  }

  function dailyNet(state, days) {
    const buckets = [];
    const now = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 86400000);
      buckets.push({ key: d.toDateString(), label: d.toLocaleDateString(portfolioLocale(), { weekday: "short" }), net: 0 });
    }
    const byKey = Object.fromEntries(buckets.map((b) => [b.key, b]));
    state.tickets
      .filter((t) => t.status === "won" || t.status === "lost" || t.status === "push" || t.status === "cashedout")
      .forEach((t) => {
        const key = new Date(t.settledAt).toDateString();
        if (!byKey[key]) return;
        byKey[key].net += (t.payout || 0) - t.stake;
      });
    return buckets;
  }

  // Celý průběh aktuální fáze den po dni (ne jen posledních 7 dní jako
  // dailyNet výš) — začíná na phaseBaseline, každý den má počet vyřízených
  // tiketů, čistou změnu a zůstatek na konci dne. Stejný princip jako
  // admin-account-tickets v adminovi, jen počítáno rovnou z lokálního stavu.
  function dailyBalanceHistory(state) {
    const settled = state.tickets
      .filter((t) => t.settledAt && (t.status === "won" || t.status === "lost" || t.status === "push" || t.status === "cashedout"))
      .slice()
      .sort((a, b) => new Date(a.settledAt) - new Date(b.settledAt));
    let running = state.phaseBaseline;
    const days = [];
    let cur = null;
    settled.forEach((t) => {
      const day = String(t.settledAt).slice(0, 10);
      const delta = (t.payout || 0) - t.stake;
      running += delta;
      if (!cur || cur.date !== day) {
        cur = { date: day, count: 0, net: 0, balance: running };
        days.push(cur);
      }
      cur.count += 1;
      cur.net += delta;
      cur.balance = running;
    });
    return { baseline: state.phaseBaseline, days };
  }

  // Arbitrage / sure-bet detection (jen flag, sázku neblokuje):
  // více výběrů na stejný zápas v jednom tiketu, nebo protikladná strana
  // téhož trhu už leží v jiném čekajícím tiketu.
  function detectArbitrage(selections, state) {
    const byEvent = {};
    selections.forEach((s) => {
      (byEvent[s.eventId] = byEvent[s.eventId] || []).push(s);
    });
    if (Object.values(byEvent).some((list) => list.length > 1)) return true;
    return state.tickets.some((t) =>
      t.status === "pending" && t.selections.some((ps) =>
        selections.some((s) =>
          s.eventId === ps.eventId && s.marketName === ps.marketName && s.field !== ps.field)));
  }

  // Už existuje čekající tiket se sázkou na tenhle zápas? (jakýkoli trh/strana)
  // Blokuje víc aktivních sázek na stejný event, dokud se ten předchozí nevyhodnotí.
  function hasPendingBetOnEvent(state, eventId) {
    return state.tickets.some((t) =>
      t.status === "pending" && t.selections.some((s) => s.eventId === eventId));
  }

  // Open exposure = součet vkladů všech aktuálně čekajících tiketů. Balance
  // se mění jen při vypořádání, takže samotná stávka na balance "nesahá" —
  // proto se otevřená expozice musí počítat zvlášť pro worst-case kontrolu.
  function openExposure(state) {
    return state.tickets
      .filter((t) => t.status === "pending")
      .reduce((a, t) => a + t.stake, 0);
  }

  // Worst-case kontrola expozice: kdyby v tomto okamžiku prohrály úplně
  // všechny čekající tikety (+ ten, co se právě zadává), nesmí to podkročit
  // ani denní, ani celkový limit. Blokuje obcházení limitů podáním víc
  // tiketů souběžně, než se první stihne vyhodnotit.
  function worstCaseInfo(state, newStake) {
    const exposure = openExposure(state);
    const worstCaseBalance = state.balance - exposure - (newStake || 0);
    const trailing = state.phase === "funded";
    const dailyFloor = (state.dayStartBalance ?? state.cap) * (1 - 0.04);
    const totalFloor = (trailing ? state.hwm : state.cap) * (1 - 0.10);
    return { exposure, worstCaseBalance, dailyFloor, totalFloor, trailing };
  }

  // Consistency rule: jeden tiket nesmí tvořit víc než 40 % z cíle zisku
  // aktuální fáze (fáze 1/2), nebo z profit bufferu (+5 % kapitálu) na
  // funded účtu, kde žádný jiný pevný "cíl" k dispozici není.
  function consistencyLimit(state) {
    const meta = packageMeta(packageByKey(state.packageKey));
    if (state.phase === "funded") return state.cap * (meta.payoutBufferPct / 100) * 0.4;
    return phaseTarget(state) * 0.4;
  }

  // Čistá validace bez vedlejších účinků (nezakládá tiket, nesnižuje
  // balance) — sdílí přesně stejná pravidla jako placeBet() níž, takže
  // dashboard.js s ní může hráči ukázat "tohle vsazení neprojde" ještě PŘED
  // kliknutím na Place bet (live, při psaní částky), místo aby se to
  // dozvěděl až po kliknutí, kdy zprávu často ani nestihne přečíst, než se
  // ticket/UI zase přerenderuje (reálně nahlášeno — chce to vidět dopředu).
  function evaluateBet(selections, stake, extraFlags) {
    const state = get();
    if (!state) return { ok: false, error: portfolioT("dashjs.val.signIn", "Please sign in first.") };
    if (breachInfo(state).breached) {
      return { ok: false, error: portfolioT("dashjs.val.breached", "This account has breached its loss limit and is closed. Buy a new Challenge to keep trading.") };
    }
    if (state.pendingPhase) {
      return { ok: false, error: portfolioT("dashjs.val.pendingPhase", "You cleared this phase's target — betting is paused while our team reviews and approves the move to the next phase.") };
    }
    if (!selections || !selections.length) return { ok: false, error: portfolioT("dashjs.val.empty", "Your ticket is empty.") };
    // Past-post guard: odds-api.io occasionally still lists an event as
    // upcoming ("pending") well after its real-world start time, usually
    // for lower-tier/youth fixtures the feed never got final live status
    // for. Selecting startTime alone isn't enough to tell "genuinely live
    // right now" from "stale data" — so once the scheduled start has
    // passed, the selection must carry `live: true`, set in dashboard.js
    // only when the API's own status/clock fields confirm it, not just
    // whichever endpoint happened to return it. This is what stops someone
    // from betting on a match whose real result they already know, while
    // leaving genuine in-play/live betting untouched.
    const nowMs = Date.now();
    if (selections.some((s) => new Date(s.startTime).getTime() <= nowMs && !s.live)) {
      return { ok: false, error: portfolioT("dashjs.val.started", "This match has already started and can't be confirmed as live right now — refresh the match list and try again.") };
    }
    const amount = Number(stake);
    if (!amount || amount <= 0) return { ok: false, error: portfolioT("dashjs.val.invalidAmount", "Enter a valid entry amount.") };
    const maxStake = ruleMeta(state).maxStake;
    if (amount > maxStake) return { ok: false, error: portfolioT("dashjs.val.maxStake", "Max. entry size is {amount}.", { amount: `$${maxStake.toLocaleString("en-US")}` }) };
    if (amount > state.balance) return { ok: false, error: portfolioT("dashjs.val.insufficient", "Insufficient balance.") };
    const seenEventIds = new Set();
    for (const s of selections) {
      if (seenEventIds.has(s.eventId)) {
        return { ok: false, error: portfolioT("dashjs.val.matchOnce", "You can only include a match once per ticket.") };
      }
      seenEventIds.add(s.eventId);
    }
    if (selections.some((s) => hasPendingBetOnEvent(state, s.eventId))) {
      return { ok: false, error: portfolioT("dashjs.val.pendingOnMatch", "You already have a pending bet on this match. Wait for it to settle before betting on it again.") };
    }

    const combinedOdds = selections.reduce((acc, s) => acc * s.oddValue, 1);

    // Exposure-based worst-case check (viz zadání pravidel) — nahrazuje
    // holé porovnání s balance, počítá i s ostatními otevřenými tikety.
    // Je to jen varování, ne blokace: hráč smí vsadit i přes riziko
    // breach, ale musí o něm vědět předem (na žádost testera).
    const worst = worstCaseInfo(state, amount);
    // Celkový limit ztráty: server tiket, který by při prohře všech otevřených tipů limit překročil,
    // stornuje (sync-tickets, audit S4) — klient ho proto rovnou nepustí. Denní limit = jen varování.
    if (worst.worstCaseBalance < worst.totalFloor - 0.5) {
      return { ok: false, error: portfolioT("dashjs.val.exposureTotal", "If all your open tips lost, this entry would take you past the maximum loss limit. Lower the entry or wait for open tips to settle.") };
    }
    const worstCaseWarning = (worst.worstCaseBalance < worst.dailyFloor || worst.worstCaseBalance < worst.totalFloor)
      ? portfolioT("dashjs.val.worstCase", "Heads up: if every open ticket lost, this bet would breach your loss limit and could burn the account.")
      : null;

    // Consistency rule: potenciální čistý zisk jednoho tiketu ≤ 40 % z cíle.
    const potentialProfit = amount * (combinedOdds - 1);
    const capLimit = consistencyLimit(state);
    if (potentialProfit > capLimit) {
      return { ok: false, error: portfolioT("dashjs.val.consistency", "A single ticket can't account for more than 40 % of the phase profit target (max potential profit here: {amount}).", { amount: `$${Math.round(capLimit).toLocaleString("en-US")}` }) };
    }

    // flagy zakázaných strategií (value z dashboard.js, arbitrage zde)
    const flags = [...new Set([
      ...(extraFlags || []),
      ...(detectArbitrage(selections, state) ? ["arbitrage"] : []),
    ])];
    return { ok: true, state, amount, combinedOdds, flags, warning: worstCaseWarning };
  }

  // journal = volitelný záznam do Deníku tipů { note, tags } (js/journal.js, migrace 041)
  function placeBet(selections, stake, extraFlags, journal) {
    const evaluated = evaluateBet(selections, stake, extraFlags);
    if (!evaluated.ok) return evaluated;
    const { state, amount, combinedOdds, flags, warning } = evaluated;
    const now = new Date().toISOString();
    const ticket = {
      id: `t${Date.now()}`,
      placedAt: now,
      stake: amount,
      combinedOdds,
      status: "pending",
      settledAt: null,
      payout: null,
      selections: selections.map((s) => ({
        eventId: s.eventId,
        sport: s.sport,
        league: s.league,
        homeTeam: s.homeTeam,
        awayTeam: s.awayTeam,
        startTime: s.startTime,
        marketName: s.marketName,
        field: s.field,
        hdp: s.hdp,
        oddValue: s.oddValue,
        pickLabel: s.pickLabel,
      })),
    };
    if (flags.length) ticket.flags = flags;
    // Deník tipů: poznámka max. 280 znaků + důvody (whitelist hlídá journal.js i sync-tickets)
    if (journal) {
      const note = typeof journal.note === "string" ? Array.from(journal.note.trim()).slice(0, 280).join("").trim() : "";
      const tags = Array.isArray(journal.tags) ? [...new Set(journal.tags.filter((x) => typeof x === "string"))].slice(0, 8) : [];
      if (note) ticket.note = note;
      if (tags.length) ticket.noteTags = tags;
    }
    state.balance -= amount;
    state.tickets.unshift(ticket);
    state.equityHistory.push({ t: now, balance: state.balance });
    save(state);
    return { ok: true, ticket, warning };
  }

  // Early cashout čekajícího tiketu: pragmaticky 90 % vkladu (bez dat
  // o pohybu kurzů) — tiket se vyřadí z kvalifikačních (status "cashedout").
  // Musí jít jen PŘED začátkem zápasu — jakmile zápas začal, hráč už může
  // reálně vidět/tušit průběh/výsledek jinde (živý přenos, jiný web), takže
  // "počkám a pak vyberu 90 %, jen když to vypadá na prohru" by byl
  // garantovaný zisk bez rizika. Server-side (sync-tickets) tohle stejně
  // znovu kontroluje a pozdní cashout odmítne — tahle kontrola je jen pro
  // to, aby to hráč vůbec nemohl zkusit z UI.
  function cashOut(ticketId) {
    const state = get();
    if (!state) return { ok: false, error: portfolioT("dashjs.val.signIn", "Please sign in first.") };
    const t = state.tickets.find((x) => x.id === ticketId);
    if (!t || t.status !== "pending") return { ok: false, error: portfolioT("dashjs.val.noLongerPending", "Ticket is no longer pending.") };
    const now = Date.now();
    if (t.selections.some((s) => s.startTime && new Date(s.startTime).getTime() <= now)) {
      return { ok: false, error: portfolioT("dashjs.val.cashoutBefore", "Cash out is only available before the match starts.") };
    }
    const amount = Math.round(t.stake * 0.9);
    t.status = "cashedout";
    t.settledAt = new Date().toISOString();
    t.payout = amount;
    state.balance += amount;
    if (state.balance > state.hwm) state.hwm = state.balance;
    state.equityHistory.push({ t: t.settledAt, balance: state.balance });
    save(state);
    return { ok: true, cashout: amount };
  }

  // Trhy seskupené podle toho, jaké skóre potřebují k vyhodnocení (FT =
  // celý zápas, HT = poločas/1. sada) a jaký typ sázky to je. Market, který
  // tu není zmíněný, se do nabídky vůbec nedostane (viz GRADEABLE_MARKETS
  // v dashboard.js) — nikdy tak nejde vsadit na trh, co bychom uměli jen
  // "tiše" vrátit jako push.
  const HT_MARKETS = new Set([
    "ML HT", "Half Time Result", "Totals HT", "Spread HT", "Odd/Even HT",
    "Double Chance HT", "Alternative 1st Half Goal Line", "Alternative 1st Half Asian Handicap",
  ]);
  const ML_MARKETS = new Set(["ML", "ML HT", "Half Time Result"]);
  const TOTALS_MARKETS = new Set([
    "Totals", "Goals Over/Under", "Totals HT",
    "Alternative Goal Line", "Alternative Total Goals", "Alternative 1st Half Goal Line",
  ]);
  const SPREAD_MARKETS = new Set([
    "Spread", "Spread HT", "Alternative Asian Handicap", "Alternative 1st Half Asian Handicap",
  ]);
  const ODD_EVEN_MARKETS = new Set(["Odd/Even", "Odd/Even HT", "Odd/Even 2H"]);
  const DOUBLE_CHANCE_MARKETS = new Set(["Double Chance", "Double Chance HT"]);
  // 1X2 v ZÁKLADNÍ hrací době (hokej, basketbal, házená) — shodně s _shared/settle.ts
  const THREE_WAY_MARKETS = new Set(["3-Way Result"]);

  // Vyhodnotí jeden výběr tiketu. `scores` = { ft: {home,away}, p1:
  // {home,away}|null } — p1 (poločas) je potřeba jen pro HT trhy a nemusí
  // být vždy k dispozici, pak se HT trh vrátí jako push (nikdy neuhádneme).
  // Trhy, které neumíme spolehlivě vyhodnotit, vrací "push" (vklad zpět)
  // místo hádání výsledku.
  // shodně se supabase/functions/_shared/settle.ts SPORT_MARKETS (skóre zdroje v jiné jednotce než linie trhu)
  const SPORT_MARKETS = { "mixed-martial-arts": ["ML"], mma: ["ML"], "table-tennis": ["ML", "Spread"], darts: ["ML"], wrestling: ["ML"], tennis: ["ML"], volleyball: ["ML"], "beach-volleyball": ["ML"], badminton: ["ML"], squash: ["ML"] };
  function settleSelection(sel, scores) {
    const market = sel.marketName;
    const allowed = SPORT_MARKETS[sel.sport];
    if (allowed && !allowed.includes(market)) return "push"; // nejde spravedlivě vyhodnotit → vklad zpět
    const isHt = HT_MARKETS.has(market);
    const period = isHt ? scores.p1 : THREE_WAY_MARKETS.has(market) ? (scores.reg || scores.ft) : scores.ft;
    if (!period || typeof period.home !== "number" || typeof period.away !== "number") return "push";
    const finalHome = period.home, finalAway = period.away;
    const total = finalHome + finalAway;

    if (THREE_WAY_MARKETS.has(market)) {
      const winner = finalHome === finalAway ? "draw" : finalHome > finalAway ? "home" : "away";
      return sel.field === winner ? "won" : "lost";
    }

    if (ML_MARKETS.has(market)) {
      if (finalHome === finalAway) {
        // esports: 2-way ML — a drawn series (e.g. BO2 1:1) is void, not a loss for either side
        if (sel.sport === "esports" && sel.field !== "draw") return "push";
        return sel.field === "draw" ? "won" : "lost";
      }
      const winner = finalHome > finalAway ? "home" : "away";
      return sel.field === winner ? "won" : "lost";
    }

    if (TOTALS_MARKETS.has(market)) {
      if (sel.hdp == null) return "push";
      if (total === sel.hdp) return "push";
      const over = total > sel.hdp;
      if (sel.field === "over") return over ? "won" : "lost";
      if (sel.field === "under") return !over ? "won" : "lost";
      return "push";
    }

    if (market === "Both Teams To Score") {
      const btts = finalHome > 0 && finalAway > 0;
      if (sel.field === "yes") return btts ? "won" : "lost";
      if (sel.field === "no") return !btts ? "won" : "lost";
      return "push";
    }

    if (SPREAD_MARKETS.has(market)) {
      // Zjednodušení: hdp aplikujeme na domácí tým. Funguje přesně pro
      // celé/poloviční linie; čtvrtinové linie (.25/.75) vrací jeden
      // win/loss místo rozděleného vypořádání.
      if (sel.hdp == null) return "push";
      const adjHome = finalHome + sel.hdp;
      if (adjHome === finalAway) return "push";
      const winner = adjHome > finalAway ? "home" : "away";
      return sel.field === winner ? "won" : "lost";
    }

    if (market === "European Handicap") {
      // Jako Spread, ale remíza po handicapu je platný 3. výsledek (draw),
      // ne push.
      if (sel.hdp == null) return "push";
      const adjHome = finalHome + sel.hdp;
      const winner = adjHome === finalAway ? "draw" : adjHome > finalAway ? "home" : "away";
      return sel.field === winner ? "won" : "lost";
    }

    if (market === "Draw No Bet") {
      if (finalHome === finalAway) return "push"; // remíza = vklad zpět
      const winner = finalHome > finalAway ? "home" : "away";
      return sel.field === winner ? "won" : "lost";
    }

    if (DOUBLE_CHANCE_MARKETS.has(market)) {
      const winner = finalHome === finalAway ? "draw" : finalHome > finalAway ? "home" : "away";
      const covers = { "1X": ["home", "draw"], "12": ["home", "away"], "X2": ["draw", "away"] };
      const set = covers[sel.field];
      if (!set) return "push";
      return set.includes(winner) ? "won" : "lost";
    }

    if (ODD_EVEN_MARKETS.has(market)) {
      // "2H" (druhý poločas) potřebuje FT i HT skóre zvlášť.
      let sum;
      if (market === "Odd/Even 2H") {
        if (!scores.p1 || typeof scores.p1.home !== "number") return "push";
        sum = (scores.ft.home - scores.p1.home) + (scores.ft.away - scores.p1.away);
      } else {
        sum = total;
      }
      const isOdd = Math.abs(sum) % 2 === 1;
      if (sel.field === "odd") return isOdd ? "won" : "lost";
      if (sel.field === "even") return !isOdd ? "won" : "lost";
      return "push";
    }

    return "push";
  }

  // Skóre pro vyhodnocení — MUSÍ odpovídat supabase/functions/_shared/final-score.ts.
  // odds-api: periods.ft = jen řádná doba, ot = po prodloužení, ap = po nájezdech/penaltách.
  // Basketbal, americký fotbal, baseball a hokej se u hlavních trhů počítají VČETNĚ
  // prodloužení (hokej i nájezdů: vítěz +1 gól); fotbal a ostatní sporty podle ft.
  const OT_SPORTS = ["basketball", "american-football", "baseball", "ice-hockey"];
  function finalScoreOf(ev) {
    const isNum = (x) => x && typeof x.home === "number" && typeof x.away === "number";
    const periods = (ev && ev.scores && ev.scores.periods) || {};
    const reg = periods.ft || (ev && ev.scores) || null;
    const slug = String((ev && ev.sport && (ev.sport.slug || ev.sport)) || "");
    if (!OT_SPORTS.includes(slug)) return isNum(reg) ? { home: reg.home, away: reg.away } : null;
    const afterOt = isNum(periods.ot) ? periods.ot : reg;
    if (!isNum(afterOt)) return null;
    if (slug === "ice-hockey" && isNum(periods.ap) && afterOt.home === afterOt.away && periods.ap.home !== periods.ap.away) {
      return periods.ap.home > periods.ap.away
        ? { home: afterOt.home + 1, away: afterOt.away }
        : { home: afterOt.home, away: afterOt.away + 1 };
    }
    return { home: afterOt.home, away: afterOt.away };
  }

  // řádná hrací doba (bez prodloužení) pro "3-Way Result" — = regulationScore v _shared/final-score.ts
  function regScoreOf(ev) {
    const periods = (ev && ev.scores && ev.scores.periods) || {};
    const reg = periods.ft || (ev && ev.scores) || null;
    return reg && typeof reg.home === "number" && typeof reg.away === "number" ? { home: reg.home, away: reg.away } : null;
  }

  // 1. poločas pro HT trhy — MUSÍ odpovídat halfScore v _shared/final-score.ts.
  // Basketbal / americký fotbal se čtvrtinami: p1 + p2; formát s poločasy a ostatní sporty: p1.
  function halfScoreOf(ev) {
    const isNum = (x) => x && typeof x.home === "number" && typeof x.away === "number";
    const periods = (ev && ev.scores && ev.scores.periods) || {};
    const slug = String((ev && ev.sport && (ev.sport.slug || ev.sport)) || "");
    if ((slug === "basketball" || slug === "american-football") && (isNum(periods.p3) || isNum(periods.p4))) {
      return isNum(periods.p1) && isNum(periods.p2)
        ? { home: periods.p1.home + periods.p2.home, away: periods.p1.away + periods.p2.away }
        : null;
    }
    return isNum(periods.p1) ? { home: periods.p1.home, away: periods.p1.away } : null;
  }

  const FAILED_LOOKUP = "__failed__"; // sentinel: cacheGet can't tell "no entry" apart from a cached null
  async function fetchEventStatus(id) {
    const cached = cacheGet("eventStatus:" + id, 2 * 60 * 1000);
    if (cached === FAILED_LOOKUP) return null;
    if (cached !== null) return cached;
    try {
      const ev = await apiGet(`/events/${id}`, {});
      cacheSet("eventStatus:" + id, ev);
      return ev;
    } catch (e) {
      cacheSet("eventStatus:" + id, FAILED_LOOKUP); // negative-cache the failure so we don't retry every tick
      return null;
    }
  }

  // Splnění cíle fáze už neposune fázi rovnou — jen ji "zamkne" ve stavu
  // čekajícím na schválení adminem (state.pendingPhase). Skutečný posun
  // (fáze/baseline/den reset na fresh start) provede až server v okamžiku
  // schválení (approve-phase), odkud se pak vrátí zpátky přes Portfolio.restore()
  // — viz syncChallengeAccount() v dashboard.js.
  function advancePhaseIfNeeded(state) {
    if (state.phase === "funded" || state.pendingPhase) return;
    const target = phaseTarget(state);
    const profit = state.balance - state.phaseBaseline;
    const meta = packageMeta(packageByKey(state.packageKey));
    // postup = splněný cíl zisku + min. počet kvalifikačních tiketů v této fázi
    const qualified = countQualifyingTickets(state, state.phaseStartedAt) >= meta.qualifyingTickets;
    if (profit >= target && qualified) {
      state.pendingPhase = state.phase === 1 ? 2 : "funded";
    }
  }

  async function checkSettlements() {
    const state = get();
    if (!state) return null;
    const now = Date.now();
    const pending = state.tickets.filter((t) => t.status === "pending");
    if (!pending.length) return state;

    const dueEventIds = new Set();
    let anyStale = false;
    pending.forEach((t) => t.selections.forEach((s) => {
      if (new Date(s.startTime).getTime() <= now) dueEventIds.add(s.eventId);
    }));
    pending.forEach((t) => {
      const staleFrom = new Date(t.placedAt).getTime();
      if (now - staleFrom > STALE_AFTER_MS) anyStale = true;
    });
    if (!dueEventIds.size && !anyStale) return state;

    const statuses = {};
    for (const id of dueEventIds) {
      statuses[id] = await fetchEventStatus(id);
    }

    let changed = false;
    pending.forEach((ticket) => {
      const results = ticket.selections.map((s) => {
        // odds-api.io drží data zápasu jen ~24-48h — po bezpečné rezervě
        // (30h od startu, případně od podání tiketu chybí-li startTime)
        // se selekce vypořádá jako push, ať tiket nezůstane viset navěky
        // stejně jako server-side pojistka v settle-tickets/index.ts.
        const staleFrom = s.startTime ? new Date(s.startTime).getTime() : new Date(ticket.placedAt).getTime();
        const stale = now - staleFrom > STALE_AFTER_MS;
        const ev = statuses[s.eventId];
        if (!ev || ev.status !== "settled") return stale ? "push" : null;
        const ft = finalScoreOf(ev);
        if (!ft || typeof ft.home !== "number" || typeof ft.away !== "number") return "push";
        const p1 = halfScoreOf(ev);
        return settleSelection(s, { ft, p1: p1 || null, reg: regScoreOf(ev) });
      });
      if (results.some((r) => r === null)) return;

      changed = true;
      const settledAt = new Date().toISOString();
      let payout = 0;
      if (results.includes("lost")) {
        ticket.status = "lost";
      } else if (results.every((r) => r === "push")) {
        ticket.status = "push";
        payout = ticket.stake;
      } else {
        ticket.status = "won";
        const factor = ticket.selections.reduce(
          (acc, s, i) => acc * (results[i] === "push" ? 1 : s.oddValue), 1);
        payout = Math.round(ticket.stake * factor);
      }
      ticket.settledAt = settledAt;
      ticket.payout = payout;
      state.balance += payout;
      if (state.balance > state.hwm) state.hwm = state.balance;
      state.equityHistory.push({ t: settledAt, balance: state.balance });
    });

    if (changed) {
      advancePhaseIfNeeded(state);
      save(state);
    }
    return state;
  }

  // Server-side pojistka (settle-tickets cron) vyhodnotila tikety, i když
  // tahle karta nebyla otevřená — sync-tickets nám to vrátí, tady se to
  // promítne do lokálního zůstatku (stejná mechanika jako checkSettlements,
  // jen výsledek už spočítal server, ne my). Vrací pole nově vyřízených
  // tiketů (pro toast/konfety v dashboard.js), nebo null když nic nového.
  function applyServerSettlements(results) {
    const state = get();
    if (!state || !results || !results.length) return null;
    const newlySettled = [];
    results.forEach((r) => {
      const t = state.tickets.find((x) => x.id === r.id);
      if (!t) return; // neznámý tiket
      // už vyřízeno lokálně → server smí přepsat jen STORNO (tiket nesplnil serverovou kontrolu)
      if (t.status !== "pending" && !r.voidReason) return;
      const previousPayout = t.status === "pending" ? 0 : (Number(t.payout) || 0);
      t.status = r.status;
      t.payout = r.payout || 0;
      t.settledAt = r.settledAt || new Date().toISOString();
      if (r.voidReason) t.voidReason = r.voidReason;
      state.balance += t.payout - previousPayout;
      if (state.balance > state.hwm) state.hwm = state.balance;
      state.equityHistory.push({ t: t.settledAt, balance: state.balance });
      newlySettled.push(t);
    });
    if (!newlySettled.length) return null;
    advancePhaseIfNeeded(state);
    save(state);
    return newlySettled;
  }

  return {
    init, get, save, ensure, restore, phaseTarget, daysRemaining, phaseLengthDays, drawdownInfo, ruleMeta,
    dailyLossInfo, breachInfo, cashOut, openExposure, worstCaseInfo, consistencyLimit,
    summary, dailyNet, dailyBalanceHistory, placeBet, evaluateBet, checkSettlements, countQualifyingTickets,
    applyServerSettlements,
  };
})();
