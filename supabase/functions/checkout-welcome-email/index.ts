// checkout-welcome-email — volá se z checkout.js hned po úspěšném
// auth.signUp() ve druhém kroku checkoutu (nový účet, ne fallback signIn na
// existující). Best-effort: pokud e-mail selže, checkout tím není blokován
// — klient na chybu nijak nereaguje, jen ji zaloguje.
// POST { email, lang? } → { ok: true }
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { handleCors, jsonResponse } from "../_shared/cors.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { sendEmail, checkoutWelcomeHtml, subjects } from "../_shared/email.ts";
import { userLang } from "../_shared/user-lang.ts";
import { allow } from "../_shared/throttle.ts";
import { recordSignupIp } from "../_shared/mailbox.ts";
import { clientIp } from "../_shared/rate-limit.ts";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SITE_URL = Deno.env.get("SITE_URL") ?? "https://fundly.games";

serve(async (req) => {
  const cors = handleCors(req);
  if (cors) return cors;

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  try {
    const body = await req.json().catch(() => ({}));
    const email = String(body.email ?? "").trim();
    if (!EMAIL_RE.test(email)) {
      return jsonResponse({ error: "Enter a valid email address." }, 400);
    }

    // Smí se poslat jen těsně po SKUTEČNÉ registraci v checkoutu (účet s tímhle e-mailem
    // vznikl před chvílí) a nejvýš 1× za 24 h — dřív šlo "uvítací" e-mail poslat komukoli.
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    // hash IP k právě založenému účtu (whop-webhook podle něj pozná čerstvou registraci kupujícího, audit N8)
    const { data: freshId } = await supabase.rpc("recent_signup_user_id", { p_email: email, p_minutes: 15 });
    if (typeof freshId === "string" && freshId) {
      const { data: u } = await supabase.auth.admin.getUserById(freshId);
      if (u?.user) await recordSignupIp(supabase, u.user, clientIp(req));
    }
    const { data: fresh } = await supabase.rpc("recent_signup_exists", { p_email: email, p_minutes: 15 });
    if (fresh !== true || !(await allow(supabase, `welcome:${email.toLowerCase()}`, 24 * 3600_000))) {
      return jsonResponse({ ok: true });
    }

    // jazyk: lang z těla (pokud ho klient pošle), jinak user_metadata.checkout_lang právě
    // založeného účtu (js/checkout.js ho ukládá při signUp), jinak doména e-mailu
    const lang = await userLang(supabase, { email, hint: typeof body.lang === "string" ? body.lang : null });
    const result = await sendEmail({
      to: email,
      subject: subjects.checkoutWelcome(lang),
      html: checkoutWelcomeHtml(`${SITE_URL}/dashboard`, lang),
    });
    if (!result.sent) {
      console.error("checkout-welcome-email selhal:", result.error);
    }

    return jsonResponse({ ok: true });
  } catch (err) {
    console.error("checkout-welcome-email error:", err);
    return jsonResponse(
      { error: err instanceof Error ? err.message : "Could not send the welcome e-mail." },
      500,
    );
  }
});
