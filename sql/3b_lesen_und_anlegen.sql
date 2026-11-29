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
