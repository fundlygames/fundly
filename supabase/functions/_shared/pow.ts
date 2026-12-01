// _shared/pow.ts — vlastní neviditelná „CAPTCHA“ na principu proof-of-work (audit S8).
// Prohlížeč si vyžádá úlohu (edge funkce pow-challenge), cca 0,5–2 s hledá číslo, jehož
// SHA-256 se shoduje se zadáním, a řešení pošle s formulářem. Skript, který chce založit
// tisíce účtů nebo rozeslat tisíce e-mailů, tak musí za každý pokus zaplatit výpočetním
// časem. Žádná třetí strana (Cloudflare/Google), žádná cookie, nikam se neposílá IP.
// Úloha je podepsaná HMAC (klíč odvozený od service-role klíče), platí 10 minut a jde
// použít jen jednou (rate_limit_hit s klíčem pow:<challenge>).
import { jsonResponse } from "./cors.ts";

const MAX_NUMBER = 150_000;         // průměrně ~75 000 hashů (počítač ~0,3 s, telefon ~1–2 s)
const TTL_MS = 10 * 60 * 1000;

const enc = new TextEncoder();
const hex = (buf: ArrayBuffer) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
const sha256 = async (s: string) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));

let keyPromise: Promise<CryptoKey> | null = null;
function hmacKey(): Promise<CryptoKey> {
  if (!keyPromise) {
    keyPromise = (async () => {
      const base = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
      if (!base) throw new Error("SUPABASE_SERVICE_ROLE_KEY missing");
      // samostatný klíč jen pro podpis úloh (service-role klíč se přímo nepoužívá)
      const seed = await crypto.subtle.importKey("raw", enc.encode(base), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
      const derived = await crypto.subtle.sign("HMAC", seed, enc.encode("fundly-pow-v1"));
      return crypto.subtle.importKey("raw", derived, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    })();
  }
  return keyPromise;
}
async function sign(data: string): Promise<string> {
  return hex(await crypto.subtle.sign("HMAC", await hmacKey(), enc.encode(data)));
}
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export async function issueChallenge() {
  const saltBytes = crypto.getRandomValues(new Uint8Array(12));
  const expires = Date.now() + TTL_MS;
  const salt = `${hex(saltBytes.buffer)}.${expires}`;
  const secret = crypto.getRandomValues(new Uint32Array(1))[0] % MAX_NUMBER;
  const challenge = await sha256(salt + secret);
  const signature = await sign(challenge);
  return { algorithm: "SHA-256", salt, challenge, maxnumber: MAX_NUMBER, signature };
}

type Solution = { salt?: unknown; challenge?: unknown; number?: unknown; signature?: unknown };

/** true = platné a dosud nepoužité řešení */
// deno-lint-ignore no-explicit-any
export async function verifyPow(supabase: any, pow: unknown): Promise<boolean> {
  try {
    const p = (pow ?? {}) as Solution;
    const salt = String(p.salt ?? ""), challenge = String(p.challenge ?? ""), signature = String(p.signature ?? "");
    const number = Number(p.number);
    if (!/^[0-9a-f]{24}\.\d{13}$/.test(salt) || !/^[0-9a-f]{64}$/.test(challenge) || !/^[0-9a-f]{64}$/.test(signature)) return false;
    if (!Number.isInteger(number) || number < 0 || number > MAX_NUMBER) return false;
    const expires = Number(salt.split(".")[1]);
    if (!(expires > Date.now()) || expires > Date.now() + TTL_MS + 60_000) return false;
    if (!safeEqual(await sign(challenge), signature)) return false;
    if (await sha256(salt + number) !== challenge) return false;
    // jednorázové použití
    const { data, error } = await supabase.rpc("rate_limit_hit", { p_key: `pow:${challenge}`, p_max: 1, p_window_seconds: 1200 });
    if (error) { console.error("pow replay check:", error); return true; }
    return data !== false;
  } catch (e) {
    console.error("pow verify error:", e);
    return false;
  }
}

export function powFailedResponse(): Response {
  return jsonResponse({ error: "Security check failed. Please reload the page and try again.", code: "CAPTCHA_FAILED" }, 400);
}
