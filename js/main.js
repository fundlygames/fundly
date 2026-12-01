/* Fundly — interactions */

// package data: see js/packages.js (shared with dashboard)

const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");
const usdSigned = (n) => (n > 0 ? "+" : n < 0 ? "-" : "") + "$" + Math.abs(Math.round(n)).toLocaleString("en-US");

// ---------- picker ----------
const seg = document.getElementById("pkgSeg");
const phaseCards = document.getElementById("phaseCards");
const priceCard = document.getElementById("priceCard");
let activeKey = "advanced";

function renderSeg() {
  seg.innerHTML = PACKAGES.map(
    (p) => `<button role="radio" aria-checked="${p.key === activeKey}"
      class="${p.key === activeKey ? "active" : ""}" data-key="${p.key}">
      ${p.cap >= 1000 ? `$${p.cap / 1000}K` : `$${p.cap}`}</button>`
  ).join("");
}

function renderPlan(animate) {
  const p = PACKAGES.find((x) => x.key === activeKey);
  const m = packageMeta(p);
  const target1 = m.target1;
  const target2 = m.target2;
  const dd = m.drawdown;
  const daily = m.dailyLoss;
  const stake = m.maxStake;

  const t = window.t || ((k) => k);
  phaseCards.innerHTML = `
    <article class="phase ${animate ? "pkg-anim" : ""}">
      <div class="ph-art" style="background-image:url(assets/card2-vyzva.jpg)" aria-hidden="true"></div>
      <div class="ph-body">
        <span class="ph-tag">${t("packages.phase1Tag")}</span>
        <div class="ph-name">${t("packages.phase1Name")}</div>
        <div class="ph-rows">
          <div class="ph-row"><span class="k">${t("packages.profitTarget")}</span><span class="v green">${usdSigned(target1)}</span></div>
          <div class="ph-row"><span class="k">${t("packages.maxLossStatic")}</span><span class="v red">${usdSigned(-dd)}</span></div>
          <div class="ph-row"><span class="k">${t("packages.maxDailyLoss")}</span><span class="v red">${usdSigned(-daily)}</span></div>
          <div class="ph-row"><span class="k">${t("packages.timeLimit")}</span><span class="v">${t("packages.days30")}</span></div>
          <div class="ph-row"><span class="k">${t("packages.qualifyingEntries")}</span><span class="v">5 × ≥ +0.5 %</span></div>
        </div>
      </div>
    </article>
    <article class="phase ${animate ? "pkg-anim" : ""}" style="animation-delay:.05s">
      <div class="ph-art" style="background-image:url(assets/card2-verifikace.jpg)" aria-hidden="true"></div>
      <div class="ph-body">
        <span class="ph-tag">${t("packages.phase2Tag")}</span>
        <div class="ph-name">${t("packages.phase2Name")}</div>
        <div class="ph-rows">
          <div class="ph-row"><span class="k">${t("packages.profitTarget")}</span><span class="v green">${usdSigned(target2)}</span></div>
          <div class="ph-row"><span class="k">${t("packages.maxLossStatic")}</span><span class="v red">${usdSigned(-dd)}</span></div>
          <div class="ph-row"><span class="k">${t("packages.maxDailyLoss")}</span><span class="v red">${usdSigned(-daily)}</span></div>
          <div class="ph-row"><span class="k">${t("packages.timeLimit")}</span><span class="v">${t("packages.days30")}</span></div>
          <div class="ph-row"><span class="k">${t("packages.qualifyingEntries")}</span><span class="v">5 × ≥ +0.5 %</span></div>
        </div>
      </div>
    </article>
    <article class="phase funded ${animate ? "pkg-anim" : ""}" style="animation-delay:.1s">
      <div class="ph-art" style="background-image:url(assets/card2-tiper.jpg)" aria-hidden="true"></div>
      <div class="ph-body">
        <span class="ph-tag">${t("packages.phase3Tag")}</span>
        <div class="ph-name">${t("packages.phase3Name")}</div>
        <div class="ph-rows">
          <div class="ph-row"><span class="k">${t("packages.yourShare")}</span><span class="v green">80 %</span></div>
          <div class="ph-row"><span class="k">${t("packages.maxLossTrailing")}</span><span class="v red">${usdSigned(-dd)}</span></div>
          <div class="ph-row"><span class="k">${t("packages.maxDailyLoss")}</span><span class="v red">${usdSigned(-daily)}</span></div>
          <div class="ph-row"><span class="k">${t("packages.timeLimit")}</span><span class="v">${t("packages.unlimited")}</span></div>
          <div class="ph-row"><span class="k">${t("packages.permissibleOdds")}</span><span class="v">${t("packages.oddsRange")}</span></div>
        </div>
      </div>
    </article>`;

  const check = `<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  priceCard.innerHTML = `
    <div class="${animate ? "pkg-anim" : ""}">
      <span class="pc-badge">${p.name} ${t("packages.pkgSuffix")}</span>
      <div class="cap">${usd(p.cap)}<small>${t("packages.simCapital")}</small></div>
    </div>
    <ul class="price-feats ${animate ? "pkg-anim" : ""}" style="animation-delay:.05s">
      <li>${check}${t("packages.f1")}</li>
      <li>${check}${t("packages.f2")}</li>
      <li>${check}${t("packages.f3")} ${usd(stake)}</li>
      <li>${check}${t("packages.f4")}</li>
      <li>${check}${t("packages.f5")}</li>
    </ul>
    <div class="price-row ${animate ? "pkg-anim" : ""}" style="animation-delay:.08s">
      ${promoActive() ? `<span class="price-was">${fmtPrice(pkgPrice(p))}</span>` : ""}
      <span class="amount">${fmtPrice(promoActive() ? promoPrice(pkgPrice(p)) : pkgPrice(p))}</span>
      <span class="per">${t("packages.oneTime")}</span>
    </div>
    ${promoActive() ? `<div class="price-promo-tag">${t("packages.promoTag").replace("{pct}", PROMO.percent).replace("{code}", PROMO.code)}</div>` : ""}
    <button type="button" class="btn btn-primary" style="width:100%" data-auth="register">${t("packages.buy")}</button>
    <p class="price-note">${t("packages.note")}</p>`;
}

if (seg) {
  renderSeg();
  renderPlan(false);
  seg.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-key]");
    if (!btn || btn.dataset.key === activeKey) return;
    activeKey = btn.dataset.key;
    renderSeg();
    renderPlan(true);
  });
  // packages picker is JS-rendered, so language switches need an explicit
  // re-render — data-i18n attributes only cover static HTML.
  document.addEventListener("fundly:lang-changed", () => renderPlan(false));
}

// ---------- sports chips (marquee) ----------
const SPORTS = [
  ["Football", "FTB", "#2ecc71", "fotbal"],
  ["Hockey", "HOK", "#4a9dff", "hokej"],
  ["Tennis", "TEN", "#d97757", "tenis"],
  ["Basketball", "BSK", "#ff9900", "basketbal"],
  ["MMA", "MMA", "#ff4d4d", "mma"],
  ["Wrestling", "WRS", "#ffb84d", "wrestling"],
  ["Formula 1", "F1", "#e82127", "f1"],
  ["Baseball", "MLB", "#0668e1", "baseball"],
  ["Esports", "ESP", "#9945ff", "esporty"],
  ["Golf", "GLF", "#14f195", "golf"],
  ["Darts", "DRT", "#a89fce", "sipky"],
  ["Table tennis", "TT", "#0092cf", "stolni-tenis"],
  ["Volleyball", "VOL", "#ffcc00", "volejbal"],
];

document.querySelectorAll(".marquee-track[data-row]").forEach((track, i) => {
  const items = [...SPORTS.slice(i * 4), ...SPORTS.slice(0, i * 4)];
  const chip = ([name, abbr, color, icon]) => `
    <span class="chip">
      <span class="ic" style="--c:${color}">
        <img src="assets/sports/${icon}.png" alt="" width="30" height="30" />
      </span>
      <span class="nm"><b>${name}</b><span>${abbr}</span></span>
    </span>`;
  const half = items.map(chip).join("");
  track.innerHTML = half + half; /* duplicated for a smooth loop */
});

// ---------- FAQ ----------
document.querySelectorAll(".faq-item").forEach((item) => {
  const btn = item.querySelector(".faq-q");
  btn.addEventListener("click", () => {
    const open = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
});

// ---------- scroll reveal ----------
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- auth modal ----------
const authModal = document.getElementById("authModal");
const authTitle = document.getElementById("authTitle");
const authSub = document.getElementById("authSub");
const authSubmit = document.getElementById("authSubmit");
const authSwitchText = document.getElementById("authSwitchText");
const authSwitchBtn = document.getElementById("authSwitch");
const authNote = document.getElementById("authNote");
const authForm = document.getElementById("authForm");
const authPass = document.getElementById("authPass");
let authMode = "login";
let lastFocus = null;

// Texts come from the i18n dictionary (js/i18n.js, group "forms") so the modal follows the page language.
const tr = (key) => (typeof window.t === "function" ? window.t(key) : key);
function authTexts(mode) {
  return mode === "login"
    ? { title: tr("forms.loginTitle"), sub: tr("forms.loginSub"), submit: tr("forms.loginSubmit"), switchText: tr("forms.noAccount"), switchBtn: tr("forms.signUp"), passAutocomplete: "current-password" }
    : { title: tr("forms.regTitle"), sub: tr("forms.regSub"), submit: tr("forms.regSubmit"), switchText: tr("forms.haveAccount"), switchBtn: tr("forms.logIn"), passAutocomplete: "new-password" };
}

function applyAuthTexts(mode) {
  const x = authTexts(mode);
  authTitle.textContent = x.title;
  authSub.textContent = x.sub;
  authSubmit.textContent = x.submit;
  authSwitchText.textContent = x.switchText;
  authSwitchBtn.textContent = x.switchBtn;
  authPass.setAttribute("autocomplete", x.passAutocomplete);
}

// the page language can change (or finish geo-detecting) while the modal is open
document.addEventListener("fundly:lang-changed", () => {
  if (!authModal.hidden && authForm && !authForm.hidden) applyAuthTexts(authMode);
});

function setAuthMode(mode) {
  authMode = mode;
  applyAuthTexts(mode);
  authNote.hidden = true;
  const forgotRow = document.getElementById("authForgotRow");
  if (forgotRow) forgotRow.hidden = mode !== "login";
  const magic = document.getElementById("authMagic");
  if (magic) magic.hidden = mode !== "login";
}

// Přihlášení odkazem z e-mailu — bez hesla (heslo stačí nevyplnit). Na telefonu nejrychlejší cesta.
document.getElementById("authMagic")?.addEventListener("click", () => {
  const emailEl = document.getElementById("authEmail");
  if (!emailEl.checkValidity() || !emailEl.value.trim()) { emailEl.reportValidity(); emailEl.focus(); return; }
  if (typeof FundlyAuth === "undefined") return;
  const btn = document.getElementById("authMagic");
  btn.disabled = true;
  FundlyAuth.signInWithEmail(emailEl.value.trim()).then(({ error }) => {
    btn.disabled = false;
    authNote.textContent = error ? FundlyAuth.errorText(error) : tr("forms.magicSent");
    authNote.className = error ? "auth-note error" : "auth-note";
    authNote.hidden = false;
  }).catch(() => { btn.disabled = false; authNote.textContent = tr("forms.loginFailed"); authNote.className = "auth-note error"; authNote.hidden = false; });
});

// Už přihlášený (uložená relace Supabase) → "Přihlásit se" vede rovnou do dashboardu, bez formuláře
function hasStoredSession() {
  try { return Object.keys(localStorage).some((k) => /^sb-.+-auth-token$/.test(k) && localStorage.getItem(k)); } catch (e) { return false; }
}

function openAuth(mode) {
  lastFocus = document.activeElement;
  setAuthMode(mode);
  authForm.reset();
  authForm.hidden = false;
  document.querySelector(".auth-switch").hidden = false;
  const mfaForm = document.getElementById("authMfaForm");
  if (mfaForm) mfaForm.hidden = true;
  pendingMfa = null;
  authSubmit.disabled = false;
  authModal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("authEmail").focus();
}

function closeAuth() {
  authModal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

document.addEventListener("click", (e) => {
  const quickstart = e.target.closest("[data-quickstart]");
  if (quickstart) {
    e.preventDefault();
    // With the backend the purchase goes through the checkout wizard, otherwise the original demo.
    if (typeof fundlyBackendEnabled === "function" && fundlyBackendEnabled()) {
      window.location.href = "checkout?package=" + encodeURIComponent(quickstart.dataset.quickstart);
      return;
    }
    Portfolio.init(quickstart.dataset.quickstart);
    window.location.href = "dashboard";
    return;
  }
  const trigger = e.target.closest("[data-auth]");
  if (trigger) {
    if (trigger.dataset.auth === "login" && typeof fundlyBackendEnabled === "function" && fundlyBackendEnabled() && hasStoredSession()) {
      window.location.href = "dashboard";
      return;
    }
    // Sign-up = purchase: with the backend we redirect into the checkout wizard.
    if (trigger.dataset.auth === "register" && typeof fundlyBackendEnabled === "function" && fundlyBackendEnabled()) {
      window.location.href = "checkout?package=" + encodeURIComponent(activeKey);
      return;
    }
    openAuth(trigger.dataset.auth);
    return;
  }
  if (!authModal.hidden && e.target === authModal) closeAuth();
});
document.getElementById("authClose").addEventListener("click", closeAuth);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !authModal.hidden) closeAuth();
});
authSwitchBtn.addEventListener("click", () => setAuthMode(authMode === "login" ? "register" : "login"));

document.getElementById("authForgot")?.addEventListener("click", async () => {
  const email = document.getElementById("authEmail").value.trim();
  if (!email) {
    authNote.textContent = tr("forms.forgotNeedEmail");
    authNote.className = "auth-note error";
    authNote.hidden = false;
    document.getElementById("authEmail").focus();
    return;
  }
  if (typeof fundlyBackendEnabled !== "function" || !fundlyBackendEnabled()) {
    authNote.textContent = tr("forms.forgotDemo");
    authNote.className = "auth-note error";
    authNote.hidden = false;
    return;
  }
  const btn = document.getElementById("authForgot");
  btn.disabled = true;
  const { error } = await FundlyAuth.resetPassword(email);
  btn.disabled = false;
  authNote.textContent = error
    ? tr("forms.forgotError")
    : tr("forms.forgotSent");
  authNote.className = error ? "auth-note error" : "auth-note";
  authNote.hidden = false;
});

// ---------- 2FA step-up (see FundlyAuth.mfaStepUpNeeded) ----------
const authMfaForm = document.getElementById("authMfaForm");
const authMfaNote = document.getElementById("authMfaNote");
let pendingMfa = null;

function showMfaStep(stepUp) {
  pendingMfa = stepUp;
  authForm.hidden = true;
  document.querySelector(".auth-switch").hidden = true;
  authTitle.textContent = tr("forms.mfaTitle");
  authSub.textContent = tr("forms.mfaSub");
  authMfaForm.hidden = false;
  authMfaNote.hidden = true;
  document.getElementById("authMfaCode").value = "";
  document.getElementById("authMfaCode").focus();
}

authMfaForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!pendingMfa) return;
  const btn = document.getElementById("authMfaSubmit");
  btn.disabled = true;
  btn.textContent = tr("forms.mfaVerifying");
  const code = document.getElementById("authMfaCode").value.trim();
  const { error } = await FundlyAuth.mfaVerify(pendingMfa.factorId, pendingMfa.challengeId, code);
  btn.disabled = false;
  btn.textContent = tr("forms.mfaVerify");
  if (error) {
    authMfaNote.textContent = tr("forms.mfaBad");
    authMfaNote.className = "auth-note error";
    authMfaNote.hidden = false;
    return;
  }
  // Successful code entry proves this browser — remember it for 30 days so
  // the next login on the same device skips the code prompt.
  FundlyAuth.trustThisDevice().catch(() => {});
  window.location.href = "dashboard";
});

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!authForm.reportValidity()) return;
  authSubmit.disabled = true;
  authSubmit.textContent = authMode === "login" ? tr("forms.loggingIn") : tr("forms.creating");

  // With a configured backend (js/config.js): sign-up = real payment
  // via Whop checkout, login = magic link to the e-mail. Without a backend
  // the original local simulation below continues.
  if (typeof fundlyBackendEnabled === "function" && fundlyBackendEnabled()) {
    const email = document.getElementById("authEmail").value.trim();
    const fail = (msg) => {
      authNote.textContent = msg;
      authNote.className = "auth-note error";
      authNote.hidden = false;
      authSubmit.disabled = false;
      authSubmit.textContent = authTexts(authMode).submit;
    };
    if (authMode === "register") {
      // Our own checkout page instead of Whop's hosted one: the embedded form
      // applies the NEWFUNDLY discount and pre-fills nothing extra, while the
      // hosted page charged list price (its ?d= link parameter doesn't work).
      window.location.href = "checkout?package=" + encodeURIComponent(activeKey);
    } else {
      const password = document.getElementById("authPass").value;
      // password filled → direct sign-in; empty → magic link to the e-mail
      if (password) {
        FundlyAuth.signInWithPassword(email, password).then(async ({ error }) => {
          if (error) { fail(FundlyAuth.errorText(error) || tr("forms.badLogin")); return; }
          const stepUp = await FundlyAuth.mfaStepUpNeeded().catch(() => null);
          if (stepUp) { showMfaStep(stepUp); return; }
          window.location.href = "dashboard";
        }).catch(() => fail(tr("forms.loginFailed")));
      } else {
        FundlyAuth.signInWithEmail(email).then(({ error }) => {
          if (error) { fail(FundlyAuth.errorText(error)); return; }
          authNote.textContent = tr("forms.loginLinkSent");
          authNote.className = "auth-note";
          authNote.hidden = false;
          authSubmit.disabled = false;
          authSubmit.textContent = authTexts(authMode).submit;
        });
      }
    }
    return;
  }

  setTimeout(() => {
    if (authMode === "register") {
      Portfolio.init(activeKey);
    } else {
      Portfolio.ensure(activeKey);
    }
    window.location.href = "dashboard";
  }, 700);
});

// ---------- contact form ----------
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("contactSubmit");
    const note = document.getElementById("contactNote");
    btn.disabled = true;
    note.hidden = true;
    try {
      if (typeof fundlyBackendEnabled !== "function" || !fundlyBackendEnabled()) {
        throw new Error(tr("forms.contactUnavailable"));
      }
      const res = await fetch(`${FUNDLY_SUPABASE_URL}/functions/v1/support-submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: document.getElementById("contactEmail").value.trim(),
          subject: document.getElementById("contactSubject").value.trim(),
          message: document.getElementById("contactMessage").value.trim(),
          pow: await FundlyPow.solve(),
          source: "contact_form",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(tr("forms.contactFailed"));
      contactForm.reset();
      note.textContent = tr("forms.contactSent");
      note.className = "auth-note mt";
      note.hidden = false;
    } catch (err) {
      note.textContent = (typeof fundlyErrorText === "function" ? fundlyErrorText(err, tr("forms.contactFailed")) : (err.message || tr("forms.contactFailed")));
      note.className = "auth-note mt error";
      note.hidden = false;
    } finally {
      btn.disabled = false;
    }
  });
}

// ---------- mobile menu ----------
const navBurger = document.getElementById("navBurger");
const mobileMenu = document.getElementById("mobileMenu");
if (navBurger && mobileMenu) {
  const closeMenu = () => {
    mobileMenu.hidden = true;
    navBurger.setAttribute("aria-expanded", "false");
  };
  navBurger.addEventListener("click", () => {
    const opening = mobileMenu.hidden;
    mobileMenu.hidden = !opening;
    navBurger.setAttribute("aria-expanded", String(opening));
  });
  // zavřít po kliku na odkaz/tlačítko uvnitř (anchor scroll, login, CTA)
  mobileMenu.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) closeMenu();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  // při zvětšení okna na desktop šířku menu samo zavřít, ať nezůstane
  // "otevřené" schované za media query
  window.addEventListener("resize", () => { if (window.innerWidth >= 1024) closeMenu(); });
}

// ---------- nav border on scroll ----------
const nav = document.getElementById("nav");
const heroSentinel = new IntersectionObserver(
  ([e]) => nav.classList.toggle("scrolled", !e.isIntersecting),
  { rootMargin: "-72px 0px 0px 0px" }
);
const heroEl = document.querySelector(".hero");
if (heroEl) heroSentinel.observe(heroEl);

// (discount pop-up moved to js/discount-popup.js — shared with get-started.html)

// ---------- preview signup (free account, no purchase) ----------
// The single entry point for "look inside the dashboard before you buy" —
// creates a real auth account via preview-signup (server-side, so it can
// also log the signup and send the welcome/discount e-mail atomically),
// then signs in client-side (admin.createUser doesn't hand back a session)
// and sends the visitor straight into the dashboard.
(() => {
  const modal = document.getElementById("previewModal");
  const form = document.getElementById("previewForm");
  if (!modal || !form) return;

  function openPreview() {
    if (typeof fundlyBackendEnabled !== "function" || !fundlyBackendEnabled()) return;
    form.hidden = false;
    document.getElementById("previewNote").hidden = true;
    document.getElementById("previewSubmit").disabled = false;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closePreview() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.getElementById("navPreviewBtn")?.addEventListener("click", openPreview);
  document.getElementById("navPreviewBtnMobile")?.addEventListener("click", openPreview);
  document.getElementById("heroPreviewBtn")?.addEventListener("click", openPreview);
  document.getElementById("dashPreviewBtn")?.addEventListener("click", openPreview);
  document.getElementById("previewClose").addEventListener("click", closePreview);
  modal.addEventListener("click", (e) => { if (e.target === modal) closePreview(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closePreview(); });

  // Other pages (e.g. get-started.html) link here as "./#preview" instead of
  // duplicating the modal/form — keeps preview signup a single real flow.
  // Waits for DOMContentLoaded because config.js (defines fundlyBackendEnabled)
  // is deferred and this script is not, so it would otherwise run first and
  // openPreview() would silently no-op.
  if (window.location.hash === "#preview") {
    document.addEventListener("DOMContentLoaded", () => {
      openPreview();
      history.replaceState(null, "", window.location.pathname + window.location.search);
    });
  }

  // Someone who already registered (e.g. an earlier Preview) and forgot the password can request a reset link here
  document.getElementById("previewForgot")?.addEventListener("click", async () => {
    const note = document.getElementById("previewNote");
    const email = document.getElementById("previewEmail").value.trim();
    const show = (msg, isErr) => { note.textContent = msg; note.className = isErr ? "auth-note error" : "auth-note"; note.hidden = false; };
    if (!email) { show(tr("forms.forgotNeedEmail"), true); document.getElementById("previewEmail").focus(); return; }
    const btn = document.getElementById("previewForgot");
    btn.disabled = true;
    const { error } = await FundlyAuth.resetPassword(email);
    btn.disabled = false;
    show(error ? tr("forms.forgotError") : tr("forms.forgotSent"), !!error);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const note = document.getElementById("previewNote");
    const btn = document.getElementById("previewSubmit");
    const email = document.getElementById("previewEmail").value.trim();
    const password = document.getElementById("previewPass").value;
    btn.disabled = true;
    note.hidden = true;
    try {
      const res = await fetch(`${FUNDLY_SUPABASE_URL}/functions/v1/preview-signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, lang: (document.documentElement.lang || "en"), pow: await FundlyPow.solve() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(res.status === 429 ? tr("co.errRateLimited") : res.status === 400 && /password/i.test(String(data.error)) ? tr("forms.errWeakPassword") : res.status === 400 && /e-?mail/i.test(String(data.error)) ? tr("co.errInvalidEmail") : tr("forms.previewFailed"));

      // This e-mail already had an account (most commonly: registered at
      // checkout, which no longer sets a password there — see checkout.js) —
      // preview-signup sent a sign-in link instead of creating a second one.
      // The password just typed here isn't the real account's password, so
      // signInWithPassword below would only fail; tell them to check their
      // inbox instead of pretending this worked.
      if (data.existingAccount) {
        note.textContent = tr("forms.previewExisting");
        note.className = "auth-note";
        note.hidden = false;
        btn.disabled = false;
        return;
      }

      const client = await FundlyBackend.getClient();
      const { error: signInError } = await client.auth.signInWithPassword({ email, password });
      if (signInError) throw new Error(FundlyAuth.errorText(signInError));

      if (typeof fbq === "function") fbq("track", "CompleteRegistration", { content_name: "preview" });
      if (typeof gtag === "function") gtag("event", "sign_up", { method: "preview" });
      window.location.href = "dashboard";
    } catch (err) {
      note.textContent = (typeof fundlyErrorText === "function" ? fundlyErrorText(err, tr("forms.previewFailed")) : (err.message || tr("forms.previewFailed")));
      note.className = "auth-note error";
      note.hidden = false;
      btn.disabled = false;
    }
  });
})();
