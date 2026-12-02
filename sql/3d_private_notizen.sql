-- MODUL 3d: Private Notizen
-- Schritt 1: Das ganze Skript ausführen. Es macht die neueste Notiz eines Nutzers privat.
-- Das zweite Konto sieht sie TROTZDEM noch: Mehrere Regeln sind mit ODER verknüpft,
-- und die alte Regel mit using (true) erlaubt weiterhin alles.

alter table public.notes add column is_private boolean not null default false;

create policy "Öffentliche und eigene Notizen lesen"
on public.notes for select
to authenticated
using (not is_private or (select auth.uid()) = user_id);

update public.notes set is_private = true
where id = (select id from public.notes where user_id is not null order by created_at desc limit 1);

-- Schritt 2: Nur diese Zeile (ohne --) ausführen. Jetzt sieht nur noch der Besitzer die Notiz.
-- drop policy "Angemeldete lesen alle Notizen" on public.notes;
