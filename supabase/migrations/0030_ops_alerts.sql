-- Journal des alertes de panne envoyées aux administrateurs.
-- Une ligne par problème : la clé primaire garantit un seul message par
-- problème, même si Stripe rejoue un événement ou si le contrôle quotidien
-- retombe dessus. La ligne est posée AVANT l'envoi et retirée s'il échoue.
create table if not exists public.ops_alerts (
  key        text primary key,
  title      text not null,
  created_at timestamptz not null default now()
);

-- Aucune policy : seul le service role (serveur) lit et écrit.
alter table public.ops_alerts enable row level security;
