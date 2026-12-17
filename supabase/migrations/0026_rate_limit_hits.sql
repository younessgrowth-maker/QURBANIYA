-- ┌─────────────────────────────────────────────────────────────────────┐
-- │ 0026 — Compteur de limite de débit partagé                          │
-- ├─────────────────────────────────────────────────────────────────────┤
-- │ Utilisé par lib/rate-limit.ts (recherche vidéo, création de         │
-- │ commande, liste d'attente, validation de code parrain).             │
-- │ Remplace les compteurs en mémoire, qui étaient par instance         │
-- │ serverless et donc contournables.                                   │
-- │                                                                     │
-- │ Le code tolère l'absence de cette table (repli en mémoire) : la     │
-- │ migration peut être appliquée avant ou après le déploiement.        │
-- │ `key` contient une IP ou un email : les lignes sont purgées après   │
-- │ 24 h par le code.                                                   │
-- └─────────────────────────────────────────────────────────────────────┘

create table if not exists public.rate_limit_hits (
  id         bigint generated always as identity primary key,
  key        text not null,
  created_at timestamptz not null default now()
);

create index if not exists rate_limit_hits_key_created_idx
  on public.rate_limit_hits (key, created_at desc);

create index if not exists rate_limit_hits_created_idx
  on public.rate_limit_hits (created_at);

-- RLS activée sans policy : accès service role uniquement.
alter table public.rate_limit_hits enable row level security;
