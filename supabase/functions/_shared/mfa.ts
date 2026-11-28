// _shared/mfa.ts — serverová kontrola dvoufázového ověření (audit S6).
// Dřív o tom, jestli se ptát na kód, rozhodoval jen prohlížeč a tabulku „důvěryhodných
// zařízení" si hráč zapisoval sám — kdo znal heslo, 2FA přeskočil. Teď citlivé funkce
// (žádost o odměnu, změna výplatní metody) u účtu se zapnutým TOTP vyžadují buď session
// na úrovni aal2 (zadaný kód), nebo platný token zařízení, který vydal server (mfa-device)
// až po zadání kódu.

export const MFA_REQUIRED_MSG = "Confirm your sign-in with your 2FA code first: sign out and sign in again.";

export function jwtAal(token: string): string | null {
  try {
    const part = token.split(".")[1] ?? "";
    const json = atob(part.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(part.length / 4) * 4, "="));
    const aal = JSON.parse(json)?.aal;
    return typeof aal === "string" ? aal : null;
  } catch (_) {
    return null;
  }
}

export async function sha256Hex(value: string): Promise<string> {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(d)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

// deno-lint-ignore no-explicit-any
export async function hasVerifiedTotp(supabase: any, user: any): Promise<boolean> {
  if (Array.isArray(user?.factors)) return user.factors.some((f: { status?: string }) => f.status === "verified");
  const { data, error } = await supabase.auth.admin.mfa.listFactors({ userId: user.id });
  if (error) throw error;
  return (data?.factors ?? []).some((f: { status?: string }) => f.status === "verified");
}

// Platný token zařízení (hlavička x-device-token) pro tohohle uživatele?
// deno-lint-ignore no-explicit-any
export async function trustedDevice(supabase: any, userId: string, req: Request): Promise<boolean> {
  const raw = req.headers.get("x-device-token") ?? "";
  if (raw.length < 32 || raw.length > 128) return false;
  const { data } = await supabase
    .from("mfa_trusted_devices")
    .select("id")
    .eq("user_id", userId)
    .eq("token_hash", await sha256Hex(raw))
    .gt("expires_at", new Date().toISOString())
    .maybeSingle();
  return !!data;
}

// true = 2FA splněno (nebo ho účet nemá zapnuté). Při chybě kontroly faktorů zamítne.
// deno-lint-ignore no-explicit-any
export async function mfaSatisfied(supabase: any, user: any, token: string, req: Request): Promise<boolean> {
  if (jwtAal(token) === "aal2") return true;
  try {
    if (!(await hasVerifiedTotp(supabase, user))) return true;
    return await trustedDevice(supabase, user.id, req);
  } catch (e) {
    console.error("mfaSatisfied error:", e);
    return false;
  }
}
