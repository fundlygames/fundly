// whop-checkout — vytvoří Whop checkout configuration a vrátí hosted checkout URL.
// POST { packageKey, email, reset?, referralCode?, tracking?, currency? }
//   → { checkoutUrl, sessionId, planId, discount, referralStatus, currency }
// currency "czk" (český web) = cena v Kč z PACKAGES[].priceCzk přes inline plán; jinak USD.
// discount = sleva z programu „Pozvi kamaráda" (_shared/referral.ts), kterou server sám
// ověřil a promítl do ceny: { kind: "voucher" | "referral", pct, listPrice, price } nebo null.
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders, handleCors, jsonResponse } from "../_shared/cors.ts";
import { ipAllowed, rateLimitedResponse } from "../_shared/rate-limit.ts";
import { packageByKey, whopPlanId, resetPrice, priceIn } from "../_shared/packages.ts";
import { whopFetch } from "../_shared/whop.ts";
import { launchCapacity, soldCount, isInvited } from "../_shared/capacity.ts";
import { resolveCheckoutDiscount, discountedPrice, type CheckoutDiscount, type ReferralStatus } from "../_shared/referral.ts";
import { restrictedCountry } from "../_shared/restricted.ts";

const SITE_URL = Deno.env.get("SITE_URL") ?? "https://fundly.games";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Payment methods offered in the embedded checkout. The Polish traffic from the
// ads mostly pays with BLIK / Przelewy24, not cards — and the form only showed
// "Card" and "Pay with Crypto". Whop displays only what the account and the
// customer's country/currency actually support, so listing more is harmless.
// Change the list without a deploy via the WHOP_PAYMENT_METHODS secret
// (comma-separated Whop method ids; "off" = don't send any configuration).
const PAYMENT_METHODS = (Deno.env.get("WHOP_PAYMENT_METHODS") ?? "card,apple_pay,google_pay,przelewy24,blik,paypal,link")
  .split(",").map((m) => m.trim()).filter(Boolean);
let paymentMethodsRejected = PAYMENT_METHODS.length === 0 || PAYMENT_METHODS[0] === "off";

serve(async (req) => {
  const cors = handleCors(req);
  if (cors) return cors;

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  try {
    const { packageKey, email, reset, tracking, referralCode, currency, tz } = await req.json();

    // vyloučené země (restricted-countries.html) — audit S12
    const blockedCc = restrictedCountry(req, tz);
    if (blockedCc) {
      console.log("whop-checkout: vyloučená země", blockedCc, req.headers.has("cf-ipcountry") ? "(hlavička)" : "(časové pásmo)");
      return jsonResponse({ error: "Fundly is not available in your country.", code: "RESTRICTED_COUNTRY" }, 403);
    }

    const pkg = packageByKey(String(packageKey ?? ""));
    if (!pkg) return jsonResponse({ error: "Unknown package.", code: "UNKNOWN_PACKAGE" }, 400);
    if (!EMAIL_RE.test(String(email ?? ""))) {
      return jsonResponse({ error: "Enter a valid e-mail address.", code: "INVALID_EMAIL" }, 400);
    }

    // limit vytvořených checkoutů z jedné IP (audit S8)
    const rlClient = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    if (!(await ipAllowed(rlClient, req, "whop-checkout", 30, 3600))) return rateLimitedResponse();

    let resetAccountId: string | null = null;
    let discount: CheckoutDiscount | null = null;
    let referralStatus: ReferralStatus = null;

    // klientovo IP protéká metadaty až do webhooku (Whop server-to-server
    // volání nese jen IP Whopu, ne zákazníka) — používá ho risk-scoring
    // pro SHARED_DEVICE_IP mezi účty.
    const checkoutIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      ?? req.headers.get("cf-connecting-ip")
      ?? null;

    // Aktivační poplatek (funded účet) je doplatek existujícího účtu, ne
    // nový nákup, proto se obě kontroly níž přeskakují jen pro něj.
    if (pkg.key !== "activation") {
      const supabase = createClient(
        Deno.env.get("SUPABASE_URL")!,
        Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      );

      // Jeden e-mail = max. jeden aktivní účet zároveň. Bez tohohle nic
      // nebránilo tomu si koupit další balíček (a zaplatit za něj) i s
      // účtem, který je pořád active/funded/pending_approval — reálně
      // zachyceno: jeden zákazník takhle měl čtyři souběžně aktivní
      // Starter účty.
      const { data: existing } = await supabase
        .from("challenge_accounts")
        .select("id")
        .eq("email", String(email).trim())
        .in("state", ["active", "funded", "pending_approval"])
        .limit(1)
        .maybeSingle();
      if (existing) {
        return jsonResponse(
          { error: "You already have an active Challenge on this e-mail. Finish it, wait for a breach, or reset it before starting a new one.", code: "ALREADY_ACTIVE" },
          409,
        );
      }

      // Reset po spálení účtu (40 % z ceny balíčku, viz terms.html §4.5): jen
      // pro e-mail, který má spálený účet STEJNÉHO balíčku, na kterém se reset
      // ještě nepoužil (flag "reset_used" ho zapíše whop-webhook po zaplacení).
      if (reset === true) {
        const { data: breachedRows } = await supabase
          .from("challenge_accounts")
          .select("id, flags")
          .eq("email", String(email).trim())
          .eq("package_key", pkg.key)
          .eq("state", "breached")
          .order("created_at", { ascending: false })
          .limit(10);
        const eligible = (breachedRows ?? []).find(
          (a: { flags: string[] | null }) => !(Array.isArray(a.flags) && a.flags.includes("reset_used")),
        );
        if (!eligible) {
          return jsonResponse(
            { error: "No breached account eligible for a reset on this e-mail (a reset can be used once per closed account, on the same package).", code: "NO_RESET" },
            400,
          );
        }
        resetAccountId = eligible.id;
      }

      // Limit "jen prvních N kupujících" (LAUNCH_CAPACITY) — reset se nepočítá,
      // je to už existující zákazník.
      const cap = resetAccountId ? null : launchCapacity();
      if (cap !== null) {
        const sold = await soldCount(supabase);
        if (sold >= cap && !(await isInvited(supabase, String(email)))) {
          return jsonResponse({ error: "Launch spots are full.", code: "SOLD_OUT" }, 409);
        }
      }

      // „Pozvi kamaráda": voucher doporučitele nebo sleva pozvaného kamaráda — vše ověřuje
      // server (kód, sebe sama, nový zákazník, jednou na e-mail, nevyužitý voucher). Chyba
      // tady nesmí shodit prodej: nákup pak proběhne bez slevy.
      try {
        const r = await resolveCheckoutDiscount(supabase, {
          email: String(email),
          packageKey: pkg.key,
          referralCode,
          isReset: !!resetAccountId,
          ip: checkoutIp,
        });
        discount = r.discount;
        referralStatus = r.referralStatus;
      } catch (e) {
        console.error("whop-checkout: sleva z doporučení se nepodařila ověřit, pokračuji bez ní:", e);
      }
    }

    // Company kontext nese samotný API klíč — company_id se na nejvyšší úroveň body NEPOSÍLÁ
    // (Whop by odpověděl "Cannot provide company_id for this configuration"); inline plán
    // (reset, sleva z doporučení) ho ale v body.plan mít musí ("Missing plan.company_id").
    if (!Deno.env.get("WHOP_COMPANY_ID")) throw new Error("WHOP_COMPANY_ID is not set");

    // Přednostně existující plan z Whop dashboardu (env WHOP_PLAN_<KEY>),
    // jinak inline plan s cenou ze serverové mapy balíčků. Balíčky jsou
    // jednorázové (one-time fee), activation taktéž.

    // Meta atribuce z prohlížeče (fbp/fbc/UA/URL + ID nákupu pro deduplikaci) protéká
    // metadaty do whop-webhook, který z toho skládá server-side Purchase (CAPI).
    const clip = (v: unknown, n: number) => (typeof v === "string" && v ? v.slice(0, n) : null);
    const trackingMeta: Record<string, string> = {};
    if (tracking && typeof tracking === "object") {
      const t = tracking as Record<string, unknown>;
      const put = (k: string, v: string | null) => { if (v) trackingMeta[k] = v; };
      put("meta_fbp", clip(t.fbp, 120));
      put("meta_fbc", clip(t.fbc, 200));
      put("meta_ua", clip(t.ua, 250));
      put("meta_url", clip(t.url, 250));
      put("meta_event_id", clip(t.eventId, 80));
      const at = (t.attribution && typeof t.attribution === "object" ? t.attribution : {}) as Record<string, unknown>;
      for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "landing"]) put(k, clip(at[k], 100));
    }

    // reset i sleva z doporučení mají vlastní (nižší) cenu, proto nikdy nepoužijí pevný
    // Whop plán balíčku — cenu po slevě nese inline plán, klient ji nemůže změnit
    // Měna: klient jen říká, kterou chce (cs web → "czk"); cenu bere server ze své mapy.
    const priced = priceIn(pkg, currency);
    const basePrice = resetAccountId ? resetPrice(pkg, priced.currency) : priced.price;
    const finalPrice = discount ? discountedPrice(basePrice, discount.pct) : basePrice;
    // Pevné Whop plány jsou v USD → cena v Kč (stejně jako reset a sleva) jde vždy inline plánem.
    const planId = resetAccountId || discount || priced.currency !== pkg.currency ? null : whopPlanId(pkg.key);
    const body: Record<string, unknown> = {
      // po zaplacení Whop přesměruje zpět na dashboard
      redirect_url: `${SITE_URL}/dashboard.html?paid=1`,
      metadata: {
        package_key: pkg.key,
        email: String(email).trim(),
        price_currency: priced.currency,
        ...(resetAccountId ? { reset_account_id: resetAccountId } : {}),
        ...(checkoutIp ? { checkout_ip: checkoutIp } : {}),
        ...(discount ? { referral_kind: discount.kind, referral_discount_pct: String(discount.pct) } : {}),
        ...(discount?.voucherId ? { referral_voucher_id: discount.voucherId } : {}),
        ...(discount?.attributionId ? { referral_attribution_id: discount.attributionId } : {}),
        ...trackingMeta,
      },
    };
    if (planId) {
      body.plan_id = planId;
    } else {
      body.plan = {
        // inline plán company_id vyžaduje (na nejvyšší úrovni body ho Whop naopak odmítá)
        company_id: Deno.env.get("WHOP_COMPANY_ID"),
        currency: priced.currency,
        initial_price: finalPrice,
        plan_type: "one_time",
        // Whop: title max. 30 znaků (druh slevy je v metadatech referral_kind)
        title: ((pkg.key === "activation" ? "Fundly Activation Fee" : resetAccountId ? `Fundly ${pkg.name} Reset` : `Fundly ${pkg.name}`)
          + (discount ? ` -${discount.pct}%` : "")).slice(0, 30),
        product: {
          external_identifier: pkg.key === "activation" ? "fundly-activation" : "fundly-challenge",
          title: pkg.key === "activation" ? "Fundly Activation Fee" : "Fundly Challenge",
        },
      };
    }

    // Whop rejects unknown method ids; a bad list must never cost us a sale, so
    // retry once without it (and stop sending it from this instance on).
    let checkout;
    if (!paymentMethodsRejected) {
      try {
        checkout = await whopFetch("/checkout_configurations", {
          method: "POST",
          body: { ...body, payment_method_configuration: { enabled: PAYMENT_METHODS, include_platform_defaults: true } },
        });
      } catch (err) {
        console.error("whop-checkout: payment_method_configuration odmítnuta, zkouším bez ní:", err);
        // trvale vypnout jen když to vypadá na chybu validace seznamu (ne na výpadek sítě)
        if (/payment|method|enabled|invalid|unprocessable|validation|400|422/i.test(err instanceof Error ? err.message : String(err))) {
          paymentMethodsRejected = true;
        }
      }
    }
    if (!checkout) {
      checkout = await whopFetch("/checkout_configurations", { method: "POST", body });
    }

    // Hosted checkout URL je v poli purchase_url odpovědi; pro embedded
    // checkout (krok 3 na naší stránce) vracíme i session id a plan id.
    const checkoutUrl = checkout.purchase_url ?? null;
    if (!checkoutUrl) {
      throw new Error("Whop nevrátil purchase_url.");
    }

    return jsonResponse({
      checkoutUrl,
      sessionId: checkout.id ?? null,
      planId: planId ?? checkout.plan?.id ?? null,
      discount: discount ? { kind: discount.kind, pct: discount.pct, listPrice: basePrice, price: finalPrice } : null,
      referralStatus,
      currency: priced.currency,
    });
  } catch (err) {
    console.error("whop-checkout error:", err);
    return jsonResponse(
      { error: "Could not open the payment gateway.", code: "CHECKOUT_FAILED" },
      500,
    );
  }
});
