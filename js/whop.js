/* Fundly × Supabase/Whop — thin client layer (loaded after js/config.js).
   supabase-js is fetched from CDN only when the backend is actually set up,
   so the demo mode without a backend stays unchanged. */

const FundlyBackend = (() => {
  let clientPromise = null;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.onload = resolve;
      el.onerror = () => reject(new Error("Failed to load supabase-js."));
      document.head.appendChild(el);
    });
  }

  // Lazily creates a shared supabase client (or null without a backend).
  function getClient() {
    if (!fundlyBackendEnabled()) return Promise.resolve(null);
    if (!clientPromise) {
      clientPromise = (async () => {
        if (!window.supabase) {
          await loadScript("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js");
        }
        return window.supabase.createClient(FUNDLY_SUPABASE_URL, FUNDLY_SUPABASE_ANON_KEY);
      })();
    }
    return clientPromise;
  }

  return { getClient };
})();

// Meta atribuce: fbclid z reklamy se uloží při příchodu (kliknutí z reklamy
// otevírá jinou stránku než ta, kde se platí), _fbp je cookie pixelu. Bez
// fbc/fbp Meta server-side Purchase nespáruje s kliknutím na reklamu, takže
// prodej neuvidí u kampaně (reálně: kampaň měla 7 prodejů a v Ads Manageru 0).
const FBC_KEY = "fundly:fbc";
const PURCHASE_EVENT_KEY = "fundly:purchaseEventId";
const ATTRIBUTION_KEY = "fundly:attribution";
const ATTRIBUTION_TTL_MS = 30 * 86400000;
// Poslední placený dotyk (UTM z reklamy) se pamatuje 30 dní a putuje s platbou
// do Whop metadat, takže u každého prodeje jde dohledat kampaň/reklamu/ad set.
// Reklamní URL parametry: utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}
// &utm_content={{ad.name}}&utm_term={{adset.name}}&lang=pl
(function captureAttribution() {
  try {
    const q = new URLSearchParams(window.location.search);
    const fbclid = q.get("fbclid");
    if (fbclid) localStorage.setItem(FBC_KEY, `fb.1.${Date.now()}.${fbclid}`);

    const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
    const fresh = {};
    keys.forEach((k) => { const v = q.get(k); if (v) fresh[k] = v.slice(0, 100); });
    let existing = null;
    try { existing = JSON.parse(localStorage.getItem(ATTRIBUTION_KEY) || "null"); } catch (e) { /* ignore */ }
    const expired = existing && Date.now() - (existing.at || 0) > ATTRIBUTION_TTL_MS;
    const external = document.referrer && !document.referrer.includes(location.hostname);
    if (Object.keys(fresh).length || fbclid) {
      // nový placený dotyk přepíše starý
      localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify({
        ...fresh, ...(fbclid && !fresh.utm_source ? { utm_source: "facebook" } : {}),
        landing: location.pathname.slice(0, 60), at: Date.now(),
      }));
    } else if (!existing || expired) {
      if (external) {
        localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify({
          utm_source: new URL(document.referrer).hostname.slice(0, 60), utm_medium: "referral",
          landing: location.pathname.slice(0, 60), at: Date.now(),
        }));
      }
    }
  } catch (e) { /* localStorage nedostupné — jen se nezaznamená zdroj */ }
})();
function getAttribution() {
  try { return JSON.parse(localStorage.getItem(ATTRIBUTION_KEY) || "null"); } catch (e) { return null; }
}
// „Pozvi kamaráda": kód z odkazu doporučitele (?ref=KÓD) se pamatuje 30 dní (poslední odkaz
// vyhrává) a posílá se do whop-checkout, který ho ověří a případně dá 10 % slevu
// (supabase/functions/_shared/referral.ts). Klient slevu nikdy nepočítá sám.
const REFERRAL_KEY = "fundly:ref";
(function captureReferral() {
  try {
    const ref = new URLSearchParams(window.location.search).get("ref");
    const code = ref ? ref.trim().toUpperCase() : "";
    if (/^[A-Z0-9]{4,16}$/.test(code)) localStorage.setItem(REFERRAL_KEY, JSON.stringify({ code, at: Date.now() }));
  } catch (e) { /* localStorage nedostupné — sleva z doporučení se jen neuplatní */ }
})();
function getReferralCode() {
  try {
    const r = JSON.parse(localStorage.getItem(REFERRAL_KEY) || "null");
    if (!r || !r.code || Date.now() - (r.at || 0) > ATTRIBUTION_TTL_MS) return null;
    return String(r.code);
  } catch (e) { return null; }
}
function readCookie(name) {
  const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : null;
}
// Jedno ID na nákup: stejné ID pošle prohlížeč (fbq Purchase po návratu z
// platby) i server (CAPI z webhooku), takže je Meta spojí do jednoho nákupu
// místo dvou. Každá nová platební session dostane NOVÉ ID (jinak by druhý
// nákup ze stejného prohlížeče Meta zahodila jako duplikát prvního); drží se
// v localStorage do návratu na dashboard.
function newPurchaseEventId() {
  const id = randomId();
  try { localStorage.setItem(PURCHASE_EVENT_KEY, id); } catch (e) { /* ignore */ }
  return id;
}
function trackingContext() {
  let fbc = readCookie("_fbc");
  try { fbc = fbc || localStorage.getItem(FBC_KEY); } catch (e) { /* ignore */ }
  return {
    fbp: readCookie("_fbp"),
    fbc,
    ua: navigator.userAgent,
    url: window.location.href.split("#")[0],
    eventId: newPurchaseEventId(),
    attribution: getAttribution(),
  };
}

// Neviditelná ochrana formulářů (proof-of-work, audit S8) — žádná CAPTCHA třetí strany.
// Server (pow-challenge) zadá úlohu, prohlížeč cca 0,5–2 s hledá číslo, jehož SHA-256 se
// shoduje se zadáním, a řešení se pošle s formulářem. Botovi to zdraží každý pokus.
// Když úloha nejde načíst nebo vyřešit, vrátí null a server pak formulář odmítne
// (CAPTCHA_FAILED) — hláška vyzve k obnovení stránky.
const FundlyPow = {
  async solve() {
    try {
      if (typeof FUNDLY_SUPABASE_URL === "undefined" || !window.crypto || !crypto.subtle) return null;
      const res = await fetch(`${FUNDLY_SUPABASE_URL}/functions/v1/pow-challenge`, { method: "POST" });
      if (!res.ok) return null;
      const c = await res.json();
      const max = Number(c.maxnumber) || 0;
      const target = String(c.challenge || "");
      if (!c.salt || target.length !== 64 || max <= 0) return null;
      const want = new Uint8Array(target.match(/../g).map((h) => parseInt(h, 16)));
      const enc = new TextEncoder();
      const same = (buf) => {
        const a = new Uint8Array(buf);
        for (let i = 0; i < 32; i++) if (a[i] !== want[i]) return false;
        return true;
      };
      const BATCH = 400; // digest běží mimo hlavní vlákno — po dávkách je to rychlejší
      for (let start = 0; start <= max; start += BATCH) {
        const nums = [];
        for (let n = start; n < Math.min(start + BATCH, max + 1); n++) nums.push(n);
        const hashes = await Promise.all(nums.map((n) => crypto.subtle.digest("SHA-256", enc.encode(c.salt + n))));
        const i = hashes.findIndex(same);
        if (i >= 0) return { salt: c.salt, challenge: target, number: nums[i], signature: c.signature };
      }
    } catch (e) { /* bez řešení */ }
    return null;
  },
};

const FundlyCheckout = {
  // Creates a Whop checkout session via the edge function and returns the whole
  // response ({ checkoutUrl, sessionId, planId, discount, referralStatus }) without
  // redirecting — for embedded checkout. discount = server-verified referral discount or null.
  async createSession(packageKey, email, opts) {
    let res;
    try {
      res = await fetch(`${FUNDLY_SUPABASE_URL}/functions/v1/whop-checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageKey, email, tracking: trackingContext(),
          // časové pásmo → kontrola vyloučených zemí na serveru (audit S12); IP se nikam neposílá
          tz: (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; } })(),
          // měna webu (cs → Kč); cenu si server bere ze své mapy balíčků
          currency: typeof siteCurrency === "function" ? siteCurrency() : "usd",
          ...(opts && opts.reset ? { reset: true } : {}),
          ...(getReferralCode() ? { referralCode: getReferralCode() } : {}),
        }),
      });
    } catch (networkErr) {
      // raw fetch() failure (offline, flaky mobile connection, tab was
      // backgrounded mid-request — Safari's own message for this is the
      // cryptic, untranslated "Load failed"). Never show the browser's raw
      // message to the customer — empty message here falls back to the
      // translated string in checkout.js's showFallback().
      throw new Error("");
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.checkoutUrl) {
      const err = new Error(data.error || "Could not open the payment gateway.");
      err.code = data.code;
      throw err;
    }
    return data;
  },

  // Creates a Whop checkout via the edge function and redirects to the hosted payment page.
  async buy(packageKey, email, opts) {
    const data = await this.createSession(packageKey, email, opts);
    window.location.href = data.checkoutUrl;
  },
};

// "Remember this device" for 2FA (see mfaStepUpNeeded below) — a random id
// persisted per-browser, unrelated to the Supabase session itself, so it
// survives sign-out/sign-in on the same device.
const DEVICE_ID_KEY = "fundly:deviceId";
// crypto.randomUUID() needs a fairly recent browser (Safari 15.4+/March
// 2022) — on anything older it doesn't exist at all, so calling it threw,
// getDeviceId() always fell into the catch below and returned null, and
// the device was NEVER trusted no matter how many times trustThisDevice()
// ran. Real reported symptom: customer's desktop (modern browser) stopped
// asking for the 2FA code, but their phone kept asking every single time.
// This isn't a security-sensitive value (just a per-browser tag, not a
// secret), so a plain Math.random()-based fallback is fine.
function randomId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}
// token důvěryhodného zařízení pro 2FA — vydává ho server (mfa-device), tady se jen uchová
const MFA_TOKEN_KEY = "fundly_mfa_device_token";
function getMfaDeviceToken() {
  try { return localStorage.getItem(MFA_TOKEN_KEY) || ""; } catch (e) { return ""; }
}
function setMfaDeviceToken(tok) {
  try { localStorage.setItem(MFA_TOKEN_KEY, tok); } catch (e) { /* storage blocked — the code is asked for next time */ }
}

function getDeviceId() {
  try {
    let id = localStorage.getItem(DEVICE_ID_KEY);
    if (!id) {
      id = randomId();
      localStorage.setItem(DEVICE_ID_KEY, id);
    }
    return id;
  } catch (e) {
    return null; // localStorage unavailable (private mode etc.) — never trust, always ask for the code
  }
}

const FundlyAuth = {
  // Magic link sign-in via e-mail (back to dashboard).
  async signInWithEmail(email) {
    const client = await FundlyBackend.getClient();
    if (!client) return { error: { message: "Backend is not configured." } };
    const redirectTo = new URL("dashboard", window.location.href).href;
    return client.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo } });
  },

  // Password sign-in (when filled in the modal; otherwise a magic link is used).
  async signInWithPassword(email, password) {
    const client = await FundlyBackend.getClient();
    if (!client) return { error: { message: "Backend is not configured." } };
    return client.auth.signInWithPassword({ email, password });
  },

  // Sign-up with e-mail and password (checkout step 2 — account is created before payment).
  // consent: volitelný záznam souhlasů z checkoutu (Terms 8.2 / Refund 2.2 —
  // waiver 14denní lhůty na odstoupení vyžaduje "aktivní consent checkbox
  // při checkoutu"). Uloží se do auth metadat uživatele jako právní důkaz
  // s časovou značkou, ne jen jako klientská validace bez stopy na serveru.
  async signUpWithPassword(email, password, consent) {
    const client = await FundlyBackend.getClient();
    if (!client) return { error: { message: "Backend is not configured." } };
    const data = consent
      ? { consent_terms_at: consent.termsAt, consent_rules_at: consent.rulesAt, consent_cooling_off_waived_at: consent.coolingOffAt,
          // which package / language they were buying in — the cart-recovery e-mail (email-followups, track R) links straight back to it
          ...(consent.pkg ? { checkout_package: consent.pkg } : {}), ...(consent.lang ? { checkout_lang: consent.lang } : {}) }
      : undefined;
    return client.auth.signUp({ email, password, options: data ? { data } : undefined });
  },

  // Přeloží typické chybové hlášky Supabase Auth (anglicky) do jazyka stránky; neznámé vrátí beze změny.
  errorText(err) {
    const tr = (k) => (typeof window.t === "function" ? window.t(k) : k);
    const msg = String((err && err.message) || "");
    const code = String((err && err.code) || "");
    if (/invalid_credentials/.test(code) || /invalid login credentials/i.test(msg)) return tr("forms.badLogin");
    if (/rate_limit/.test(code) || /rate limit|too many|security purposes|after \d+ seconds/i.test(msg)) return tr("forms.errRate");
    if (/same_password/.test(code) || /different from the old password/i.test(msg)) return tr("forms.errSamePassword");
    if (/weak_password/.test(code) || /at least \d+ char/i.test(msg)) return tr("forms.errWeakPassword");
    if (/failed to fetch|load failed|networkerror|network request failed|fetch failed|timed? ?out/i.test(msg) || (err && err.name === "AuthRetryableFetchError")) return tr("forms.errNetwork");
    return msg;
  },

  // Zapomenuté heslo: pošle e-mail s odkazem na dashboard, kde si po
  // příchodu z odkazu (Supabase založí dočasnou "recovery" session) může
  // hráč rovnou nastavit nové heslo přes panel "Account settings" —
  // žádná zvláštní stránka pro to není potřeba.
  //
  // Volá vlastní edge funkci (request-password-reset), ne
  // client.auth.resetPasswordForEmail() přímo — ten posílá přes Supabase
  // vlastní mailer, který nemá nastavené vlastní SMTP a e-maily tak
  // nespolehlivě/vůbec nechodily. Naše funkce posílá stejným Resend
  // kanálem jako potvrzení nákupu, který už prokazatelně funguje.
  async resetPassword(email) {
    if (typeof fundlyBackendEnabled !== "function" || !fundlyBackendEnabled()) {
      return { error: { message: "Backend is not configured." } };
    }
    try {
      const res = await fetch(`${FUNDLY_SUPABASE_URL}/functions/v1/request-password-reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, lang: document.documentElement.lang || "en", pow: await FundlyPow.solve() }),
      });
      if (!res.ok) return { error: { message: "Could not send the reset e-mail." } };
      return { error: null };
    } catch (e) {
      return { error: { message: "Could not send the reset e-mail." } };
    }
  },

  // Po přihlášení heslem session vždy začíná na AAL1, i když má účet
  // zapnuté TOTP — Supabase to samo od sebe nevyžaduje, musí se to
  // zkontrolovat a domluvit ručně. Bez tohohle kroku zůstane session
  // navěky na AAL1 a všechny AAL2-vyžadující akce (změna hesla, vypnutí
  // MFA) tiše/natvrdo selžou, i když se uživatel nikdy nedozví proč.
  //
  // "Remember this device" (zákaznický feedback: kód se ptá při KAŽDÉM
  // přihlášení, i ze stejného zařízení) — Supabase samo o sobě žádnou
  // paměť zařízení nemá, takže než se vůbec zeptáme na kód, zkontrolujeme
  // mfa_trusted_devices: pokud tohle device_id má pro tohohle usera ještě
  // platný (nevypršelý) záznam, MFA výzvu úplně přeskočíme.
  async mfaStepUpNeeded() {
    const client = await FundlyBackend.getClient();
    if (!client) return null;
    const { data, error } = await client.auth.mfa.getAuthenticatorAssuranceLevel();
    if (error || !data) return null;
    if (data.nextLevel !== "aal2" || data.currentLevel === data.nextLevel) return null;

    // důvěryhodné zařízení ověřuje server (token vydaný po zadání kódu, audit S6)
    if (getMfaDeviceToken()) {
      try {
        const { data: sess } = await client.auth.getSession();
        const res = await fetch(`${FUNDLY_SUPABASE_URL}/functions/v1/mfa-device`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${sess?.session?.access_token || ""}`, ...this.deviceHeaders() },
          body: JSON.stringify({ action: "check" }),
        });
        const out = await res.json().catch(() => ({}));
        if (res.ok && out.trusted) return null; // trusted device — skip the code prompt
      } catch (e) { /* lookup failed → fall through, ask for the code as usual */ }
    }

    const { data: factors } = await client.auth.mfa.listFactors();
    const factor = (factors?.totp || []).find((f) => f.status === "verified");
    if (!factor) return null;
    const challenge = await client.auth.mfa.challenge({ factorId: factor.id });
    if (challenge.error) return null;
    return { factorId: factor.id, challengeId: challenge.data.id };
  },

  async mfaVerify(factorId, challengeId, code) {
    const client = await FundlyBackend.getClient();
    if (!client) return { error: { message: "Backend is not configured." } };
    return client.auth.mfa.verify({ factorId, challengeId, code });
  },

  // Volá se po úspěšném mfaVerify() — zapamatuje tohle zařízení na 30 dní,
  // ať se příště mfaStepUpNeeded() rovnou vrátí bez výzvy na kód.
  async trustThisDevice() {
    const client = await FundlyBackend.getClient();
    if (!client) return;
    const deviceId = getDeviceId();
    if (!deviceId) return;
    try {
      const { data: sess } = await client.auth.getSession();
      const res = await fetch(`${FUNDLY_SUPABASE_URL}/functions/v1/mfa-device`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${sess?.session?.access_token || ""}` },
        body: JSON.stringify({ action: "trust", deviceId }),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.token) setMfaDeviceToken(out.token);
    } catch (e) { /* best-effort — a failed save just means the code is asked for again next time */ }
  },

  // hlavička s tokenem důvěryhodného zařízení pro citlivé funkce (request-payout, profile-update)
  deviceHeaders() {
    const tok = getMfaDeviceToken();
    return tok ? { "x-device-token": tok } : {};
  },

  async getUser() {
    const client = await FundlyBackend.getClient();
    if (!client) return null;
    const { data } = await client.auth.getUser();
    return data?.user ?? null;
  },

  async signOut() {
    const client = await FundlyBackend.getClient();
    if (!client) return;
    await client.auth.signOut();
  },
};

// ---------- password field show/hide toggle (global, works on any page) ----------
// Wrap a password <input> in <div class="pw-field">...<button data-pw-toggle>.
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-pw-toggle]");
  if (!btn) return;
  const input = btn.closest(".pw-field")?.querySelector("input");
  if (!input) return;
  const showing = input.type === "text";
  input.type = showing ? "password" : "text";
  btn.setAttribute("aria-pressed", String(!showing));
  btn.setAttribute("aria-label", (typeof window.t === "function" ? window.t(showing ? "forms.showPassword" : "forms.hidePassword") : (showing ? "Show password" : "Hide password")));
});

// ---------- jazyk hráče k účtu (user_metadata.lang) ----------
// E-maily (potvrzení, fáze, uzavření účtu, pozvánky…) posílá server v jazyce uloženém u účtu.
// Tady se po přihlášení / změně jazyka uloží aktuální jazyk webu. Jen pro přihlášené
// (session v localStorage) — návštěvníkům se kvůli tomu nenačítá supabase-js.
(function () {
  const hasSession = () => {
    try { return Object.keys(localStorage).some((k) => /^sb-.*-auth-token$/.test(k)); } catch (e) { return false; }
  };
  const currentLang = () =>
    (typeof FUNDLY_I18N !== "undefined" && FUNDLY_I18N.getLang && FUNDLY_I18N.getLang()) || document.documentElement.lang || "en";
  let busy = false;
  async function syncUserLang() {
    if (busy || !hasSession() || typeof fundlyBackendEnabled !== "function" || !fundlyBackendEnabled()) return;
    busy = true;
    try {
      const client = await FundlyBackend.getClient();
      if (!client) return;
      const { data } = await client.auth.getSession();
      const user = data && data.session && data.session.user;
      if (!user) return;
      const lang = String(currentLang()).slice(0, 2).toLowerCase();
      if ((user.user_metadata || {}).lang === lang) return;
      await client.auth.updateUser({ data: { lang } });
    } catch (e) {
      /* nevadí — e-mail pak půjde podle jazyka z registrace / domény e-mailu */
    } finally {
      busy = false;
    }
  }
  window.addEventListener("load", () => setTimeout(syncUserLang, 2000));
  document.addEventListener("fundly:lang-changed", () => setTimeout(syncUserLang, 800));
})();
