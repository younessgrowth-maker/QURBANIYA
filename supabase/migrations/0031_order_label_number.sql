-- Numéro d'étiquette DÉFINITIF par commande.
--
-- Avant : le numéro était la position de la commande dans la liste des
-- commandes payées, recalculée à chaque affichage. Un remboursement entre
-- l'impression des étiquettes et l'envoi des vidéos décalait tous les numéros
-- suivants : une vidéo pouvait être associée au mauvais client.
--
-- Maintenant : le numéro est attribué une fois, au passage en `paid`, et ne
-- change plus. Un numéro remboursé n'est jamais réattribué.

alter table public.orders add column if not exists label_number integer;

-- Commandes déjà payées : on fige le numéro affiché jusqu'ici.
with numbered as (
  select id, row_number() over (partition by season order by created_at, id) as n
  from public.orders
  where payment_status = 'paid'
)
update public.orders o
  set label_number = numbered.n
  from numbered
  where numbered.id = o.id and o.label_number is null;

create unique index if not exists orders_season_label_number_key
  on public.orders (season, label_number);

-- Trigger plutôt que dans mark_paid_and_reserve : couvre aussi une commande
-- passée en `paid` à la main.
create or replace function public.assign_order_label_number()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.payment_status = 'paid' and new.label_number is null then
    -- Deux paiements simultanés de la même saison passent l'un après l'autre.
    perform pg_advisory_xact_lock(hashtext('orders.label_number'), new.season);
    select coalesce(max(o.label_number), 0) + 1
      into new.label_number
      from public.orders o
      where o.season = new.season;
  end if;
  return new;
end;
$$;

revoke execute on function public.assign_order_label_number() from public, anon, authenticated;

drop trigger if exists orders_assign_label_number on public.orders;
create trigger orders_assign_label_number
  before insert or update of payment_status on public.orders
  for each row execute function public.assign_order_label_number();
