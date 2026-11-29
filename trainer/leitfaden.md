# Leitfaden für die Schulungsleitung

Für 3 bis 4 Personen. Geplant sind **4 Stunden mit zwei Pausen, ohne Puffer**. Kürzt bei Zeitnot wie unten beschrieben. Die Zeiten sind geschätzt.

## Zeitplan

| Zeit | Dauer | Inhalt | Form |
| --- | --- | --- | --- |
| 0:00 | 10 min | Begrüßung, fertige App zeigen | Vorführung |
| 0:10 | 20 min | Was ist Supabase? | Folien |
| 0:30 | 35 min | Modul 0: Einrichten | Alle zusammen |
| 1:05 | 25 min | Modul 1: Datenbank und API | 1a gemeinsam, Rest selbst |
| 1:30 | 10 min | Pause | |
| 1:40 | 20 min | Modul 2: Anmeldung | Selbst |
| 2:00 | 30 min | Modul 3: Zugriffsregeln (RLS) | Schritt für Schritt zusammen, 3c selbst |
| 2:30 | 10 min | Pause | |
| 2:40 | 15 min | Modul 4: Realtime | Selbst |
| 2:55 | 20 min | Modul 5: Dateien | Selbst |
| 3:15 | 20 min | Modul 6: Edge Function | Veröffentlichen gemeinsam, Rest selbst |
| 3:35 | 10 min | Finale: gemeinsame Pinnwand | Alle zusammen |
| 3:45 | 15 min | Einordnung, Fragen, Feedback | Gespräch |
| 4:00 | | Ende. Die Bonusaufgaben sind für danach. | |

### Wenn die Zeit knapp wird

1. **Modul 6 nur zeigen:** spart etwa 10 Minuten. Ihr zeigt die fertige Function in `pinnwand-team`. Alle holen den App-Code mit `npm run loesung -- 6` und rufen den Bot im Finale.
2. **Modul 5 nur zeigen:** spart etwa 10 Minuten. Alle holen den Code mit `npm run loesung -- 5`.
3. **Modul 2 abkürzen:** Nur 2a selbst schreiben, dann `npm run loesung -- 2`. Spart etwa 5 Minuten.
4. **Modul 3 und das Finale nicht kürzen.** Modul 3 ist der wichtigste Teil, und das Finale bleibt am besten in Erinnerung.

## Vorbereitung

### Etwa eine Woche vorher

- [x] Das Repo ist öffentlich: https://github.com/mahsum97/supabase-schulung. Die Adresse steht schon in allen Unterlagen und auf Folie 8.
- [ ] Die [Einladung](einladung.md) verschicken.
- [ ] Mit der IT klären, ob das **Firmennetz** GitHub, npm, `supabase.com` und `*.supabase.co` erlaubt, auch **WebSockets**.
- [ ] Die Schulung einmal ganz durchspielen, am besten im Schulungsraum und im Firmennetz.

### Ein bis zwei Tage vorher

Ihr braucht **zwei freie Projekte** im Supabase-Konto, denn im Gratis-Tarif sind höchstens zwei gleichzeitig aktiv:

- **`pinnwand-team`** für die Vorführung und das Finale: jetzt einrichten.
- **`pinnwand-live`** für das gemeinsame Aufbauen: erst **während** der Schulung anlegen.

So richtet ihr `pinnwand-team` ein:

1. Projekt anlegen und im SQL Editor [`sql/komplett.sql`](../sql/komplett.sql) ausführen. Warnt der Editor wegen RLS, das Skript unverändert ausführen. Es schaltet RLS selbst ein.
2. Unter **Authentication → Sign In / Providers → Email** die Option **Confirm email** ausschalten und speichern.
3. Das Repo ein **zweites Mal** klonen, zum Beispiel nach `pinnwand-demo`. So bleibt eure Kopie für die Schulung auf dem Anfangsstand. In `pinnwand-demo` ausführen:

   ```bash
   npm install
   npm run loesung -- alle
   npm run check -- team
   ```

4. URL und Publishable Key von `pinnwand-team` in `.env.team.local` eintragen und prüfen:

   ```bash
   npm run check -- team
   npm run team
   ```

5. Im Dashboard von `pinnwand-team` die Edge Function `pinnwand-bot` veröffentlichen, wie in [Modul 6, Schritte 2 bis 4](../anleitung/module.md#modul-6-servercode-mit-einer-edge-function). Der nötige `GRANT` steht schon in `komplett.sql`.
6. Mit zwei Browsern testen: registrieren, Notiz anlegen, Live-Anzeige, Bild und Bot. Ohne Anmeldung muss der Bot mit `401` ablehnen.
7. URL und Publishable Key für das Finale bereitlegen. **Niemals** den Secret Key oder das Datenbank-Passwort weitergeben.

### Am selben Tag

- [ ] Ist `pinnwand-team` aktiv? Projekte im Gratis-Tarif werden nach etwa einer Woche ohne Nutzung pausiert. Das Aufwecken dauert etwas.
- [ ] In `pinnwand-demo` noch einmal `npm run check -- team` ausführen.
- [ ] Schrift in Browser und Editor vergrößern, Benachrichtigungen ausschalten.
- [ ] Vor dem Bildschirmteilen Fenster mit Passwörtern oder Secret Keys schließen.

## Ablauf im Detail

### 0:00 Start (10 min)

- Startet in `pinnwand-demo` die fertige App mit `npm run team`. Zeigt sie in zwei Browserfenstern nebeneinander und legt links eine Notiz an. Rechts erscheint sie sofort.
- **Sagen:** „Genau das habt ihr in gut dreieinhalb Stunden selbst gebaut. Am Ende schreiben wir alle auf derselben Pinnwand.“
- Danach die Demo-App mit `Strg + C` beenden, damit Port 5173 wieder frei ist.
- Fragt kurz: Wer kennt React? Wer hat schon mit SQL gearbeitet? So könnt ihr das Tempo anpassen.

### 0:10 Überblick (20 min)

- Die Folien bis „So arbeiten wir“. Der wichtigste Gedanke: **Der Browser spricht direkt mit der Datenbank-API. Deshalb brauchen wir gute Regeln.**

### 0:30 Einrichten (35 min)

- Legt `pinnwand-live` zusammen mit der Gruppe an. Während die Projekte entstehen, laufen `git clone` und `npm install`.
- Erst weitermachen, wenn bei allen `npm run check` mit „Alles bereit“ endet.
- **Notfallplan:** Wenn bei jemandem das Einrichten nach 35 Minuten noch nicht klappt, arbeitet die Person zu zweit weiter.

### 1:05 Modul 1 (25 min)

- Geht `1_datenbank.sql` kurz durch. Wichtig sind der `GRANT` und `default auth.uid()`.
- **Häufige Frage:** „Früher ging das ohne `GRANT`.“ Stimmt. Supabase hat das 2026 umgestellt: Neue Tabellen sind nicht mehr automatisch über die API erreichbar. Ältere Anleitungen im Internet zeigen das oft noch anders.
- Schreibt 1a gemeinsam, 1b bis 1d machen alle selbst.
- Lasst zum Schluss alle `npm run anonym` ausführen und sammelt Ideen. Die Lösung kommt in Modul 3.

### 1:40 Modul 2 (20 min)

- Alle müssen **Confirm email ausschalten und speichern**, bevor sich jemand registriert. Das ist die häufigste Fehlerquelle.
- Zeigt den Wechsel der Postgres-Rolle und die neue `user_id` im Table Editor.
- Der Anzeigename kommt aus den Nutzer-Metadaten. Die kann jeder selbst ändern, sie taugen also **nicht** als Nachweis oder für Rechte. Verlässlich ist nur `user_id`.

### 2:00 Modul 3 (30 min)

- 3a und 3b gemeinsam ausführen. Vor jedem „Neu laden“ fragen: **„Was passiert jetzt?“**
- Zwei Aha-Momente:
  1. RLS ohne Regel: Beim Lesen kommt kein Fehler, sondern eine leere Liste.
  2. Verbotenes Löschen: Auch hier kommt kein Fehler, sondern es sind 0 Zeilen betroffen. Das `.select()` nach `.delete()` macht das sichtbar.
- 3c machen alle selbst. Besprecht danach den Unterschied zwischen `using` und `with check`. Ohne passendes `with check` könnte man beim Anlegen eine fremde `user_id` eintragen.
- Zum Schluss führen alle noch einmal `npm run anonym` aus. Diesmal wird beides abgelehnt.
- **Häufige Frage:** „Warum `(select auth.uid())` statt `auth.uid()`?“ So kann Postgres den Wert einmal pro Abfrage berechnen und nicht für jede Zeile neu. Das ist bei großen Tabellen schneller.

### 2:40 Modul 4 (15 min)

- Erst den Code schreiben, dann das SQL ausführen. So sieht man, dass Realtime für jede Tabelle eingeschaltet werden muss.
- Sind wenige Minuten übrig, erklärt die drei Arten: **Postgres Changes** (Datenbank-Änderungen), **Broadcast** (Nachrichten) und **Presence** (wer ist online). Bei sehr vielen Verbindungen empfiehlt Supabase Broadcast.

### 2:55 Modul 5 (20 min)

- Für Dateien gelten dieselben Regeln wie für Tabellen, nur auf `storage.objects`.
- Sagt klar: Der Bucket ist **öffentlich**. Bitte nur harmlose Testbilder hochladen.

### 3:15 Modul 6 (20 min)

- Zeigt zuerst `index.ts`. Die wichtigste Frage: **Wo liegt der Secret Key?** Er steht weder im Repo noch im Browser. Supabase stellt ihn nur der Function bereit.
- Veröffentlicht die Function gemeinsam. Achtet bei allen auf den Namen **`pinnwand-bot`**.
- **Aha-Moment:** Der erste Aufruf scheitert absichtlich mit `42501`. Der Secret Key umgeht RLS, braucht aber trotzdem einen `GRANT`. Danach führen alle `6_edge_function.sql` aus. Klappt es bei jemandem sofort, hatte das Projekt den `GRANT` schon automatisch vergeben.
- Danach melden sich alle ab und rufen den Bot noch einmal. Die Function lehnt mit `401` ab.
- **Häufige Frage:** „Reicht `verify_jwt` nicht aus?“ Nein. Diese Standardprüfung lässt auch Anfragen durch, die nur den öffentlichen Schlüssel mitschicken. Deshalb prüft unser Code mit `auth: 'user'` selbst.
- **Häufige Frage:** „Kann man den Bot mit Aufrufen überfluten?“ Ja, wer angemeldet ist, kann das. In echten Projekten begrenzt man die Aufrufe pro Nutzer.

### 3:35 Finale (10 min)

- Teilt URL und Publishable Key von `pinnwand-team`. Alle starten die App mit `npm run team` und registrieren sich.
- Aufgabe für alle: „Schreibt auf, was euch heute überrascht hat.“ Das ist gleichzeitig euer Feedback.
- Lasst auch den Bot rufen. Seine Notizen erscheinen bei allen.
- Danach versucht jeder, eine fremde Notiz zu löschen. Das sollte bei niemandem klappen.

### 3:45 Abschluss (15 min)

- Besprecht die Folien zur Einordnung. Fragt: „Für welches unserer Projekte würde Supabase passen, für welches nicht?“
- Bevor ihr echte Daten speichert, klärt **Datenschutz, Auftragsverarbeitung, Region, Backups und Kosten** mit den zuständigen Stellen. Die aktuellen Preise stehen auf [supabase.com/pricing](https://supabase.com/pricing).

## Nach der Schulung

- [ ] `pinnwand-team` löschen, wenn es niemand mehr braucht. Darin liegen Konten mit E-Mail-Adressen.
- [ ] Die Teilnehmenden daran erinnern, ihre Testprojekte zu löschen.
- [ ] Folien und Repo-Link verschicken.

## Was in der Schulung vereinfacht ist

| In der Schulung | Im echten Projekt |
| --- | --- |
| Die Tabelle ist kurz ohne RLS | RLS gleich beim Anlegen einschalten |
| SQL im Dashboard ausführen | Migrationen mit der Supabase CLI und Git verwalten |
| „Confirm email“ ist aus | Einschalten und einen eigenen SMTP-Dienst einrichten |
| Öffentlicher Bucket | Bei vertraulichen Dateien ein privater Bucket mit signierten Links |
| Der Anzeigename wird vom Browser mitgeschickt | Eigene Profiltabelle mit Regeln |
| Die Edge Function wird im Dashboard veröffentlicht, dort gibt es keine Versionen | Mit Git verwalten und über die CLI oder automatisch veröffentlichen |
| Der Bot hat kein Limit und zeigt Datenbankfehler an | Aufrufe begrenzen, Details nur in die Logs schreiben |
