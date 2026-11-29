-- MODUL 3a: Row Level Security (RLS) einschalten
-- Danach in der App auf "Neu laden" klicken: Es ist keine Notiz mehr zu sehen.
-- Solange es keine Regel (Policy) gibt, ist alles verboten.

alter table public.notes enable row level security;
