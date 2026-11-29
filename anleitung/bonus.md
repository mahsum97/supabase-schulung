# Bonusaufgaben

Für alle, die schneller fertig sind. Die Reihenfolge ist egal.

## 1. Die Datenbank prüft mit (5 Minuten)

Die Tabelle erlaubt nur vier Farben. Ändert in `createNote` die Farbe kurz auf einen falschen Wert:

```js
return supabase.from('notes').insert({ ...note, color: 'lila' }).select().single()
```

Was steht im Protokoll? Welche Zeile in `sql/1_datenbank.sql` ist dafür zuständig? Macht die Änderung danach rückgängig.

## 2. Suchen und filtern (10 Minuten)

Zeigt in `loadNotes` nur Notizen, in denen „Supabase“ vorkommt. Baustein: `.ilike('content', '%Supabase%')`

Zeigt danach nur gelbe Notizen und höchstens drei Stück. Bausteine: `.eq('color', 'yellow')` und `.limit(3)`

## 3. Likes mit einer zweiten Tabelle (20 Minuten)

Hier lernt ihr Beziehungen zwischen Tabellen kennen. Modul 3 muss fertig sein.

```sql
create table public.likes (
  note_id bigint not null references public.notes (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  primary key (note_id, user_id) -- höchstens ein Like pro Person und Notiz
);

alter table public.likes enable row level security;
grant select, insert, delete on public.likes to authenticated;

create policy "Angemeldete sehen alle Likes"
on public.likes for select to authenticated
using (true);

create policy "Nutzer vergeben eigene Likes"
on public.likes for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Nutzer entfernen eigene Likes"
on public.likes for delete to authenticated
using ((select auth.uid()) = user_id);
```

Ladet die Anzahl der Likes zusammen mit den Notizen. Supabase erkennt die Beziehung am Fremdschlüssel:

```js
return supabase.from('notes').select('*, likes(count)').order('created_at', { ascending: false })
```

Die Anzahl steht dann in `note.likes[0].count`. Baut in `src/components/NoteCard.jsx` eine Anzeige und einen Like-Knopf ein. Zum Speichern reicht `supabase.from('likes').insert({ note_id: note.id })`.

Realtime schickt nur die Notiz selbst ohne Likes. Greift deshalb mit `note.likes?.[0]?.count ?? 0` auf die Anzahl zu. Nach „Neu laden“ stimmt sie wieder.

## 4. Bilder hochladen mit Storage (20 Minuten)

Modul 3 muss fertig sein.

1. Führt [`sql/bonus_storage.sql`](../sql/bonus_storage.sql) aus. Das legt den Bucket `note-images` mit drei Regeln an. Habt ihr `komplett.sql` ausgeführt, gibt es ihn schon.
2. Löst die Aufgaben **B1** und **B2** in [`src/exercises/bonus-storage.js`](../src/exercises/bonus-storage.js). Die Lösung bekommt ihr mit `npm run loesung -- bonus`.
3. Hängt ein harmloses Testbild an eine Notiz (höchstens 2 MB, keine internen Bilder). Sucht es danach im Dashboard unter **Storage**. Es liegt in einem Ordner mit eurer Nutzer-ID.
4. **Experiment:** Ändert den Pfad in B1 kurz zu `` `fremder-ordner/${crypto.randomUUID()}` ``. Die Regel verhindert den Upload. Macht die Änderung danach rückgängig.

> **Achtung:** Der Bucket ist öffentlich. Wer den Link hat, sieht das Bild.

## 5. Private Bilder (15 Minuten)

Aufgabe 4 muss fertig sein. Stellt den Bucket `note-images` im Dashboard auf **privat**. Die Bilder werden nicht mehr angezeigt. Seht euch in der Doku [`createSignedUrl`](https://supabase.com/docs/reference/javascript/file-buckets-createsignedurl) an:

- Wie lange soll ein Link gültig sein?
- Unsere Leseregel gilt nur für den eigenen Ordner. Wie müsste sie aussehen, damit alle Angemeldeten die Bilder sehen?
- `createSignedUrl` ist asynchron. Was müsst ihr in `NoteImage` ändern?

## 6. Der Bot begrüßt euch (10 Minuten)

Modul 5 muss fertig sein. Der Bot soll euren Anzeigenamen nennen. Er steht in `ctx.userClaims?.userMetadata?.display_name`.

- Den Anzeigenamen kann jeder selbst ändern. Warum ist das für eine Begrüßung in Ordnung, für Rechte aber nicht?
- Die Notiz darf höchstens 280 Zeichen lang sein. Was macht ihr bei einem sehr langen Namen?

Veröffentlicht `pinnwand-bot` danach noch einmal im Dashboard.

## Zum Weiterlesen

- [Edge Functions](https://supabase.com/docs/guides/functions): mehr zu eigenem Servercode, zum Beispiel für Zahlungen oder Webhooks
- [Database Webhooks](https://supabase.com/docs/guides/database/webhooks): auch als Migration, mit Schlüsseln aus dem Vault
- [Functions nach Zeitplan starten](https://supabase.com/docs/guides/functions/schedule-functions)
- [Lokale Entwicklung und Migrationen](https://supabase.com/docs/guides/local-development): Änderungen an der Datenbank mit Git verwalten
- [TypeScript-Typen erzeugen](https://supabase.com/docs/guides/api/rest/generating-types)
- [Checkliste für den echten Betrieb](https://supabase.com/docs/guides/deployment/going-into-prod)
