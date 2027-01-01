-- Après l'achat : messages de suivi envoyés à la main depuis /admin, accord du
-- client pour WhatsApp, et état des messages envoyés par l'API officielle.

-- Le client a demandé à recevoir aussi ses vidéos sur WhatsApp (case du
-- formulaire, jamais cochée d'avance). Sans accord : email seul.
alter table public.orders
  add column if not exists whatsapp_consent boolean not null default false;

-- Une ligne par (commande, message) : la clé primaire garantit qu'un client ne
-- reçoit jamais deux fois le même message, même si deux envois tournent en même
-- temps. La ligne est posée AVANT l'envoi et retirée si l'envoi échoue.
create table if not exists public.order_message_sends (
  order_id uuid not null references public.orders(id) on delete cascade,
  kind     text not null,
  sent_at  timestamptz not null default now(),
  primary key (order_id, kind)
);

-- Messages WhatsApp partis par l'API de Meta. `status` est mis à jour par le
-- webhook : accepted, sent, delivered, read ou failed.
create table if not exists public.whatsapp_messages (
  id         text primary key,
  order_id   uuid references public.orders(id) on delete cascade,
  kind       text not null,
  status     text not null default 'accepted',
  error      text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists whatsapp_messages_order_id_idx on public.whatsapp_messages (order_id);

-- Aucune policy : seul le service role (serveur) lit et écrit.
alter table public.order_message_sends enable row level security;
alter table public.whatsapp_messages  enable row level security;
