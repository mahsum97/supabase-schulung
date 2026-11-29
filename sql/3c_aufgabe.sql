-- MODUL 3c: Eure Aufgabe
-- Jeder darf nur die EIGENEN Notizen ändern und löschen.
-- Ersetzt die drei Platzhalter ??? und führt das Skript aus.
--
--   using      prüft die vorhandene Zeile: Darf ich sie anfassen?
--   with check prüft die neue Zeile:       Darf sie danach so aussehen?

create policy "Nutzer ändern eigene Notizen"
on public.notes for update
to authenticated
using (???)
with check (???);

create policy "Nutzer löschen eigene Notizen"
on public.notes for delete
to authenticated
using (???);
