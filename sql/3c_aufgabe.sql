-- MODUL 3c: Jeder darf nur die EIGENEN Notizen ändern und löschen.
--   using      prüft die vorhandene Zeile: Darf ich sie anfassen?
--   with check prüft die neue Zeile:       Darf sie danach so aussehen?
-- Überlegt zuerst selbst. Kopiert dann das SQL zwischen /* und */ in den SQL Editor.

create policy "Nutzer ändern eigene Notizen"
on public.notes for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Nutzer löschen eigene Notizen"
on public.notes for delete
to authenticated
using ((select auth.uid()) = user_id);

