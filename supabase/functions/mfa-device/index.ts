// mfa-device — „zapamatovat zařízení" pro 2FA, vydává a ověřuje jen server (audit S6).
// POST + Authorization: Bearer <token>
//   { action: "trust", deviceId }  — jen session na úrovni aal2 (právě zadaný kód) → { token }
//                                    (token vidí jen prohlížeč, v DB je jeho SHA-256, platí 30 dní)
//   { action: "check" } + x-device-token — { trusted: boolean } (přihlášení na aal1 bez výzvy)
//   { action: "forget" } + x-device-token — smaže záznam zařízení
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { handleCors, jsonResponse } from "../_shared/cors.ts";
import { jwtAal, sha256Hex, trustedDevice } from "../_shared/mfa.ts";

const TRUST_DAYS = 30;

serve(async (req) => {
  const cors = handleCors(req);
  if (cors) return cors;
  if (req.method !== "POST") return jsonResponse({ error: "Method not allowed" }, 405);

  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!token) return jsonResponse({ error: "Please sign in first." }, 401);

  try {
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: userData, error: userError } = await supabase.auth.getUser(token);
    const user = userData?.user;
    if (userError || !user) return jsonResponse({ error: "Invalid access token." }, 401);

    const body = await req.json().catch(() => ({}));
    const action = String(body.action ?? "");

    if (action === "check") {
      const trusted = await trustedDevice(supabase, user.id, req);
      if (trusted) {
        const raw = req.headers.get("x-device-token") ?? "";
        await supabase.from("mfa_trusted_devices").update({ last_used_at: new Date().toISOString() })
          .eq("user_id", user.id).eq("token_hash", await sha256Hex(raw));
      }
      return jsonResponse({ trusted });
    }

    if (action === "forget") {
      const raw = req.headers.get("x-device-token") ?? "";
      if (raw) {
        await supabase.from("mfa_trusted_devices").delete().eq("user_id", user.id).eq("token_hash", await sha256Hex(raw));
      }
      return jsonResponse({ ok: true });
    }

    if (action === "trust") {
      if (jwtAal(token) !== "aal2") return jsonResponse({ error: "Enter your 2FA code first." }, 403);
      const deviceId = String(body.deviceId ?? "").trim().slice(0, 100);
      if (!deviceId) return jsonResponse({ error: "Missing device." }, 400);
      const bytes = crypto.getRandomValues(new Uint8Array(32));
      const raw = Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
      const now = new Date();
      const { error } = await supabase.from("mfa_trusted_devices").upsert({
        user_id: user.id,
        device_id: deviceId,
        token_hash: await sha256Hex(raw),
        expires_at: new Date(now.getTime() + TRUST_DAYS * 86400_000).toISOString(),
        last_used_at: now.toISOString(),
      }, { onConflict: "user_id,device_id" });
      if (error) throw error;
      return jsonResponse({ token: raw, days: TRUST_DAYS });
    }

    return jsonResponse({ error: "Unknown action." }, 400);
  } catch (e) {
    console.error("mfa-device error:", e);
    return jsonResponse({ error: "Something went wrong." }, 500);
  }
});
