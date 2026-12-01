/* Fundly admin — finance, hráči, diagnostika (interní, mock data) */

// Zamkni obrazovku HNED, synchronně, ještě než proběhnou mock rendery níže
// a než doběhne async ověření session — jinak by na zlomek sekundy bylo
// vidět odemčené UI (i s mock daty), než se stihne přihlašovací gate zobrazit.
if (typeof fundlyBackendEnabled === "function" && fundlyBackendEnabled()) {
  document.body.classList.add("admin-locked");
}

const czk = (n) => n.toLocaleString("cs-CZ") + " Kč";
// Účty se kupují v USD — všechna REÁLNÁ data v adminu (renderReal*) se
// zobrazují v USD. czk() zůstává jen pro mock demo-stav před přihlášením.
const usd = (n) => "$" + Math.round(Number(n) || 0).toLocaleString("en-US");

// ---------- přepínání sekcí ----------
const views = ["finance", "hraci", "affiliate", "support", "waitlist", "reporty", "problemy", "zapasy", "naklady", "investori", "diagnostika"];

function showView(name) {
  views.forEach((v) => {
    document.getElementById(`view-${v}`).hidden = v !== name;
  });
  document.querySelectorAll("[data-view]").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === name);
  });
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-view]");
  if (nav) showView(nav.dataset.view);
});

// ---------- Finance: mock data ----------
const REVENUE_WEEKS = [
  { label: "T-9", value: 212000 },
  { label: "T-8", value: 198500 },
  { label: "T-7", value: 245100 },
  { label: "T-6", value: 261800 },
  { label: "T-5", value: 233400 },
  { label: "T-4", value: 279600 },
  { label: "T-3", value: 301200 },
  { label: "T-2", value: 287900 },
  { label: "T-1", value: 312400 },
  { label: "T", value: 328650 },
];

const FIN_BREAKDOWN = [
  ["Poplatky za výzvy", 968200],
  ["Obnovy účtu (reset)", 142850],
  ["Doplňky balíčků", 173600],
];

const FIN_PAYOUTS = [
  ["Hráč #a71f", 42300, "win", "vyplaceno"],
  ["Hráč #9c02", 18750, "win", "vyplaceno"],
  ["Hráč #f4e8", 61900, "pend", "zpracovává se"],
  ["Hráč #2b6a", 27480, "win", "vyplaceno"],
  ["Hráč #d190", 9640, "pend", "zpracovává se"],
];

const FIN_CHANNELS = [
  ["Google Ads", 68400, 312, 219, 4.8],
  ["Meta Ads", 54900, 287, 191, 5.6],
  ["Affiliate program", 41200, 198, 208, 6.1],
  ["Organic / SEO", 8900, 164, 54, 7.3],
  ["Influenceři", 13520, 89, 152, 3.9],
];

function renderLineChart(points, colorUp, colorDown, fmt) {
  fmt = fmt || czk;
  const w = 600, h = 140, pad = 8;
  const values = points.map((p) => p.value);
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const stepX = (w - pad * 2) / (points.length - 1);
  const coords = points.map((p, i) => {
    const x = pad + i * stepX;
    const y = pad + (h - pad * 2) * (1 - (p.value - min) / span);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const stroke = values[values.length - 1] >= values[0] ? colorUp : colorDown;
  return `
    <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" class="equity-svg" role="img" aria-label="Graf vývoje">
      <polyline points="${coords.join(" ")}" fill="none" stroke="${stroke}" style="color:${stroke}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
    </svg>
    <div class="equity-range"><span>${fmt(min)}</span><span>${fmt(max)}</span></div>`;
}

function renderFinance() {
  const revenue = FIN_BREAKDOWN.reduce((a, [, v]) => a + v, 0);
  const payouts = 412380;
  const marketing = FIN_CHANNELS.reduce((a, [, spend]) => a + spend, 0);
  const netProfit = revenue - payouts - marketing;

  document.getElementById("finStatGrid").innerHTML = `
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M1.5 11.5l4-4 3 3 5-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Tržby</div>
      <div class="val green">${czk(revenue)}</div>
    </div>
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><rect x="1.5" y="3.5" width="12" height="8.5" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M9.5 7.75h2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></span>Vyplaceno hráčům</div>
      <div class="val">${czk(payouts)}</div>
    </div>
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M2 4.5l5 3 6-3M2 4.5v6l5 3 6-3v-6M7 7.5v6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Marketing</div>
      <div class="val">${czk(marketing)}</div>
    </div>
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" stroke-width="1.6"/><path d="M5.5 7.5l1.5 1.5 2.5-3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Čistý zisk</div>
      <div class="val green">${czk(netProfit)}</div>
    </div>`;

  document.getElementById("finRevenueChart").innerHTML = renderLineChart(REVENUE_WEEKS, "var(--accent)", "#ff6b6b");

  document.getElementById("finBreakdown").innerHTML = FIN_BREAKDOWN.map(([name, val]) =>
    `<div class="k-row neutral">${name}<span class="n">${czk(val)}</span></div>`
  ).join("");

  document.getElementById("finPayouts").innerHTML = FIN_PAYOUTS.map(([who, amount, tag, label]) =>
    `<div class="k-row neutral">${who}<span class="n"><span class="tag ${tag}">${label}</span> ${czk(amount)}</span></div>`
  ).join("");

  document.getElementById("finChannelsTable").innerHTML = `
    <thead><tr><th>Kanál</th><th>Výdaje</th><th>Registrace</th><th>CAC</th><th>Konverze</th></tr></thead>
    <tbody>
      ${FIN_CHANNELS.map(([name, spend, signups, cac, conv]) => `
        <tr>
          <td>${name}</td>
          <td class="odds">${czk(spend)}</td>
          <td class="odds">${signups}</td>
          <td class="odds">${czk(cac)}</td>
          <td class="odds">${conv.toFixed(1)} %</td>
        </tr>`).join("")}
    </tbody>`;
}

// ---------- Hráči: mock data ----------
const SIGNUP_WEEKS = [
  { label: "T-7", value: 142 },
  { label: "T-6", value: 168 },
  { label: "T-5", value: 155 },
  { label: "T-4", value: 201 },
  { label: "T-3", value: 189 },
  { label: "T-2", value: 224 },
  { label: "T-1", value: 210 },
  { label: "T", value: 246 },
];

const PLAYERS = [
  ["Tomáš Bartoš", "Advanced", "Fáze 2", 54210, 4210, 58, "aktivni", "před 20 min"],
  ["Lucie Nováková", "Starter", "Fáze 1", 11480, -1020, 41, "aktivni", "před 40 min"],
  ["Marek Sýkora", "Pro", "Financovaný", 98760, 18760, 63, "funded", "před 2 h"],
  ["Petra Dvořáková", "Advanced", "Fáze 1", 8340, -3660, 33, "breached", "před 3 h"],
  ["Ján Kováč", "Pro", "Fáze 2", 71920, 9920, 55, "aktivni", "před 5 h"],
  ["Barbora Horáková", "Starter", "Financovaný", 42100, 7100, 61, "funded", "před 6 h"],
  ["Filip Krejčí", "Advanced", "Fáze 1", 6210, -2790, 29, "breached", "před 1 d"],
  ["Zuzana Poláková", "Pro", "Fáze 2", 63480, 5480, 52, "aktivni", "před 2 d"],
  ["David Procházka", "Starter", "Fáze 1", 12990, 990, 47, "aktivni", "před 3 d"],
  ["Kristína Bendová", "Advanced", "Financovaný", 115320, 25320, 67, "funded", "před 1 d"],
];

const PLAYER_STATUS = {
  aktivni: { tag: "push", label: "Aktivní" },
  funded: { tag: "win", label: "Financovaný" },
  breached: { tag: "loss", label: "Breached" },
};

let playersFilter = "vse";

function renderPlayers() {
  const total = 4812, active = 1096, funded = 268, breachedThisMonth = 84;
  document.getElementById("playersStatGrid").innerHTML = `
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><circle cx="5.5" cy="4.75" r="2.25" stroke="currentColor" stroke-width="1.4"/><circle cx="10.5" cy="5.5" r="1.75" stroke="currentColor" stroke-width="1.4"/><path d="M1.5 13c.6-2.2 2.3-3.4 4-3.4S8.9 10.8 9.5 13M9 9.7c1.5.1 2.9 1.2 3.5 3.3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></span>Registrovaní celkem</div>
      <div class="val">${total.toLocaleString("cs-CZ")}</div>
    </div>
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" stroke-width="1.6"/><path d="M7.5 4.5v3.3l2.2 1.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Aktivní výzvy</div>
      <div class="val">${active.toLocaleString("cs-CZ")}</div>
    </div>
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M7.5 1.5l1.8 3.8 4.2.6-3 3 .7 4.1-3.7-2-3.7 2 .7-4.1-3-3 4.2-.6z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg></span>Financovaní hráči</div>
      <div class="val green">${funded.toLocaleString("cs-CZ")}</div>
    </div>
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M7.5 1.8L1.8 12.7h11.4z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M7.5 6v3M7.5 10.7v.1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></span>Breached tento měsíc</div>
      <div class="val">${breachedThisMonth}</div>
    </div>`;

  const maxSignup = Math.max(...SIGNUP_WEEKS.map((d) => d.value));
  document.getElementById("playersGrowthChart").innerHTML = SIGNUP_WEEKS.map((d) => {
    const heightPct = Math.max(6, Math.round((d.value / maxSignup) * 100));
    return `<div class="bc-col"><span class="bar pos" style="height:${heightPct}%"></span><span class="d">${d.label}</span></div>`;
  }).join("");

  renderPlayersTable();
}

function renderPlayersTable() {
  const rows = PLAYERS.filter((p) => playersFilter === "vse" || p[6] === playersFilter);
  document.getElementById("playersTable").innerHTML = `
    <thead><tr><th>Hráč</th><th>Balíček</th><th>Fáze</th><th>Zůstatek</th><th>P/L</th><th>Win rate</th><th>Stav</th><th>Aktivita</th></tr></thead>
    <tbody>
      ${rows.map(([name, pkg, phase, balance, pl, winRate, statusKey, activity]) => {
        const status = PLAYER_STATUS[statusKey];
        return `
        <tr>
          <td>${name}</td>
          <td>${pkg}</td>
          <td>${phase}</td>
          <td class="odds">${czk(balance)}</td>
          <td class="odds" style="color:${pl >= 0 ? "var(--accent)" : "#ff9d9d"}">${pl >= 0 ? "+" : ""}${czk(pl)}</td>
          <td class="odds">${winRate} %</td>
          <td><span class="tag ${status.tag}">${status.label}</span></td>
          <td style="color:var(--text-muted)">${activity}</td>
        </tr>`;
      }).join("")}
    </tbody>`;
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("#playersTabs button");
  if (!btn) return;
  document.querySelectorAll("#playersTabs button").forEach((b) => {
    const on = b === btn;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", String(on));
  });
  playersFilter = btn.dataset.ptab;
  renderPlayersTable();
});

// ---------- Diagnostika: mock data ----------
const DIAG_SERVICES = [
  ["win", "odds-api.io feed", "Provozováno normálně"],
  ["win", "Vyhodnocovací engine", "Provozováno normálně"],
  ["pend", "Platební brána", "Zvýšená latence ~640 ms"],
  ["win", "E-mail / notifikace", "Provozováno normálně"],
];

const DIAG_ALERTS = [
  ["loss", "Kritické", "Tiket #48213 — timeout při vyhodnocení, opakuji za 5 min", "07:52", "3. pokus z 5, poslední chyba: ETIMEDOUT api.odds-api.io"],
  ["pend", "Varování", "Rate limit odds-api.io na 82 % denní kvóty", "07:40", "8 214 / 10 000 požadavků, reset o půlnoci"],
  ["pend", "Varování", "3 hráči překročili 90 % max drawdown limitu", "06:15", "Automaticky notifikováno, čeká na manuální revizi"],
  ["neutral", "Info", "Vyhodnoceno 214 tiketů za posledních 24 h, 0 chyb", "03:00", ""],
  ["neutral", "Info", "Cache TTL vypršel pro 6 živých zápasů, obnoveno automaticky", "01:12", ""],
];

const DIAG_QUEUE = [
  ["#48213", "Ján Kováč", "Slavia Praha – Sparta Praha (ML)", "6 min", "3/5"],
  ["#48209", "Lucie Nováková", "Djokovic – Alcaraz (Vítěz)", "2 min", "1/5"],
  ["#48201", "Marek Sýkora", "3× akumulátor (fotbal)", "14 min", "4/5"],
  ["#48198", "Zuzana Poláková", "Real Madrid – Barcelona (Totál)", "21 min", "2/5"],
];

function renderDiagnostika() {
  document.getElementById("diagStatGrid").innerHTML = `
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" stroke-width="1.6"/><path d="M5.5 7.5l1.5 1.5 2.5-3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>API dostupnost</div>
      <div class="val green">99.94 %</div>
    </div>
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" stroke-width="1.6"/><path d="M7.5 4.5v3.3l2.2 1.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>Průměrná odezva</div>
      <div class="val">184 ms</div>
    </div>
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><rect x="1.5" y="1.5" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M4.5 7.5h6M7.5 4.5v6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></span>Čekající vyhodnocení</div>
      <div class="val">${DIAG_QUEUE.length}</div>
    </div>
    <div class="dstat">
      <div class="lbl"><span class="ic-chip"><svg width="13" height="13" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M7.5 1.8L1.8 12.7h11.4z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M7.5 6v3M7.5 10.7v.1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></span>Chybovost (24 h)</div>
      <div class="val">0.6 %</div>
    </div>`;

  document.getElementById("diagServices").innerHTML = DIAG_SERVICES.map(([tag, name, meta]) =>
    `<div class="k-row ${tag}"><span class="svc-name"><span class="svc-dot"></span>${name}</span><span class="n svc-meta">${meta}</span></div>`
  ).join("");

  document.getElementById("diagAlerts").innerHTML = DIAG_ALERTS.map(([tag, level, msg, time, detail]) => `
    <div class="k-row ${tag} alert-row">
      <div class="alert-top"><span class="tag ${tag}">${level}</span><span class="alert-msg">${msg}</span><span class="alert-time">${time}</span></div>
      ${detail ? `<div class="alert-detail">${detail}</div>` : ""}
    </div>`).join("");

  document.getElementById("diagQueueTable").innerHTML = `
    <thead><tr><th>Tiket</th><th>Hráč</th><th>Událost</th><th>Čeká od</th><th>Pokusy</th></tr></thead>
    <tbody>
      ${DIAG_QUEUE.map(([id, who, event, since, attempts]) => `
        <tr>
          <td class="odds">${id}</td>
          <td>${who}</td>
          <td>${event}</td>
          <td style="color:var(--text-muted)">${since}</td>
          <td class="odds">${attempts}</td>
        </tr>`).join("")}
    </tbody>`;
}

renderFinance();
renderPlayers();
renderDiagnostika();

// ---------- reálná data ze Supabase (přihlášení admin účtem) ----------
// Admin funkce ověřují JWT člena tabulky admin_users (nebo x-admin-key pro
// server-to-server). Bez backendu / přihlášení běží pohledy na mock datech.

let REAL = null; // načtená data z edge funkce admin-stats

function adminBackendReady() {
  return typeof fundlyBackendEnabled === "function" && fundlyBackendEnabled();
}

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function getSessionToken() {
  const client = await FundlyBackend.getClient();
  if (!client) return null;
  const { data } = await client.auth.getSession();
  return data?.session?.access_token ?? null;
}

async function adminFetch(fnName, body) {
  const token = await getSessionToken();
  const res = await fetch(`${FUNDLY_SUPABASE_URL}/functions/v1/${fnName}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body || {}),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

// 2FA výzva pro admina: vždy kód (bez „zapamatovaného zařízení"), pokud má účet TOTP
let adminMfaPending = null;
async function adminMfaChallenge() {
  const client = await FundlyBackend.getClient();
  if (!client) return null;
  const { data } = await client.auth.mfa.getAuthenticatorAssuranceLevel();
  if (!data || data.nextLevel !== "aal2" || data.currentLevel === "aal2") return null;
  const { data: factors } = await client.auth.mfa.listFactors();
  const factor = (factors?.totp || []).find((f) => f.status === "verified");
  if (!factor) return null;
  const challenge = await client.auth.mfa.challenge({ factorId: factor.id });
  if (challenge.error) return null;
  return { factorId: factor.id, challengeId: challenge.data.id };
}

// přihlašovací formulář admina (e-mail + heslo, Supabase auth)
function renderAdminGate(note) {
  const container = document.querySelector(".dash-main .container");
  if (!container || document.getElementById("adminGate")) return;
  // zamčený stav — skrýt veškerý obsah i navigaci, jen přihlášení
  document.body.classList.add("admin-locked");
  const gate = document.createElement("div");
  gate.className = "panel";
  gate.id = "adminGate";
  gate.innerHTML = `
    <h3>Přihlášení administrátora</h3>
    <p class="bet-msg" style="margin-bottom:12px">Přístup pouze pro administrátory.</p>
    <form id="adminSignIn" style="max-width:420px">
      <div class="field">
        <label for="adminEmail">E-mail</label>
        <input class="input" id="adminEmail" type="email" autocomplete="email" required />
      </div>
      <div class="field">
        <label for="adminPass">Heslo</label>
        <div class="pw-field">
          <input class="input" id="adminPass" type="password" autocomplete="current-password" required />
          <button type="button" class="pw-toggle" data-pw-toggle aria-label="Zobrazit heslo" aria-pressed="false">
            <svg class="eye" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.3"/></svg>
            <svg class="eye-off" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><circle cx="8" cy="8" r="2" stroke="currentColor" stroke-width="1.3"/><path d="M2 2l12 12" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>
          </button>
        </div>
      </div>
      <div class="field" id="adminCodeField" hidden>
        <label for="adminCode">Kód z aplikace (2FA)</label>
        <input class="input" id="adminCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" />
      </div>
      <button class="btn btn-primary" type="submit">Přihlásit se</button>
    </form>
    <p class="auth-note mt error" id="adminGateNote" ${note ? "" : "hidden"}>${esc(note)}</p>`;
  container.prepend(gate);
  document.getElementById("adminSignIn").addEventListener("submit", async (e) => {
    e.preventDefault();
    const noteEl = document.getElementById("adminGateNote");
    const showErr = (msg) => {
      noteEl.textContent = msg;
      noteEl.className = "auth-note mt error";
      noteEl.hidden = false;
    };
    const codeField = document.getElementById("adminCodeField");
    if (codeField.hidden) {
      const { error } = await FundlyAuth.signInWithPassword(
        document.getElementById("adminEmail").value.trim(),
        document.getElementById("adminPass").value,
      );
      if (error) return showErr(error.message || "Přihlášení se nepodařilo.");
      // 2FA: admin se zapnutým kódem musí session potvrdit (server jinak admin funkce nepustí)
      const pending = await adminMfaChallenge().catch(() => null);
      if (pending) {
        adminMfaPending = pending;
        codeField.hidden = false;
        document.getElementById("adminCode").focus();
        noteEl.textContent = "Zadej 6místný kód z autentizační aplikace.";
        noteEl.className = "auth-note mt";
        noteEl.hidden = false;
        return;
      }
    } else {
      const code = document.getElementById("adminCode").value.trim();
      if (!/^\d{6}$/.test(code) || !adminMfaPending) return showErr("Zadej 6místný kód.");
      const { error } = await FundlyAuth.mfaVerify(adminMfaPending.factorId, adminMfaPending.challengeId, code);
      if (error) {
        adminMfaPending = await adminMfaChallenge().catch(() => null);
        return showErr("Kód nesedí nebo vypršel — zkus to znovu.");
      }
      adminMfaPending = null;
      codeField.hidden = true;
    }
    try {
      await loadRealStats();
    } catch (err) {
      // přihlášený, ale není v admin_users → funkce vrátí „Nemáte oprávnění."
      noteEl.textContent = err.message || "Nemáte oprávnění.";
      noteEl.hidden = false;
    }
  });
}

async function loadRealStats() {
  const stats = await adminFetch("admin-stats");
  REAL = stats;
  const gate = document.getElementById("adminGate");
  if (gate) gate.hidden = true;
  document.body.classList.remove("admin-locked");
  renderRealFinance(stats);
  renderRealPlayers(stats);
  renderPlayersTable(); // přepnutá verze níže vykreslí reálné účty
  renderEmails(stats.emailsList || []);
  renderSignups(stats.signupFunnel, stats.signupsList || []);
  renderRealDiagnostika(stats);
  renderBettingAnalytics(stats.bettingAnalytics);
  renderProblems(stats);
  renderAffiliate();
  loadSupportTickets();
  loadWaitlist();
  loadReportHistory();
  loadExpenses();
  loadInvestors();
  loadCustomEvents();
}

// ---------- E-maily zákazníků (Finance view) ----------
function renderEmails(list) {
  const el = document.getElementById("emailsList");
  if (!el) return;
  el.innerHTML = list.length
    ? list.map((e) => `
      <div class="k-row neutral">${esc(e.email)}
        <span class="n">${e.accounts} účtů · ${e.payments} plateb${e.lastAt ? ` · ${new Date(e.lastAt).toLocaleDateString("cs-CZ")}` : ""}</span>
      </div>`).join("")
    : `<p class="bet-msg">Zatím žádné e-maily.</p>`;
  const btn = document.getElementById("emailsCopyBtn");
  if (btn) {
    btn.hidden = !list.length;
    btn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(list.map((e) => e.email).join("\n"));
        btn.textContent = "Zkopírováno";
        setTimeout(() => { btn.textContent = "Zkopírovat všechny e-maily"; }, 1500);
      } catch (e) { /* clipboard nemusí být dostupný */ }
    };
  }
  const exportBtn = document.getElementById("emailsExportBtn");
  if (exportBtn) {
    exportBtn.hidden = !list.length;
    exportBtn.onclick = () => {
      const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const header = ["email", "accounts", "payments", "last_activity"];
      const rows = list.map((e) => [e.email, e.accounts, e.payments, e.lastAt ? new Date(e.lastAt).toISOString() : ""]);
      const csv = [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n");
      const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `fundly-emails-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
    };
  }
}

// ---------- Sign-upy bez platby (Finance view) — checkout funnel gap ----------
function renderSignups(funnel, list) {
  const gridEl = document.getElementById("signupsStatGrid");
  if (gridEl && funnel) {
    const dstat = (label, value, green) => `
      <div class="dstat">
        <div class="lbl">${label}</div>
        <div class="val ${green ? "green" : ""}">${value}</div>
      </div>`;
    gridEl.innerHTML =
      dstat("Sign-upů celkem", funnel.totalSignups, false) +
      dstat("Zaplatili", funnel.paid, true) +
      dstat("Bez platby", funnel.unpaid, false);
  }

  const el = document.getElementById("signupsList");
  if (!el) return;
  el.innerHTML = list.length
    ? list.map((s) => `
      <div class="k-row neutral">${esc(s.email)}
        <span class="n">${s.createdAt ? new Date(s.createdAt).toLocaleDateString("cs-CZ") : ""}</span>
      </div>`).join("")
    : `<p class="bet-msg">Nikdo zatím nezůstal jen u sign-upu.</p>`;
  const btn = document.getElementById("signupsCopyBtn");
  if (btn) {
    btn.hidden = !list.length;
    btn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(list.map((s) => s.email).join("\n"));
        btn.textContent = "Zkopírováno";
        setTimeout(() => { btn.textContent = "Zkopírovat všechny e-maily"; }, 1500);
      } catch (e) { /* clipboard nemusí být dostupný */ }
    };
  }
  const exportBtn = document.getElementById("signupsExportBtn");
  if (exportBtn) {
    exportBtn.hidden = !list.length;
    exportBtn.onclick = () => {
      const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const header = ["email", "signed_up_at"];
      const rows = list.map((s) => [s.email, s.createdAt ? new Date(s.createdAt).toISOString() : ""]);
      const csv = [header, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n");
      const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `fundly-signups-unpaid-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
    };
  }
}

// ---------- Finance: reálná data (USD) ----------
function renderRealFinance(stats) {
  const dstat = (label, value, green) => `
    <div class="dstat">
      <div class="lbl">${label}</div>
      <div class="val ${green ? "green" : ""}">${value}</div>
    </div>`;

  document.getElementById("finStatGrid").innerHTML =
    dstat("Tržby tento měsíc", usd(stats.monthRevenue), true) +
    dstat("Tržby celkem", usd(stats.totalRevenue), false) +
    dstat("Úspěšné platby tento měsíc", stats.monthCount, false) +
    dstat("Meta ads tento měsíc", usd(stats.metaAdsSpendUsd), false);

  // reálný graf tržeb po týdnech (nahrazuje mock REVENUE_WEEKS)
  if (Array.isArray(stats.revenueByWeek) && stats.revenueByWeek.length) {
    document.getElementById("finRevenueChart").innerHTML =
      renderLineChart(stats.revenueByWeek, "var(--accent)", "#ff6b6b", usd);
  }

  // panel „Rozpad tržeb“ přepneme na poslední platby
  const breakdown = document.getElementById("finBreakdown");
  breakdown.closest(".panel").querySelector("h3").textContent = "Poslední platby";
  breakdown.innerHTML = stats.recentPayments.length
    ? stats.recentPayments.map((p) => {
        const tag = p.status === "succeeded" ? "win" : p.status === "failed" ? "loss" : "pend";
        const label = p.status === "succeeded" ? "zaplaceno" : p.status === "failed" ? "selhalo" : esc(p.status);
        // starší platby v EUR/CZK (před přechodem na USD) se zobrazí v původní
        // měně u jednotlivé platby, ale do součtů nahoře jdou přepočtené na USD
        const amt = p.currency === "eur"
          ? `${(Number(p.amount) || 0).toLocaleString("en-US")} EUR`
          : p.currency === "czk"
          ? `${(Number(p.amount) || 0).toLocaleString("cs-CZ")} Kč`
          : usd(Number(p.amount) || 0);
        return `<div class="k-row neutral">${esc(p.email || "—")} · ${esc(p.package_key || "?")}<span class="n"><span class="tag ${tag}">${label}</span> ${amt}</span></div>`;
      }).join("")
    : `<p class="bet-msg">Zatím žádné platby.</p>`;

  document.getElementById("finPayouts").innerHTML = stats.recentPayouts.length
    ? stats.recentPayouts.map((p) => {
        const paid = p.status === "sent" || p.status === "paid";
        const tag = paid ? "win" : p.status === "failed" || p.status === "rejected" ? "loss" : "pend";
        const label = paid ? "vyplaceno" : p.status === "failed" ? "selhalo" : p.status === "rejected" ? "zamítnuto" : "čeká na schválení";
        // čekající žádost hráče → akce „Schválit a vyplatit“ / „Zamítnout“
        const approveBtn = p.status === "pending"
          ? ` <button class="btn btn-ghost" data-approve-payout="${esc(p.id)}" data-account="${esc(p.account_id)}" data-amount="${esc(p.amount)}">Schválit a vyplatit</button>` +
            ` <button class="btn btn-ghost" data-reject-payout="${esc(p.id)}" data-account="${esc(p.account_id)}">Zamítnout</button>`
          : "";
        const who = p.email
          ? `${esc(p.email)} · ${esc(p.package_key || "?")} (kapitál ${usd(Number(p.capital) || 0)}) · utratil ${usd(Number(p.totalSpentUsd) || 0)}`
          : `Výplata #${esc(String(p.id).slice(0, 8))}`;
        const when = new Date(p.created_at).toLocaleString("cs-CZ");
        return `<div class="k-row neutral"><span>${who}<br><span style="color:var(--text-muted);font-size:.8125rem">${p.method ? `${esc(p.method)} · ` : ""}${when}</span></span><span class="n"><span class="tag ${tag}">${label}</span> ${usd(Number(p.amount) || 0)}${approveBtn}</span></div>`;
      }).join("")
    : `<p class="bet-msg">Zatím žádné výplaty.</p>`;

  // marketingové kanály — jen reálně měřené (Meta + affiliate); ostatní
  // se poctivě označí jako nesledované místo vymyšlených čísel
  const table = document.getElementById("finChannelsTable");
  if (table) {
    table.innerHTML = `
      <thead><tr><th>Kanál</th><th>Výdaje</th><th>Tržby</th><th>Registrace</th><th>Stav</th></tr></thead>
      <tbody>
        ${(stats.marketingChannels || []).map((c) => c.tracked ? `
          <tr>
            <td>${esc(c.channel)}</td>
            <td class="odds">${c.spendUsd != null ? `<b>${usd(c.spendUsd)}</b>` : "—"}</td>
            <td class="odds">${c.revenueUsd != null ? usd(c.revenueUsd) : "—"}</td>
            <td class="odds">${c.signups ?? "—"}</td>
            <td class="odds"><span class="tag win">měřeno</span></td>
          </tr>` : `
          <tr style="opacity:.55">
            <td>${esc(c.channel)}</td>
            <td class="odds">—</td>
            <td class="odds">—</td>
            <td class="odds">—</td>
            <td class="odds"><span class="tag pend">not tracked</span></td>
          </tr>`).join("")}
      </tbody>`;
  }
}

// ---------- Hráči: reálné účty ----------
const REAL_STATUS = {
  active: { tag: "push", label: "Aktivní", filter: "aktivni" },
  pending_approval: { tag: "pend", label: "Čeká na schválení", filter: "schvaleni" },
  funded: { tag: "win", label: "Financovaný", filter: "funded" },
  breached: { tag: "loss", label: "Breached", filter: "breached" },
};
const realStatus = (state) =>
  REAL_STATUS[state] || { tag: "loss", label: esc(state || "neaktivní"), filter: "breached" };

// Profit + kolik chybí do cíle další fáze — cíle se vždy počítají čerstvě
// z packageMeta() (stejné pravidlo jako v portfolio.js: nikdy neukládat
// odvozené hodnoty, aby se každá změna procent v packages.js promítla i do
// starších účtů). a.profit není k dispozici, dokud neproběhl první sync.
function phaseProgressHtml(a) {
  if (a.profit == null) return { profitHtml: '<span style="color:var(--text-muted)">—</span>', toGoalHtml: '<span style="color:var(--text-muted)">—</span>' };
  const profit = Number(a.profit) || 0;
  const profitHtml = `<span style="color:${profit >= 0 ? "var(--accent)" : "#ff9d9d"}">${profit >= 0 ? "+" : ""}${usd(profit)}</span>`;

  let toGoalHtml;
  if (a.state === "funded") {
    toGoalHtml = '<span style="color:var(--text-muted)">Financovaný</span>';
  } else if (a.state === "pending_approval") {
    toGoalHtml = '<span style="color:var(--accent)">Cíl splněn</span>';
  } else if (a.state === "breached") {
    toGoalHtml = '<span style="color:var(--text-muted)">—</span>';
  } else {
    const meta = packageMeta(packageByKey(a.package_key));
    const target = a.phase === 2 ? meta.target2 : meta.target1;
    toGoalHtml = usd(Math.max(0, target - profit));
  }
  return { profitHtml, toGoalHtml };
}

function renderRealPlayers(stats) {
  const counts = stats.accountsByState || {};
  const total = Object.values(counts).reduce((a, v) => a + v, 0);
  const dstat = (label, value, green) => `
    <div class="dstat">
      <div class="lbl">${label}</div>
      <div class="val ${green ? "green" : ""}">${value}</div>
    </div>`;
  document.getElementById("playersStatGrid").innerHTML =
    dstat("Účty celkem", total.toLocaleString("cs-CZ"), false) +
    dstat("Aktivní", (counts.active || 0).toLocaleString("cs-CZ"), false) +
    dstat("Financovaní", (counts.funded || 0).toLocaleString("cs-CZ"), true) +
    dstat("Ostatní stavy", (total - (counts.active || 0) - (counts.funded || 0)).toLocaleString("cs-CZ"), false);

  // reálné registrace po dnech (posledních 8 dní) místo mock grafu
  if (Array.isArray(stats.signupsByDay) && stats.signupsByDay.length) {
    const max = Math.max(1, ...stats.signupsByDay.map((d) => d.value));
    document.getElementById("playersGrowthChart").innerHTML = stats.signupsByDay.map((d) => {
      const heightPct = Math.max(4, Math.round((d.value / max) * 100));
      return `<div class="bc-col"><span class="bar pos" style="height:${heightPct}%"></span><span class="d">${esc(d.label)}</span></div>`;
    }).join("");
  }
}

// ---------- Diagnostika: reálný stav místo mocků ----------
function renderRealDiagnostika(stats) {
  const fmtAgo = (iso) => iso ? new Date(iso).toLocaleString("cs-CZ") : "nikdy";
  const counts = stats.accountsByState || {};
  const total = Object.values(counts).reduce((a, v) => a + v, 0);
  const dstat = (label, value, green) => `
    <div class="dstat">
      <div class="lbl">${label}</div>
      <div class="val ${green ? "green" : ""}">${value}</div>
    </div>`;
  document.getElementById("diagStatGrid").innerHTML =
    dstat("Účty celkem", total.toLocaleString("cs-CZ"), false) +
    dstat("Breached účty", (stats.breachedCount ?? counts.breached ?? 0).toLocaleString("cs-CZ"), false) +
    dstat("Poslední platba", fmtAgo(stats.lastPaymentAt), false) +
    dstat("Poslední sync", fmtAgo(stats.lastSyncAt), Boolean(stats.lastSyncAt));

  document.getElementById("diagServices").innerHTML = [
    ["win", "Platební webhook (Supabase)", `Poslední platba: ${fmtAgo(stats.lastPaymentAt)}`],
    [stats.lastSyncAt ? "win" : "pend", "Synchronizace účtů (sync-account)", `Poslední sync: ${fmtAgo(stats.lastSyncAt)}`],
    ["win", "Admin API (admin-stats)", "Data právě načtena z produkce"],
  ].map(([tag, name, meta]) =>
    `<div class="k-row ${tag}"><span class="svc-name"><span class="svc-dot"></span>${name}</span><span class="n svc-meta">${meta}</span></div>`
  ).join("");

  // alerting ani serverová fronta zatím neexistují — poctivý prázdný stav
  document.getElementById("diagAlerts").innerHTML =
    `<p class="bet-msg">Žádná upozornění — alerting zatím není napojený.</p>`;
  document.getElementById("diagQueueTable").innerHTML = `
    <thead><tr><th>Tiket</th><th>Hráč</th><th>Událost</th><th>Čeká od</th><th>Pokusy</th></tr></thead>
    <tbody><tr><td colspan="5">Vyhodnocování běží na klientovi, serverová fronta zatím neexistuje.</td></tr></tbody>`;
}

// ---------- Sázková analytika (agregát přes účty) ----------
function renderBettingAnalytics(ba) {
  const sportsEl = document.getElementById("betTopSports");
  const leaguesEl = document.getElementById("betTopLeagues");
  if (!sportsEl || !leaguesEl) return;
  const rows = (list) => (list && list.length)
    ? list.map((x) => `<div class="k-row neutral">${esc(x.name)}<span class="n">${x.count} tiketů</span></div>`).join("")
    : `<p class="bet-msg">Zatím žádná data — čeká se na synchronizaci účtů.</p>`;
  sportsEl.innerHTML = `<p class="bf-label" style="margin:0 0 6px">Top sporty</p>` + rows(ba && ba.sports);
  leaguesEl.innerHTML = `<p class="bf-label" style="margin:0 0 6px">Top ligy</p>` + rows(ba && ba.leagues);
}

// ---------- Problémy: risk-scoring přehled (fraud pravidla + flagované účty) ----------
const RISK_RULES = [
  ["SHARED_DEVICE_IP", "CRITICAL", "Registrace ze stejné IP jako jiný účet (bez přímého důkazu koluze)"],
  ["SHARED_PAYMENT_METHOD", "CRITICAL", "Stejná platební metoda jako na jiném účtu"],
  ["MULTI_ACCOUNT_COLLUSION", "CRITICAL", "Opačná sázka na stejný zápas/trh jako jiný účet"],
  ["FAST_TRACK", "WARNING", "Extrémně rychlý postup fázemi (fáze 1 dokončena < 3 dny)"],
  ["BOT_PATTERN", "WARNING", "5+ tiketů podáno během 10 minut (server-ověřeno z reálných časů)"],
  ["TIMING_ANOMALY", "WARNING", "Vysoký podíl tiketů podaných < 5 min před uzávěrkou"],
  ["LOW_VARIANCE", "WARNING", "Podezřele stabilní win rate napříč okny — možný hedžing"],
  ["LOW_LIQUIDITY_CONCENTRATION", "WARNING", "Přes 70 % objemu na jediné lize"],
  ["FEED_LAG_PATTERN", "WARNING", "Kurz se opakovaně zkrátí hned po sázce (>60 % případů)"],
  ["arbitrage", "WARNING", "Sázka na obě strany stejného trhu (sure bet) v tiketu"],
  ["value", "WARNING", "Value-bet strategie (mimo povolený styl sázení)"],
  ["HIGH_WIN_RATE", "INFO", "Win rate výrazně nad průměrem — jen kontext, samo o sobě není problém"],
  ["HIGH_CLV", "INFO", "Konzistentně nad closing line — jen kontext, samo o sobě je to skill"],
  ["SIMILAR_KYC_ATTEMPT", "TODO", "Zatím nesledujeme — čeká na reálný Whop KYC webhook payload"],
];

function renderProblems(stats) {
  const el = document.getElementById("problemsTable");
  const statGrid = document.getElementById("problemsStatGrid");
  const rulesEl = document.getElementById("problemsRulesTable");
  const badge = document.getElementById("problemsBadge");
  if (!el) return;

  const accs = stats.problemAccounts || [];
  const holdCount = accs.filter((a) => a.watch_status === "hold").length;
  const watchCount = accs.filter((a) => a.watch_status === "watch").length;

  if (badge) {
    badge.hidden = !accs.length;
    badge.textContent = String(accs.length);
  }
  if (statGrid) {
    const dstat = (label, value, green) => `
      <div class="dstat">
        <div class="lbl">${label}</div>
        <div class="val ${green ? "green" : ""}">${value}</div>
      </div>`;
    statGrid.innerHTML =
      dstat("Auto-hold (skóre ≥ 100)", holdCount) +
      dstat("Sledované (skóre 30–99)", watchCount) +
      dstat("Celkem flagováno", accs.length);
  }

  el.innerHTML = `
    <thead><tr><th>E-mail</th><th>Balíček</th><th>Fáze</th><th>Skóre</th><th>Stav</th><th>Nálezy</th><th>Vytvořeno</th></tr></thead>
    <tbody>
      ${accs.length ? accs.map((a) => {
        const tag = a.watch_status === "hold" ? "loss" : "pend";
        const label = a.watch_status === "hold" ? "AUTO-HOLD" : "SLEDOVAT";
        const reasons = Array.isArray(a.risk_reasons) && a.risk_reasons.length
          ? a.risk_reasons.map(esc).join(" · ")
          : "—";
        return `
        <tr class="row-player" data-acc="${esc(a.id)}" title="Otevřít detail hráče">
          <td>${esc(a.email)}</td>
          <td>${esc(a.package_key || "?")}</td>
          <td>Fáze ${esc(a.phase ?? "—")}</td>
          <td class="odds"><b>${Number(a.risk_score) || 0}</b> <small style="color:var(--text-muted)">(hold ≥100)</small></td>
          <td><span class="tag ${tag}">${label}</span></td>
          <td style="max-width:360px">${reasons}</td>
          <td style="color:var(--text-muted)">${new Date(a.created_at).toLocaleDateString("cs-CZ")}</td>
        </tr>`;
      }).join("") : `<tr><td colspan="7">Žádné flagované účty — vše čisté.</td></tr>`}
    </tbody>`;

  if (rulesEl) {
    rulesEl.innerHTML = RISK_RULES.map(([flag, tier, desc]) => {
      const tag = tier === "CRITICAL" ? "loss" : tier === "WARNING" ? "pend" : tier === "TODO" ? "" : "win";
      return `<div class="k-row neutral"><b>${esc(flag)}</b> — ${esc(desc)}<span class="n"><span class="tag ${tag}">${tier}</span></span></div>`;
    }).join("");
  }
}

// ---------- Reporty: vlastní rozsah + historie měsíčních reportů ----------
async function loadReportHistory() {
  const table = document.getElementById("reportHistoryTable");
  if (!table) return;
  try {
    const data = await adminFetch("admin-report", { action: "history" });
    const rows = data.reports || [];
    table.innerHTML = `
      <thead><tr><th>Měsíc</th><th>Tržby</th><th>Platby</th><th>Výplaty</th><th>Nové účty</th></tr></thead>
      <tbody>
        ${rows.length ? rows.map((r) => `
          <tr>
            <td>${new Date(r.month_start).toLocaleDateString("cs-CZ", { month: "long", year: "numeric" })}</td>
            <td class="odds"><b>${usd(r.revenue_usd)}</b></td>
            <td class="odds">${r.payments_count}</td>
            <td class="odds">${usd(r.payouts_usd)}</td>
            <td class="odds">${r.new_accounts}</td>
          </tr>`).join("") : `<tr><td colspan="5">Zatím žádný měsíční report — první se vygeneruje 1. den příštího měsíce.</td></tr>`}
      </tbody>`;
  } catch (e) {
    table.innerHTML = `<tbody><tr><td>Historii se nepodařilo načíst.</td></tr></tbody>`;
  }
}

document.getElementById("reportRangeForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const from = document.getElementById("reportFrom").value;
  const to = document.getElementById("reportTo").value;
  const statsEl = document.getElementById("reportRangeStats");
  const byPkgEl = document.getElementById("reportRangeByPackage");
  if (!from || !to) return;
  statsEl.innerHTML = `<p class="bet-msg">Počítám…</p>`;
  try {
    const r = await adminFetch("admin-report", { action: "range", from, to });
    const dstat = (label, value, green) => `
      <div class="dstat">
        <div class="lbl">${label}</div>
        <div class="val ${green ? "green" : ""}">${value}</div>
      </div>`;
    statsEl.innerHTML =
      dstat("Tržby", usd(r.revenueUsd), true) +
      dstat("Platby", r.paymentsCount) +
      dstat("Výplaty", usd(r.payoutsUsd)) +
      dstat("Nové účty", r.newAccounts);
    byPkgEl.innerHTML = r.byPackage.length
      ? r.byPackage.map((p) => `<div class="k-row neutral">${esc(p.packageKey)}<span class="n">${p.count}× · ${usd(p.revenueUsd)}</span></div>`).join("")
      : `<p class="bet-msg">Žádné platby v tomto rozsahu.</p>`;
  } catch (err) {
    statsEl.innerHTML = `<p class="bet-msg">${esc(err.message || "Report se nepodařilo spočítat.")}</p>`;
    byPkgEl.innerHTML = "";
  }
});

// ---------- Support: tikety z kontaktního formuláře ----------
let supportTab = "all";
let SUPPORT_TICKETS = [];

async function loadSupportTickets() {
  try {
    const data = await adminFetch("support-manage", { action: "list" });
    SUPPORT_TICKETS = data.tickets || [];
    const badge = document.getElementById("supportBadge");
    const openCount = SUPPORT_TICKETS.filter((t) => t.status === "open").length;
    if (badge) {
      badge.hidden = !openCount;
      badge.textContent = String(openCount);
    }
    renderSupportList();
  } catch (e) {
    const el = document.getElementById("supportList");
    if (el) el.innerHTML = `<p class="bet-msg">Tikety se nepodařilo načíst.</p>`;
  }
}

function renderSupportList() {
  const el = document.getElementById("supportList");
  if (!el) return;
  const rows = SUPPORT_TICKETS.filter((t) => supportTab === "all" || t.status === supportTab);
  const statusTag = { open: ["pend", "Čeká"], answered: ["win", "Zodpovězeno"], closed: ["loss", "Uzavřeno"] };
  el.innerHTML = rows.length ? rows.map((t) => {
    const [tag, label] = statusTag[t.status] || ["pend", t.status];
    return `
    <div class="panel mt" style="padding:16px">
      <div class="pm-row" style="margin-bottom:6px">
        <span class="k">${esc(t.email)}${t.subject ? ` · ${esc(t.subject)}` : ""}</span>
        <span class="v"><span class="tag ${tag}">${label}</span> <span style="color:var(--text-muted);font-size:.75rem">${new Date(t.created_at).toLocaleString("cs-CZ")} · ${t.source === "dashboard" ? "dashboard" : "web"}</span></span>
      </div>
      <p class="t-small" style="white-space:pre-wrap">${esc(t.message)}</p>
      ${t.admin_reply ? `
        <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
          <p class="bf-label" style="margin-bottom:4px">Odpověď (${t.replied_at ? new Date(t.replied_at).toLocaleString("cs-CZ") : ""})</p>
          <p class="t-small" style="white-space:pre-wrap">${esc(t.admin_reply)}</p>
        </div>` : `
        <form data-reply-form="${esc(t.id)}" style="margin-top:10px;display:flex;gap:8px;align-items:flex-start">
          <textarea class="input" rows="2" placeholder="Napište odpověď…" required style="resize:vertical;flex:1"></textarea>
          <button class="btn btn-primary" type="submit" style="height:auto">Odeslat</button>
        </form>`}
      ${t.status !== "closed" ? `<button class="btn btn-ghost" data-close-ticket="${esc(t.id)}" style="margin-top:8px">Uzavřít</button>` : ""}
    </div>`;
  }).join("") : `<p class="bet-msg">Žádné tikety pro tenhle filtr.</p>`;
}

document.getElementById("supportTabs")?.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  document.querySelectorAll("#supportTabs button").forEach((b) => {
    const on = b === btn;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  supportTab = btn.dataset.supportTab;
  renderSupportList();
});

document.getElementById("supportList")?.addEventListener("submit", async (e) => {
  const form = e.target.closest("[data-reply-form]");
  if (!form) return;
  e.preventDefault();
  const ticketId = form.dataset.replyForm;
  const textarea = form.querySelector("textarea");
  const reply = textarea.value.trim();
  if (!reply) return;
  const btn = form.querySelector("button");
  btn.disabled = true;
  try {
    const result = await adminFetch("support-manage", { action: "reply", ticketId, reply });
    if (result.emailSent === false) {
      window.alert("Odpověď uložena, ale e-mail se nepodařilo odeslat (RESEND_API_KEY zatím není nastavený) — zákazník uvidí odpověď, jen mu nepřišel e-mail.");
    }
    await loadSupportTickets();
  } catch (err) {
    window.alert(err.message || "Odpověď se nepodařilo odeslat.");
    btn.disabled = false;
  }
});

document.getElementById("supportList")?.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-close-ticket]");
  if (!btn) return;
  btn.disabled = true;
  try {
    await adminFetch("support-manage", { action: "close", ticketId: btn.dataset.closeTicket });
    await loadSupportTickets();
  } catch (err) {
    window.alert(err.message || "Nepodařilo se uzavřít tiket.");
    btn.disabled = false;
  }
});

// ---------- Waitlist: fronta zájemců nad LAUNCH_CAPACITY ----------
let WAITLIST = [];

async function loadWaitlist() {
  try {
    const data = await adminFetch("waitlist-manage", { action: "list" });
    WAITLIST = data.waitlist || [];
    const pending = WAITLIST.filter((w) => !w.invited_at).length;
    const badge = document.getElementById("waitlistBadge");
    if (badge) {
      badge.hidden = !pending;
      badge.textContent = String(pending);
    }
    const statGrid = document.getElementById("waitlistStatGrid");
    if (statGrid) {
      const dstat = (label, value, green) => `
        <div class="dstat">
          <div class="lbl">${label}</div>
          <div class="val ${green ? "green" : ""}">${value}</div>
        </div>`;
      statGrid.innerHTML = data.capacity !== null
        ? dstat("Limit", data.capacity, false) +
          dstat("Prodáno", data.sold, false) +
          dstat("Volných míst", data.spotsLeft, true) +
          dstat("Na waitlistu", WAITLIST.length, false)
        : dstat("Limit", "Nenastaven (LAUNCH_CAPACITY)", false) +
          dstat("Na waitlistu", WAITLIST.length, false);
    }
    renderWaitlistList();
  } catch (e) {
    const el = document.getElementById("waitlistList");
    if (el) el.innerHTML = `<p class="bet-msg">Waitlist se nepodařilo načíst.</p>`;
  }
}

function renderWaitlistList() {
  const el = document.getElementById("waitlistList");
  if (!el) return;
  el.innerHTML = WAITLIST.length ? WAITLIST.map((w) => {
    const status = w.redeemed_at
      ? '<span class="tag win">koupil</span>'
      : w.invited_at
      ? '<span class="tag pend">pozván</span>'
      : '<span class="tag push">čeká</span>';
    return `<div class="k-row neutral">${esc(w.email)}${w.package_key ? ` · ${esc(w.package_key)}` : ""}
      <span class="n">${status} <span style="color:var(--text-muted);font-size:.75rem">${new Date(w.created_at).toLocaleString("cs-CZ")}</span>
      ${!w.invited_at ? ` <button class="btn btn-ghost" data-invite-waitlist="${esc(w.id)}" style="height:auto;padding:4px 10px">Pozvat</button>` : ""}</span>
    </div>`;
  }).join("") : `<p class="bet-msg">Waitlist je zatím prázdný.</p>`;
}

document.getElementById("waitlistList")?.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-invite-waitlist]");
  if (!btn) return;
  btn.disabled = true;
  btn.textContent = "Zvu…";
  try {
    const result = await adminFetch("waitlist-manage", { action: "invite", id: btn.dataset.inviteWaitlist });
    if (result.emailSent === false) {
      window.alert("Pozvánka uložena, ale e-mail se nepodařilo odeslat (RESEND_API_KEY zatím není nastavený) — musíte zájemce kontaktovat ručně.");
    }
    await loadWaitlist();
  } catch (err) {
    window.alert(err.message || "Pozvání se nepodařilo.");
    btn.disabled = false;
    btn.textContent = "Pozvat";
  }
});

document.getElementById("waitlistInviteNextBtn")?.addEventListener("click", async (e) => {
  const btn = e.target;
  btn.disabled = true;
  try {
    const result = await adminFetch("waitlist-manage", { action: "invite_batch", count: 5 });
    window.alert(`Pozváno: ${result.invited} (e-mail odeslán ${result.emailsSent}×).`);
    await loadWaitlist();
  } catch (err) {
    window.alert(err.message || "Pozvání se nepodařilo.");
  } finally {
    btn.disabled = false;
  }
});


// ---------- Náklady a čistý zisk (finance-manage) ----------
// Admin sem zapisuje marketing a další výdaje; z nich + z tržeb se počítá čistý zisk,
// který vidí investoři na stránce /investors (sdílená SQL funkce investor_stats).
let EXPENSES = [];
let EXP_EDIT = null;
const KIND_LABEL = { marketing: "Marketing", software: "Software", payroll: "Mzdy", legal: "Právní/účetní", other: "Ostatní" };
const usd2 = (n) => (Number(n) < 0 ? "−" : "") + "$" + Math.abs(Number(n) || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function expMsg(text, isErr) {
  const el = document.getElementById("expNoteMsg");
  if (!el) return;
  el.textContent = text || "";
  el.className = "auth-note mt" + (isErr ? " error" : "");
  el.hidden = !text;
}

async function loadExpenses() {
  try {
    const [list, pnl] = await Promise.all([adminFetch("finance-manage", { action: "expenses_list" }), adminFetch("finance-manage", { action: "pnl" })]);
    EXPENSES = list.expenses || [];
    const dstat = (label, value, cls) => `<div class="dstat"><div class="lbl">${label}</div><div class="val ${cls || ""}">${value}</div></div>`;
    const grid = document.getElementById("pnlGrid");
    if (grid) {
      grid.innerHTML =
        dstat("Hrubé tržby", usd2(pnl.gross)) +
        dstat("Čisté tržby (po poplatcích)", usd2(pnl.net_revenue)) +
        dstat("Marketing", usd2(pnl.marketing)) +
        dstat("Náklady celkem", usd2(pnl.costs)) +
        dstat("Výplaty partnerům", usd2(pnl.payouts)) +
        dstat("Čistý zisk", usd2(pnl.net_profit), pnl.net_profit >= 0 ? "green" : "red");
    }
    const total = document.getElementById("expTotal");
    if (total) total.textContent = `· ${EXPENSES.length} záznamů · ${usd2(list.total_usd)}`;
    renderExpensesTable();
  } catch (e) {
    const t = document.getElementById("expTable");
    if (t) t.innerHTML = `<tbody><tr><td class="bet-msg">Náklady se nepodařilo načíst: ${esc(e.message)}</td></tr></tbody>`;
  }
}

function renderExpensesTable() {
  const t = document.getElementById("expTable");
  if (!t) return;
  t.innerHTML = `<thead><tr><th>Datum</th><th>Kategorie</th><th>Popis</th><th>Částka</th><th>USD</th><th></th></tr></thead><tbody>` +
    (EXPENSES.length ? EXPENSES.map((x) => `<tr>
        <td>${esc(x.entry_date)}</td>
        <td><span class="tag ${x.kind === "marketing" ? "pend" : "push"}">${esc(KIND_LABEL[x.kind] || x.kind)}</span></td>
        <td>${esc(x.label || "—")}${x.note ? `<br><span style="color:var(--text-muted);font-size:.75rem">${esc(x.note)}</span>` : ""}</td>
        <td>${Number(x.amount).toLocaleString("cs-CZ", { maximumFractionDigits: 2 })} ${esc(x.currency)}</td>
        <td class="odds">${usd2(x.amount_usd)}</td>
        <td style="white-space:nowrap"><button class="btn btn-ghost" data-exp-edit="${esc(x.id)}" style="height:auto;padding:4px 10px">Upravit</button>
          <button class="btn btn-ghost" data-exp-del="${esc(x.id)}" style="height:auto;padding:4px 10px">Smazat</button></td>
      </tr>`).join("") : `<tr><td colspan="6" class="bet-msg">Zatím žádné náklady. Přidejte první pomocí formuláře výše.</td></tr>`) + "</tbody>";
}

function resetExpForm() {
  EXP_EDIT = null;
  const f = document.getElementById("expForm");
  if (!f) return;
  f.reset();
  document.getElementById("expDate").value = new Date().toISOString().slice(0, 10);
  document.getElementById("expSubmit").textContent = "Přidat";
  document.getElementById("expFormTitle").textContent = "Přidat náklad";
  document.getElementById("expCancel").hidden = true;
}

document.getElementById("expForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("expSubmit");
  const body = {
    action: EXP_EDIT ? "expense_update" : "expense_create",
    id: EXP_EDIT || undefined,
    entry_date: document.getElementById("expDate").value,
    kind: document.getElementById("expKind").value,
    amount: document.getElementById("expAmount").value,
    currency: document.getElementById("expCurrency").value,
    label: document.getElementById("expLabel").value,
    note: document.getElementById("expNote").value,
  };
  if (!body.entry_date || body.amount === "") { expMsg("Vyplňte datum a částku.", true); return; }
  btn.disabled = true;
  try {
    await adminFetch("finance-manage", body);
    expMsg(EXP_EDIT ? "Změny uloženy." : "Náklad přidán.", false);
    resetExpForm();
    await loadExpenses();
  } catch (err) {
    expMsg(err.message || "Uložení se nepodařilo.", true);
  } finally {
    btn.disabled = false;
  }
});
document.getElementById("expCancel")?.addEventListener("click", () => { resetExpForm(); expMsg("", false); });
document.getElementById("expTable")?.addEventListener("click", async (e) => {
  const edit = e.target.closest("[data-exp-edit]");
  const del = e.target.closest("[data-exp-del]");
  if (edit) {
    const x = EXPENSES.find((r) => r.id === edit.dataset.expEdit);
    if (!x) return;
    EXP_EDIT = x.id;
    document.getElementById("expDate").value = x.entry_date;
    document.getElementById("expKind").value = x.kind;
    document.getElementById("expAmount").value = x.amount;
    document.getElementById("expCurrency").value = x.currency;
    document.getElementById("expLabel").value = x.label || "";
    document.getElementById("expNote").value = x.note || "";
    document.getElementById("expSubmit").textContent = "Uložit změny";
    document.getElementById("expFormTitle").textContent = "Upravit náklad";
    document.getElementById("expCancel").hidden = false;
    document.getElementById("expForm").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (del) {
    if (!window.confirm("Opravdu smazat tento náklad? Čistý zisk se přepočítá.")) return;
    del.disabled = true;
    try {
      await adminFetch("finance-manage", { action: "expense_delete", id: del.dataset.expDel });
      await loadExpenses();
    } catch (err) {
      window.alert(err.message || "Smazání se nepodařilo.");
      del.disabled = false;
    }
  }
});
resetExpForm();

// ---------- Investoři a manažeři: přístupové odkazy ----------
let INVESTORS = [];
let INV_EDIT = null;

function invMsg(text, isErr) {
  const el = document.getElementById("invMsg");
  if (!el) return;
  el.textContent = text || "";
  el.className = "auth-note mt" + (isErr ? " error" : "");
  el.hidden = !text;
}

async function loadInvestors() {
  try {
    const data = await adminFetch("finance-manage", { action: "investors_list" });
    INVESTORS = data.investors || [];
    renderInvestors();
  } catch (e) {
    const el = document.getElementById("invList");
    if (el) el.innerHTML = `<p class="bet-msg">Investory se nepodařilo načíst: ${esc(e.message)}</p>`;
  }
}

function renderInvestors() {
  const el = document.getElementById("invList");
  if (!el) return;
  el.innerHTML = INVESTORS.length ? INVESTORS.map((i) => {
    const status = i.active ? '<span class="tag win">aktivní</span>' : '<span class="tag loss">zrušený</span>';
    const seen = i.last_viewed_at ? new Date(i.last_viewed_at).toLocaleString("cs-CZ") : "zatím nikdy";
    return `<div class="panel" style="margin-bottom:12px" data-inv="${esc(i.id)}">
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center">
        <div><b>${esc(i.name)}</b> ${status}${i.has_login ? "" : ' <span class="tag push">bez přihlášení</span>'}
          <div style="color:var(--text-muted);font-size:.8125rem">${esc(i.email || "—")} · přihlášení: fundly.games/investors · zobrazení: ${Number(i.views) || 0} · naposledy: ${esc(seen)}${i.note ? " · " + esc(i.note) : ""}</div></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn btn-ghost" data-inv-edit="${esc(i.id)}" style="height:auto;padding:5px 11px">Upravit</button>
          <button class="btn btn-ghost" data-inv-pass="${esc(i.id)}" style="height:auto;padding:5px 11px">Změnit heslo</button>
          <button class="btn btn-ghost" data-inv-toggle="${esc(i.id)}" style="height:auto;padding:5px 11px">${i.active ? "Zrušit přístup" : "Obnovit přístup"}</button>
          <button class="btn btn-ghost" data-inv-del="${esc(i.id)}" style="height:auto;padding:5px 11px">Smazat</button>
        </div>
      </div>
    </div>`;
  }).join("") : '<p class="bet-msg">Zatím nikdo nemá přístup. Vytvořte první účet formulářem výše.</p>';
}

function resetInvForm() {
  INV_EDIT = null;
  document.getElementById("invForm")?.reset();
  const sub = document.getElementById("invSubmit"); if (sub) sub.textContent = "Vytvořit přístup";
  const pf = document.getElementById("invPassField"); if (pf) pf.hidden = false;
  const ttl = document.getElementById("invFormTitle"); if (ttl) ttl.textContent = "Přidat investora / člena týmu";
  const c = document.getElementById("invCancel"); if (c) c.hidden = true;
}

document.getElementById("invForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("invName").value.trim();
  if (!name) { invMsg("Zadejte jméno.", true); return; }
  const email = document.getElementById("invEmail").value.trim();
  const pass = document.getElementById("invPass").value;
  if (!email) { invMsg("Zadejte e-mail (je to přihlašovací jméno).", true); return; }
  if (!INV_EDIT && pass.length < 8) { invMsg("Heslo musí mít aspoň 8 znaků.", true); return; }
  const btn = document.getElementById("invSubmit");
  btn.disabled = true;
  try {
    const body = { name, email, note: document.getElementById("invNote").value };
    const res = INV_EDIT
      ? await adminFetch("finance-manage", { action: "investor_update", id: INV_EDIT, ...body })
      : await adminFetch("finance-manage", { action: "investor_create", ...body, password: pass });
    invMsg(INV_EDIT ? "Změny uloženy." : "Účet vytvořen. Pošlete danému člověku adresu fundly.games/investors, e-mail a heslo (nejlépe každé jinou cestou).", false);
    resetInvForm();
    await loadInvestors();
  } catch (err) {
    invMsg(err.message || "Uložení se nepodařilo.", true);
  } finally {
    btn.disabled = false;
  }
});
document.getElementById("invCancel")?.addEventListener("click", () => { resetInvForm(); invMsg("", false); });

document.getElementById("invList")?.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-inv-edit],[data-inv-pass],[data-inv-toggle],[data-inv-del]");
  if (!b) return;
  const id = b.dataset.invEdit || b.dataset.invPass || b.dataset.invToggle || b.dataset.invDel;
  const inv = INVESTORS.find((x) => x.id === id);
  if (!inv) return;
  try {
    if (b.dataset.invEdit) {
      INV_EDIT = inv.id;
      document.getElementById("invName").value = inv.name || "";
      document.getElementById("invEmail").value = inv.email || "";
      document.getElementById("invNote").value = inv.note || "";
      document.getElementById("invPassField").hidden = true; // heslo se mění zvlášť tlačítkem "Změnit heslo"
      document.getElementById("invSubmit").textContent = "Uložit změny";
      document.getElementById("invFormTitle").textContent = "Upravit: " + inv.name;
      document.getElementById("invCancel").hidden = false;
      document.getElementById("invForm").scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (b.dataset.invPass) {
      const pw = window.prompt(`Nové heslo pro ${inv.name} (min. 8 znaků). Stávající přihlášení přestane platit.`);
      if (pw === null) return;
      if (pw.length < 8) { window.alert("Heslo musí mít aspoň 8 znaků."); return; }
      await adminFetch("finance-manage", { action: "investor_set_password", id: inv.id, password: pw });
      invMsg(`Heslo pro ${inv.name} bylo změněno.`, false);
    } else if (b.dataset.invToggle) {
      await adminFetch("finance-manage", { action: "investor_update", id: inv.id, active: !inv.active });
      await loadInvestors();
    } else if (b.dataset.invDel) {
      if (!window.confirm(`Smazat přístup a přihlašovací účet pro ${inv.name}?`)) return;
      await adminFetch("finance-manage", { action: "investor_delete", id: inv.id });
      await loadInvestors();
    }
  } catch (err) {
    window.alert(err.message || "Akce se nepodařila.");
  }
});

// přepneme render tabulky hráčů na reálná data (mock verze zůstává jako fallback)
const renderPlayersTableMock = renderPlayersTable;
renderPlayersTable = function () {
  if (!REAL) return renderPlayersTableMock();
  const rows = (REAL.recentAccounts || []).filter(
    (a) => playersFilter === "vse" || realStatus(a.state).filter === playersFilter
  );
  document.getElementById("playersTable").innerHTML = `
    <thead><tr><th>E-mail</th><th>Balíček</th><th>Fáze</th><th>Kapitál</th><th>Profit</th><th>Do další fáze</th><th>Riziko</th><th>Stav</th><th>Vytvořeno</th><th></th></tr></thead>
    <tbody>
      ${rows.length ? rows.map((a) => {
        const status = realStatus(a.state);
        const risk = a.risk_score == null ? null : Number(a.risk_score);
        const riskTag = risk == null ? "" : risk >= 100 ? "loss" : risk >= 30 ? "pend" : "win";
        const { profitHtml, toGoalHtml } = phaseProgressHtml(a);
        return `
        <tr class="row-player" data-acc="${esc(a.id)}" title="Otevřít detail hráče">
          <td>${esc(a.email)}</td>
          <td>${esc(a.package_key)}</td>
          <td>Fáze ${esc(a.phase)}</td>
          <td class="odds">${usd(Number(a.capital) || 0)}</td>
          <td class="odds">${profitHtml}</td>
          <td class="odds">${toGoalHtml}</td>
          <td>${risk == null ? '<span style="color:var(--text-muted)">—</span>' : `<span class="tag ${riskTag}" title="Rizikové skóre">${risk}</span>`}</td>
          <td><span class="tag ${status.tag}">${status.label}</span></td>
          <td style="color:var(--text-muted)">${new Date(a.created_at).toLocaleDateString("cs-CZ")}</td>
          <td>${a.state === "funded"
            ? `<button class="btn btn-ghost" data-payout="${esc(a.id)}" data-email="${esc(a.email)}">Vyplatit</button>`
            : a.state === "pending_approval"
            ? `<button class="btn btn-primary" data-approve-phase="${esc(a.id)}" data-pending-phase="${esc(a.pending_phase)}" data-email="${esc(a.email)}">Schválit</button>
               <button class="btn btn-ghost" data-reject-phase="${esc(a.id)}" data-email="${esc(a.email)}">Zamítnout</button>`
            : ""}</td>
        </tr>`;
      }).join("") : `<tr><td colspan="10">Žádné účty pro zvolený filtr.</td></tr>`}
    </tbody>`;
};

// ---------- detail hráče (klik na řádek tabulky) ----------
const playerModal = document.getElementById("playerModal");
const pmBody = document.getElementById("pmBody");

function closePlayerDetail() {
  if (playerModal) playerModal.hidden = true;
}

function openPlayerDetail(acc) {
  if (!playerModal || !REAL) return;
  const fmtDate = (d) => new Date(d).toLocaleString("cs-CZ");
  const fmtAmount = (p) => p.currency === "eur"
    ? `${(Number(p.amount) || 0).toLocaleString("en-US")} EUR`
    : p.currency === "czk"
    ? `${(Number(p.amount) || 0).toLocaleString("cs-CZ")} Kč`
    : usd(Number(p.amount) || 0);

  // všechny účty uživatele (hráč jich může mít několik) + jeho platby a payouty
  const accounts = (REAL.recentAccounts || []).filter((a) => a.email === acc.email);
  const accountIds = accounts.map((a) => String(a.id));
  const payments = (REAL.recentPayments || []).filter((p) => p.email === acc.email);
  const payouts = (REAL.recentPayouts || []).filter((p) => accountIds.includes(String(p.account_id)));

  // pole totalSpentUsd doplní edge funkce admin-stats (suma succeeded plateb v USD, per e-mail)
  const spent = acc.totalSpentUsd != null ? usd(Number(acc.totalSpentUsd) || 0) : "—";

  const infoRow = (k, v) => `<div class="pm-row"><span class="k">${k}</span><span class="v">${v}</span></div>`;
  const kycRow = (a) => {
    const kyc = a.kyc_status ?? "unknown";
    const tag = kyc === "verified" ? "win" : kyc === "failed" ? "loss" : "pend";
    const label = kyc === "verified" ? "Ověřeno" : kyc === "failed" ? "Zamítnuto" : "Neověřeno";
    return infoRow("KYC (Whop)", `<span class="tag ${tag}">${label}</span>`);
  };
  const flagTag = (f) =>
    `<span class="tag flag">${f === "arbitrage" ? "⚠ arbitrage" : f === "value" ? "⚠ value bet" : f === "email_mismatch" ? "⚠ jiný e-mail v checkoutu" : f === "multi_active" ? "⚠ 2. aktivní účet" : f === "reset_foreign" ? "⚠ reset cizího účtu" : f === "referral_email_mismatch" ? "⚠ sleva na jiný e-mail" : "⚠ " + esc(f)}</span>`;

  // jeden blok = jeden challenge účet vč. synchronizovaných pravidel
  const accBlock = (a) => {
    const status = realStatus(a.state);
    const synced = Boolean(a.synced_at);
    const flags = Array.isArray(a.flags) ? a.flags : [];
    const total = Number(a.tickets_total) || 0;
    const won = Number(a.tickets_won) || 0;
    const winrate = total ? Math.round((won / total) * 100) : 0;
    const profit = Number(a.profit) || 0;
    return `
    <div class="pm-acc">
      <div class="pm-acc-head">
        <span class="t">${esc(a.package_key || "?")} · ${usd(Number(a.capital) || 0)}</span>
        <span class="tag ${status.tag}">${status.label}</span>
      </div>
      <div class="pm-grid">
        ${infoRow("Fáze", `Fáze ${esc(a.phase ?? "—")}`)}
        ${kycRow(a)}
        ${infoRow("Vytvořeno", a.created_at ? fmtDate(a.created_at) : "—")}
      </div>
      ${a.state === "breached" && a.breach_reason
        ? `<div class="k-row loss" style="margin-top:10px">Porušení pravidel<span class="n">${esc(a.breach_reason)}</span></div>`
        : ""}
      ${a.state === "pending_approval"
        ? `<div class="k-row pend" style="margin-top:10px">Čeká na schválení přechodu do fáze ${esc(a.pending_phase === 3 ? "Funded" : a.pending_phase)}<span class="n">${a.pending_requested_at ? fmtDate(a.pending_requested_at) : ""}</span></div>`
        : ""}
      ${a.state === "pending_approval" && a.pending_phase === 3 && a.kyc_status !== "verified"
        ? `<div class="k-row loss" style="margin-top:10px">KYC nedokončeno — Funded nejde schválit<span class="n">Nasměrujte hráče na verification session ve Whopu</span></div>`
        : ""}
      ${a.admin_note ? `<div class="k-row neutral" style="margin-top:10px">Poznámka admina<span class="n">${esc(a.admin_note)}</span></div>` : ""}
      ${synced ? `
        <div class="pm-grid" style="margin-top:10px">
          ${infoRow("Zůstatek", usd(Number(a.phase_balance) || 0))}
          ${infoRow("Profit", `<span style="color:${profit >= 0 ? "var(--accent)" : "#ff9d9d"}">${profit >= 0 ? "+" : ""}${usd(profit)}</span>`)}
          ${infoRow("Kvalif. tikety", `${Number(a.qualifying_tickets) || 0} / 5`)}
          ${infoRow("Tikety (výherní)", `${total} (${won}) · ${winrate} %`)}
        </div>
        ${flags.length ? `
          <h4 class="pm-h">Zakázané strategie</h4>
          <div class="pm-flags">${flags.map(flagTag).join(" ")}</div>` : ""}
        ${a.betting_profile ? `
          <h4 class="pm-h">Sázkový profil</h4>
          <div class="pm-grid">
            ${infoRow("Top sporty", (a.betting_profile.topSports || []).map((x) => `${esc(x.name)} (${x.count})`).join(", ") || "—")}
            ${infoRow("Top ligy", (a.betting_profile.topLeagues || []).map((x) => `${esc(x.name)} (${x.count})`).join(", ") || "—")}
            ${infoRow("Prům. sázka", usd(Number(a.betting_profile.avgStake) || 0))}
            ${infoRow("Prům. kurz", (Number(a.betting_profile.avgOdds) || 0).toFixed(2))}
          </div>` : ""}
        ${a.risk_score != null ? `
          <h4 class="pm-h">Riziko</h4>
          <div class="pm-flags" style="align-items:center">
            <span class="tag ${Number(a.risk_score) >= 100 ? "loss" : Number(a.risk_score) >= 30 ? "pend" : "win"}">skóre ${Number(a.risk_score)} · ${a.watch_status === "hold" ? "HOLD" : a.watch_status === "watch" ? "SLEDOVAT" : "clear"}</span>
            <span class="pm-date">${Array.isArray(a.risk_reasons) && a.risk_reasons.length ? a.risk_reasons.map(esc).join(" · ") : "bez nálezů"}</span>
          </div>` : ""}
        <p class="pm-date" style="margin-top:8px">Poslední synchronizace: ${fmtDate(a.synced_at)}</p>
        <button class="btn btn-ghost" style="width:100%;margin-top:10px" data-show-tickets="${esc(a.id)}">Zobrazit tikety a průběh den po dni</button>
        <div id="ticketsDetail-${esc(a.id)}" class="pm-tickets-detail"></div>`
      : `<p class="pm-date" style="margin-top:10px">Zatím nesynchronizováno — statistiky pravidel se zobrazí po první synchronizaci z dashboardu hráče.</p>`}
      ${a.state === "funded"
        ? `<button class="btn btn-primary" style="width:100%;margin-top:12px" data-payout="${esc(a.id)}" data-email="${esc(a.email)}">Vyplatit</button>`
        : a.state === "pending_approval"
        ? `<div style="display:flex;gap:8px;margin-top:12px">
             <button class="btn btn-primary" style="flex:1" data-approve-phase="${esc(a.id)}" data-pending-phase="${esc(a.pending_phase)}" data-email="${esc(a.email)}">Schválit přechod</button>
             <button class="btn btn-ghost" style="flex:1" data-reject-phase="${esc(a.id)}" data-email="${esc(a.email)}">Zamítnout</button>
           </div>`
        : ""}
    </div>`;
  };

  pmBody.innerHTML = `
    <h3 class="pm-title" id="pmTitle">${esc(acc.email || "Hráč")}</h3>
    <div class="pm-grid">
      ${infoRow("Účty", String(accounts.length))}
      ${infoRow("Utratil celkem", spent)}
    </div>
    <p class="pm-date" style="margin-top:8px">Ověření identity probíhá přes Whop KYC — hráče nasměrujte na verification session z Whop dashboardu, stav se sem synchronizuje webhookem.</p>

    ${accounts.map(accBlock).join("")}

    <h4 class="pm-h">Platby</h4>
    <div class="k-rows">
      ${payments.length ? payments.map((p) => {
        const tag = p.status === "succeeded" ? "win" : p.status === "failed" ? "loss" : "pend";
        const label = p.status === "succeeded" ? "zaplaceno" : p.status === "failed" ? "selhalo" : esc(p.status);
        return `<div class="k-row neutral">${fmtAmount(p)} · ${esc(p.package_key || "?")}<span class="n"><span class="tag ${tag}">${label}</span> <span class="pm-date">${fmtDate(p.created_at)}</span></span></div>`;
      }).join("") : `<p class="bet-msg" style="padding:16px">Žádné platby.</p>`}
    </div>

    <h4 class="pm-h">Žádosti o výplatu</h4>
    <div class="k-rows">
      ${payouts.length ? payouts.map((p) => {
        const paid = p.status === "sent" || p.status === "paid";
        const tag = paid ? "win" : p.status === "failed" || p.status === "rejected" ? "loss" : "pend";
        const label = paid ? "vyplaceno" : p.status === "failed" ? "selhalo" : p.status === "rejected" ? "zamítnuto" : "čeká na schválení";
        return `<div class="k-row neutral">${usd(Number(p.amount) || 0)}${p.method ? ` · ${esc(p.method)}` : ""}<span class="n"><span class="tag ${tag}">${label}</span> <span class="pm-date">${fmtDate(p.created_at)}</span></span></div>`;
      }).join("") : `<p class="bet-msg" style="padding:16px">Žádné žádosti o výplatu.</p>`}
    </div>`;
  playerModal.hidden = false;
}

// klik na řádek otevře detail (tlačítko „Vyplatit“ v řádku detail neotevírá)
// funguje jak pro #playersTable, tak pro #problemsTable (starší flagovaný účet
// nemusí být mezi posledními 50 registracemi, proto fallback na problemAccounts)
document.addEventListener("click", (e) => {
  const row = e.target.closest("#playersTable tr[data-acc], #problemsTable tr[data-acc]");
  if (!row || e.target.closest("[data-payout], [data-approve-phase], [data-reject-phase]")) return;
  const acc = REAL && (
    (REAL.recentAccounts || []).find((x) => String(x.id) === row.dataset.acc) ||
    (REAL.problemAccounts || []).find((x) => String(x.id) === row.dataset.acc)
  );
  if (acc) openPlayerDetail(acc);
});

// zavření: křížek, klik na backdrop, Esc
if (playerModal) {
  document.getElementById("pmClose").addEventListener("click", closePlayerDetail);
  playerModal.addEventListener("click", (e) => {
    if (e.target === playerModal) closePlayerDetail();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !playerModal.hidden) closePlayerDetail();
  });
}

// rizikový účet → server vrátí needsConfirm, admin potvrdí a zavoláme znovu
async function payoutWithConfirm(payload) {
  const result = await adminFetch("whop-payout", payload);
  if (result && result.needsConfirm) {
    const why = (result.riskReasons || []).join(", ");
    if (!window.confirm(`Pozor: rizikové skóre ${result.riskScore}${why ? ` — ${why}` : ""}. Pokračovat?`)) {
      return null; // admin zrušil
    }
    return await adminFetch("whop-payout", { ...payload, confirmRisky: true });
  }
  return result;
}

// ---------- výplaty: tlačítko „Vyplatit“ u financovaného hráče ----------
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-payout]");
  if (!btn) return;
  const amount = window.prompt(`Částka k vyplacení pro ${btn.dataset.email} ($):`);
  if (amount === null) return;
  const value = Number(String(amount).replace(/\s/g, "").replace(",", "."));
  if (!Number.isFinite(value) || value <= 0) {
    window.alert("Zadejte platnou částku.");
    return;
  }
  if (!window.confirm(`Opravdu vyplatit ${usd(value)} hráči ${btn.dataset.email}?`)) return;
  btn.disabled = true;
  try {
    const result = await payoutWithConfirm({ accountId: btn.dataset.payout, amount: value });
    if (!result) { btn.disabled = false; return; }
    window.alert(`Výplata odeslána (transfer ${result.transferId || "—"}).`);
    await loadRealStats();
  } catch (err) {
    window.alert(err.message || "Výplata se nepodařila.");
    btn.disabled = false;
  }
});

// ---------- detail hráče: kompletní tikety + vývoj zůstatku den po dni ----------
// Dřív admin sekce ukazovala jen souhrny (počet tiketů, výherní podíl) —
// tohle na vyžádání (tlačítko "Zobrazit tikety a průběh") dotáhne úplnou
// historii přes admin-account-tickets a spočítá zůstatek po dnech, aby šlo
// před schválením přechodu do další fáze přesně vidět, jak k výsledku hráč došel.
function formatSelections(selections) {
  if (!Array.isArray(selections) || !selections.length) return "—";
  return selections.map((s) => {
    const teams = s.homeTeam && s.awayTeam ? `${s.homeTeam} – ${s.awayTeam}` : (s.league || s.sport || "?");
    const pick = s.pickLabel || s.field || s.marketName || "";
    const odd = s.oddValue ? `@${Number(s.oddValue).toFixed(2)}` : "";
    return `${esc(teams)}${pick ? ` (${esc(String(pick))})` : ""} ${odd}`.trim();
  }).join(" + ");
}

function ticketStatusTag(status) {
  const tag = status === "won" ? "win" : status === "lost" ? "loss" : status === "pending" ? "pend" : "neutral";
  const label = status === "won" ? "výhra" : status === "lost" ? "prohra" : status === "pending" ? "čeká" : status === "push" ? "push" : status === "cashedout" ? "cash out" : esc(status);
  return `<span class="tag ${tag}">${label}</span>`;
}

// Server equity historii nedrží (jen klientský localStorage) — den po dni
// se proto dopočítá tady z jednotlivých vyřízených tiketů, počínaje
// baseline aktuální fáze (phase_baseline/phase_started_at, nebo počáteční
// kapitál, chybí-li — starší účty bez baseline sloupce).
function computeDailyBalances(account, tickets) {
  const baseline = Number(account.phase_baseline ?? account.capital) || 0;
  const settled = tickets
    .filter((t) => t.settled_at && t.status !== "pending")
    .slice()
    .sort((a, b) => new Date(a.settled_at) - new Date(b.settled_at));
  let running = baseline;
  const days = [];
  let cur = null;
  settled.forEach((t) => {
    const day = String(t.settled_at).slice(0, 10);
    const delta = (Number(t.payout) || 0) - (Number(t.stake) || 0);
    running += delta;
    if (!cur || cur.date !== day) {
      cur = { date: day, count: 0, net: 0, endBalance: running };
      days.push(cur);
    }
    cur.count += 1;
    cur.net += delta;
    cur.endBalance = running;
  });
  return { baseline, days };
}

async function loadAccountTickets(accountId) {
  return adminFetch("admin-account-tickets", { accountId });
}

function renderTicketsDetail(container, data) {
  const { account, tickets } = data;
  const { baseline, days } = computeDailyBalances(account, tickets);
  const dayRows = days.length
    ? days.map((d) => `
        <tr>
          <td>${new Date(d.date).toLocaleDateString("cs-CZ")}</td>
          <td>${d.count}</td>
          <td style="color:${d.net >= 0 ? "var(--accent)" : "#ff9d9d"}">${d.net >= 0 ? "+" : ""}${usd(Math.round(d.net))}</td>
          <td class="odds">${usd(Math.round(d.endBalance))}</td>
        </tr>`).join("")
    : `<tr><td colspan="4">Zatím žádné vyřízené tikety.</td></tr>`;

  const ticketRows = tickets.length
    ? tickets.slice().reverse().map((t) => `
        <tr>
          <td style="color:var(--text-muted)">${new Date(t.placed_at).toLocaleString("cs-CZ")}</td>
          <td>${formatSelections(t.selections)}</td>
          <td class="odds">${usd(Number(t.stake) || 0)}</td>
          <td class="odds">${(Number(t.combined_odds) || 1).toFixed(2)}</td>
          <td>${ticketStatusTag(t.status)}</td>
          <td class="odds">${t.payout != null ? usd(Number(t.payout)) : "—"}</td>
        </tr>`).join("")
    : `<tr><td colspan="6">Žádné tikety.</td></tr>`;

  container.innerHTML = `
    <h4 class="pm-h">Průběh po dnech <span class="pm-date">(baseline aktuální fáze: ${usd(baseline)})</span></h4>
    <div class="table-scroll"><table class="ticket-table">
      <thead><tr><th>Den</th><th>Tikety</th><th>Netto</th><th>Zůstatek</th></tr></thead>
      <tbody>${dayRows}</tbody>
    </table></div>
    <h4 class="pm-h" style="margin-top:16px">Všechny tikety (${tickets.length})</h4>
    <div class="table-scroll"><table class="ticket-table">
      <thead><tr><th>Podáno</th><th>Selekce</th><th>Vklad</th><th>Kurz</th><th>Stav</th><th>Výplata</th></tr></thead>
      <tbody>${ticketRows}</tbody>
    </table></div>`;
}

document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-show-tickets]");
  if (!btn) return;
  const accountId = btn.dataset.showTickets;
  const container = document.getElementById(`ticketsDetail-${accountId}`);
  if (!container) return;
  btn.disabled = true;
  const prevLabel = btn.textContent;
  btn.textContent = "Načítám…";
  try {
    const data = await loadAccountTickets(accountId);
    renderTicketsDetail(container, data);
    btn.remove();
  } catch (err) {
    container.innerHTML = `<p class="bet-msg">${esc(err.message || "Tikety se nepodařilo načíst.")}</p>`;
    btn.disabled = false;
    btn.textContent = prevLabel;
  }
});

// ---------- fáze: schválení/zamítnutí čekajícího přechodu (Phase 1 → 2 → Funded) ----------
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-approve-phase]");
  if (!btn) return;
  const pendingPhase = Number(btn.dataset.pendingPhase);
  const label = pendingPhase === 3 ? "Funded" : `Fáze ${pendingPhase}`;
  if (!window.confirm(`Schválit přechod hráče ${btn.dataset.email} do ${label}? Účet se resetuje na čerstvý start této fáze.`)) return;
  btn.disabled = true;
  try {
    await adminFetch("approve-phase", { accountId: btn.dataset.approvePhase, action: "approve" });
    window.alert(`Přechod do ${label} schválen.`);
    await loadRealStats();
  } catch (err) {
    window.alert(err.message || "Schválení se nepodařilo.");
    btn.disabled = false;
  }
});

document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-reject-phase]");
  if (!btn) return;
  const note = window.prompt(`Důvod zamítnutí pro ${btn.dataset.email} (volitelné):`, "");
  if (note === null) return;
  btn.disabled = true;
  try {
    await adminFetch("approve-phase", { accountId: btn.dataset.rejectPhase, action: "reject", note: note || null });
    window.alert("Přechod zamítnut, hráč pokračuje ve stávající fázi.");
    await loadRealStats();
  } catch (err) {
    window.alert(err.message || "Zamítnutí se nepodařilo.");
    btn.disabled = false;
  }
});

// ---------- výplaty: schválení čekající žádosti z „Poslední výplaty“ ----------
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-approve-payout]");
  if (!btn) return;
  const amount = Number(btn.dataset.amount);
  if (!window.confirm(`Opravdu schválit a vyplatit ${usd(amount)} (žádost #${String(btn.dataset.approvePayout).slice(0, 8)})?`)) return;
  btn.disabled = true;
  try {
    const result = await payoutWithConfirm({
      accountId: btn.dataset.account,
      amount,
      payoutId: btn.dataset.approvePayout,
    });
    if (!result) { btn.disabled = false; return; }
    window.alert(`Výplata odeslána (transfer ${result.transferId || "—"}).`);
    await loadRealStats();
  } catch (err) {
    window.alert(err.message || "Výplata se nepodařila.");
    btn.disabled = false;
  }
});

// ---------- výplaty: zamítnutí čekající žádosti ----------
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-reject-payout]");
  if (!btn) return;
  if (!window.confirm(`Opravdu zamítnout žádost #${String(btn.dataset.rejectPayout).slice(0, 8)}? Peníze se nikam nepřesunou.`)) return;
  btn.disabled = true;
  try {
    await adminFetch("whop-payout", {
      accountId: btn.dataset.account,
      amount: 0,
      payoutId: btn.dataset.rejectPayout,
      action: "reject",
    });
    await loadRealStats();
  } catch (err) {
    window.alert(err.message || "Zamítnutí se nepodařilo.");
    btn.disabled = false;
  }
});

// ---------- Affiliate: kódy + konverze (jen reálná data, mock nemá) ----------
const AFF_PLAN_LABELS = {
  all: "Všechny balíčky",
  starter: "Starter",
  standard: "Standard",
  advanced: "Advanced",
  pro: "Pro",
  elite: "Elite",
};

function affNoteShow(msg, isError) {
  const note = document.getElementById("affNote");
  if (!note) return;
  note.textContent = msg;
  note.className = isError ? "auth-note mt error" : "auth-note mt";
  note.hidden = false;
}

function renderAffiliate() {
  const table = document.getElementById("affCodesTable");
  const conv = document.getElementById("affConversions");
  if (!table || !conv) return;

  const codes = (REAL && REAL.affiliateCodes) || [];
  table.innerHTML = `
    <thead><tr><th>Kód</th><th>Balíček</th><th>Sleva</th><th>Provize</th><th>Limit</th><th>Použito</th><th>Vlastník</th><th>Stav</th><th></th></tr></thead>
    <tbody>
      ${codes.length ? codes.map((c) => `
        <tr>
          <td class="odds"><b>${esc(c.code)}</b></td>
          <td>${esc(AFF_PLAN_LABELS[c.plan_key] || c.plan_key)}</td>
          <td class="odds">${Number(c.discount_pct)} %</td>
          <td class="odds">${Number(c.commission_pct)} %</td>
          <td class="odds">${c.usage_limit ?? "∞"}</td>
          <td class="odds">${Number(c.used) || 0}</td>
          <td style="color:var(--text-muted)">${esc(c.owner_email)}</td>
          <td><span class="tag ${c.active ? "win" : "loss"}">${c.active ? "aktivní" : "archivován"}</span></td>
          <td style="white-space:nowrap">${c.active ? `<button class="btn btn-ghost" data-aff-edit="${esc(c.id)}">Upravit</button> <button class="btn btn-ghost" data-aff-archive="${esc(c.id)}" data-code="${esc(c.code)}">Archivovat</button>` : ""}</td>
        </tr>`).join("")
      : `<tr><td colspan="9">${REAL ? "Zatím žádné affiliate kódy." : "Odemkněte admin klíčem pro načtení kódů."}</td></tr>`}
    </tbody>`;

  const conversions = (REAL && REAL.promoConversions) || [];
  conv.innerHTML = conversions.length
    ? conversions.map((p) => {
        const amt = p.currency === "eur"
          ? `${(Number(p.amount) || 0).toLocaleString("cs-CZ")} EUR`
          : `$${(Number(p.amount) || 0).toLocaleString("en-US")}`;
        const when = new Date(p.created_at).toLocaleString("cs-CZ");
        return `<div class="k-row neutral">${esc(p.email || "—")} · ${esc(p.package_key || "?")} · kód <b>${esc(p.promo_code)}</b><span class="n">${amt} <span class="pm-date">${when}</span></span></div>`;
      }).join("")
    : `<p class="bet-msg">${REAL ? "Zatím žádné konverze přes promo kód." : "Odemkněte admin klíčem pro načtení konverzí."}</p>`;
}

// úprava kódu: formulář se přepne do edit módu (kód a balíček zůstávají zamčené,
// Whop u promo kódu mění jen status, takže změna slevy/limitu kód ve Whop založí znovu)
let affEditId = null;
function affExitEditMode() {
  affEditId = null;
  const f = document.getElementById("affForm");
  if (f) f.reset();
  ["affCode", "affPlan"].forEach((id) => { const el = document.getElementById(id); if (el) el.disabled = false; });
  const title = document.getElementById("affFormTitle");
  if (title) title.textContent = "Nový affiliate kód";
  const submit = document.getElementById("affSubmit");
  if (submit) submit.textContent = "Vytvořit kód ve Whop";
  const cancel = document.getElementById("affCancelEdit");
  if (cancel) cancel.style.display = "none";
}
function affEnterEditMode(c) {
  affEditId = c.id;
  document.getElementById("affCode").value = c.code;
  document.getElementById("affPlan").value = c.plan_key;
  document.getElementById("affDiscount").value = c.discount_pct;
  document.getElementById("affCommission").value = c.commission_pct;
  document.getElementById("affLimit").value = c.usage_limit ?? "";
  document.getElementById("affOwner").value = c.owner_email;
  ["affCode", "affPlan"].forEach((id) => { document.getElementById(id).disabled = true; });
  document.getElementById("affFormTitle").textContent = `Upravit kód ${c.code}`;
  document.getElementById("affSubmit").textContent = "Uložit změny";
  document.getElementById("affCancelEdit").style.display = "";
  affNoteShow("Změna slevy nebo limitu ve Whop vypne starý kód a založí nový se stejným názvem. Provize a e-mail vlastníka se mění jen u nás.");
  document.getElementById("affForm").scrollIntoView({ behavior: "smooth", block: "start" });
}
document.addEventListener("click", (e) => {
  if (e.target.closest("#affCancelEdit")) { affExitEditMode(); return; }
  const btn = e.target.closest("[data-aff-edit]");
  if (!btn) return;
  const c = ((REAL && REAL.affiliateCodes) || []).find((x) => String(x.id) === btn.dataset.affEdit);
  if (c) affEnterEditMode(c);
});

// vytvoření kódu: edge funkce affiliate-manage založí promo kód ve Whop + záznam u nás
const affForm = document.getElementById("affForm");
if (affForm) {
  affForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("affSubmit");
    btn.disabled = true;
    try {
      if (affEditId) {
        const res = await adminFetch("affiliate-manage", {
          action: "update",
          id: affEditId,
          discountPct: document.getElementById("affDiscount").value,
          commissionPct: document.getElementById("affCommission").value,
          usageLimit: document.getElementById("affLimit").value,
          ownerEmail: document.getElementById("affOwner").value,
        });
        affNoteShow(res && res.whopRecreated
          ? "Kód upraven — sleva/limit se ve Whop změnily (starý kód vypnut, nový založen se stejným názvem)."
          : "Kód upraven.");
        affExitEditMode();
      } else {
        await adminFetch("affiliate-manage", {
          action: "create",
          code: document.getElementById("affCode").value,
          planKey: document.getElementById("affPlan").value,
          discountPct: document.getElementById("affDiscount").value,
          commissionPct: document.getElementById("affCommission").value,
          usageLimit: document.getElementById("affLimit").value,
          ownerEmail: document.getElementById("affOwner").value,
        });
        affNoteShow("Kód vytvořen ve Whop i u nás.");
        affForm.reset();
      }
      await loadRealStats();
    } catch (err) {
      affNoteShow(err.message || (affEditId ? "Kód se nepodařilo upravit." : "Kód se nepodařilo vytvořit."), true);
    } finally {
      btn.disabled = false;
    }
  });
}

// archivace kódu (Whop DELETE /promo_codes/{id} + vypnutí active u nás)
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-aff-archive]");
  if (!btn) return;
  if (!window.confirm(`Opravdu archivovat kód ${btn.dataset.code}? Zákazníci ho už nepoužijí.`)) return;
  btn.disabled = true;
  try {
    await adminFetch("affiliate-manage", { action: "archive", id: btn.dataset.affArchive });
    await loadRealStats();
  } catch (err) {
    window.alert(err.message || "Archivace se nepodařila.");
    btn.disabled = false;
  }
});

renderAffiliate(); // prázdný stav do přihlášení admina

// ---------- init: přihlášený admin rovnou načte reálná data ----------
if (adminBackendReady()) {
  (async () => {
    const token = await getSessionToken().catch(() => null);
    if (token) {
      // aktivní session — zkusíme rovnou načíst; při „Nemáte oprávnění" zpět na formulář
      loadRealStats().catch((err) => renderAdminGate(err.message));
    } else {
      renderAdminGate();
    }
  })();
}

// ---------- Vlastní zápasy (custom-events-manage) ----------
// Sporty / zápasy mimo zdroj kurzů (wrestling — RAF, …). Admin přidá zápas s kurzy, po konci
// zapíše výsledek; tikety vyhodnotí cron settle-tickets (do ~10 min).
let CE_ROWS = [];
let CE_EDIT = null;
const ceEsc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function ceMsg(text, isErr) {
  const el = document.getElementById("ceMsg");
  if (!el) return;
  el.textContent = text || "";
  el.className = "auth-note mt" + (isErr ? " error" : "");
  el.hidden = !text;
}
// ISO (UTC) → hodnota pro <input type="datetime-local"> v místním čase a zpět
const toLocalInput = (iso) => { const d = new Date(iso); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };

async function loadCustomEvents() {
  const list = document.getElementById("ceList");
  if (!list) return;
  try {
    const data = await adminFetch("custom-events-manage", { action: "list" });
    CE_ROWS = data.rows || [];
    const sel = document.getElementById("ceSport");
    if (sel && data.sports) {
      const cur = sel.value || "wrestling";
      sel.innerHTML = Object.entries(data.sports).map(([k, v]) => `<option value="${k}">${ceEsc(v)}</option>`).join("");
      sel.value = cur;
    }
    renderCustomEvents();
  } catch (err) {
    list.innerHTML = `<p class="t-meta">Zápasy se nepodařilo načíst: ${ceEsc(err.message)}</p>`;
  }
}

function renderCustomEvents() {
  const list = document.getElementById("ceList");
  if (!CE_ROWS.length) { list.innerHTML = `<p class="t-meta">Zatím žádné vlastní zápasy.</p>`; return; }
  const now = Date.now();
  list.innerHTML = CE_ROWS.map((r) => {
    const ev = r.event || {};
    const o = ev.bookmakers?.Fundly?.[0]?.odds?.[0] || {};
    const start = new Date(ev.date);
    const started = start.getTime() <= now;
    const settled = ev.status === "settled";
    const RES = { home: `vyhrál ${ev.home}`, away: `vyhrál ${ev.away}`, draw: "remíza", void: "zrušeno (vklady vráceny)" };
    const state = settled ? `✅ Výsledek: ${ceEsc(RES[ev.result] || ev.result || "zapsán")}`
      : started ? "⏳ Probíhá / čeká na výsledek" : (r.active ? "🟢 V nabídce" : "⚪ Skryto");
    const odds = [o.home, o.draw, o.away].filter(Boolean).join(" / ");
    const actions = settled ? "" : started
      ? `<select class="input" data-ce-res="${r.id}" style="max-width:240px"><option value="">Zapsat výsledek…</option>
           <option value="home">Vyhrál ${ceEsc(ev.home)}</option><option value="away">Vyhrál ${ceEsc(ev.away)}</option>
           ${o.draw ? `<option value="draw">Remíza</option>` : ""}<option value="void">Zrušeno / remíza — vrátit vklady</option></select>`
      : `<button class="btn btn-ghost" data-ce-edit="${r.id}">Upravit</button>
         <button class="btn btn-ghost" data-ce-hide="${r.id}" data-active="${r.active ? "0" : "1"}">${r.active ? "Skrýt" : "Zobrazit"}</button>`;
    return `<div class="k-row" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">
      <div>
        <b>${ceEsc(ev.home)} vs ${ceEsc(ev.away)}</b>
        <div class="t-meta">${ceEsc(ev.sport?.name || r.sport)} · ${ceEsc(ev.league?.name || "")} · ${start.toLocaleString("cs-CZ", { dateStyle: "medium", timeStyle: "short" })} · kurzy ${ceEsc(odds)}</div>
        <div class="t-meta">${state} · tikety: ${r.tickets} (otevřené ${r.pending}, vklady $${Number(r.pendingStake || 0).toLocaleString("en-US")})</div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${actions}</div>
    </div>`;
  }).join("");
}

function resetCeForm() {
  CE_EDIT = null;
  document.getElementById("ceForm").reset();
  document.getElementById("ceSport").value = "wrestling";
  document.getElementById("ceSubmit").textContent = "Přidat zápas";
  document.getElementById("ceFormTitle").textContent = "Přidat zápas";
  document.getElementById("ceCancel").hidden = true;
}

document.getElementById("ceForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const v = (id) => document.getElementById(id).value.trim();
  const dateVal = v("ceDate");
  if (!v("ceHome") || !v("ceAway") || !dateVal || !v("ceOddsHome") || !v("ceOddsAway")) {
    ceMsg("Vyplňte oba soupeře, začátek a kurzy 1 a 2.", true); return;
  }
  const btn = document.getElementById("ceSubmit");
  btn.disabled = true;
  try {
    await adminFetch("custom-events-manage", {
      action: "upsert", id: CE_EDIT || undefined,
      sport: v("ceSport"), league: v("ceLeague"), home: v("ceHome"), away: v("ceAway"),
      date: new Date(dateVal).toISOString(),
      oddsHome: v("ceOddsHome"), oddsDraw: v("ceOddsDraw") || undefined, oddsAway: v("ceOddsAway"),
    });
    ceMsg(CE_EDIT ? "Změny uloženy." : "Zápas přidán — hráči ho uvidí v dashboardu.", false);
    resetCeForm();
    await loadCustomEvents();
  } catch (err) {
    ceMsg(err.message || "Uložení se nepodařilo.", true);
  } finally {
    btn.disabled = false;
  }
});
document.getElementById("ceCancel")?.addEventListener("click", () => { resetCeForm(); ceMsg("", false); });

document.getElementById("ceList")?.addEventListener("click", async (e) => {
  const edit = e.target.closest("[data-ce-edit]");
  const hide = e.target.closest("[data-ce-hide]");
  if (edit) {
    const r = CE_ROWS.find((x) => x.id === edit.dataset.ceEdit);
    if (!r) return;
    const ev = r.event || {};
    const o = ev.bookmakers?.Fundly?.[0]?.odds?.[0] || {};
    CE_EDIT = r.id;
    document.getElementById("ceSport").value = r.sport;
    document.getElementById("ceLeague").value = ev.league?.name || "";
    document.getElementById("ceHome").value = ev.home || "";
    document.getElementById("ceAway").value = ev.away || "";
    document.getElementById("ceDate").value = toLocalInput(ev.date);
    document.getElementById("ceOddsHome").value = o.home || "";
    document.getElementById("ceOddsDraw").value = o.draw || "";
    document.getElementById("ceOddsAway").value = o.away || "";
    document.getElementById("ceSubmit").textContent = "Uložit změny";
    document.getElementById("ceFormTitle").textContent = "Upravit zápas";
    document.getElementById("ceCancel").hidden = false;
    document.getElementById("ceForm").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (hide) {
    hide.disabled = true;
    try {
      await adminFetch("custom-events-manage", { action: "hide", id: hide.dataset.ceHide, active: hide.dataset.active === "1" });
      await loadCustomEvents();
    } catch (err) { window.alert(err.message || "Nepodařilo se."); hide.disabled = false; }
  }
});

document.getElementById("ceList")?.addEventListener("change", async (e) => {
  const sel = e.target.closest("[data-ce-res]");
  if (!sel || !sel.value) return;
  const r = CE_ROWS.find((x) => x.id === sel.dataset.ceRes);
  const label = sel.options[sel.selectedIndex].textContent;
  if (!window.confirm(`Zapsat výsledek „${label}“ pro ${r?.event?.home} vs ${r?.event?.away}?\n\nOtevřené tikety (${r?.pending ?? 0}) se podle něj vyhodnotí a výsledek už nepůjde změnit.`)) { sel.value = ""; return; }
  sel.disabled = true;
  try {
    await adminFetch("custom-events-manage", { action: "result", id: sel.dataset.ceRes, winner: sel.value });
    await loadCustomEvents();
  } catch (err) { window.alert(err.message || "Nepodařilo se."); sel.disabled = false; sel.value = ""; }
});

