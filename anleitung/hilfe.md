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
| `Aufgabe … ist noch offen` | Die Lösung über `todo(...)` ist noch auskommentiert. |
| `Die Funktion gibt nichts zurück` | Vor dem Aufruf fehlt `return`. |
| `PGRST205 … Could not find the table` | Die Tabelle fehlt. `sql/1_datenbank.sql` ausführen. Kommt die Meldung weiter, kurz warten und neu laden. |
| `42501 … permission denied for table` | Der Rolle fehlt der `GRANT`. Nach Modul 3 ist das **ohne Anmeldung** richtig. |
| `42501 … violates row-level security policy` | Eine Regel verbietet das Anlegen oder Ändern. Prüft, ob ihr angemeldet seid und die Regeln aus Modul 3 existieren. |
| `SELECT` liefert 0 Zeilen | RLS ist an, aber keine Leseregel passt. In Modul 1 sollte RLS noch aus sein: `alter table public.notes disable row level security;` |
| `DELETE` oder `UPDATE` betrifft 0 Zeilen | Eine Regel schützt die Zeile, oder sie wurde schon gelöscht. |
| `relation "notes" already exists` (im SQL Editor) | Das Skript lief schon einmal. Einfach weitermachen. |
| `policy … already exists` (im SQL Editor) | Die Regel gibt es schon. Im Dashboard bei den Policies prüfen. Falsche Regeln dort löschen und das Skript neu ausführen. |

## Anmeldung

| Problem | Lösung |
| --- | --- |
| Konto angelegt, aber nicht angemeldet | **Confirm email** ist noch an. Ausschalten und speichern. Dann das Konto unter **Authentication → Users** löschen und neu registrieren. |
| `Email not confirmed` | Wie oben: Einstellung ausschalten, Konto löschen, neu registrieren. |
| `email rate limit exceeded` | Auch hier ist **Confirm email** noch an. |
| `Email address … is invalid` | Eine andere Adresse verwenden, nicht `example.com` oder `test.com`. |
| `User already registered` | Unter **Anmelden** mit dem vorhandenen Konto anmelden. |

## Bilder (Bonus)

| Problem | Lösung |
| --- | --- |
| `Bucket not found` | `sql/bonus_storage.sql` ausführen. |
| Der Upload wird wegen RLS abgelehnt | Der Pfad muss mit der eigenen Nutzer-ID beginnen: `` `${userId}/…` `` |
| Die Datei ist zu groß oder hat den falschen Typ | Erlaubt sind PNG, JPEG, WebP und GIF bis 2 MB. |

## Edge Functions (Module 4 bis 6)

Schaut bei Problemen zuerst ins Protokoll der App, dann im Dashboard in die **Logs** der Function.

| Meldung oder Problem | Lösung |
| --- | --- |
| `404 … Requested function was not found` | Die Function ist noch nicht veröffentlicht oder heißt anders. Die Namen müssen genau stimmen: `pinnwand-bot`, `bot-auftrag` und `bot-antwort`. Ist ein Name falsch, legt die Function am besten neu an. |
| `Failed to send a request to the Edge Function` | Der Browser hat keine lesbare Antwort bekommen. Prüft Name, Veröffentlichung und Netzwerk. Im Code muss `withSupabase` stehen, denn es kümmert sich auch um CORS. |
| `400 · Der Text muss …` oder `400 · Links …` | Das ist richtig: Die Function hat euren Text geprüft und abgelehnt. |
| `500 · 42501 · permission denied` | Der `GRANT` fehlt noch. `sql/4_edge_function.sql` ausführen. |
| `500 · 42501 … row-level security` | Mit `ctx.supabase` gelten die Regeln aus Modul 3. Prüft, ob es sie alle gibt. |
| `500 · 23514 …` | Euer eigener Spruch ist leer oder länger als 280 Zeichen. Ändern und die Function neu veröffentlichen. |
| `401 …` | Ohne Anmeldung ist das richtig. Seid ihr angemeldet, meldet euch einmal ab und wieder an. |
| Ein anderer Fehler mit `500` oder `503` | Schaut in die Logs. Oft fehlt beim Kopieren ein Teil des Codes, ein Komma oder eine Klammer. |
| Eine Änderung wirkt nicht | Speichern reicht nicht: Den neuen Code im Dashboard einfügen und auf **Deploy updates** klicken. |
| Auch nach 5c steht dort „gehört niemandem“ | Die Function wurde nicht neu veröffentlicht, oder ihr seht noch eine alte Notiz. Schickt einen neuen Text. |

## Der Bot antwortet nicht auf @bot (Modul 6)

Geht diese Punkte der Reihe nach durch:

1. **Steht in der Notiz `@bot`, und wart ihr beim Anlegen angemeldet?** Auf Notizen ohne Nutzer antwortet der Bot nie.
2. **Gibt es in den Logs von `bot-antwort` einen Eintrag?**
   - **Kein Eintrag:** Prüft beim Webhook Tabelle `notes`, Ereignis **Insert**, Function `bot-antwort` und den Header `apikey` mit dem **Publishable Key**. Wartet auch kurz, denn Logs erscheinen manchmal verzögert.
   - **„WEBHOOK_SECRET ist nicht eingetragen“:** Das Secret fehlt unter **Edge Functions → Secrets**, oder der Name ist falsch geschrieben.
   - **„Falsches Webhook-Secret“:** Der Wert im Header `x-webhook-secret` muss genau gleich sein, auch ohne Leerzeichen am Anfang oder Ende.
   - **„permission denied“:** `sql/4_edge_function.sql` ausführen.
   - **„Antwort auf Notiz …“:** Die Antwort ist gespeichert. Klickt auf **Neu laden**.
3. **Immer noch nichts?** In der Tabelle `net._http_response` steht, was beim Aufruf passiert ist. Führt im SQL Editor aus:

   ```sql
   select status_code, error_msg, created from net._http_response order by created desc limit 5;
   ```

**Der Bot antwortet immer wieder?** Löscht sofort den Webhook. Vergleicht danach euren Code mit `supabase/functions/bot-antwort/index.ts` aus dem Repo. Vor allem die Zeile `if (!note.user_id)` muss vorhanden sein.

## Neu anfangen

- **Datenbank:** Erst [`sql/zuruecksetzen.sql`](../sql/zuruecksetzen.sql) ausführen, dann [`sql/komplett.sql`](../sql/komplett.sql). Dabei werden **alle Notizen gelöscht**. `komplett.sql` enthält auch die Lösungen und schaltet RLS gleich ein. Die Edge Functions und das `WEBHOOK_SECRET` bleiben bestehen. **Den Webhook müsst ihr neu anlegen**, denn er wird mit der Tabelle gelöscht. Prüft vorher in der Liste, ob noch ein alter Eintrag da ist, und löscht ihn.
