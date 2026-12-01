// preview-signup — vytvoří skutečný auth účet pro homepage tlačítko "Preview"
// (prohlídka dashboardu bez nákupu balíčku). POST { email, password } →
// { ok: true } — klient si pak sám zavolá signInWithPassword se stejnými
// údaji, aby v prohlížeči vznikla session (admin.createUser session nevrací).
//
// Založí i řádek v preview_signups (evidence pro admina) a hned pošle
// uvítací e-mail s kódem NEWFUNDLY + prosbou o zpětnou vazbu.
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { handleCors, jsonResponse } from "../_shared/cors.ts";
import { ipAllowed, rateLimitedResponse, clientIp } from "../_shared/rate-limit.ts";
import { recordSignupIp } from "../_shared/mailbox.ts";
import { sendEmail, previewWelcomeHtml, accountExistsSignInHtml, subjects } from "../_shared/email.ts";
import { userLang } from "../_shared/user-lang.ts";
import { allow } from "../_shared/throttle.ts";
import { verifyPow, powFailedResponse } from "../_shared/pow.ts";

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
    const password = String(body.password ?? "");
    // volitelný jazyk webu z klienta (js/main.js ho zatím neposílá — pak jazyk účtu / doména e-mailu)
    const langHint = typeof body.lang === "string" ? body.lang : null;
    if (!EMAIL_RE.test(email)) {
      return jsonResponse({ error: "Enter a valid email address." }, 400);
    }
    if (password.length < 8) {
      return jsonResponse({ error: "Password must be at least 8 characters." }, 400);
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );
    // limit volání z jedné IP (audit S8)
    if (!(await ipAllowed(supabase, req, "preview-signup", 10, 3600))) return rateLimitedResponse();
    // neviditelná ochrana proti skriptům (proof-of-work, audit S8)
    if (!(await verifyPow(supabase, body.pow))) return powFailedResponse();

    const { data: created, error: createError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (createError || !created?.user) {
      const msg = createError?.message ?? "";
      if (/already.*registere|already.*exist/i.test(msg)) {
        // Not necessarily "their" account in the sense of a password they know —
        // most commonly this is someone who registered at checkout (js/checkout.js
        // no longer collects a password there) and is now trying Preview instead
        // of finishing payment, or came back later. A 409 "log in instead" used to
        // be a dead end for them: nothing to log in WITH. Send a magic link instead
        // — verifies e-mail ownership (no account-takeover risk from a typed
        // password) and gets them straight into whatever account already exists,
        // paid or not.
        try {
          // max. 1 přihlašovací odkaz za 2 minuty na adresu (nezahlcovat cizí schránku)
          if (!(await allow(supabase, `signin:${email.toLowerCase()}`, 120_000))) return jsonResponse({ ok: true, existingAccount: true });
          const { data: linkData, error: linkError } = await supabase.auth.admin.generateLink({ type: "magiclink", email });
          if (linkError) throw linkError;
          const accessLink = linkData?.properties?.action_link ?? `${SITE_URL}/dashboard`;
          const lang = await userLang(supabase, { user: linkData?.user ?? null, email, hint: langHint });
          const result = await sendEmail({
            to: email,
            subject: subjects.accountExistsSignIn(lang),
            html: accountExistsSignInHtml(accessLink, lang),
          });
          if (!result.sent) console.error("preview-signup existing-account e-mail selhal:", result.error);
        } catch (e) {
          console.error("preview-signup magiclink pro existující účet selhal:", e);
        }
        return jsonResponse({ ok: true, existingAccount: true });
      }
      throw createError ?? new Error("Could not create the account.");
    }

    await supabase.from("preview_signups").insert({ user_id: created.user.id, email });
    await recordSignupIp(supabase, created.user, clientIp(req));

    const lang = await userLang(supabase, { user: created.user, email, hint: langHint });
    const result = await sendEmail({
      to: email,
      subject: subjects.previewWelcome(lang),
      html: previewWelcomeHtml(`${SITE_URL}/dashboard`, lang),
    });
    if (result.sent) {
      await supabase
        .from("preview_signups")
        .update({ welcome_email_sent_at: new Date().toISOString() })
        .eq("user_id", created.user.id);
    } else {
      console.error("preview-signup welcome e-mail selhal:", result.error);
    }

    return jsonResponse({ ok: true });
  } catch (err) {
    console.error("preview-signup error:", err);
    return jsonResponse(
      { error: err instanceof Error ? err.message : "Could not create the account." },
      500,
    );
  }
});
