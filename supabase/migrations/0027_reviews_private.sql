-- ┌─────────────────────────────────────────────────────────────────────┐
-- │ 0027 — Table reviews : plus de lecture directe avec la clé publique │
-- ├─────────────────────────────────────────────────────────────────────┤
-- │ La policy de 0004 ouvrait la lecture des avis approuvés à anon et   │
-- │ authenticated, sur toutes les colonnes, y compris `email`.          │
-- │                                                                     │
-- │ Le site n'en a pas besoin : toutes les lectures (home, /commander,  │
-- │ JSON-LD, admin) passent par le service role et ne sélectionnent     │
-- │ jamais `email` côté public. On supprime donc la policy : la RLS     │
-- │ reste active sans policy, seul le service role accède à la table.   │
-- │                                                                     │
-- │ Idempotente.                                                        │
-- └─────────────────────────────────────────────────────────────────────┘

drop policy if exists "Anyone can read approved reviews" on public.reviews;

alter table public.reviews enable row level security;
