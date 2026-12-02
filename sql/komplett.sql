-- ALLES AUF EINMAL (nur in einem frischen Projekt, sonst vorher zuruecksetzen.sql)
-- Bei einer Warnung wegen RLS unverändert ausführen: RLS wird unten eingeschaltet.
-- Functions, Secret und Webhook legt ihr im Dashboard an (siehe anleitung/module.md).

-- MODUL 1: Tabelle für die Pinnwand
-- Komplett in den SQL-Editor kopieren und ausführen.
-- Falls der Editor wegen fehlendem RLS warnt: für diese Übung bewusst OHNE RLS ausführen.

create table public.notes (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  content     text not null check (char_length(content) between 1 and 280),
  color       text not null default 'yellow' check (color in ('yellow', 'green', 'blue', 'pink')),
  author_name text not null default 'Unbekannt' check (char_length(author_name) between 1 and 40),
  image_path  text,
  -- auth.uid() ist die ID des angemeldeten Nutzers. Ohne Anmeldung bleibt das Feld leer.
  user_id     uuid default auth.uid() references auth.users (id) on delete cascade
);

-- NUR FÜR DIE ÜBUNG: Die Tabelle bleibt erst einmal ungeschützt. Das ändern wir in Modul 3.
alter table public.notes disable row level security;

-- Ohne GRANT ist eine neue Tabelle über die API nicht erreichbar.
-- anon = nicht angemeldet, authenticated = angemeldet
grant select, insert, update, delete on public.notes to anon, authenticated;

insert into public.notes (content, color, author_name) values
  ('Willkommen auf der Pinnwand!', 'yellow', 'System'),
  ('Diese Notiz gehört niemandem. Das wird in Modul 3 wichtig.', 'blue', 'System'),
  ('Supabase ist im Kern eine ganz normale Postgres-Datenbank.', 'green', 'System');

-- MODUL 3a: Row Level Security (RLS) einschalten
-- Danach in der App auf "Neu laden" klicken: Es ist keine Notiz mehr zu sehen.
-- Solange es keine Regel (Policy) gibt, ist alles verboten.

alter table public.notes enable row level security;

-- MODUL 3b: Lesen und Anlegen erlauben

-- Alle Angemeldeten dürfen alle Notizen lesen.
create policy "Angemeldete lesen alle Notizen"
on public.notes for select
to authenticated
using (true);

-- Angemeldete dürfen Notizen anlegen, aber nur unter der eigenen Nutzer-ID.
create policy "Angemeldete legen eigene Notizen an"
on public.notes for insert
to authenticated
with check ((select auth.uid()) = user_id);

-- Wer nicht angemeldet ist, braucht gar keinen Zugriff mehr auf die Tabelle.
revoke all on public.notes from anon;

create policy "Nutzer ändern eigene Notizen"
on public.notes for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Nutzer löschen eigene Notizen"
on public.notes for delete
to authenticated
using ((select auth.uid()) = user_id);

alter table public.notes add column is_private boolean not null default false;

create policy "Öffentliche und eigene Notizen lesen"
on public.notes for select
to authenticated
using (not is_private or (select auth.uid()) = user_id);

drop policy "Angemeldete lesen alle Notizen" on public.notes;

-- MODUL 4: Der Server darf Notizen anlegen
-- Der Secret Key arbeitet mit der Rolle service_role. Sie umgeht RLS, braucht aber trotzdem einen GRANT.
-- Wir erlauben nur das Anlegen, denn mehr brauchen unsere Functions nicht.

grant insert on public.notes to service_role;

-- BONUS: Ablage für Bilder
-- Der Bucket ist öffentlich: Wer den Link kennt, sieht das Bild.
-- Deshalb bitte keine internen Bilder hochladen.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'note-images', 'note-images', true, 2097152, -- höchstens 2 MB
  array['image/png', 'image/jpeg', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

-- Dateien werden mit denselben Regeln geschützt wie Tabellen.
-- Der erste Ordner im Pfad muss die eigene Nutzer-ID sein.
create policy "Bilder in eigenen Ordner hochladen"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'note-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Eigene Bilder finden"
on storage.objects for select
to authenticated
using (
  bucket_id = 'note-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

create policy "Eigene Bilder löschen"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'note-images'
  and (storage.foldername(name))[1] = (select auth.uid())::text
);
