// Ověření admin přístupu: buď sdílené tajemství (x-admin-key), nebo
// uživatelský JWT člena tabulky admin_users.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { jwtAal, hasVerifiedTotp } from "./mfa.ts";

async function sha256(value: string): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return new Uint8Array(digest);
}

// Porovnání přes SHA-256 hashe, aby délka tajemství neprozrázala obsah
// a porovnání běželo konstantní dobu.
async function secretMatches(expected: string, provided: string): Promise<boolean> {
  if (!expected || !provided) return false;
  const [a, b] = await Promise.all([sha256(expected), sha256(provided)]);
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    diff |= (a[i] ?? 0) ^ (b[i] ?? 0);
  }
  return diff === 0;
}

export async function isValidAdminKey(req: Request): Promise<boolean> {
  return await secretMatches(Deno.env.get("ADMIN_API_KEY") ?? "", req.headers.get("x-admin-key") ?? "");
}

// Plánované úlohy (pg_cron) se ohlašují vlastním CRON_SECRET (hlavička x-cron-secret), ne
// sdíleným admin klíčem — ten v SQL cron úlohách otevíral i výplaty (audit N4).
export async function isCronRequest(req: Request): Promise<boolean> {
  return await secretMatches(Deno.env.get("CRON_SECRET") ?? "", req.headers.get("x-cron-secret") ?? "");
}

// Pro funkce spouštěné cronem: cron secret, nebo admin klíč (ruční spuštění).
export async function isCronOrAdminKey(req: Request): Promise<boolean> {
  return (await isCronRequest(req)) || (await isValidAdminKey(req));
}

// Je uživatel (podle JWT) v tabulce admin_users?
async function isAdminUser(token: string): Promise<boolean> {
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );
  const { data: userData, error } = await supabase.auth.getUser(token);
  const user = userData?.user;
  if (error || !user) return false;
  const { data: row } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!row) return false;
  // admin se zapnutým 2FA: jen session ověřená kódem (aal2) — samotné heslo nestačí
  if (jwtAal(token) !== "aal2" && (await hasVerifiedTotp(supabase, user))) {
    console.error("isAdminUser: admin s 2FA bez ověřeného kódu (aal1)", user.id);
    return false;
  }
  return true;
}

// Jen přihlášený admin (JWT člena admin_users) — pro peníze a schvalování (výplaty, fáze).
// Sdílený admin klíč tady neplatí: kdo ho získá (je i v konfiguraci), nesmí posílat peníze (audit N4).
export async function isAdminUserRequest(req: Request): Promise<boolean> {
  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!token) return false;
  try {
    return await isAdminUser(token);
  } catch (e) {
    console.error("isAdminUserRequest error:", e);
    return false;
  }
}

// Hlavní helper pro admin edge funkce: projde admin klíč NEBO JWT admina.
export async function isAdminRequest(req: Request): Promise<boolean> {
  if (await isValidAdminKey(req)) return true;
  const token = req.headers.get("Authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!token) return false;
  try {
    return await isAdminUser(token);
  } catch (e) {
    console.error("isAdminRequest error:", e);
    return false;
  }
}
