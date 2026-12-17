-- ┌─────────────────────────────────────────────────────────────────────┐
-- │ 0025 — Verrouillage sécurité : RPC SECURITY DEFINER + RLS manquante │
-- ├─────────────────────────────────────────────────────────────────────┤
-- │ Audit du 17/12/2026. Deux trous exploitables avec la seule clé anon │
-- │ (publique, présente dans le bundle du site) :                       │
-- │                                                                     │
-- │ 1. Les 4 fonctions SECURITY DEFINER de `public` étaient exécutables │
-- │    par tout le monde (privilège EXECUTE accordé par défaut à        │
-- │    PUBLIC, et à anon/authenticated par les default privileges       │
-- │    Supabase). Un appel direct à /rest/v1/rpc/… permettait de        │
-- │    passer une commande en `paid` sans payer, de gonfler             │
-- │    reserved_slots (faux « complet ») ou de le remettre à zéro.      │
-- │                                                                     │
-- │ 2. 4 tables n'avaient jamais eu la RLS activée : lecture ET         │
-- │    écriture ouvertes à anon (données perso de la liste d'attente    │
-- │    et des affiliés, création d'affiliés, désinscriptions en masse). │
-- │                                                                     │
-- │ Aucun impact applicatif : tout le code (routes API, pages admin,    │
-- │ webhook Stripe, lib/resend, scripts/) accède à ces fonctions et     │
-- │ tables via le client service role, qui contourne la RLS et garde    │
-- │ le droit EXECUTE accordé ci-dessous.                                │
-- │                                                                     │
-- │ Idempotente : peut être rejouée sans effet de bord.                 │
-- └─────────────────────────────────────────────────────────────────────┘

begin;

-- ─── 1. Fonctions : exécution réservée au service role ──────────────────
-- `set search_path` : bonne pratique pour toute fonction SECURITY DEFINER
-- (empêche le détournement via un objet homonyme dans un autre schéma).

revoke execute on function public.decrement_slots(integer)
  from public, anon, authenticated;
grant execute on function public.decrement_slots(integer) to service_role;
alter function public.decrement_slots(integer) set search_path = public;

revoke execute on function public.decrement_slots_by(integer, integer)
  from public, anon, authenticated;
grant execute on function public.decrement_slots_by(integer, integer) to service_role;
alter function public.decrement_slots_by(integer, integer) set search_path = public;

revoke execute on function public.release_slots(integer, integer)
  from public, anon, authenticated;
grant execute on function public.release_slots(integer, integer) to service_role;
alter function public.release_slots(integer, integer) set search_path = public;

revoke execute on function public.mark_paid_and_reserve(text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.mark_paid_and_reserve(text, integer, integer) to service_role;
alter function public.mark_paid_and_reserve(text, integer, integer) set search_path = public;

-- ─── 2. RLS sur les tables qui ne l'avaient pas ─────────────────────────
-- Activée SANS policy : anon et authenticated n'ont plus aucun accès,
-- le service role continue de tout lire/écrire.

alter table public.waitlist              enable row level security;
alter table public.affiliates            enable row level security;
alter table public.affiliate_conversions enable row level security;
alter table public.email_unsubscribes    enable row level security;

commit;

-- ─── Vérification (à lancer après la migration, lecture seule) ──────────
-- Attendu : rls_active = true sur TOUTES les tables de public, et
-- appelable_par_anon = false sur toutes les fonctions listées.
--
--   select relname as table_name, relrowsecurity as rls_active
--   from pg_class
--   where relnamespace = 'public'::regnamespace and relkind = 'r'
--   order by 1;
--
--   select proname as fonction,
--          has_function_privilege('anon', oid, 'execute')          as appelable_par_anon,
--          has_function_privilege('authenticated', oid, 'execute') as appelable_par_authenticated
--   from pg_proc
--   where pronamespace = 'public'::regnamespace and prosecdef;
--
-- ─── Pour les prochaines migrations ─────────────────────────────────────
-- Toute nouvelle table : `enable row level security` dans la même migration.
-- Toute nouvelle fonction SECURITY DEFINER : `revoke execute … from public,
-- anon, authenticated` + `grant execute … to service_role` + `set search_path`.
