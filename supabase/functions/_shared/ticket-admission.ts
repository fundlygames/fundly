// _shared/ticket-admission.ts — serverová kontrola NOVÉHO tiketu při prvním doručení
// (sync-tickets). Klient je nedůvěryhodný: dřív server uložil cokoli, co klient poslal
// (stávku, kurzy, čas zápasu), a hráč tak mohl sázet na už skončený zápas se starými
// kurzy ("courtsiding", terms §6.1), překročit max. stávku nebo rozsah kurzů.
//
// Neprošlý tiket se NEzahodí, ale stornuje (status push = vrácený vklad + void_reason),
// takže poctivý hráč o peníze nepřijde. Čisté funkce bez Deno API — dají se testovat
// i v prohlížeči. Od 28. 11. 2026 (audit K1–K3) kontrola NEPROPUSTÍ nic, co server
// neověří (fail-closed): neznámý zápas, výpadek odds-api, trh nebo linka, kterou bookmaker
// nenabízí — tiket se stornuje (vklad zpět). Sport výběru určuje server podle odds-api,
// ID zápasu musí mít platný tvar.

import { CUSTOM_BOOKMAKER, isCustomEventId, loadCustomEvents } from "./custom-events.ts";
import { isGradeableMarket } from "./settle.ts";

export const ODDS_MIN = 1.0;
export const ODDS_MAX = 8.0;

// tolerance vůči aktuálním kurzům odds-api (nárok hráče = jeho kurz je VYŠŠÍ než trh)
export const LIVE_ODDS_TOLERANCE = { mult: 1.08, add: 0.02 };
// Pre-match: klient těsně před podáním vždy ověří čerstvý kurz (fresh=1), takže stačí malá rezerva
// na pohyb kurzu během pár sekund. Dřív 1.4× — upravený prohlížeč si tak mohl „vymyslet“ až o 40 % lepší kurz.
export const PREMATCH_ODDS_TOLERANCE = { mult: 1.05, add: 0.02 };

export interface DraftSelection {
  eventId: string | null;
  marketName: string | null;
  sport?: string | null;
  field: string | null;
  hdp: number | null;
  startTime: string | null;
  oddValue: number | null;
  pickLabel: string | null;
}

export interface AdmissionAccount {
  capital: number | string | null;
  phase: number | string | null;
}

// --- pravidla balíčku (zrcadlí js/packages.js packageMeta + js/portfolio.js consistencyLimit)
export function maxStakeFor(cap: number): number {
  return Math.round(cap * 0.015);
}
export function consistencyLimitFor(cap: number, phase: number): number {
  if (phase >= 3) return cap * 0.05 * 0.4; // funded: payoutBufferPct 5 % × 0.4
  return cap * (phase === 1 ? 0.10 : 0.05) * 0.4;
}

export const VOID = {
  stake: "The entry was above the maximum entry size for your package.",
  oddsRange: "One of the odds was outside the allowed range (1.00–8.00).",
  profitLimit: "A single ticket can't account for more than 40 % of the phase profit target.",
  duplicateEvent: "You already had a pending tip on one of these matches.",
  finished: "The match had already finished when the ticket was received.",
  unavailable: "The match was no longer available for tips.",
  noMarket: "That market was no longer available when the ticket was received.",
  oddsChanged: "The odds had changed by the time the ticket was received.",
  notLive: "The match had already started and could not be confirmed as live.",
  unverifiable: "We couldn't verify the match right now, so your entry was returned. Please try again in a moment.",
  balance: "The entry was larger than your available balance.",
  exposure: "If all your open tips lost, this entry would take you past the maximum loss limit.",
  badEvent: "The match reference on the ticket was invalid.",
} as const;

// Platné ID zápasu: číslo z odds-api, nebo vlastní zápas "fx-…" (malá písmena, číslice, pomlčky).
// Cokoli jiného (např. "./12345", které by se při vyhodnocení „přeložilo“ na jiný zápas) = storno.
const EVENT_ID_RE = /^(?:\d{1,15}|fx-[a-z0-9-]{1,72})$/;
export function isValidEventId(id: unknown): boolean {
  return EVENT_ID_RE.test(String(id ?? ""));
}
// slug sportu z odds-api → slug, který používá zbytek systému (SPORT_MARKETS, klient)
const SPORT_ALIAS: Record<string, string> = { mma: "mixed-martial-arts" };
// deno-lint-ignore no-explicit-any
export function sportSlugOf(ev: any): string | null {
  const s = ev && ev.sport;
  const slug = typeof s === "string" ? s : s && typeof s.slug === "string" ? s.slug : null;
  return slug ? (SPORT_ALIAS[slug] ?? slug) : null;
}

// ---------- statické kontroly (bez odds-api) ----------
export function staticAdmission(
  d: { stake: number | null; selections: DraftSelection[] },
  acc: AdmissionAccount,
  pendingEventIds: Set<string>,
): { reason: string | null; combinedOdds: number } {
  const cap = Number(acc.capital);
  const phase = Number(acc.phase) || 1;
  const stake = Number(d.stake);
  const odds = d.selections.map((s) => Number(s.oddValue));
  const combinedOdds = odds.reduce((a, o) => a * (Number.isFinite(o) ? o : 1), 1);

  if (!Number.isFinite(stake) || stake <= 0) return { reason: VOID.stake, combinedOdds };
  if (Number.isFinite(cap) && cap > 0 && stake > maxStakeFor(cap) + 0.5) return { reason: VOID.stake, combinedOdds };
  if (odds.some((o) => !Number.isFinite(o) || o < ODDS_MIN || o > ODDS_MAX)) return { reason: VOID.oddsRange, combinedOdds };
  // trh, který u daného sportu neumíme vyhodnotit (viz SPORT_MARKETS v settle.ts) → storno, vklad zpět
  if (d.selections.some((s) => !isGradeableMarket(s.sport, s.marketName))) return { reason: VOID.noMarket, combinedOdds };
  if (Number.isFinite(cap) && cap > 0) {
    const potentialProfit = stake * (combinedOdds - 1);
    if (potentialProfit > consistencyLimitFor(cap, phase) + 1) return { reason: VOID.profitLimit, combinedOdds };
  }
  const seen = new Set<string>();
  for (const s of d.selections) {
    const id = String(s.eventId);
    if (!isValidEventId(id)) return { reason: VOID.badEvent, combinedOdds };
    if (seen.has(id) || pendingEventIds.has(id)) return { reason: VOID.duplicateEvent, combinedOdds };
    seen.add(id);
  }
  return { reason: null, combinedOdds };
}

// ---------- kontrola proti živým datům odds-api ----------
export interface EventInfo {
  status: string;            // pending | live | settled | ...
  date: string | null;       // skutečný plánovaný začátek podle odds-api
  // bookmaker -> trhy ({ name, odds: [{ home, away, hdp, over, ... }], updatedAt })
  // deno-lint-ignore no-explicit-any
  bookmakers: Record<string, any[]> | null;
  hasOdds: boolean;          // vrátil se z /odds/multi (tj. aspoň jeden povolený bookmaker kurzy nabízí)
  sport: string | null;      // slug sportu podle odds-api / custom_events — výběr ho NEurčuje klient
}

const FINISHED = new Set(["settled", "finished", "ended", "completed"]);
const UNAVAILABLE = new Set(["cancelled", "canceled", "postponed", "suspended", "abandoned", "walkover"]);

export async function fetchEventInfo(
  eventIds: string[],
  apiKey: string,
  bookmakers: string[],
  fetchFn: typeof fetch = fetch,
): Promise<Map<string, EventInfo | null>> {
  const base = "https://api.odds-api.io/v3";
  const out = new Map<string, EventInfo | null>();
  const allIds = [...new Set(eventIds.filter(Boolean))];
  // vlastní zápasy (custom_events) se čtou z databáze, ne z odds-api
  const customIds = allIds.filter(isCustomEventId);
  if (customIds.length) {
    try {
      const found = await loadCustomEvents(customIds);
      for (const id of customIds) {
        const ev = found.get(id);
        out.set(id, ev
          ? { status: String(ev.status ?? ""), date: ev.date ?? null, bookmakers: ev.bookmakers ?? null, hasOdds: !!(ev.bookmakers && ev.bookmakers[CUSTOM_BOOKMAKER]?.length), sport: sportSlugOf(ev) }
          : { status: "cancelled", date: null, bookmakers: null, hasOdds: false, sport: null }); // skrytý / smazaný zápas
      }
    } catch (_) {
      customIds.forEach((id) => out.set(id, null)); // výpadek DB → neověřitelné → storno
    }
  }
  // neplatné ID se odds-api vůbec neposílá (staticAdmission takový tiket stornuje)
  const ids = allIds.filter((id) => !isCustomEventId(id) && isValidEventId(id));
  const chunks: string[][] = [];
  for (let i = 0; i < ids.length; i += 10) chunks.push(ids.slice(i, i + 10));

  await Promise.all(chunks.map(async (chunk) => {
    try {
      const q = new URLSearchParams({ eventIds: chunk.join(","), bookmakers: bookmakers.join(","), apiKey });
      const res = await fetchFn(`${base}/odds/multi?${q}`);
      if (!res.ok) { chunk.forEach((id) => out.set(id, null)); return; }
      const list = await res.json();
      for (const ev of Array.isArray(list) ? list : []) {
        out.set(String(ev.id), { status: String(ev.status ?? ""), date: ev.date ?? null, bookmakers: ev.bookmakers ?? null, hasOdds: true, sport: sportSlugOf(ev) });
      }
    } catch (_) {
      chunk.forEach((id) => out.set(id, null)); // neznámé → storno (unverifiable)
    }
  }));

  // co /odds/multi nevrátilo: skončený / zrušený zápas, nebo zápas bez kurzů povolených bookmakerů
  const missing = ids.filter((id) => !out.has(id)).slice(0, 25);
  await Promise.all(missing.map(async (id) => {
    try {
      const res = await fetchFn(`${base}/events/${encodeURIComponent(id)}?apiKey=${apiKey}`);
      if (res.status === 404) { out.set(id, null); return; } // už smazaný (starší než ~48 h) → neověřitelné
      if (!res.ok) { out.set(id, null); return; }
      const ev = await res.json();
      out.set(id, { status: String(ev.status ?? ""), date: ev.date ?? null, bookmakers: null, hasOdds: false, sport: sportSlugOf(ev) });
    } catch (_) {
      out.set(id, null);
    }
  }));
  return out;
}

// aktuální kurzy pro výběr napříč povolenými bookmakery (nejvyšší = nejpříznivější pro hráče)
export function currentOdds(sel: DraftSelection, info: EventInfo, bookmakers: string[]): { marketFound: boolean; rowFound: boolean; best: number | null } {
  let marketFound = false, rowFound = false, best: number | null = null;
  for (const bm of [...bookmakers, CUSTOM_BOOKMAKER]) {
    const markets = (info.bookmakers && info.bookmakers[bm]) || [];
    const market = markets.find((m: { name: string }) => m.name === sel.marketName);
    if (!market || !Array.isArray(market.odds)) continue;
    marketFound = true;
    // deno-lint-ignore no-explicit-any
    const rows: any[] = market.odds;
    // deno-lint-ignore no-explicit-any
    let row: any = null;
    if (sel.hdp != null) row = rows.find((r) => Number(r.hdp) === Number(sel.hdp)) ?? null;
    else if (rows.length === 1) row = rows[0];
    else row = rows.find((r) => r.label && sel.pickLabel && String(sel.pickLabel).includes(String(r.label))) ?? null;
    if (!row || !sel.field) continue;
    rowFound = true;
    const v = parseFloat(row[sel.field]);
    if (Number.isFinite(v) && (best === null || v > best)) best = v;
  }
  return { marketFound, rowFound, best };
}

export function evaluateSelection(
  sel: DraftSelection,
  info: EventInfo | null | undefined,
  bookmakers: string[],
  nowMs: number,
): string | null {
  if (!isValidEventId(sel.eventId)) return VOID.badEvent;
  // neznámé (výpadek API / smazaný či vymyšlený zápas) → storno: bez ověření nic neprojde (audit K1)
  if (!info) return VOID.unverifiable;
  const status = info.status.toLowerCase();
  if (FINISHED.has(status)) return VOID.finished;
  if (UNAVAILABLE.has(status)) return VOID.unavailable;

  const dateMs = info.date ? new Date(info.date).getTime() : NaN;
  if (!Number.isFinite(dateMs)) return VOID.unverifiable; // čas začátku musí potvrdit server
  // zápas existuje, ale povolení bookmakeři k němu kurzy nenabízejí → kurz nejde ověřit (audit K2)
  if (!info.hasOdds) return VOID.noMarket;
  const isLive = status === "live";
  if (!isLive && dateMs <= nowMs) return VOID.notLive; // "pending", ale začátek už byl

  // trh musí jít vyhodnotit u SKUTEČNÉHO sportu zápasu, ne u sportu, který poslal klient (audit K3)
  if (!info.sport || !isGradeableMarket(info.sport, sel.marketName)) return VOID.noMarket;

  // čtvrtinová linka (x.25 / x.75) — půl výhra / půl prohra neumíme vyhodnotit (audit N9)
  if (sel.hdp != null && Math.abs((Number(sel.hdp) * 4) % 2) === 1) return VOID.noMarket;

  const cur = currentOdds(sel, info, bookmakers);
  // trh nebo linka, kterou bookmaker nenabízí → kurz nejde ověřit → storno (audit K2)
  if (!cur.marketFound || !cur.rowFound || cur.best === null) return VOID.noMarket;
  const claimed = Number(sel.oddValue);
  if (cur.best !== null && Number.isFinite(claimed)) {
    const tol = isLive ? LIVE_ODDS_TOLERANCE : PREMATCH_ODDS_TOLERANCE;
    if (claimed > cur.best * tol.mult + tol.add) return VOID.oddsChanged;
  }
  return null;
}
