-- ACHTUNG: Löscht die Tabelle notes mit allen Notizen. Nur im Schulungsprojekt verwenden!
-- Konten, der Bucket und hochgeladene Bilder bleiben. Die lassen sich im Dashboard löschen.

drop table if exists public.likes; -- nur vorhanden, wenn ihr die Bonusaufgabe gemacht habt
drop table if exists public.notes;
drop policy if exists "Bilder in eigenen Ordner hochladen" on storage.objects;
drop policy if exists "Eigene Bilder finden" on storage.objects;
drop policy if exists "Eigene Bilder löschen" on storage.objects;
