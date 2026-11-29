-- MODUL 5: Ablage für Bilder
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
