-- Provenance de chaque commande, pour savoir quel canal vend réellement
-- (Google, ChatGPT, publicité…). Un mot et un nom de campagne, rien de plus.
alter table public.orders
  add column if not exists traffic_source text,
  add column if not exists traffic_campaign text;

comment on column public.orders.traffic_source is
  'Provenance du visiteur à l''arrivée sur le site (google, chatgpt, direct…).';
comment on column public.orders.traffic_campaign is
  'utm_campaign à l''arrivée, pour une publicité.';
