-- 049_rate_limits.sql — počítadlo volání veřejných funkcí podle IP (audit S8).
-- Klíč obsahuje jen hash IP (ne samotnou adresu). Okno je pevné: první volání ho otevře,
-- po uplynutí se počítá znovu od nuly. Volá jen service role z edge funkcí.

create table if not exists public.rate_limits (
  key text primary key,
  window_start timestamptz not null default now(),
  hits integer not null default 0
);
alter table public.rate_limits enable row level security;
revoke all on public.rate_limits from anon, authenticated;

-- Atomicky započítá jedno volání; vrátí true, když je v limitu.
create or replace function public.rate_limit_hit(p_key text, p_max integer, p_window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  n integer;
begin
  insert into public.rate_limits as r (key, window_start, hits)
  values (p_key, now(), 1)
  on conflict (key) do update
    set hits = case when r.window_start < now() - make_interval(secs => p_window_seconds) then 1 else r.hits + 1 end,
        window_start = case when r.window_start < now() - make_interval(secs => p_window_seconds) then now() else r.window_start end
  returning hits into n;
  return n <= p_max;
end $$;

revoke all on function public.rate_limit_hit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.rate_limit_hit(text, integer, integer) to service_role;

-- staré záznamy se mažou (volá account-maintenance jednou denně)
create or replace function public.rate_limits_cleanup()
returns void language sql security definer set search_path = public as $$
  delete from public.rate_limits where window_start < now() - interval '2 days';
$$;
revoke all on function public.rate_limits_cleanup() from public, anon, authenticated;
grant execute on function public.rate_limits_cleanup() to service_role;

-- denní úklid (pg_cron)
select cron.schedule('rate-limits-cleanup', '17 4 * * *', 'select public.rate_limits_cleanup()');
