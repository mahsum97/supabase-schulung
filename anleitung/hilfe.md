# Hilfe bei Problemen

Führt zuerst `npm run check` aus. Das findet die meisten Fehler.

## Einrichten

| Problem | Lösung |
| --- | --- |
| Node.js ist zu alt | Die aktuelle LTS-Version von [nodejs.org](https://nodejs.org) installieren und ein **neues** Terminal öffnen. |
| PowerShell blockiert `npm.ps1` | Statt `npm` den Befehl `npm.cmd` verwenden (z. B. `npm.cmd install`) oder in der Eingabeaufforderung (cmd) arbeiten. |
| `npm install` scheitert im Firmennetz | Proxy oder Firewall prüfen. Notfalls einen Hotspot nutzen, wenn das in der Firma erlaubt ist. |
| Zertifikatsfehler wie `SELF_SIGNED_CERT_IN_CHAIN` | Das Firmennetz prüft verschlüsselte Verbindungen. Bitte die IT fragen. Die Zertifikatsprüfung **nicht** abschalten. |
| `Port 5173 is already in use` | Die App läuft noch in einem anderen Terminal. Dort mit `Strg + C` beenden. |
| Neue Werte in `.env.local` wirken nicht | Datei speichern und die Seite neu laden. Wenn das nicht reicht, `npm run dev` neu starten. |
| Kein neues Projekt möglich | Im Gratis-Tarif sind höchstens 2 Projekte gleichzeitig aktiv. Ein altes Projekt pausieren, wenn ihr es nicht braucht. |
| Supabase ist nicht erreichbar, im Browser geht es aber | Node.js nutzt den Proxy des Browsers nicht immer. Startet trotzdem `npm run dev`. Entscheidend ist, ob die App funktioniert. |

## Meldungen im Protokoll

| Meldung | Bedeutung und Lösung |
| --- | --- |
| `Aufgabe … ist noch offen` | Hier steht noch `todo(...)`. Durch euren Code ersetzen. |
| `Die Funktion gibt nichts zurück` | Vor dem Aufruf fehlt `return`. |
| `PGRST205 … Could not find the table` | Die Tabelle fehlt. `sql/1_datenbank.sql` ausführen. Kommt die Meldung weiter, kurz warten und neu laden. |
| `42501 … permission denied for table` | Der Rolle fehlt der `GRANT`. Nach Modul 3 ist das **ohne Anmeldung** richtig. |
| `42501 … violates row-level security policy` | Eine Regel verbietet das Anlegen oder Ändern. Prüft, ob ihr angemeldet seid und die Regeln aus Modul 3 existieren. |
| `SELECT` liefert 0 Zeilen | RLS ist an, aber keine Leseregel passt. In Modul 1 sollte RLS noch aus sein: `alter table public.notes disable row level security;` |
| `DELETE` oder `UPDATE` betrifft 0 Zeilen | Eine Regel schützt die Zeile, oder sie wurde schon gelöscht. |
| `relation "notes" already exists` (im SQL Editor) | Das Skript lief schon einmal. Einfach weitermachen. |
| `policy … already exists` (im SQL Editor) | Die Regel gibt es schon. Im Dashboard bei den Policies prüfen. Falsche Regeln dort löschen und das Skript neu ausführen. |
| `syntax error at or near "??"` (im SQL Editor) | In `3c_aufgabe.sql` stehen noch `???`. |

## Anmeldung

| Problem | Lösung |
| --- | --- |
| Konto angelegt, aber nicht angemeldet | **Confirm email** ist noch an. Ausschalten und speichern. Dann das Konto unter **Authentication → Users** löschen und neu registrieren. |
| `Email not confirmed` | Wie oben: Einstellung ausschalten, Konto löschen, neu registrieren. |
| `email rate limit exceeded` | Auch hier ist **Confirm email** noch an. |
| `Email address … is invalid` | Eine andere Adresse verwenden, nicht `example.com` oder `test.com`. |
| `User already registered` | Unter **Anmelden** mit dem vorhandenen Konto anmelden. |
| Im Team-Projekt klappt die Anmeldung nicht | Dort braucht ihr ein neues Konto. Jedes Projekt hat eigene Nutzer. |

## Realtime und Bilder

| Problem | Lösung |
| --- | --- |
| Oben steht „Nicht verbunden“ | Mit `npm run check` den WebSocket prüfen. Firewalls und Proxys blockieren ihn manchmal. |
| „Verbunden“, aber nichts kommt an | `sql/4_realtime.sql` ausführen. Dann in **beiden** Fenstern anmelden und neu laden. |
| `cannot add postgres_changes callbacks …` | Am Ende von Aufgabe 4 fehlt `return () => supabase.removeChannel(channel)`. Ergänzen und die Seite neu laden. |
| `Bucket not found` | `sql/5_storage.sql` ausführen. |
| Der Upload wird wegen RLS abgelehnt | Der Pfad muss mit der eigenen Nutzer-ID beginnen: `` `${userId}/…` `` |
| Die Datei ist zu groß oder hat den falschen Typ | Erlaubt sind PNG, JPEG, WebP und GIF bis 2 MB. |

## Edge Function

| Meldung oder Problem | Lösung |
| --- | --- |
| `404 … Requested function was not found` | Die Function ist noch nicht veröffentlicht oder heißt anders. Sie muss genau `pinnwand-bot` heißen. Hat sie einen falschen Namen, legt sie am besten mit dem richtigen Namen neu an. |
| `Failed to send a request to the Edge Function` | Der Browser hat keine lesbare Antwort bekommen. Prüft Name, Veröffentlichung und Netzwerk. Im Code muss `withSupabase` stehen, denn es kümmert sich auch um CORS. |
| `500 · 42501 · permission denied` | Der `GRANT` fehlt noch. `sql/6_edge_function.sql` ausführen. |
| `500 · 23514 …` | Euer Spruch ist leer oder länger als 280 Zeichen. Ändern und die Function neu veröffentlichen. |
| `401 …` | Ohne Anmeldung ist das richtig. Seid ihr angemeldet, meldet euch einmal ab und wieder an. |
| Ein anderer Fehler mit `500` oder `503` | Im Dashboard die **Logs** der Function öffnen. Oft fehlt beim Kopieren ein Teil des Codes oder bei einem neuen Spruch ein Komma. |
| Ein neuer Spruch erscheint nicht | Speichern reicht nicht: Den Code im Dashboard noch einmal veröffentlichen. Außerdem wählt der Bot die Sprüche zufällig aus. |

## Neu anfangen

- **Code:** `npm run loesung -- alle` setzt alle Lösungen ein. Euer Stand wird vorher gesichert.
- **Datenbank:** Erst [`sql/zuruecksetzen.sql`](../sql/zuruecksetzen.sql) ausführen, dann [`sql/komplett.sql`](../sql/komplett.sql). Dabei werden **alle Notizen gelöscht**. `komplett.sql` enthält auch die Lösungen und schaltet RLS gleich ein. Die Edge Function bleibt dabei bestehen.
