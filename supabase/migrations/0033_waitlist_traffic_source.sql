-- Provenance de chaque inscription à la liste d'attente, comme pour les
-- commandes (0032). La colonne `source` dit déjà quel formulaire a servi.
alter table public.waitlist
  add column if not exists traffic_source text,
  add column if not exists traffic_campaign text;

comment on column public.waitlist.traffic_source is
  'Provenance du visiteur à l''arrivée sur le site (google, instagram, whatsapp, direct…).';
comment on column public.waitlist.traffic_campaign is
  'utm_campaign à l''arrivée, pour une publication ou une publicité.';
