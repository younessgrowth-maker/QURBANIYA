-- Journal des annonces envoyées (ouverture d'une édition, etc.).
-- Une ligne par (campagne, email) : la clé primaire garantit qu'une même
-- personne ne reçoit jamais deux fois la même annonce, même si l'envoi est
-- relancé ou lancé deux fois en parallèle. La ligne est posée AVANT l'envoi
-- et retirée si l'envoi échoue.
create table if not exists public.announcement_sends (
  campaign text not null,
  email    text not null,
  audience text not null,
  sent_at  timestamptz not null default now(),
  primary key (campaign, email)
);

-- Aucune policy : seul le service role (serveur) lit et écrit.
alter table public.announcement_sends enable row level security;
