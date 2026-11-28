// sync-account — snapshot stavu portfolia z hráčského dashboardu (js/dashboard.js).
// POST + Authorization: Bearer <user access token> (JWT ověřujeme sami přes
// auth server, v config.toml je verify_jwt = false).
// Body: { phase, state, balance, profit, qualifyingTickets, breachReason,
//         flags, ticketsTotal, ticketsWon }
// Aktualizuje sync sloupce nejnovějšího challenge účtu uživatele + state
// (active→funded / active→breached dle snapshotu; breached se nikdy nevrací).
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { handleCors, jsonResponse } from "../_shared/cors.ts";
import { computeServerRiskSignals, watchStatusFor } from "../_shared/risk.ts";
import { sendEmail, accountClosedHtml, pendingApprovalAdminHtml, subjects } from "../_shared/email.ts";
import { userLang } from "../_shared/user-lang.ts";
import { packageByKey, resetPrice, currencyForLang } from "../_shared/packages.ts";
import { enforceLossLimits } from "../_shared/loss-enforce.ts";
import { lossLimitBreach } from "../_shared/loss-limits.ts";
import { markMailboxProven } from "../_shared/mailbox.ts";
import { fetchAllTickets, countQualifying, phaseRequirement } from "../_shared/account-tickets.ts";

const ALLOWED_STATES = ["active", "funded", "breached", "pending_approval"];
const SITE_URL = Deno.env.get("SITE_URL") ?? "https://fundly.games";

function saneNumber(v: unknown, max: number): number | null {
  const n = Number(v);
  if (!Number.isFinite(n) || Math.abs(n) > max) return null;
  return n;
}

function saneInt(v: unknown, max: number): number | null {
  const n = saneNumber(v, max);
  if (n === null || !Number.isInteger(n) || n < 0) return null;
  return n;
}

serve(async (req) => {
  const cors = handleCors(req);
  if (cors) return cors;

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!token) return jsonResponse({ error: "Missing access token." }, 401);

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    // ověření uživatelského JWT proti auth serveru
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    const user = userData?.user;
    if (userError || !user) {
      return jsonResponse({ error: "Invalid access token." }, 401);
    }

    await markMailboxProven(supabase, user, token); // přihlášení odkazem z e-mailu = ověřená schránka

    const body = await req.json().catch(() => ({}));

    // ---------- validace snapshotu ----------
    const phase = saneInt(body.phase, 3);
    if (phase === null || phase < 1) {
      return jsonResponse({ error: "Invalid phase (1–3)." }, 400);
    }
    const state = String(body.state ?? "");
    if (!ALLOWED_STATES.includes(state)) {
      return jsonResponse({ error: "Invalid state." }, 400);
    }
    const balance = saneNumber(body.balance, 1e8);
    const profit = saneNumber(body.profit, 1e8);
    const qualifyingTickets = saneInt(body.qualifyingTickets ?? 0, 1e6);
    const ticketsTotal = saneInt(body.ticketsTotal ?? 0, 1e6);
    const ticketsWon = saneInt(body.ticketsWon ?? 0, 1e6);
    if ([balance, profit, qualifyingTickets, ticketsTotal, ticketsWon].includes(null)) {
      return jsonResponse({ error: "Invalid numbers in snapshot." }, 400);
    }
    const breachReason = body.breachReason == null
      ? null
      : String(body.breachReason).slice(0, 200);
    // cílová fáze (2 nebo 3), kterou hráč splnil a čeká na schválení adminem
    // — viz approve-phase. Posílá se jen zároveň s state === "pending_approval".
    const pendingPhaseIn = body.pendingPhase == null ? null : saneInt(body.pendingPhase, 3);

    // plný snapshot pro věrnou obnovu stavu na jiném zařízení/po smazání
    // localStorage (viz 015_account_restore.sql) — volitelné, starší klienti
    // je neposílají, pak zůstanou předchozí hodnoty na řádku beze změny.
    function saneDate(v: unknown): string | null {
      if (!v) return null;
      const d = new Date(String(v));
      return Number.isNaN(d.getTime()) ? null : d.toISOString();
    }
    const hwm = saneNumber(body.hwm, 1e8);
    // body.phaseBaseline se záměrně NEpřebírá — začátek fáze je serverová pravda (viz serverBaseline níž).
    const phaseStartedAt = saneDate(body.phaseStartedAt);
    const dayStartDate = body.dayStartDate ? String(body.dayStartDate).slice(0, 10) : null;
    const dayStartBalance = saneNumber(body.dayStartBalance, 1e8);
    const lastPayoutAt = saneDate(body.lastPayoutAt);

    // rizikové skóre z klienta (pravidelné, 0–100 + krátké důvody)
    const riskScore = body.riskScore == null ? null : saneInt(body.riskScore, 1000);
    if (body.riskScore != null && riskScore === null) {
      return jsonResponse({ error: "Invalid riskScore." }, 400);
    }
    const riskReasons = Array.isArray(body.riskReasons)
      ? body.riskReasons
          .filter((r: unknown) => typeof r === "string" && (r as string).length <= 100)
          .slice(0, 10)
      : [];
    // Klient smí poslat jen příznaky strategií ze svých tiketů. Příznaky, které patří serveru
    // (aktivační poplatek, reset, refundace…), se od klienta NIKDY nepřebírají ani nemažou —
    // dřív se celý seznam přepsal klientským, takže upravený prohlížeč si mohl sám přidat
    // "activation_paid" a další sync ho naopak poctivému hráči smazal (audit S14).
    const CLIENT_FLAGS = new Set(["arbitrage", "value"]);
    const clientFlags: string[] = Array.isArray(body.flags)
      ? body.flags
          .filter((f: unknown) => typeof f === "string" && CLIENT_FLAGS.has(f as string))
          .slice(0, 10)
      : [];

    // sázkový profil: top sporty/ligy + průměry (kompaktní jsonb)
    // deno-lint-ignore no-explicit-any
    const saneTop = (list: any) =>
      Array.isArray(list)
        ? list
            .filter((x: unknown) =>
              x && typeof x.name === "string" && Number.isInteger(Number(x.count)))
            .slice(0, 5)
            .map((x: { name: string; count: number }) => ({
              name: String(x.name).slice(0, 80),
              count: Math.min(Number(x.count), 1e6),
            }))
        : [];
    const bp = body.bettingProfile;
    const bettingProfile = bp && typeof bp === "object"
      ? {
          topSports: saneTop(bp.topSports),
          topLeagues: saneTop(bp.topLeagues),
          avgStake: saneNumber(bp.avgStake ?? 0, 1e8) ?? 0,
          avgOdds: saneNumber(bp.avgOdds ?? 0, 1e4) ?? 0,
        }
      : null;

    // challenge účet přihlášeného hráče (nejnovější)
    const { data: account } = await supabase
      .from("challenge_accounts")
      .select("id, email, package_key, state, phase, pending_phase, tickets_total, created_at, phase1_completed_at, phase2_completed_at, funded_at, signup_ip, payment_fingerprint, betting_profile, capital, phase_started_at, phase_baseline, breach_reason, flags")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (!account) {
      return jsonResponse({ error: "You have no challenge account." }, 400);
    }

    // Zůstatek se NESMÍ jen tak převzít od klienta — bez nezávislé kontroly
    // proti tabulce tickets šlo poslat libovolně vysoký zůstatek bez
    // jakéhokoli odpovídajícího tiketu (reálně nalezeno 22.9.: účet měl v
    // tickets podklad jen pro $24,608, uložený zůstatek byl $27,665, žádný
    // tiket ten rozdíl nevysvětloval). Skutečný strop = kapitál − všechny
    // vklady + výplaty z už vyřízených tiketů — stejný vzorec jako lokální
    // Portfolio.balance v js/portfolio.js. sync-tickets se volá VŽDY před
    // touhle funkcí (viz pushAccountSnapshot v js/dashboard.js), takže
    // nejnovější tiket už tu má být vidět.
    // všechny tikety po stránkách (PostgREST jinak vrátí nejvýš 1 000 — audit S3)
    const ticketAgg = await fetchAllTickets(supabase, account.id);
    const serverComputedBalance = (ticketAgg ?? []).reduce((bal, t) => {
      const stakeAmt = Number(t.stake) || 0;
      const payoutAmt = (t.status === "won" || t.status === "cashedout" || t.status === "push")
        ? (Number(t.payout) || 0)
        : 0;
      return bal - stakeAmt + payoutAmt;
    }, Number(account.capital) || 0);
    const BALANCE_TOLERANCE = 1; // zaokrouhlovací rezerva
    const balanceRejected = balance > serverComputedBalance + BALANCE_TOLERANCE;
    const finalBalance = balanceRejected ? serverComputedBalance : balance;
    const finalProfit = finalBalance - (Number(account.capital) || 0);

    const requestIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      ?? req.headers.get("cf-connecting-ip") ?? null;
    await supabase.from("balance_sync_audit").insert({
      account_id: account.id,
      client_balance: balance,
      server_computed_balance: serverComputedBalance,
      applied_balance: finalBalance,
      rejected: balanceRejected,
      request_ip: requestIp,
    });
    if (balanceRejected) {
      console.error(`sync-account BALANCE_REJECTED: account ${account.id} claimed $${balance}, server computed $${serverComputedBalance} from tickets — using server value`);
    }

    // breached je terminální — klient ho nesmí přepsat zpět na active/funded.
    // pending_approval je "sticky", dokud admin přechod neschválí/nezamítne
    // (viz approve-phase) — klient dál smí posílat balance/tikety z už
    // rozehraných sázek (checkSettlements běží dál i při čekání), ale nesmí
    // se sám odemknout zpět na active/funded. Výjimka: pořád smí přejít do
    // breached (např. doběhne starý tiket a poruší denní limit ztráty).
    //
    // Stavový automat je serverový: klient smí účet jen "zhoršit" (→ breached) nebo
    // požádat o schválení (active → pending_approval). Na funded ani na vyšší fázi se
    // NIKDY nepovyšuje sám — to dělá výhradně approve-phase (admin + KYC). Dřív server
    // věřil poslanému state/phase, takže upravený prehliadač mohl poslat
    // {state:"funded", phase:3} a obejít schválení i KYC; stejně tak zastaralý klient
    // (neobnovený po schválení) mohl funded účet vrátit zpátky na active.
    const expectedNextPhase = account.phase === 1 ? 2 : account.phase === 2 ? 3 : null;
    // Klient smí účet "zhoršit" na breached, ale u fází 1–2 to server ověří z tiketů (stejně jako
    // loss-limits.ts, otevřené vklady se nepočítají jako ztráta). Chybná klientská detekce (např.
    // starší verze počítala otevřené vklady jako prohru) tak už nezavře účet, který limit nepřekročil.
    let clientState = state;
    if (state === "breached" && (account.phase === 1 || account.phase === 2) && account.state !== "breached") {
      const serverReason = lossLimitBreach(
        { capital: account.capital, phase: account.phase, state: account.state, phase_started_at: account.phase_started_at, phase_baseline: account.phase === 1 ? account.capital : account.phase_baseline },
        (ticketAgg ?? []) as { stake: number; payout: number | null; status: string; placed_at: string; settled_at: string | null }[],
        Date.now(),
      );
      if (!serverReason) {
        console.error(`sync-account BREACH_IGNORED: account ${account.id} client reported breached ("${breachReason}") but server limits are intact`);
        clientState = account.state;
      }
    }
    const phaseReq = phaseRequirement(
      { capital: account.capital, phase: account.phase, phase_baseline: account.phase_baseline, phase_started_at: account.phase_started_at },
      ticketAgg,
    );
    let nextState: string;
    if (account.state === "breached") {
      nextState = "breached";
    } else if (account.state === "pending_approval") {
      nextState = clientState === "breached" ? "breached" : "pending_approval";
    } else if (account.state === "funded") {
      nextState = clientState === "breached" ? "breached" : "funded";
    } else if (clientState === "funded") {
      console.error(`sync-account STATE_TAMPER: account ${account.id} (${account.state}, phase ${account.phase}) reported state "funded" — ignored`);
      nextState = account.state;
    } else if (clientState === "pending_approval" && (expectedNextPhase === null || pendingPhaseIn !== expectedNextPhase)) {
      console.error(`sync-account PENDING_TAMPER: account ${account.id} (phase ${account.phase}) asked for pending phase ${pendingPhaseIn} — ignored`);
      nextState = account.state;
    } else if (clientState === "pending_approval" && account.state !== "pending_approval" && !phaseReq.met) {
      // žádost o schválení fáze jen když ji podle TIKETŮ opravdu splnil (cíl + 5 kvalifikačních tipů) — audit V4
      console.error(`sync-account PENDING_UNMET: account ${account.id} phase ${account.phase} profit ${phaseReq.profit.toFixed(2)}/${phaseReq.target.toFixed(2)}, qualifying ${phaseReq.qualifying} — ignored`);
      nextState = account.state;
    } else {
      nextState = clientState;
    }
    // fáze se mění jen přes approve-phase (server), nikdy podle klienta.
    const nextPhase = account.phase;
    const nextPendingPhase = nextState === "pending_approval"
      ? (account.state === "pending_approval" ? account.pending_phase : pendingPhaseIn)
      : null;
    const enteringPending = nextState === "pending_approval" && account.state !== "pending_approval";
    const now = new Date().toISOString();

    // fázové časové značky — stamp jen při prvním přechodu (sloupec dosud prázdný)
    const phaseStamps: Record<string, string> = {};
    if (account.phase === 1 && nextPhase === 2 && !account.phase1_completed_at) {
      phaseStamps.phase1_completed_at = now;
    }
    if (account.phase === 2 && nextPhase === 3 && !account.phase2_completed_at) {
      phaseStamps.phase2_completed_at = now;
    }
    if (nextState === "funded" && !account.funded_at) {
      phaseStamps.funded_at = now;
    }

    // aktivita: víc tiketů než při minulém syncu → účet je aktivní, reset
    // varování z pravidla neaktivity (account-maintenance je případně nastaví znovu)
    // počty tiketů a kvalifikačních tipů bere server z tabulky tickets, ne od klienta (audit V4, S14)
    const serverTicketsTotal = ticketAgg.length;
    const serverTicketsWon = ticketAgg.filter((t) => t.status === "won").length;
    const serverQualifying = countQualifying(Number(account.capital) || 0, ticketAgg, account.phase_started_at);
    if (qualifyingTickets !== serverQualifying || ticketsTotal !== serverTicketsTotal) {
      console.log(`sync-account counts: account ${account.id} client q=${qualifyingTickets}/t=${ticketsTotal}, server q=${serverQualifying}/t=${serverTicketsTotal}`);
    }
    const lastTicketStamp = serverTicketsTotal > (account.tickets_total ?? 0)
      ? { last_ticket_at: now, inactivity_warned_7: false, inactivity_warned_13: false }
      : {};

    // Uložit hráčův snapshot HNED — to je jediná věc, na kterou klient
    // reálně čeká (balance/tikety), a musí se to stihnout dřív, než hráč
    // případně zavře kartu. computeServerRiskSignals() níž dělá cross-account
    // fraud analýzu (až desítky dotazů) a klidně běžela dřív SYNCHRONNĚ před
    // touhle odpovědí — u účtu s delší historií tím uměla natáhnout odezvu
    // na 2+ s, což byl přesně ten prostor, kde hráč stihl zavřít kartu dřív,
    // než se stihl uložit nový tiket ("vsaď → hned se odhlas → tiket zmizel").
    const capNum = Number(account.capital);
    const serverBaseline = account.phase === 1 && Number.isFinite(capNum) && capNum > 0 && Number(account.phase_baseline) !== capNum
      ? capNum
      : null;
    const { error: updateError } = await supabase
      .from("challenge_accounts")
      .update({
        state: nextState,
        phase: nextPhase,
        pending_phase: nextPendingPhase,
        ...(enteringPending ? { pending_requested_at: now } : {}),
        phase_balance: finalBalance,
        profit: finalProfit,
        qualifying_tickets: serverQualifying,
        // důvod uzavření se po prvním zápisu nepřepisuje (serverová kontrola limitů ho nastaví sama)
        breach_reason: nextState === "breached" ? (account.state === "breached" ? (account.breach_reason ?? breachReason) : breachReason) : null,
        flags: [...new Set([...(Array.isArray(account.flags) ? account.flags : []).filter((f: string) => !CLIENT_FLAGS.has(f)), ...clientFlags])],
        tickets_total: serverTicketsTotal,
        tickets_won: serverTicketsWon,
        synced_at: now,
        ...(hwm != null ? { hwm } : {}),
        // fáze/baseline/den se při čekání na schválení nesmí přepsat klientem
        // (approve-phase je nastaví na fresh hodnoty při schválení)
        // Začátek fáze (phase_baseline) určuje jen server: fáze 1 = kapitál balíčku, další fáze
        // nastavuje approve-phase. Dřív se přebíral z prohlížeče — Starter tak dostal začátek 25 000
        // z výchozího stavu jiného balíčku a hráč by si zvýšeným začátkem mohl obejít serverovou
        // kontrolu max. ztráty (_shared/loss-limits.ts počítá zůstatek od phase_baseline).
        ...(serverBaseline != null ? { phase_baseline: serverBaseline } : {}),
        // Začátek fáze je serverová pravda: nastaví ho nákup (whop-webhook) a schválení
        // další fáze (approve-phase). Klient ho smí dodat JEN když sloupec ještě chybí —
        // jinak by si hráč mohl 30denní lhůtu (viz _shared/phase-expiry.ts) kdykoli
        // vynulovat posunem data v localStorage.
        ...(account.state !== "pending_approval" && phaseStartedAt && !account.phase_started_at ? { phase_started_at: phaseStartedAt } : {}),
        ...(account.state !== "pending_approval" && dayStartDate ? { day_start_date: dayStartDate } : {}),
        ...(account.state !== "pending_approval" && dayStartBalance != null ? { day_start_balance: dayStartBalance } : {}),
        // last_payout_at se od klienta nepřebírá (audit S14) — odměny eviduje tabulka payouts
        ...phaseStamps,
        ...lastTicketStamp,
        ...(bettingProfile ? { betting_profile: bettingProfile } : {}),
      })
      .eq("id", account.id);
    if (updateError) throw updateError;

    // "Účet spálen" e-mail — jen při PRVNÍM přechodu do breached (breached je
    // terminální, viz nextState výš, takže tahle podmínka je zaručeně true
    // nejvýš jednou za účet). account.state je stav PŘED tímhle update.
    if (account.state !== "breached" && nextState === "breached" && account.email) {
      const pkg = packageByKey(String(account.package_key ?? ""));
      // jazyk podle účtu přihlášeného hráče (user_metadata.lang / checkout_lang, jinak doména e-mailu)
      userLang(supabase, { user, email: account.email })
        .then((lang) => sendEmail({
          to: String(account.email),
          subject: subjects.accountClosed(lang),
          html: accountClosedHtml(pkg.name, breachReason ?? "Loss limit exceeded", `${SITE_URL}/dashboard`, resetPrice(pkg, currencyForLang(lang)), lang),
        }))
        .then((r) => { if (!r.sent) console.error("account-closed e-mail selhal:", r.error); })
        .catch((e) => console.error("account-closed e-mail error:", e));
    }

    // Admin notifikace — hráč právě splnil cíl fáze a čeká na schválení
    // (viz approve-phase). enteringPending je true nejvýš jednou za přechod
    // (dokud ho admin nevyřeší, sync-account ho dál drží na pending_approval
    // beze změny, viz nextState výš).
    if (enteringPending && account.email && nextPendingPhase) {
      const pkg = packageByKey(String(account.package_key ?? ""));
      const notifyTo = Deno.env.get("SUPPORT_NOTIFY_EMAIL") ?? "support@fundly.games";
      sendEmail({
        to: notifyTo,
        subject: `Phase approval needed — ${account.email}`,
        html: pendingApprovalAdminHtml({
          email: String(account.email),
          packageName: pkg?.name ?? String(account.package_key ?? "?"),
          fromPhase: account.phase,
          toPhase: nextPendingPhase,
          balance: finalBalance,
          profit: finalProfit,
          adminLink: `${SITE_URL}/admin.html`,
        }),
      }).then((r) => { if (!r.sent) console.error("pending-approval admin e-mail selhal:", r.error); })
        .catch((e) => console.error("pending-approval admin e-mail error:", e));
    }

    // Risk scoring doběhne na pozadí PO odeslání odpovědi (EdgeRuntime.
    // waitUntil — Supabase edge runtime tohle podporuje přesně pro tenhle
    // účel). Bez waitUntil (lokální/jiné prostředí) se to spustí "fire and
    // forget" — nejhorší případ je, že se risk_score dopočítá o sync později.
    const riskWork = (async () => {
      try {
        const serverRisk = await computeServerRiskSignals(supabase, {
          id: account.id,
          signup_ip: account.signup_ip,
          payment_fingerprint: account.payment_fingerprint,
          phase1_completed_at: phaseStamps.phase1_completed_at ?? account.phase1_completed_at,
          funded_at: phaseStamps.funded_at ?? account.funded_at,
          created_at: account.created_at,
          betting_profile: bettingProfile ?? account.betting_profile,
          flags: Array.isArray(account.flags) ? account.flags : [],
        });
        const finalScore = (riskScore ?? 0) + serverRisk.score;
        const finalReasons = [...riskReasons, ...serverRisk.reasons].slice(0, 15);
        await supabase
          .from("challenge_accounts")
          .update({
            risk_score: finalScore,
            risk_reasons: finalReasons,
            watch_status: watchStatusFor(finalScore),
          })
          .eq("id", account.id);
      } catch (e) {
        console.error("sync-account background risk scoring failed:", e);
      }
    })();
    // deno-lint-ignore no-explicit-any
    const edgeRuntime = (globalThis as any).EdgeRuntime;
    if (edgeRuntime?.waitUntil) edgeRuntime.waitUntil(riskWork);

    // serverová kontrola limitů ztráty z tiketů (až PO uložení snapshotu, aby ho nepřepsal)
    const closedReason = await enforceLossLimits(supabase, account.id).catch((e) => { console.error("enforceLossLimits:", e); return null; });

    return jsonResponse({ ok: true, ...(closedReason ? { closed: closedReason } : {}) });
  } catch (err) {
    console.error("sync-account error:", err);
    return jsonResponse(
      { error: err instanceof Error ? err.message : "Sync failed." },
      500,
    );
  }
});
