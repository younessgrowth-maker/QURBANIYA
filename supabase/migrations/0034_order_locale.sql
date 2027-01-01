-- Langue dans laquelle la commande a été passée : les emails (confirmation,
-- rappel, vidéo, remboursement) partent dans cette langue.
alter table public.orders
  add column if not exists locale text not null default 'fr';

comment on column public.orders.locale is
  'Langue du parcours de commande (fr, en). Décide de la langue des emails.';
