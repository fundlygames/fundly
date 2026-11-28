# fundly — agent guide

> Migrated from Claude Code `.superpowers` session context for Kimi Code.

## Project

Functional betting simulation + prop-firm dashboard. Static site.
GitHub repo: `fundlygames/fundly` (migrated from the old `matejc-beep/fundly`), deployed via GitHub Pages at the custom domain https://fundly.games/
Local dir: kept under its original working-copy name for compatibility.
Archived React/Supabase (Lovable) version: repo `matejc-beep/betflow-react-archive` — NOT in active use.

## Key files

- `index.html` — landing / package picker
- `dashboard.html` — prop-firm dashboard
- `js/packages.js` — shared package config consumed by both `index.html` and `dashboard.html`
- `js/config.js` — Supabase URL + anon key (placeholders until deploy); `fundlyBackendEnabled()` gates all backend features
- `js/whop.js` — `FundlyCheckout.buy` / `FundlyAuth` (lazy-loads supabase-js from CDN)
- `js/main.js` — landing interactions
- `js/dashboard.js` — dashboard logic
- `admin.html` — admin view (admin-key unlock loads real data via edge functions)
- `supabase/` — backend: migrations + edge functions (whop-checkout, whop-webhook, admin-stats, meta-ads-spend, whop-payout, request-payout, affiliate-manage, affiliate-stats)
- `docs/WHOP-SETUP.md` — Whop/Supabase deployment guide (Czech)
- `docs/superpowers/` — plan + design specs

## Packages

One-time fee (no subscription). USD price; the Czech site charges CZK (`priceCzk`). Source of truth:
`js/packages.js` (mirrored in `supabase/functions/_shared/packages.ts`).

| Key | Name | Simulated capital | Price | Price CZK |
|---|---|---|---|---|
| starter | Starter | $2,000 | $70 | 1 400 Kč |
| standard | Standard | $10,000 | $199 | 4 200 Kč |
| advanced | Advanced | $25,000 | $400 | 8 500 Kč (top) |
| pro | Pro | $50,000 | $700 | 14 200 Kč |
| elite | Elite | $100,000 | $1,250 | 28 400 Kč |

Plus `activation` ($80 one-time fee for Partner/funded accounts, env `WHOP_PLAN_ACTIVATION`).
Promo code NEWFUNDLY −30 %; reset after a breach = 40 % of the price.

Rules (see `packageMeta()` in js/packages.js; enforced server-side since the 2026-11-28 audit):
- Phase 1 target = +10 % of capital, Phase 2 = +5 %, 30 days per phase
- Max. total loss −10 %: static in Phases 1–2, trailing from the high-water mark on the Partner account
- Max. daily loss −4 % (UTC day); max. entry per tip 1.5 % of capital; odds 1.00–8.00
- Qualifying tips = 5 successful tips with net profit ≥ 0.5 % of capital per phase / per reward
- Partner rewards: 80 % of Partner-phase profit, one-time +5 % buffer, max $4,000 per request, 14 days between rewards
- Bookmaker feed: odds-api.io (Bet365 + iFortuna CZ, max 2 on the current plan)
- Admin access: Supabase Auth + `admin_users` table (migration 006), functions accept admin JWT or x-admin-key

## Completed work (as of final review)

Branch `feature/functional-betting-dashboard` — all 7 tasks + final review fixes complete.

- Shared package config
- Portfolio state / capital progress / phase logic
- Bet placement, ticket settlement, recent tickets
- Prop-firm dashboard redesign
- Auth redirect flow
- UI polish and review fixes

## Known issues / deferred items

- Zisk / Do cíle can look contradictory right after a phase advance.
- Pending stakes count as a loss in `netProfit` until settled.
- Equity history / event-status cache grows unbounded.
- "Nejprve se přihlaste" message is misleading if `localStorage` is disabled.
- "Min. tiketů: 7" copy is unenforced.

## How to verify locally

```bash
cd <project-root>
python3 -m http.server 8791
```

Open `http://localhost:8791/index.html` and `http://localhost:8791/dashboard.html`.
