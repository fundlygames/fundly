// request-payout — žádost hráče o výběr z financovaného účtu (dashboard.html).
// POST { amount, method } + Authorization: Bearer <user access token>
// → { ok, payout } nebo { error } s anglickou hláškou (user-facing).
// JWT ověřujeme sami přes auth server (v config.toml je verify_jwt = false).
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { handleCors, jsonResponse } from "../_shared/cors.ts";
import { fundedPayoutCap } from "../_shared/payout-cap.ts";
import { fetchAllTickets } from "../_shared/account-tickets.ts";
import { mfaSatisfied, MFA_REQUIRED_MSG } from "../_shared/mfa.ts";

const MIN_PAYOUT = 10; // minimální výběr v USD
const MAX_PAYOUT = 4000; // maximální výběr na jednu žádost v USD
// Podíl hráče ze zisku (85 %) — zatím jen informativní, cap se uplatní až s profit sloupcem.

serve(async (req) => {
  const cors = handleCors(req);
  if (cors) return cors;

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "") ??
    "";
  if (!token) return jsonResponse({ error: "Please sign in to make a withdrawal." }, 401);

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    // ověření uživatelského JWT proti auth serveru
    const { data: userData, error: userError } = await supabase.auth.getUser(
      token,
    );
    const user = userData?.user;
    if (userError || !user) {
      return jsonResponse({ error: "Please sign in to make a withdrawal." }, 401);
    }
    // účet se zapnutým 2FA: kód musí ověřit server, ne jen prohlížeč (audit S6)
    if (!(await mfaSatisfied(supabase, user, token, req))) {
      return jsonResponse({ error: MFA_REQUIRED_MSG, code: "MFA_REQUIRED" }, 403);
    }

    const { amount, method } = await req.json();
    const payoutAmount = Number(amount);
    if (!Number.isFinite(payoutAmount) || payoutAmount < MIN_PAYOUT) {
      return jsonResponse({ error: `The minimum withdrawal is $${MIN_PAYOUT}.` }, 400);
    }
    if (payoutAmount > MAX_PAYOUT) {
      return jsonResponse({ error: `The maximum withdrawal per request is $${MAX_PAYOUT.toLocaleString("en-US")}.` }, 400);
    }
    if (!method || typeof method !== "string") {
      return jsonResponse({ error: "Choose a payout method." }, 400);
    }

    // challenge účet přihlášeného hráče (nejnovější)
    const { data: account } = await supabase
      .from("challenge_accounts")
      .select("id, state, capital, flags, funded_at, phase_started_at, last_payout_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (!account) {
      return jsonResponse({ error: "You have no challenge account." }, 400);
    }
    if (account.state !== "funded") {
      return jsonResponse(
        { error: "Withdrawals are only available on a funded account." },
        400,
      );
    }

    // Funded účet vyžaduje zaplacený aktivační poplatek ($80) — webhook ho
    // zapisuje jako flag "activation_paid" na účtu.
    const flags = Array.isArray(account.flags) ? account.flags : [];
    if (!flags.includes("activation_paid")) {
      return jsonResponse({ error: "Pay the activation fee first." }, 400);
    }

    // ---------- payout cooldown: 14 dní od posledního proplaceného payoutu, ----------
    // pro první payout 14 dní od dosažení funded fáze. Podmínka splněná dřív
    // se nefrontuje — žádost se rovnou odmítne s datem, odkdy jde zkusit znovu.
    const COOLDOWN_DAYS = 14;
    const { data: lastPayout } = await supabase
      .from("payouts")
      .select("created_at")
      .eq("account_id", account.id)
      .in("status", ["paid", "sent"])
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    // odstup se počítá od skutečného vyplacení (last_payout_at), u starších výplat od žádosti (audit N7)
    const cooldownFrom = account.last_payout_at ?? lastPayout?.created_at ?? account.funded_at;
    if (cooldownFrom) {
      const nextEligible = new Date(new Date(cooldownFrom).getTime() + COOLDOWN_DAYS * 86400000);
      if (nextEligible.getTime() > Date.now()) {
        return jsonResponse({
          error: `You can request your next payout starting ${nextEligible.toISOString().slice(0, 10)} (14-day cooldown between payouts).`,
        }, 400);
      }
    }

    // žádost už čeká na vyřízení → nezakládat druhou souběžně (a unikátní index z migrace 047
    // zachytí i dva souběžné requesty — viz insert níž)
    const { data: pendingExisting } = await supabase
      .from("payouts")
      .select("id")
      .eq("account_id", account.id)
      .eq("status", "pending")
      .limit(1)
      .maybeSingle();
    if (pendingExisting) {
      return jsonResponse({ error: "You already have a pending withdrawal request." }, 400);
    }

    // Strop podle zisku dokázaného TIKETY (ne podle čísel z klienta) — viz _shared/payout-cap.ts.
    // Je to jen horní pojistka (nikdy neodmítne poctivou žádost); konečné schválení dělá dál admin.
    // Audit V5: počítá se jen zisk Partner fáze (od funded_at), jednorázový buffer +5 %,
    // 5 kvalifikačních tipů od poslední odměny a už vyplacené odměny Partner fáze.
    const fundedSince = account.funded_at ?? account.phase_started_at ?? null;
    const ticketRows = await fetchAllTickets(supabase, account.id);
    const { data: paidRows } = await supabase
      .from("payouts").select("amount, created_at").eq("account_id", account.id).in("status", ["paid", "sent", "processing"]);
    const sinceMs = fundedSince ? new Date(fundedSince).getTime() : 0;
    const paidSinceFunded = (paidRows ?? []).filter((r: { created_at: string }) => new Date(r.created_at).getTime() >= sinceMs);
    const alreadyPaid = paidSinceFunded.reduce((s: number, r: { amount: number | string }) => s + (Number(r.amount) || 0), 0);
    const lastPaidAt = paidSinceFunded.map((r: { created_at: string }) => r.created_at).sort().pop() ?? null;
    const check = fundedPayoutCap({
      capital: Number(account.capital) || 0, fundedSince, lastPayoutAt: lastPaidAt, tickets: ticketRows, alreadyPaid,
    });
    if (check.cap <= 0) {
      return jsonResponse({ error: check.reason ?? "There is no profit share available to withdraw yet." }, 400);
    }
    if (payoutAmount > check.cap + 0.5) {
      return jsonResponse({
        error: `The requested amount is above your available profit share ($${Math.floor(check.cap).toLocaleString("en-US")}).`,
      }, 400);
    }

    const { data: payout, error: payoutError } = await supabase
      .from("payouts")
      .insert({
        account_id: account.id,
        amount: payoutAmount,
        status: "pending",
        method: String(method).slice(0, 100),
      })
      .select("id, amount, status, method, created_at")
      .single();
    if (payoutError) {
      // souběžná druhá žádost (unikátní index payouts_one_pending_uidx, migrace 047)
      if ((payoutError as { code?: string }).code === "23505") {
        return jsonResponse({ error: "You already have a pending withdrawal request." }, 400);
      }
      throw payoutError;
    }

    return jsonResponse({ ok: true, payout });
  } catch (err) {
    console.error("request-payout error:", err);
    return jsonResponse(
      { error: err instanceof Error ? err.message : "The request could not be submitted." },
      500,
    );
  }
});
