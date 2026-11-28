-- 048_account_column_grants.sql — hráč si přes API přečte jen "svoje" sloupce účtu (audit N2).
-- RLS politika (001_whop.sql) mu dovolí jen vlastní řádek, ale dřív i všechny sloupce —
-- včetně risk_score, risk_reasons, watch_status, admin_note, signup_ip, payment_fingerprint.
-- Podvodník tak viděl, co na něj systém zachytil. Teď sloupcové granty: vidí jen to, co
-- dashboard / certifikát opravdu čte. Edge funkce (service role) to neovlivní.

revoke select on public.challenge_accounts from anon, authenticated;

do $$
declare
  wanted text[] := array[
    'id', 'user_id', 'email', 'package_key', 'capital', 'phase', 'pending_phase', 'pending_requested_at',
    'state', 'flags', 'created_at', 'phase_started_at', 'phase_bonus_days', 'phase_baseline',
    'phase1_completed_at', 'phase2_completed_at', 'funded_at', 'phase_balance', 'profit', 'hwm',
    'qualifying_tickets', 'tickets_total', 'tickets_won', 'last_payout_at', 'last_ticket_at',
    'breach_reason', 'day_start_date', 'day_start_balance', 'inactivity_warned_7', 'inactivity_warned_13',
    'nickname', 'leaderboard_opt_in', 'synced_at', 'payout_method', 'kyc_status'
  ];
  cols text;
begin
  select string_agg(quote_ident(column_name), ', ')
    into cols
    from information_schema.columns
   where table_schema = 'public' and table_name = 'challenge_accounts' and column_name = any (wanted);
  execute format('grant select (%s) on public.challenge_accounts to authenticated', cols);
end $$;
