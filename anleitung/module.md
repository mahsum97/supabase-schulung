# Anleitung

**Wir gehen alle Module gemeinsam durch.** Die Schulungsleitung zeigt jeden Schritt, und ihr macht ihn auf eurem Rechner nach. Jeder arbeitet mit dem eigenen Supabase-Konto und dem eigenen Projekt.

**So funktioniert es:** Die Lösungen stehen **auskommentiert** direkt bei den Aufgaben. Entfernt davor die `//` und speichert (in VS Code: Zeilen markieren und `Strg + #`). Die Zeile `todo(...)` darunter kann stehen bleiben. Das **Protokoll** rechts in der App zeigt, was Supabase antwortet.

**Ihr hängt fest?** Schaut in die [Hilfe](hilfe.md).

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
3. Löst die Aufgaben **1a** und **1b** in [`src/exercises/1-database.js`](../src/exercises/1-database.js). Ändern und Löschen sind schon fertig.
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
4. **Ändern und Löschen:** Überlegt zuerst, wie die Regeln aussehen müssen. Kopiert dann das SQL zwischen `/*` und `*/` aus [`sql/3c_aufgabe.sql`](../sql/3c_aufgabe.sql) und führt es aus.
5. **Test:**
   - Die eigene Notiz löschen: klappt.
   - Eine Notiz von „System“ löschen: 0 Zeilen.
   - `npm run anonym` noch einmal ausführen: Beides wird abgelehnt.

6. **Beispiel: Private Notizen**
   1. Öffnet die App zusätzlich in einem **privaten Fenster** und legt dort ein zweites Konto an (zum Beispiel `name+2@firma.de`, es wird keine Mail verschickt).
   2. Legt mit dem **ersten** Konto eine neue Notiz an. Klickt im zweiten Fenster auf **Neu laden**: Beide sehen sie.
   3. Führt [`sql/3d_private_notizen.sql`](../sql/3d_private_notizen.sql) aus und ladet in beiden Fenstern neu. **Überraschung:** Die private Notiz ist noch für beide sichtbar. Mehrere Regeln sind mit **ODER** verknüpft, und die alte Regel erlaubt weiterhin alles.
   4. Führt nur die letzte Zeile des Skripts **ohne `--`** aus und ladet in beiden Fenstern neu. Jetzt sieht nur noch das erste Konto die Notiz, obwohl beide Fenster **dieselbe Abfrage** schicken.

> **Merken:** Die Knöpfe sind bei fremden Notizen weiterhin da. Den Schutz übernimmt die Datenbank, nicht die Oberfläche.

**Geschafft, wenn** alle Tests so ausgehen wie beschrieben.

---

## Modul 4: Edge Function aufrufen

**Ziel:** Ein Pinnwand-Bot schreibt Notizen. Sein Code läuft auf dem Server, dort bleibt auch der geheime Schlüssel.

1. Öffnet [`supabase/functions/pinnwand-bot/index.ts`](../supabase/functions/pinnwand-bot/index.ts) und löst Aufgabe **4a**: Ergänzt einen eigenen Spruch. Speichert die Datei.
2. **So veröffentlicht ihr eine Function** (das braucht ihr auch in Modul 5 und 6):
   1. Klickt im Dashboard auf **Edge Functions → Deploy a new function → Via Editor**.
   2. Gebt ihr **vor dem Veröffentlichen** den genauen Namen, hier `pinnwand-bot`.
   3. Ersetzt den Beispielcode im Editor komplett durch den Inhalt eurer `index.ts`.
   4. Klickt auf **Deploy function** und wartet, bis die Function veröffentlicht ist. Die übrigen Einstellungen bleiben, wie sie sind.

   Nach einer Änderung öffnet ihr die Function, ersetzt den Code und klickt auf **Deploy updates**.
   > Den Secret Key müsst ihr **nicht** eintragen. Supabase stellt ihn der Function automatisch bereit.
3. Löst die Aufgabe **4b** in [`src/exercises/4-call-bot.js`](../src/exercises/4-call-bot.js).
4. Meldet euch in der App an und klickt auf **Bot rufen**. Im Protokoll erscheint `42501 · permission denied`. Überlegt: Warum klappt es trotz Secret Key nicht?
5. Führt [`sql/4_edge_function.sql`](../sql/4_edge_function.sql) aus und ruft den Bot noch einmal. Jetzt klappt es.
6. Öffnet im Dashboard die Function und dort **Logs**. Dort steht, welche Nutzer-ID den Bot gerufen hat. Das kann einen Moment dauern.

**Experiment:** Meldet euch ab und klickt noch einmal auf **Bot rufen**. Die Function lehnt die Anfrage mit `401` ab. Meldet euch danach wieder an.

> **Merken:** Der Secret Key umgeht **RLS**, aber nicht den **`GRANT`**. Weil RLS hier nicht schützt, muss die Function selbst prüfen, wer sie aufruft. Das macht `auth: 'user'`. Die Standardprüfung von Supabase (`verify_jwt`) reicht nicht, denn sie lässt auch Anfragen mit dem öffentlichen Schlüssel durch.

**Gut zu wissen:** Die Notizen vom Bot gehören niemandem. Löschen könnt ihr sie nur im **Table Editor**. Änderungen an der Function im Dashboard landen **nicht automatisch** im Repo.

**Geschafft, wenn** der Bot eine Notiz anpinnt und der Aufruf ohne Anmeldung abgelehnt wird.

---

## Modul 5: Daten senden und prüfen

**Ziel:** Die App schickt einen Text an den Server. Die Function prüft ihn und arbeitet erst mit dem Secret Key, dann mit den Rechten des Nutzers. Ihr braucht den `GRANT` aus Modul 4.

1. Öffnet [`supabase/functions/bot-auftrag/index.ts`](../supabase/functions/bot-auftrag/index.ts) und löst Aufgabe **5a**: Lehnt Texte mit Links ab. Ändert bei **5c noch nichts**.
2. Veröffentlicht die Function unter dem Namen `bot-auftrag`, wie in [Modul 4, Schritt 2](#modul-4-edge-function-aufrufen).
3. Löst die Aufgabe **5b** in [`src/exercises/5-bot-request.js`](../src/exercises/5-bot-request.js).
4. Meldet euch an, schreibt einen Text in das Feld und klickt auf **Über den Bot**. Testet nacheinander:
   - `Hi`: Das ist zu kurz und wird mit `400` abgelehnt.
   - `Siehe https://example.org`: Links werden mit `400` abgelehnt.
   - `Hallo vom Server`: Der Text wird angepinnt.
5. Seht euch die neue Notiz an. Dort steht **„gehört niemandem“**. Versucht, sie zu löschen. Warum klappt das nicht?
6. Löst Aufgabe **5c**: Entkommentiert in `index.ts` die Zeile `db = ctx.supabase`. **Veröffentlicht die Function danach noch einmal** (Deploy updates).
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

---

## Modul 6: Automatisch starten mit einem Webhook

**Ziel:** Sobald jemand eine Notiz mit **@bot** anlegt, ruft die Datenbank selbst eine Function auf. Dann antwortet der Bot. Ihr braucht den `GRANT` aus Modul 4.

> **Vorsicht, Endlosschleife!** Auch die Antwort des Bots ist eine neue Notiz und löst den Webhook wieder aus. Der Schutz dagegen ist schon eingebaut: Der Bot ignoriert Notizen ohne `user_id`, also auch seine eigenen. **Entfernt diesen Teil nicht.** Wenn der Bot trotzdem ständig antwortet, löscht sofort den Webhook.

1. Öffnet [`supabase/functions/bot-antwort/index.ts`](../supabase/functions/bot-antwort/index.ts) und löst Aufgabe **6a**: Ergänzt eine eigene Regel, zum Beispiel:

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
4. Veröffentlicht die Function unter dem Namen `bot-antwort`, wie in [Modul 4, Schritt 2](#modul-4-edge-function-aufrufen).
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
7. Legt mit **Anpinnen** diese Notiz an: `@bot Magst du Kaffee?` Wartet kurz und klickt auf **Neu laden**. Dann erscheint die Antwort.
8. Öffnet die **Logs** der Function. Ihr seht zwei Aufrufe: „Antwort auf Notiz …“ und danach „Keine Antwort: Notiz ohne Nutzer“. **Beim zweiten Aufruf hat der Schutz die Endlosschleife verhindert.**

**Experiment:** Ändert im Webhook den Wert von `x-webhook-secret` und schreibt noch einmal an `@bot`. Die Notiz wird gespeichert, aber der Bot antwortet nicht. In den Logs steht „Falsches Webhook-Secret“. Tragt danach wieder den richtigen Wert ein. Könnt ihr den Webhook nicht bearbeiten, löscht ihn und legt ihn neu an.

> **Merken:** Die Datenbank wartet nicht auf die Function. Die Notiz wird also auch dann gespeichert, wenn die Function einen Fehler hat. Deshalb müsst ihr bei Problemen in die **Logs** schauen, denn die App zeigt den Fehler nicht an.

**Geschafft, wenn** der Bot auf `@bot` genau einmal antwortet und bei anderen Notizen nichts schreibt.

---

## Danach aufräumen

Löscht euer Testprojekt, wenn ihr es nicht mehr braucht. Damit verschwinden auch die Functions, das Secret und der Webhook: **Project Settings → General → Delete project**. Dabei gehen alle Daten im Projekt verloren. Im Gratis-Tarif wird ein Projekt nach etwa einer Woche ohne Nutzung pausiert.
