-- 047_audit_fixes.sql — opravy z auditu 28. 11. 2026 (docs/AUDIT.md)
--
-- S1: challenge účet si pamatuje platbu, ze které vznikl (whop_payment_id) — webhook podle
--     toho pozná, že při opakovaném doručení účet ještě chybí (a založí ho), a unikátní
--     index zabrání dvěma účtům z jedné platby při souběžném doručení.
-- V2: refundace / chargeback najde účet podle téhle platby a zavře ho.
-- S2: nejvýš jedna čekající žádost o odměnu na účet (souběžné requesty) + stav "processing"
--     pro výplatu, která se právě posílá (whop-payout ho nastaví atomicky před převodem).

alter table public.challenge_accounts add column if not exists whop_payment_id text;
create unique index if not exists challenge_accounts_whop_payment_uidx
  on public.challenge_accounts (whop_payment_id) where whop_payment_id is not null;

-- Unikátní index jen když v datech nejsou duplicity (jinak by migrace spadla) — duplicity
-- by bylo potřeba nejdřív vyřešit ručně v adminu.
do $$
begin
  if not exists (
    select 1 from public.payouts where status = 'pending' group by account_id having count(*) > 1
  ) then
    create unique index if not exists payouts_one_pending_uidx
      on public.payouts (account_id) where status = 'pending';
  else
    raise notice 'payouts_one_pending_uidx: duplicitní pending žádosti — index nevytvořen';
  end if;
end $$;

create index if not exists tickets_account_placed_idx on public.tickets (account_id, placed_at);
