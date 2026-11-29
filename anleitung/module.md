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
3. Löst die Aufgaben **1a** und **1b** in [`src/exercises/1-database.js`](../src/exercises/1-database.js). Aufgabe 1a machen wir gemeinsam. Ändern und Löschen sind schon fertig.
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
4. **Gemeinsam:** Ersetzt in [`sql/3c_aufgabe.sql`](../sql/3c_aufgabe.sql) die drei `???`, sodass jeder nur eigene Notizen ändern und löschen darf. Führt das Skript aus.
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

## Modul 5: Edge Function aufrufen

**Ziel:** Ein Pinnwand-Bot schreibt Notizen. Sein Code läuft auf dem Server, dort bleibt auch der geheime Schlüssel.

1. Öffnet [`supabase/functions/pinnwand-bot/index.ts`](../supabase/functions/pinnwand-bot/index.ts) und löst Aufgabe **5a**: Ergänzt einen eigenen Spruch. Speichert die Datei.
2. **So veröffentlicht ihr eine Function** (das braucht ihr auch in Modul 6 und 7):
   1. Klickt im Dashboard auf **Edge Functions → Deploy a new function → Via Editor**.
   2. Gebt ihr **vor dem Veröffentlichen** den genauen Namen, hier `pinnwand-bot`.
   3. Ersetzt den Beispielcode im Editor komplett durch den Inhalt eurer `index.ts`.
   4. Klickt auf **Deploy function** und wartet, bis die Function veröffentlicht ist. Die übrigen Einstellungen bleiben, wie sie sind.

   Nach einer Änderung öffnet ihr die Function, ersetzt den Code und klickt auf **Deploy updates**.
   > Den Secret Key müsst ihr **nicht** eintragen. Supabase stellt ihn der Function automatisch bereit.
3. Löst die Aufgabe **5b** in [`src/exercises/5-call-bot.js`](../src/exercises/5-call-bot.js).
4. Meldet euch in der App an und klickt auf **Bot rufen**. Im Protokoll erscheint `42501 · permission denied`. Überlegt: Warum klappt es trotz Secret Key nicht?
5. Führt [`sql/5_edge_function.sql`](../sql/5_edge_function.sql) aus und ruft den Bot noch einmal. Jetzt klappt es. Seid ihr in zwei Fenstern angemeldet, erscheint die Notiz in beiden.
6. Öffnet im Dashboard die Function und dort **Logs**. Dort steht, welche Nutzer-ID den Bot gerufen hat. Das kann einen Moment dauern.

**Experiment:** Meldet euch ab und klickt noch einmal auf **Bot rufen**. Die Function lehnt die Anfrage mit `401` ab. Meldet euch danach wieder an.

> **Merken:** Der Secret Key umgeht **RLS**, aber nicht den **`GRANT`**. Weil RLS hier nicht schützt, muss die Function selbst prüfen, wer sie aufruft. Das macht `auth: 'user'`. Die Standardprüfung von Supabase (`verify_jwt`) reicht nicht, denn sie lässt auch Anfragen mit dem öffentlichen Schlüssel durch.

**Gut zu wissen:** Die Notizen vom Bot gehören niemandem. Löschen könnt ihr sie nur im **Table Editor**. Änderungen an der Function im Dashboard landen **nicht automatisch** im Repo.

**Geschafft, wenn** der Bot eine Notiz anpinnt und der Aufruf ohne Anmeldung abgelehnt wird.

---

## Modul 6: Daten senden und prüfen

**Ziel:** Die App schickt einen Text an den Server. Die Function prüft ihn und arbeitet erst mit dem Secret Key, dann mit den Rechten des Nutzers. Ihr braucht den `GRANT` aus Modul 5.

1. Öffnet [`supabase/functions/bot-auftrag/index.ts`](../supabase/functions/bot-auftrag/index.ts) und löst Aufgabe **6a**: Lehnt Texte mit Links ab. Ändert bei **6c noch nichts**.
2. Veröffentlicht die Function unter dem Namen `bot-auftrag`, wie in [Modul 5, Schritt 2](#modul-5-edge-function-aufrufen).
3. Löst die Aufgabe **6b** in [`src/exercises/6-bot-request.js`](../src/exercises/6-bot-request.js).
4. Meldet euch an, schreibt einen Text in das Feld und klickt auf **Über den Bot**. Testet nacheinander:
   - `Hi`: Das ist zu kurz und wird mit `400` abgelehnt.
   - `Siehe https://example.org`: Links werden mit `400` abgelehnt.
   - `Hallo vom Server`: Der Text wird angepinnt.
5. Seht euch die neue Notiz an. Dort steht **„gehört niemandem“**. Versucht, sie zu löschen. Warum klappt das nicht?
6. Löst Aufgabe **6c**: Ersetzt in `index.ts` `ctx.supabaseAdmin` durch `ctx.supabase`. **Veröffentlicht die Function danach noch einmal** (Deploy updates).
7. Schickt noch einen Text über den Bot. Jetzt steht dort **„(du)“**, und ihr könnt die Notiz löschen.

| | `ctx.supabaseAdmin` | `ctx.supabase` |
| --- | --- | --- |
| Arbeitet mit | Secret Key | Rechten des angemeldeten Nutzers |
| RLS | wird umgangen | gilt |
| Rolle für den `GRANT` | `service_role` | `authenticated` |
| Die Notiz gehört | niemandem | dem Nutzer |

> **Merken:** Nehmt möglichst `ctx.supabase`. `ctx.supabaseAdmin` ist nur für Aufgaben gedacht, die ein Nutzer selbst nicht darf. Daten aus dem Browser prüft ihr immer auf dem Server.

**Gut zu wissen:** Über den normalen Knopf **Anpinnen** gehen Links weiterhin, denn dieser Weg führt an der Function vorbei. Soll die Prüfung **immer** gelten, muss die Datenbank sie übernehmen (zum Beispiel mit einem `check`), oder ihr verbietet das direkte Anlegen. Dann darf nur noch die Function mit dem Secret Key Notizen anlegen.

**Geschafft, wenn** kurze Texte und Links abgelehnt werden und die neue Notiz euch gehört.

Geht es nicht weiter? `npm run loesung -- 6` setzt auch den fertigen Servercode ein. Danach müsst ihr `bot-auftrag` noch einmal veröffentlichen.

---

## Modul 7: Automatisch starten mit einem Webhook

**Ziel:** Sobald jemand eine Notiz mit **@bot** anlegt, ruft die Datenbank selbst eine Function auf. Dann antwortet der Bot. Ihr braucht den `GRANT` aus Modul 5.

> **Vorsicht, Endlosschleife!** Auch die Antwort des Bots ist eine neue Notiz und löst den Webhook wieder aus. Der Schutz dagegen ist schon eingebaut: Der Bot ignoriert Notizen ohne `user_id`, also auch seine eigenen. **Entfernt diesen Teil nicht.** Wenn der Bot trotzdem ständig antwortet, löscht sofort den Webhook.

1. Öffnet [`supabase/functions/bot-antwort/index.ts`](../supabase/functions/bot-antwort/index.ts) und löst Aufgabe **7a**: Ergänzt eine eigene Regel, zum Beispiel:

   ```js
   if (text.includes('pizza')) return 'Für mich bitte mit extra Käse!'
   ```

2. Erzeugt im Terminal ein zufälliges Secret und kopiert es:

   ```bash
   node -e "console.log(crypto.randomUUID())"
   ```

3. Öffnet im Dashboard **Edge Functions → Secrets** und speichert es:
   - **Name (Key):** `WEBHOOK_SECRET`
   - **Wert (Value):** euer kopiertes Secret
4. Veröffentlicht die Function unter dem Namen `bot-antwort`, wie in [Modul 5, Schritt 2](#modul-5-edge-function-aufrufen).
5. Öffnet im Dashboard **Integrations → Database Webhooks**. Aktiviert die Webhooks, falls ihr danach gefragt werdet. Legt dann einen neuen Webhook an:

   | Feld | Wert |
   | --- | --- |
   | Name | `bot-antwort` |
   | Tabelle | `notes` |
   | Ereignisse | nur **Insert** |
   | Typ | **Supabase Edge Functions** |
   | Edge Function | `bot-antwort` |
   | Methode | `POST` |
   | Timeout (falls angezeigt) | `5000` Millisekunden |

6. Ergänzt beim Webhook unter **HTTP Headers** diese zwei Einträge und speichert. Ein schon vorhandener `Content-Type` bleibt stehen:

   | Header | Wert | Wofür? |
   | --- | --- | --- |
   | `apikey` | euer **Publishable Key** | Damit kommt die Anfrage durch die Standardprüfung von Supabase. |
   | `x-webhook-secret` | euer kopiertes Secret | Damit erkennt die Function euren Webhook. |

   > Klickt hier **nicht** auf **Add secret key**. Der Secret Key würde lesbar in der Datenbank stehen, zum Beispiel auch in einem Export. Auch unser eigenes Secret steht dort. Damit kann man aber nur den Bot auslösen und nicht auf alle Daten zugreifen.
7. Legt mit **Anpinnen** diese Notiz an: `@bot Magst du Kaffee?` Kurz darauf erscheint die Antwort ohne Neuladen.
8. Öffnet die **Logs** der Function. Ihr seht zwei Aufrufe: „Antwort auf Notiz …“ und danach „Keine Antwort: Notiz ohne Nutzer“. **Beim zweiten Aufruf hat der Schutz die Endlosschleife verhindert.**

**Experiment:** Ändert im Webhook den Wert von `x-webhook-secret` und schreibt noch einmal an `@bot`. Die Notiz wird gespeichert, aber der Bot antwortet nicht. In den Logs steht „Falsches Webhook-Secret“. Tragt danach wieder den richtigen Wert ein. Könnt ihr den Webhook nicht bearbeiten, löscht ihn und legt ihn neu an.

> **Merken:** Die Datenbank wartet nicht auf die Function. Die Notiz wird also auch dann gespeichert, wenn die Function einen Fehler hat. Deshalb müsst ihr bei Problemen in die **Logs** schauen, denn die App zeigt den Fehler nicht an.

**Geschafft, wenn** der Bot auf `@bot` genau einmal antwortet und bei anderen Notizen nichts schreibt.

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
6. Schreibt Notizen mit **@bot**, beobachtet die Online-Liste und versucht, fremde Notizen zu löschen. Die Edge Functions laufen hier im Projekt der Schulungsleitung.

Fehlt euch noch ein Modul? Mit `npm run loesung -- alle` ist der Code vollständig. Euer Stand wird vorher gesichert.

---

## Danach aufräumen

Löscht euer Testprojekt, wenn ihr es nicht mehr braucht. Damit verschwinden auch die Functions, das Secret und der Webhook: **Project Settings → General → Delete project**. Dabei gehen alle Daten im Projekt verloren. Im Gratis-Tarif wird ein Projekt nach etwa einer Woche ohne Nutzung pausiert.
