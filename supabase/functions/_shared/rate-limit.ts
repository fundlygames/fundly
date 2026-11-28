// _shared/rate-limit.ts — limit volání veřejných funkcí podle IP (audit S8).
// Klíč = název + SHA-256 hash IP (adresa se neukládá). Při chybě DB propustí —
// limit nesmí zablokovat legitimního zákazníka.
import { jsonResponse } from "./cors.ts";

export function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || req.headers.get("cf-connecting-ip")
    || "";
}

async function hashIp(ip: string): Promise<string> {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("fundly-rl:" + ip));
  return Array.from(new Uint8Array(d).slice(0, 16)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

// true = v limitu; false = překročeno
// deno-lint-ignore no-explicit-any
export async function ipAllowed(supabase: any, req: Request, name: string, max: number, windowSeconds: number): Promise<boolean> {
  const ip = clientIp(req);
  if (!ip) return true;
  try {
    const { data, error } = await supabase.rpc("rate_limit_hit", {
      p_key: `${name}:${await hashIp(ip)}`,
      p_max: max,
      p_window_seconds: windowSeconds,
    });
    if (error) throw error;
    return data !== false;
  } catch (e) {
    console.error("rate-limit error:", name, e);
    return true;
  }
}

export function rateLimitedResponse(): Response {
  return jsonResponse({ error: "Too many attempts from this network. Please try again later.", code: "RATE_LIMITED" }, 429);
}
