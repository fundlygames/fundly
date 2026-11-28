-- 050_mfa_server_trust.sql — důvěryhodná zařízení pro 2FA zapisuje jen server (audit S6).
-- Dřív si hráč řádek vložil sám (politika "for all"), takže 2FA přeskočil kdokoli s heslem.
-- Teď: token zařízení vydá edge funkce mfa-device až po zadání kódu (session aal2), v DB je
-- jen jeho SHA-256. Staré záznamy bez tokenu neplatí (hráč zadá kód ještě jednou).

alter table public.mfa_trusted_devices add column if not exists token_hash text;
delete from public.mfa_trusted_devices where token_hash is null;
create index if not exists mfa_trusted_devices_token_idx on public.mfa_trusted_devices (user_id, token_hash);

drop policy if exists "users manage their own trusted devices" on public.mfa_trusted_devices;
revoke all on public.mfa_trusted_devices from anon, authenticated;
