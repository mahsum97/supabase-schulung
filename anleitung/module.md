# Anleitung

**So funktioniert es:** In `src/exercises/` ersetzt ihr die Zeilen mit `todo(...)`. Nach dem Speichern aktualisiert sich die App von selbst. Das **Protokoll** rechts in der App zeigt, was Supabase antwortet.

**Ihr hängt fest?** Schaut in die [Hilfe](hilfe.md) oder setzt die Lösung ein, zum Beispiel mit `npm run loesung -- 1`. Euer Stand wird vorher in `meine-versuche/` gesichert.

Im Dashboard können einzelne Menüpunkte inzwischen etwas anders heißen.

---

## Modul 0: Einrichten

**Ziel:** Die App ist mit eurem eigenen Supabase-Projekt verbunden.

1. Meldet euch im [Supabase-Dashboard](https://supabase.com/dashboard) an und klickt auf **New project**.
2. Wählt diese Einstellungen:
   - **Name:** `pinnwand-` und euer Vorname
   - **Datenbank-Passwort:** automatisch erzeugen lassen und im Passwortmanager speichern
   - **Region:** Frankfurt. Wird nur eine grobe Region angeboten, nehmt Europa.
   - **Data API:** eingeschaltet lassen. Die übrigen Voreinstellungen bleiben, wie sie sind.
3. Während das Projekt entsteht (meist wenige Minuten), richtet ihr das Repo ein:

   ```bash
   git clone https://github.com/mahsum97/supabase-schulung.git
   cd supabase-schulung
   npm install
   npm run check
   ```

4. Klickt im Dashboard oben auf **Connect**. Kopiert die **Projekt-URL** und den **Publishable Key** in die Datei `.env.local`:

   ```ini
   VITE_SUPABASE_URL=https://abc123.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

5. Prüft die Verbindung und startet die App:

   ```bash
   npm run check
   npm run dev
   ```

6. Öffnet http://localhost:5173.

**Geschafft, wenn** `npm run check` mit „Alles bereit“ endet und im Protokoll „Aufgabe 1a ist noch offen“ steht. Die Hinweise zur fehlenden Tabelle und zu „Confirm email“ sind jetzt noch normal.

---

## Modul 1: Datenbank und API

**Ziel:** Notizen laden, anlegen, ändern und löschen, ohne eigenes Backend.

1. Öffnet im Dashboard den **SQL Editor** und kopiert den Inhalt von [`sql/1_datenbank.sql`](../sql/1_datenbank.sql) hinein. Klickt auf **Run**.
   > Warnt der Editor, weil RLS fehlt? Führt das Skript trotzdem **ohne RLS** aus. Wir brauchen die Lücke gleich für ein Experiment und schließen sie in Modul 3.
2. Seht euch die Tabelle `notes` im **Table Editor** an.
3. Löst die Aufgaben **1a bis 1d** in [`src/exercises/1-database.js`](../src/exercises/1-database.js). Aufgabe 1a machen wir gemeinsam.
4. Probiert in der App alles aus. Seht euch dazu in den Entwicklertools des Browsers (F12) unter **Netzwerk** die Anfragen an `/rest/v1/notes` an. Das ist die API, die Supabase aus der Tabelle erzeugt.

**Experiment:** Was kann ein Fremder, der nur eure URL und den öffentlichen Schlüssel kennt?

```bash
npm run anonym
```

Klickt danach in der App auf **Neu laden**. Überlegt gemeinsam: Wie könnte man das verhindern?

**Geschafft, wenn** ihr Notizen anlegen, umfärben und löschen könnt und die Notiz vom „Fremden“ auftaucht.

---

## Modul 2: Anmeldung

**Ziel:** Konto anlegen, anmelden und abmelden.

1. Öffnet im Dashboard **Authentication → Sign In / Providers → Email**. Schaltet **Confirm email** aus und speichert.
   > Das ist nur für die Schulung. Der eingebaute Mailversand schickt nur sehr wenige Mails pro Stunde und nur an Mitglieder der Supabase-Organisation. Für echte Projekte richtet man einen eigenen Mailserver (SMTP) ein.
2. Löst die Aufgaben **2a bis 2c** in [`src/exercises/2-auth.js`](../src/exercises/2-auth.js).
3. Registriert euch in der App. Nehmt ein Passwort, das ihr **nur für diese Schulung** verwendet. Adressen mit `example.com` lehnt Supabase ab.
4. Beobachtet oben in der App die **Postgres-Rolle**: Sie wechselt von `anon` zu `authenticated`.
5. Legt eine Notiz an. Vergleicht im **Table Editor** die Spalte `user_id` mit eurer Nutzer-ID in der App.

**Geschafft, wenn** an eurer neuen Notiz „(du)“ steht und ihr nach dem Neuladen der Seite noch angemeldet seid.

---

## Modul 3: Zugriffsregeln (RLS)

**Ziel:** Die Datenbank entscheidet selbst, wer was darf. Das ist der wichtigste Teil der Schulung.

| Ebene | Frage | Beispiel |
| --- | --- | --- |
| `GRANT` | Darf die Rolle diese Aktion auf der **Tabelle** überhaupt ausführen? | `grant select on notes to authenticated` |
| RLS-Policy | Für welche **Zeilen** gilt das? | `using ((select auth.uid()) = user_id)` |

Beides muss passen. Erst dann klappt ein Zugriff.

1. **Einschalten:** Führt [`sql/3a_rls_einschalten.sql`](../sql/3a_rls_einschalten.sql) aus und klickt in der App auf **Neu laden**.
   Alle Notizen sind weg, aber es gibt keinen Fehler. Sie sind noch in der Datenbank, nur nicht mehr sichtbar.
2. **Lesen und Anlegen:** Führt [`sql/3b_lesen_und_anlegen.sql`](../sql/3b_lesen_und_anlegen.sql) aus und klickt auf **Neu laden**. Die Notizen sind wieder da.
3. Versucht, eine **eigene** Notiz zu löschen. Das Protokoll meldet **0 Zeilen und keinen Fehler**. Es fehlt noch eine Regel.
4. **Eure Aufgabe:** Ersetzt in [`sql/3c_aufgabe.sql`](../sql/3c_aufgabe.sql) die drei `???`, sodass jeder nur eigene Notizen ändern und löschen darf. Führt das Skript aus.
   (Lösung: [`loesungen/3c_aufgabe.sql`](../loesungen/3c_aufgabe.sql))
5. **Test:**
   - Die eigene Notiz löschen: klappt.
   - Eine Notiz von „System“ löschen: 0 Zeilen.
   - `npm run anonym` noch einmal ausführen: Beides wird abgelehnt.

> **Merken:** Die Knöpfe sind bei fremden Notizen weiterhin da. Den Schutz übernimmt die Datenbank, nicht die Oberfläche.

**Geschafft, wenn** alle drei Tests so ausgehen wie beschrieben.

---

## Modul 4: Realtime

**Ziel:** Änderungen erscheinen sofort in allen Fenstern.

1. Löst die Aufgabe **4** in [`src/exercises/4-realtime.js`](../src/exercises/4-realtime.js) und ladet die Seite neu. Oben steht jetzt **Verbunden**.
2. Öffnet die App zusätzlich in einem **privaten Fenster** und legt dort ein zweites Konto an. Tipp: Viele Mailanbieter unterstützen Adressen wie `name+2@firma.de`. Es wird keine Mail verschickt.
3. Stellt beide Fenster nebeneinander und legt eine Notiz an. Im anderen Fenster passiert noch nichts.
4. Führt [`sql/4_realtime.sql`](../sql/4_realtime.sql) aus und legt noch eine Notiz an. Jetzt erscheint sie sofort im anderen Fenster.
5. Schaut oben bei **Online**: Dort stehen beide Konten. Das ist **Presence** (siehe [`src/lib/presence.js`](../src/lib/presence.js)).

**Gut zu wissen:** Beim Anlegen und Ändern prüft Realtime die RLS-Regeln. Bei gelöschten Zeilen geht das nicht. Mit RLS wird dann nur der Primärschlüssel verschickt, deshalb sollte er nichts Vertrauliches enthalten.

**Geschafft, wenn** eine Notiz aus dem einen Fenster ohne Neuladen im anderen erscheint.

---

## Modul 5: Dateien (Storage)

**Ziel:** Bilder an Notizen hängen und den Upload mit Regeln schützen.

1. Führt [`sql/5_storage.sql`](../sql/5_storage.sql) aus. Das legt den Bucket `note-images` mit drei Regeln an.
2. Seht euch den Bucket im Dashboard unter **Storage** an.
3. Löst die Aufgaben **5a und 5b** in [`src/exercises/5-storage.js`](../src/exercises/5-storage.js).
4. Hängt ein Bild an eine Notiz (höchstens 2 MB, keine internen Bilder). Sucht es danach im Dashboard: Es liegt in einem Ordner mit eurer Nutzer-ID.
5. **Experiment:** Ändert den Pfad in 5a kurz zu `` `fremder-ordner/${crypto.randomUUID()}` `` und ladet ein Bild hoch. Die Regel verhindert den Upload. Macht die Änderung danach wieder rückgängig.

> **Achtung:** Der Bucket ist öffentlich. Wer den Link hat, sieht das Bild. Für vertrauliche Dateien nimmt man einen privaten Bucket (siehe [Bonusaufgaben](bonus.md)).

**Geschafft, wenn** das Bild in der Notiz erscheint und der Upload in den fremden Ordner scheitert.

---

## Modul 6: Servercode mit einer Edge Function

**Ziel:** Ein Pinnwand-Bot schreibt Notizen. Sein Code läuft auf dem Server, dort bleibt auch der geheime Schlüssel.

1. Öffnet [`supabase/functions/pinnwand-bot/index.ts`](../supabase/functions/pinnwand-bot/index.ts) und löst Aufgabe **6a**: Ergänzt einen eigenen Spruch. Speichert die Datei.
2. Klickt im Dashboard auf **Edge Functions → Deploy a new function → Via Editor**.
3. Gebt der Function **vor dem Veröffentlichen** genau diesen Namen: `pinnwand-bot`
4. Ersetzt den Beispielcode im Editor komplett durch den Inhalt eurer `index.ts`. Klickt auf **Deploy function** und wartet, bis die Function veröffentlicht ist. Die übrigen Einstellungen bleiben, wie sie sind.
   > Ihr müsst **keinen Schlüssel** eintragen. Supabase stellt ihn der Function automatisch bereit.
5. Löst die Aufgabe **6b** in [`src/exercises/6-edge-function.js`](../src/exercises/6-edge-function.js).
6. Meldet euch in der App an und klickt auf **Bot rufen**. Im Protokoll erscheint `42501 · permission denied`. Überlegt: Warum klappt es trotz Secret Key nicht?
7. Führt [`sql/6_edge_function.sql`](../sql/6_edge_function.sql) aus und ruft den Bot noch einmal. Jetzt klappt es. Seid ihr in zwei Fenstern angemeldet, erscheint die Notiz in beiden.
8. Öffnet im Dashboard die Function und dort **Logs**. Dort steht, welche Nutzer-ID den Bot gerufen hat. Das kann einen Moment dauern.

**Experiment:** Meldet euch ab und klickt noch einmal auf **Bot rufen**. Die Function lehnt die Anfrage mit `401` ab.

> **Merken:** Der Secret Key umgeht **RLS**, aber nicht den **`GRANT`**. Weil RLS hier nicht schützt, muss die Function selbst prüfen, wer sie aufruft. Das macht `auth: 'user'`. Die Standardprüfung von Supabase (`verify_jwt`) reicht nicht, denn sie lässt auch Anfragen mit dem öffentlichen Schlüssel durch.

**Gut zu wissen:** Die Notizen vom Bot gehören niemandem. Löschen könnt ihr sie nur im **Table Editor**. Änderungen an der Function im Dashboard landen **nicht automatisch** im Repo.

**Geschafft, wenn** der Bot eine Notiz anpinnt und der Aufruf ohne Anmeldung abgelehnt wird.

---

## Finale: Alle auf einer Pinnwand

**Ziel:** Alle arbeiten gleichzeitig im selben Projekt.

1. Beendet die laufende App mit `Strg + C`.
2. Legt die Datei für das Team-Projekt an:

   ```bash
   npm run check -- team
   ```

3. Tragt in `.env.team.local` die URL und den Publishable Key der Schulungsleitung ein.
4. Prüft die Verbindung und startet die App:

   ```bash
   npm run check -- team
   npm run team
   ```

5. Oben steht jetzt **Gemeinsames Team-Projekt**. Registriert euch neu, denn jedes Projekt hat eigene Konten.
6. Schreibt Notizen, ruft den Bot, beobachtet die Online-Liste und versucht, fremde Notizen zu löschen.

Fehlt euch noch ein Modul? Mit `npm run loesung -- alle` ist der Code vollständig. Euer Stand wird vorher gesichert.

---

## Danach aufräumen

Löscht euer Testprojekt, wenn ihr es nicht mehr braucht: **Project Settings → General → Delete project**. Dabei gehen alle Daten im Projekt verloren. Im Gratis-Tarif wird ein Projekt nach etwa einer Woche ohne Nutzung pausiert.
