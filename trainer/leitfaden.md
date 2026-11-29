# Leitfaden für die Schulungsleitung

Für 3 bis 4 Personen. Geplant sind **4 Stunden mit zwei Pausen, ohne Puffer**. Kürzt bei Zeitnot wie unten beschrieben. Die Zeiten sind geschätzt.

## Zeitplan

| Zeit | Dauer | Inhalt | Form |
| --- | --- | --- | --- |
| 0:00 | 10 min | Begrüßung, fertige App zeigen | Vorführung |
| 0:10 | 20 min | Was ist Supabase? | Folien |
| 0:30 | 35 min | Modul 0: Einrichten | Alle zusammen |
| 1:05 | 15 min | Modul 1: Datenbank und API | 1a gemeinsam, 1b selbst |
| 1:20 | 20 min | Modul 2: Anmeldung | Selbst |
| 1:40 | 10 min | Pause | |
| 1:50 | 20 min | Modul 3: Zugriffsregeln (RLS) | Gemeinsam, auch 3c |
| 2:10 | 15 min | Modul 4: Realtime | Selbst |
| 2:25 | 10 min | Pause | |
| **2:35** | **20 min** | **Modul 5: Edge Function aufrufen** | Veröffentlichen gemeinsam, Rest selbst |
| **2:55** | **20 min** | **Modul 6: Daten senden und prüfen** | Selbst, Vergleich gemeinsam |
| **3:15** | **20 min** | **Modul 7: Automatisch starten (Webhook)** | Schritt für Schritt gemeinsam |
| 3:35 | 10 min | Finale: gemeinsame Pinnwand | Alle zusammen |
| 3:45 | 15 min | Einordnung, Fragen, Feedback | Gespräch |
| 4:00 | | Ende. Die Bonusaufgaben sind für danach. | |

Der Schwerpunkt sind die **60 Minuten Edge Functions** (Module 5 bis 7). RLS ist kürzer, aber weiterhin wichtig. Sonst versteht man nicht, warum eine Function mit Secret Key selbst prüfen muss, wer sie aufruft.

### Wenn die Zeit knapp wird

1. **Modul 7 nur zeigen:** spart etwa 10 Minuten. Ihr zeigt Function, Secret-Namen und Logs in `pinnwand-team`. Haltet den Webhook geschlossen, denn darin steht das Secret. Im Finale probieren alle `@bot` aus.
2. **Modul 4 abkürzen:** Alle holen den Code mit `npm run loesung -- 4` und führen nur noch das SQL aus. Spart etwa 5 Minuten.
3. **Modul 2 abkürzen:** Nur 2a selbst schreiben, dann `npm run loesung -- 2`. Spart etwa 5 Minuten.
4. **Modul 5, Modul 6 und das Finale möglichst nicht kürzen.** Überspringt auf keinen Fall Modul 3 und das SQL aus Modul 5. Ohne sie fehlen die Grundlagen und der nötige `GRANT`.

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

5. Im Dashboard von `pinnwand-team` einrichten, wie in der [Anleitung](../anleitung/module.md):
   - Die Functions `pinnwand-bot` (Modul 5), `bot-auftrag` (Modul 6) und `bot-antwort` (Modul 7) veröffentlichen. Den Code kopiert ihr aus `pinnwand-demo`. Dort ist die Lösung für Modul 6 schon eingesetzt.
   - Ein **eigenes** `WEBHOOK_SECRET` erzeugen, speichern und den Webhook mit den beiden Headern anlegen (Modul 7, Schritte 2 bis 6).
   - Der nötige `GRANT` steht schon in `komplett.sql`.
6. Mit zwei Browsern testen:
   - [ ] Registrieren, Notiz anlegen, Live-Anzeige und Bild
   - [ ] **Bot rufen** und **Über den Bot** (Links werden abgelehnt, die Notiz gehört euch)
   - [ ] `@bot` antwortet **genau einmal**. In den Logs steht danach „Notiz ohne Nutzer“.
   - [ ] Ohne Anmeldung lehnen **Bot rufen** und **Über den Bot** mit `401` ab.
7. URL und Publishable Key für das Finale bereitlegen. **Niemals** den Secret Key, das `WEBHOOK_SECRET` oder das Datenbank-Passwort weitergeben.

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

### 1:05 Modul 1 (15 min)

- Zeigt in `1_datenbank.sql` nur zwei Stellen: den `GRANT` und `default auth.uid()`.
- **Häufige Frage:** „Früher ging das ohne `GRANT`.“ Stimmt. Supabase hat das 2026 umgestellt: Neue Tabellen sind nicht mehr automatisch über die API erreichbar. Ältere Anleitungen im Internet zeigen das oft noch anders.
- Schreibt 1a gemeinsam, 1b machen alle selbst. Ändern und Löschen sind schon fertig.
- Lasst zum Schluss alle `npm run anonym` ausführen. Die Lösung kommt in Modul 3.

### 1:20 Modul 2 (20 min)

- Alle müssen **Confirm email ausschalten und speichern**, bevor sich jemand registriert. Das ist die häufigste Fehlerquelle.
- Zeigt den Wechsel der Postgres-Rolle und die neue `user_id` im Table Editor.
- Der Anzeigename kommt aus den Nutzer-Metadaten. Die kann jeder selbst ändern, sie taugen also **nicht** als Nachweis oder für Rechte. Verlässlich ist nur `user_id`.

### 1:50 Modul 3 (20 min)

- 3a und 3b gemeinsam ausführen. Vor jedem „Neu laden“ fragen: **„Was passiert jetzt?“**
- Zwei Aha-Momente:
  1. RLS ohne Regel: Beim Lesen kommt kein Fehler, sondern eine leere Liste.
  2. Verbotenes Löschen: Auch hier kommt kein Fehler, sondern es sind 0 Zeilen betroffen. Das `.select()` nach `.delete()` macht das sichtbar.
- Löst 3c gemeinsam. Besprecht dabei den Unterschied zwischen `using` und `with check`. Ohne passendes `with check` könnte man beim Anlegen eine fremde `user_id` eintragen.
- Zum Schluss führen alle noch einmal `npm run anonym` aus. Diesmal wird beides abgelehnt.
- **Häufige Frage:** „Warum `(select auth.uid())` statt `auth.uid()`?“ So kann Postgres den Wert einmal pro Abfrage berechnen und nicht für jede Zeile neu. Das ist bei großen Tabellen schneller.

### 2:10 Modul 4 (15 min)

- Erst den Code schreiben, dann das SQL ausführen. So sieht man, dass Realtime für jede Tabelle eingeschaltet werden muss.
- Sind wenige Minuten übrig, erklärt die drei Arten: **Postgres Changes** (Datenbank-Änderungen), **Broadcast** (Nachrichten) und **Presence** (wer ist online). Bei sehr vielen Verbindungen empfiehlt Supabase Broadcast.

### 2:35 Modul 5 (20 min)

- Zeigt zuerst `pinnwand-bot/index.ts`. Die wichtigste Frage: **Wo liegt der Secret Key?** Er steht weder im Repo noch im Browser. Supabase stellt ihn nur den Functions bereit.
- Veröffentlicht die erste Function gemeinsam und achtet bei allen auf den Namen **`pinnwand-bot`**. Die Schritte brauchen alle auch in Modul 6 und 7.
- **Aha-Moment:** Der erste Aufruf scheitert absichtlich mit `42501`. Der Secret Key umgeht RLS, braucht aber trotzdem einen `GRANT`. Danach führen alle `5_edge_function.sql` aus. Klappt es bei jemandem sofort, hatte das Projekt den `GRANT` schon automatisch vergeben.
- **Wichtig:** Alle müssen `5_edge_function.sql` ausgeführt haben, bevor es weitergeht. Modul 6 und 7 brauchen den `GRANT` auch.
- Danach melden sich alle ab und rufen den Bot noch einmal. Die Function lehnt mit `401` ab. Anschließend wieder anmelden.
- **Häufige Frage:** „Reicht `verify_jwt` nicht aus?“ Nein. Diese Standardprüfung lässt auch Anfragen durch, die nur den öffentlichen Schlüssel mitschicken. Deshalb prüft unser Code mit `auth: 'user'` selbst.

### 2:55 Modul 6 (20 min)

- Fragt vor dem ersten Test: **„Warum reicht es nicht, den Text schon in der App zu prüfen?“** Weil man die Function auch ohne unsere App aufrufen kann.
- 6a und 6b machen alle selbst. **6c kommt erst nach dem ersten Test**, sonst sieht man den Unterschied nicht.
- **Aha-Moment:** Mit `ctx.supabaseAdmin` gehört die Notiz niemandem. Mit `ctx.supabase` gehört sie dem Nutzer, obwohl sich nur ein Wort geändert hat.
- Häufigster Fehler: Nach 6c wurde die Function nicht **neu veröffentlicht**.
- **Wichtig für die Praxis:** Über **Anpinnen** gehen Links weiterhin. Eine Prüfung in der Function hilft nur, wenn es keinen anderen Weg gibt. Sammelt Ideen: eine Regel in der Datenbank oder das direkte Anlegen verbieten.

### 3:15 Modul 7 (20 min)

- Geht die Schritte **gemeinsam und der Reihe nach** durch: Regel, Secret, Function, Webhook, Test. Hier gibt es die meisten Klicks im Dashboard.
- **Vor dem Bildschirmteilen:** Secret und Header-Werte nicht zeigen. Verwendet in `pinnwand-live` ein anderes Secret als in `pinnwand-team`.
- **Fragt: „Was passiert, wenn der Bot auf seine eigene Antwort antwortet?“** Es gäbe eine Endlosschleife, die Aufrufe verbraucht und Kosten verursachen kann. Zeigt die Zeile `if (!note.user_id)` und danach den zweiten Aufruf in den Logs. **Die Schleife bitte nicht ausprobieren.** Im Notfall sofort den Webhook löschen.
- **Häufige Frage:** „Warum nicht nur auf den Namen *Pinnwand-Bot* achten?“ Den Namen kann jeder beim Anlegen selbst eintragen. Auf `user_id` ist dagegen Verlass, weil RLS bei Nutzern nur die eigene ID erlaubt.
- **Häufige Frage:** „Warum nicht **Add secret key**, wie in der Supabase-Doku?“ Das geht auch, aber dann steht der Secret Key lesbar im Trigger. Unser eigenes Secret kann nur den Bot auslösen. Für echte Projekte zeigt die Doku einen Weg mit Migration und Vault.
- **Häufige Frage:** „Was passiert, wenn die Function ausfällt?“ Die Notiz wird trotzdem gespeichert, die Antwort fehlt aber. Der Webhook versucht es nicht automatisch noch einmal. Für wichtige Aufgaben braucht man eine Warteschlange.
- Wer den Bot missbrauchen will, kann ihn oft rufen. In echten Projekten begrenzt man deshalb die Aufrufe pro Nutzer.

### 3:35 Finale (10 min)

- Teilt URL und Publishable Key von `pinnwand-team`. Alle starten die App mit `npm run team` und registrieren sich.
- Aufgabe für alle: „Schreibt auf, was euch heute überrascht hat.“ Das ist gleichzeitig euer Feedback.
- Alle schreiben eine Notiz mit `@bot`. Der Bot antwortet, und alle sehen es live. Hier laufen eure Functions im Team-Projekt, nicht die der Teilnehmenden. Deren eigene Regeln gelten also nicht.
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
| Öffentlicher Bucket (Bonus) | Bei vertraulichen Dateien ein privater Bucket mit signierten Links |
| Der Anzeigename wird vom Browser mitgeschickt | Eigene Profiltabelle mit Regeln |
| Die Edge Functions werden im Dashboard veröffentlicht, dort gibt es keine Versionen | Mit Git verwalten und über die CLI oder automatisch veröffentlichen |
| Der Bot hat kein Limit, zwei Functions zeigen Datenbankfehler an | Aufrufe begrenzen, Details nur in die Logs schreiben |
| Der Webhook wird im Dashboard angelegt, sein Secret steht lesbar in der Datenbank | Webhook als Migration anlegen, Secret im Vault speichern |
| Fehlgeschlagene Webhooks werden nicht wiederholt | Für wichtige Aufgaben eine Warteschlange mit Wiederholungen nutzen |
| Texte werden nur auf einem von zwei Wegen geprüft | Regeln in der Datenbank oder nur einen Weg erlauben |
