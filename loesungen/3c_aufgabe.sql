-- MODUL 3c: Lösung

create policy "Nutzer ändern eigene Notizen"
on public.notes for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Nutzer löschen eigene Notizen"
on public.notes for delete
to authenticated
using ((select auth.uid()) = user_id);
