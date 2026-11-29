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
  ('Willkommen auf der Team-Pinnwand!', 'yellow', 'System'),
  ('Diese Notiz gehört niemandem. Das wird in Modul 3 wichtig.', 'blue', 'System'),
  ('Supabase ist im Kern eine ganz normale Postgres-Datenbank.', 'green', 'System');
