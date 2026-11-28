-- 051_signup_ip.sql — „čerstvá registrace" při nákupu jen ze stejné sítě (audit N8).
-- whop-webhook dřív nechal heslo každému neověřenému účtu založenému < 20 min před platbou.
-- Kdo s přesným načasováním založil účet s cizím e-mailem těsně před nákupem oběti, ponechal
-- si přístup k zaplacenému účtu. Teď se k registraci uloží hash IP (preview-signup,
-- checkout-welcome-email) a výjimka „čerstvá registrace" platí jen při shodě s IP checkoutu.

create or replace function public.recent_signup_user_id(p_email text, p_minutes int)
returns uuid language sql security definer set search_path = public, auth as $$
  select id from auth.users
   where lower(email) = lower(p_email) and created_at > now() - make_interval(mins => p_minutes)
   order by created_at desc limit 1
$$;
revoke all on function public.recent_signup_user_id(text, int) from public, anon, authenticated;
grant execute on function public.recent_signup_user_id(text, int) to service_role;
