// pow-challenge — vydá úlohu pro neviditelnou ochranu formulářů (viz _shared/pow.ts, audit S8).
// GET/POST bez přihlášení → { algorithm, salt, challenge, maxnumber, signature }
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { handleCors, jsonResponse } from "../_shared/cors.ts";
import { ipAllowed, rateLimitedResponse } from "../_shared/rate-limit.ts";
import { issueChallenge } from "../_shared/pow.ts";

serve(async (req) => {
  const cors = handleCors(req);
  if (cors) return cors;
  try {
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    if (!(await ipAllowed(supabase, req, "pow-challenge", 120, 3600))) return rateLimitedResponse();
    return jsonResponse(await issueChallenge());
  } catch (e) {
    console.error("pow-challenge:", e);
    return jsonResponse({ error: "Unavailable" }, 500);
  }
});
