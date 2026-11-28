// _shared/payout-cap.ts — kolik smí Partner (funded účet) požádat jako odměnu (request-payout)
// a kolik smí admin poslat (whop-payout). Počítá se jen z tiketů — čísla od klienta se nepoužívají.
//
// Od auditu 28. 11. 2026 (V5) platí pravidla z podmínek doslova:
//   - zisk se počítá JEN z tiketů podaných od začátku Partner fáze (funded_at / phase_started_at),
//     ne od založení účtu (dřív se do stropu započítal i zisk z fází 1 a 2),
//   - jednorázový buffer: zisk Partner fáze musel někdy dosáhnout +5 % kapitálu,
//   - před každou odměnou 5 kvalifikačních tipů od poslední odměny,
//   - odměna = 80 % zisku Partner fáze − už vyplacené odměny, nejvýš $4 000 na jednu žádost.
import { countQualifying, QUALIFYING_TICKETS, type AccTicket } from "./account-tickets.ts";

export const PAYOUT_SPLIT = 0.8;
export const PAYOUT_MAX = 4000;
export const PAYOUT_BUFFER_PCT = 0.05;

export interface CapTicket { stake: number | string | null; payout: number | string | null; status: string; placed_at?: string; settled_at?: string | null }

const pays = (t: CapTicket) => t.status === "won" || t.status === "cashedout" || t.status === "push";

// Zisk z daných tiketů (vyřízené výplaty − všechny vklady; otevřené vklady se odečtou jako u klienta).
export function provenProfit(capital: number, tickets: CapTicket[]): number {
  let balance = capital;
  for (const t of tickets) {
    balance -= Number(t.stake) || 0;
    if (pays(t)) balance += Number(t.payout) || 0;
  }
  return balance - capital;
}

// Nejvyšší průběžný zisk (high-water mark) tiketů Partner fáze, po vyřízení v časovém pořadí.
export function peakProfit(tickets: CapTicket[]): number {
  const events: { at: number; d: number }[] = [];
  for (const t of tickets) {
    if (t.status === "pending") continue;
    const placed = new Date(t.placed_at ?? 0).getTime();
    const settled = new Date(t.settled_at ?? t.placed_at ?? 0).getTime();
    events.push({ at: placed, d: -(Number(t.stake) || 0) });
    if (pays(t)) events.push({ at: Math.max(settled, placed), d: Number(t.payout) || 0 });
  }
  events.sort((a, b) => a.at - b.at);
  let run = 0, peak = 0;
  for (const e of events) { run += e.d; if (run > peak) peak = run; }
  return peak;
}

export interface FundedPayoutInput {
  capital: number;
  fundedSince: string | null;   // funded_at (nebo phase_started_at Partner fáze)
  lastPayoutAt: string | null;  // poslední vyplacená odměna (pro kvalifikační tipy)
  tickets: AccTicket[];
  alreadyPaid: number;          // součet vyplacených odměn od začátku Partner fáze
}

// { cap, reason } — cap = kolik je teď k dispozici (0 = nic), reason = proč nic (anglicky, pro klienta)
export function fundedPayoutCap(inp: FundedPayoutInput): { cap: number; reason: string | null; profit: number; qualifying: number } {
  const since = inp.fundedSince ? new Date(inp.fundedSince).getTime() : 0;
  const funded = inp.tickets.filter((t) => new Date(t.placed_at).getTime() >= since);
  const profit = provenProfit(inp.capital, funded);
  const qualifying = countQualifying(inp.capital, funded, inp.lastPayoutAt ?? inp.fundedSince);
  if (peakProfit(funded) < inp.capital * PAYOUT_BUFFER_PCT - 0.5) {
    return { cap: 0, reason: "You need to reach the +5 % profit buffer on your Partner account first.", profit, qualifying };
  }
  if (qualifying < QUALIFYING_TICKETS) {
    return { cap: 0, reason: "You need 5 qualifying tips since your last reward request.", profit, qualifying };
  }
  const available = PAYOUT_SPLIT * Math.max(0, profit) - (Number(inp.alreadyPaid) || 0);
  const cap = Math.max(0, Math.min(PAYOUT_MAX, Math.floor(available * 100) / 100));
  return { cap, reason: cap > 0 ? null : "There is no performance reward available to request yet.", profit, qualifying };
}

// Zpětná kompatibilita (starší volající): volný strop ze všech tiketů.
export function maxPayoutFor(capital: number, tickets: CapTicket[], alreadyPaid: number): number {
  const available = PAYOUT_SPLIT * Math.max(0, provenProfit(capital, tickets)) - (Number(alreadyPaid) || 0);
  return Math.max(0, Math.floor(available * 100) / 100);
}
