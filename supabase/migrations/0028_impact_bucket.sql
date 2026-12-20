-- Bucket public « impact » (photos et vidéos de la page /impact).
-- Il existait déjà en production, créé à la main depuis le dashboard : cette
-- migration le déclare pour qu'une base neuve (environnement de test) soit
-- identique. Sans effet sur une base où il existe déjà.
insert into storage.buckets (id, name, public, file_size_limit)
values ('impact', 'impact', true, 52428800)
on conflict (id) do nothing;
