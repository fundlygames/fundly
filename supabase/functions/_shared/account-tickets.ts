// _shared/account-tickets.ts — všechny tikety účtu (audit S3) a serverová kontrola splnění fáze (V4).
//
// PostgREST vrací nejvýš 1 000 řádků na dotaz — dřív se zůstatek, limity ztráty i strop odmeny
// počítaly jen z prvních 1 000 tiketů. Tady se čte po stránkách.

export interface AccTicket {
  stake: number | string | null;
  payout: number | string | null;
  status: string;
  placed_at: string;
  settled_at: string | null;
}

const PAGE = 1000;
const MAX_ROWS = 50_000; // pojistka proti nekonečné smyčce

// deno-lint-ignore no-explicit-any
export async function fetchAllTickets(supabase: any, accountId: string): Promise<AccTicket[]> {
  const out: AccTicket[] = [];
  for (let from = 0; from < MAX_ROWS; from += PAGE) {
    const { data, error } = await supabase
      .from("tickets")
      .select("stake, payout, status, placed_at, settled_at")
      .eq("account_id", accountId)
      .order("placed_at", { ascending: true })
      .order("id", { ascending: true })
      .range(from, from + PAGE - 1);
    if (error) throw error;
    const rows = (data ?? []) as AccTicket[];
    out.push(...rows);
    if (rows.length < PAGE) break;
  }
  return out;
}

const pays = (t: AccTicket) => t.status === "won" || t.status === "cashedout" || t.status === "push";

// Zůstatek z tiketů: kapitál − všechny vklady + výplaty vyřízených tiketů (= js/portfolio.js balance).
export function ticketBalance(capital: number, tickets: AccTicket[]): number {
  let bal = capital;
  for (const t of tickets) {
    bal -= Number(t.stake) || 0;
    if (pays(t)) bal += Number(t.payout) || 0;
  }
  return bal;
}

// Kvalifikační tip = výherní tip s čistým ziskem ≥ 0,5 % kapitálu, vyřízený od `sinceIso`
// (= js/portfolio.js countQualifyingTickets).
export const QUALIFYING_TICKETS = 5;
export const QUALIFYING_PROFIT_PCT = 0.005;
export function countQualifying(capital: number, tickets: AccTicket[], sinceIso: string | null): number {
  const min = capital * QUALIFYING_PROFIT_PCT;
  const since = sinceIso ? new Date(sinceIso).getTime() : 0;
  return tickets.filter((t) => {
    if (t.status !== "won") return false;
    if ((Number(t.payout) || 0) - (Number(t.stake) || 0) < min - 0.005) return false;
    const at = new Date(t.settled_at ?? t.placed_at).getTime();
    return at >= since;
  }).length;
}

// Splnila fáze podmínky? Cíl fáze 1 = +10 % kapitálu, fáze 2 = +5 % (od phase_baseline), a aspoň
// 5 kvalifikačních tipů od začátku fáze. Zůstatek bere server z tiketů, ne od klienta.
export function phaseRequirement(
  acc: { capital: number | string | null; phase: number; phase_baseline: number | string | null; phase_started_at: string | null },
  tickets: AccTicket[],
): { met: boolean; profit: number; target: number; qualifying: number } {
  const cap = Number(acc.capital) || 0;
  const baselineRaw = Number(acc.phase_baseline);
  const baseline = acc.phase === 1 || !Number.isFinite(baselineRaw) || baselineRaw <= 0 ? cap : baselineRaw;
  const target = cap * (acc.phase === 1 ? 0.10 : 0.05);
  const profit = ticketBalance(cap, tickets) - baseline;
  const qualifying = countQualifying(cap, tickets, acc.phase_started_at);
  const TOL = 1; // zaokrouhlovací rezerva v $
  return { met: cap > 0 && profit >= target - TOL && qualifying >= QUALIFYING_TICKETS, profit, target, qualifying };
}
