# Theorie zum Erklären

Hintergrundwissen für den Vortrag, sortiert nach Folien. Zu jedem Thema gibt es:

- **Kernsatz:** Das sollten alle mitnehmen.
- **Erklären:** Das kannst du zusätzlich zur Folie erzählen.
- **Wenn Zeit ist:** Details, die du auch weglassen kannst.
- **Typische Fragen:** mit kurzen Antworten.

Technische Grenzen und Preise: Stand Ende November bis Anfang Dezember 2026. Schau kurz vor der Schulung noch einmal in die verlinkten Quellen.

## Das Wichtigste auf einen Blick

1. Supabase ist im Kern eine **Postgres-Datenbank** mit fertigen Diensten darum herum.
2. Der Browser spricht direkt mit der API. Deshalb **schützt die Datenbank ihre Daten selbst**.
3. **`GRANT`** regelt den Zugriff auf die Tabelle, **RLS** den Zugriff auf einzelne Zeilen.
4. Der **Publishable Key** darf öffentlich sein, der **Secret Key** nie.
5. **Edge Functions** sind für alles, was nicht in den Browser gehört.
6. Wer RLS umgeht, muss **selbst prüfen**, wer was darf.

---

## Teil 1: Was ist Supabase?

### Folie 4: Supabase im Überblick

**Kernsatz:** Supabase nimmt uns viel Backend-Arbeit ab, ohne Postgres zu verstecken.

**Erklären:** Fast jede App braucht eine Datenbank, eine API, eine Anmeldung und oft auch Dateien. Normalerweise baut man das jedes Mal neu. So etwas fertig als Dienst nennt man **Backend as a Service**. Supabase kombiniert dafür vor allem bekannte Open-Source-Werkzeuge:

| Baustein | Technik dahinter | Aufgabe |
| --- | --- | --- |
| Datenbank | Postgres | Speichert Daten und prüft Regeln |
| Data API | PostgREST | Macht aus Tabellen eine REST-API |
| Auth | GoTrue | Verwaltet Nutzer und stellt Tokens aus |
| Realtime | eigener Dienst in Elixir | Schickt Nachrichten über WebSockets |
| Storage | S3-kompatibler Speicher | Die Dateien liegen im Speicher, ihre Metadaten in Postgres |
| Edge Functions | auf Deno aufgebaut | Führen TypeScript und JavaScript auf dem Server aus |
| API-Gateway | Envoy | Nimmt Anfragen an und leitet sie weiter |

**Wenn Zeit ist:** Vergleich mit Firebase. Dessen bekannte Datenbank Firestore speichert **Dokumente**, Supabase dagegen **Tabellen mit Beziehungen**. SQL-Abfragen, Joins und Fremdschlüssel funktionieren wie in jeder anderen Postgres-Datenbank.

**Typische Fragen:**

- **„Sind wir dann an Supabase gebunden?“** Bei den Daten nur wenig, denn man kann sie als normale Postgres-Datenbank exportieren. Nutzt eine App auch Auth, Storage oder Edge Functions, ist ein Wechsel mehr Arbeit.
- **„Kann man es selbst betreiben?“** Ja, zum Beispiel mit Docker. Dann ist man unter anderem selbst für Backups verantwortlich, und einzelne Funktionen der Cloud-Version fehlen.

### Folie 5: Klassisch oder mit Supabase

**Kernsatz:** Die Rechte werden nicht weniger wichtig, sie werden nur an einer anderen Stelle geprüft.

**Erklären:** Ein Aufruf wie `supabase.from('notes').select('*')` ist kein SQL im Browser, sondern eine normale HTTP-Anfrage:

1. `supabase-js` schickt eine Anfrage an `/rest/v1/notes?select=*`.
2. Das Gateway nimmt sie an und leitet sie weiter.
3. PostgREST prüft das Token, wählt die Postgres-Rolle und macht aus der Anfrage SQL.
4. Postgres prüft `GRANT` und RLS.
5. Die erlaubten Zeilen kommen als JSON zurück.

**Beispiel:** Beim klassischen Backend steht ein Türsteher **vor** dem Gebäude. Bei Supabase gibt es einen an **jeder Tür im Gebäude**. Auch wer auf einem anderen Weg hineinkommt, wird dort kontrolliert.

**Typische Fragen:**

- **„Ist es nicht gefährlich, dass der Browser direkt auf die Datenbank zugreift?“** Er hat keine direkte Verbindung zu Postgres, sondern nutzt die API. Gefährlich wird es, wenn Rechte oder RLS-Regeln fehlen oder falsch sind. Genau das probieren wir in Modul 1 aus.
- **„Können wir unser bestehendes Backend weiter nutzen?“** Ja. Es kann sich mit Postgres verbinden oder die API verwenden. Wichtig ist, mit welcher Rolle es arbeitet: Manche Rollen umgehen RLS.

### Folie 6: Zwei Schlüssel

**Kernsatz:** Der API-Schlüssel sagt, **welche Anwendung** anfragt. Das Anmelde-Token sagt, **welcher Nutzer** anfragt.

**Erklären:**

| Was wird mitgeschickt? | Postgres-Rolle |
| --- | --- |
| Publishable Key, ohne Anmeldung | `anon` |
| Publishable Key und Anmelde-Token | `authenticated` |
| Secret Key | `service_role` (umgeht RLS) |

Der Publishable Key steht im Frontend und lässt sich dort nicht verstecken. Auch eine `.env`-Datei hilft nicht: Vite übernimmt alle **genutzten** Variablen mit `VITE_` in den Code für den Browser. Unsere `.env.local` trennt nur die Einstellungen vom Code. Echte Geheimnisse bekommen deshalb nie das Präfix `VITE_`.

**Wenn Zeit ist:** Die alten Schlüssel `anon` und `service_role` sind lange Tokens, die mit `eyJ` beginnen. Die neuen Schlüssel sind kürzer und lassen sich leichter einzeln austauschen.

**Typische Fragen:**

- **„Was tun, wenn der Secret Key auf GitHub gelandet ist?“** Einen neuen anlegen, überall ersetzen, dann den alten sofort löschen. Danach die Logs prüfen. Den Schlüssel nur aus dem Code zu löschen, reicht nicht, denn er steht weiter in der Git-Historie.

---

## Teil 2: Grundlagen

### Folien 9 und 10: Datenbank, API und der Fremde

**Kernsatz:** Was man in der Oberfläche nicht sieht, ist noch lange nicht geschützt.

**Erklären:** So werden aus Methoden HTTP-Anfragen und SQL:

| `supabase-js` | HTTP | SQL |
| --- | --- | --- |
| `.select()` | `GET` | `SELECT` |
| `.insert()` | `POST` | `INSERT` |
| `.update()` | `PATCH` | `UPDATE` |
| `.delete()` | `DELETE` | `DELETE` |

- `.eq('id', 5)` entspricht in SQL `where id = 5`.
- Bei Datenbankfehlern wirft `supabase-js` normalerweise keine Ausnahme, sondern liefert `{ data, error }`. **Deshalb immer `error` prüfen.**
- Nach `.insert()`, `.update()` und `.delete()` bekommt man die Zeilen nur zurück, wenn `.select()` folgt. Dafür braucht man auch Leserechte.
- Ein `check` in der Tabelle gilt immer, egal über welchen Weg die Daten kommen.
- Unser Fremder benutzt unsere App gar nicht. Er schickt die HTTP-Anfragen selbst.

**Typische Fragen:**

- **„Kann jemand darüber SQL einschleusen?“** Die Data API nimmt kein freies SQL an und behandelt Werte nicht als Befehle. Bei eigenem SQL muss man trotzdem aufpassen, zum Beispiel in Datenbankfunktionen.

### Folie 11: Anmeldung

**Kernsatz:** Die Anmeldung beantwortet „Wer bist du?“. Die Rechte beantworten „Was darfst du?“.

**Erklären:** Die Fachbegriffe dafür sind **Authentifizierung** und **Autorisierung**. Nach der Anmeldung bekommt die App zwei Dinge:

- **Access Token (JWT):** Es gilt standardmäßig eine Stunde und wird bei Anfragen mitgeschickt.
- **Refresh Token:** Damit holt `supabase-js` automatisch ein neues Access Token.

Ein **JWT** besteht aus drei Teilen: `Kopf.Inhalt.Signatur`. Im Inhalt stehen zum Beispiel die Nutzer-ID (`sub`) und die Rolle. Aus `sub` liest `auth.uid()` in der Datenbank die Nutzer-ID.

**Wichtig:** Der Inhalt eines JWT ist nur **codiert, nicht verschlüsselt**. Jeder, der das Token hat, kann ihn lesen. Wird er verändert, passt die Signatur nicht mehr. Ein JWT ist wie ein **Ausweis mit Siegel**: Man kann ihn lesen, aber nicht unbemerkt fälschen. Wer das Token stiehlt, kann es trotzdem benutzen, solange es gültig ist.

**Wenn Zeit ist:**

- Bei asymmetrischen Schlüsseln unterschreibt Supabase mit einem **privaten** Schlüssel. Prüfen kann man die Signatur mit dem **öffentlichen**.
- In `user_metadata` steht bei uns der Anzeigename. Nutzer können diese Daten selbst ändern, deshalb **nie für Rechte verwenden**. Dafür eignet sich `app_metadata`, denn das kann nur der Server ändern. Änderungen stehen erst im nächsten Token.

**Typische Fragen:**

- **„Wo ist die Sitzung gespeichert?“** Bei unserer App im `localStorage` des Browsers. Schadcode auf der Seite könnte sie dort auslesen. Deshalb ist Schutz vor XSS wichtig.
- **„Werden Passwörter lesbar gespeichert?“** Nein, Supabase Auth speichert nur einen Hash.
- **„Gibt es auch Firmen-Login?“** Ja, es gibt zum Beispiel OAuth-Anbieter und SAML-SSO. Was davon möglich ist, hängt vom Tarif ab.

### Folien 13 bis 16: GRANT und RLS

**Kernsatz:** `GRANT` öffnet die Tür zur Tabelle. RLS entscheidet bei jeder einzelnen Zeile.

**Erklären:** Du kannst dir RLS wie eine **automatische `where`-Bedingung** vorstellen. Aus

```sql
delete from notes where id = 5;
```

wird bei einer Regel für eigene Notizen ungefähr

```sql
delete from notes where id = 5 and user_id = auth.uid();
```

Gehört die Notiz jemand anderem, passt keine Zeile. Es kommt **kein Fehler**, sondern es werden **0 Zeilen** gelöscht. Beim Anlegen ist das anders: Verstößt die neue Zeile gegen `with check`, kommt ein **Fehler**.

| Aktion | `using` (vorhandene Zeile) | `with check` (neue Zeile) |
| --- | --- | --- |
| `select` | ja | – |
| `insert` | – | ja |
| `update` | ja | ja |
| `delete` | ja | – |

- RLS an, aber **keine Regel**: Alles ist gesperrt, außer für Rollen, die RLS umgehen.
- Passen **mehrere normale Regeln**, reicht **eine**, die den Zugriff erlaubt. Sie sind mit `ODER` verknüpft. Eine zusätzliche Regel kann den Zugriff also versehentlich **erweitern**.
- Um Zeilen zu ändern oder zu löschen, muss man sie normalerweise auch **lesen** dürfen. Bei `.eq('id', …)` braucht man zum Beispiel auch eine passende `select`-Regel.
- Ohne Anmeldung liefert `auth.uid()` den Wert `null`. Ein Vergleich damit ist in SQL nie wahr. Deshalb passt keine Regel für eigene Zeilen.

**Wenn Zeit ist:**

- Spalten, die in Regeln oft vorkommen, sollten einen **Index** haben. Bei uns wäre das bei vielen Notizen `user_id`.
- Das `select` in `(select auth.uid())` sorgt dafür, dass Postgres den Wert einmal je Abfrage berechnen kann.
- **Views** umgehen RLS oft, weil sie mit den Rechten ihres Besitzers laufen. Ab Postgres 15 hilft `security_invoker = true`.

**Typische Fragen:**

- **„Warum sehe ich im Table Editor trotzdem alle Zeilen?“** Dort arbeitest du normalerweise mit Admin-Rechten. Das sagt nichts darüber aus, was Nutzer sehen. Teste deshalb immer in der App.
- **„Reicht RLS ohne `GRANT`?“** Nein. Ohne `GRANT` kommt man gar nicht erst an die Tabelle.
- **„Sollte man Löschknöpfe bei fremden Notizen ausblenden?“** Ja, das ist angenehmer für die Nutzer. Den Schutz übernimmt aber die Datenbank.

### Folie 17: Realtime

**Kernsatz:** Bei HTTP fragt der Browser nach Neuigkeiten. Bei WebSockets bleibt die Verbindung offen, und der Server kann sich selbst melden.

**Erklären:** HTTP ist wie ein Brief: eine Frage, eine Antwort. Ein **WebSocket** ist wie ein Telefonat: Beide Seiten können jederzeit sprechen. Postgres schreibt Änderungen in ein Protokoll, das **WAL** (Write-Ahead Log). Die **Publication** `supabase_realtime` legt fest, für welche Tabellen Realtime Änderungen von dort bekommt. Deshalb führen wir `4_realtime.sql` aus.

| Art | Wofür? | Beispiel |
| --- | --- | --- |
| Postgres Changes | Änderungen in der Datenbank | Neue Notiz |
| Broadcast | Kurze Nachrichten zwischen Nutzern | Mauszeiger, „schreibt gerade …“ |
| Presence | Gemeinsamer Status | Wer ist online? |

**Typische Fragen:**

- **„Geht bei einem Verbindungsabbruch etwas verloren?“** Verpasste Änderungen werden nicht automatisch nachgeliefert. Deshalb lädt unsere App die Notizen nach dem Verbinden neu. Realtime ersetzt also nicht das normale Laden.
- **„Funktioniert das auch mit sehr vielen Nutzern?“** Bei Postgres Changes wird jede Änderung für jeden Empfänger geprüft. Für sehr viele Verbindungen empfiehlt Supabase deshalb Broadcast.

---

## Teil 3: Schwerpunkt Edge Functions

### Folie 19: Was sind Edge Functions?

**Kernsatz:** Edge Functions sind kleine Serverprogramme. Wir schreiben nur den Code, um den Server kümmert sich Supabase.

**Erklären:**

- **Serverless** heißt nicht „ohne Server“. Wir müssen ihn nur nicht selbst einrichten und warten.
- **Edge** heißt: Der Code läuft standardmäßig in einer Region **nah an der Person, die ihn aufruft**.
- **Deno** ist wie Node.js eine Laufzeitumgebung für JavaScript und TypeScript. Supabase verwendet eine eigene, mit Deno kompatible Umgebung. npm-Pakete bindet man mit `npm:` ein, zum Beispiel `npm:@supabase/server@1`.

**So läuft ein Aufruf ab:**

1. Die App schickt eine HTTP-Anfrage an `/functions/v1/pinnwand-bot`.
2. Das Gateway leitet sie weiter. Die Standardprüfung `verify_jwt` läuft, **bevor unser Code startet**.
3. Ein **Isolate** führt den Code aus. Das ist eine kleine, abgeschottete Umgebung. Läuft schon eins, kann es wiederverwendet werden. Sonst startet ein neues.
4. Unser Code prüft die Anfrage, erledigt seine Aufgabe und schickt eine Antwort.

- **Kaltstart:** Ein neues Isolate muss erst starten, das dauert etwas länger. Danach kann es weitere Anfragen schneller bearbeiten (**Warmstart**).
- **Kein dauerhafter Speicher:** Ein Isolate kann jederzeit beendet werden. Daten für später gehören deshalb in die Datenbank oder in Storage, **nicht in eine Variable**. Wichtig: Laufen mehrere Anfragen im selben Isolate, **teilen sie sich globale Variablen**. Nutzerdaten haben dort nichts zu suchen.

**Was gehört wohin?**

| Aufgabe | Gute Lösung |
| --- | --- |
| Eigene Notizen laden | Direkt über die API, geschützt mit RLS |
| Regel, die immer gelten muss, zum Beispiel höchstens 280 Zeichen | In der Datenbank mit `check` |
| E-Mail verschicken oder eine Zahlung starten | Edge Function |
| Stripe oder GitHub meldet ein Ereignis | Edge Function |
| Mehrere Änderungen, die nur zusammen gelten dürfen | Datenbankfunktion mit `rpc()` |
| Langes Video umwandeln | Eigener Dienst für lange Aufgaben |

**Wichtige Grenzen:**

| Grenze | Wert |
| --- | --- |
| Arbeitsspeicher | 256 MB |
| Reine Rechenzeit (CPU) | 2 Sekunden je Worker |
| Laufzeit eines Workers | 150 Sekunden (Free), 400 Sekunden (bezahlte Tarife) |
| Zeit bis zur Antwort | höchstens 150 Sekunden, sonst Fehler `504` |
| Enthaltene Aufrufe im Monat | 500.000 (Free), 2 Millionen (Pro) |

Wartet die Function auf eine andere API, zählt das **nicht als CPU-Zeit**, aber zur **Laufzeit**.

**Wenn Zeit ist:** Nah am Nutzer ist nicht immer schneller. Macht eine Function viele Abfragen und steht die Datenbank weit weg, legt jede Abfrage einen langen Weg zurück. Dann kann man sie in der **Region der Datenbank** ausführen.

**Typische Fragen:**

- **„Ersetzt das unser ganzes Backend?“** Nicht unbedingt. Edge Functions eignen sich gut für kurze, abgegrenzte Aufgaben. Für lange Berechnungen oder große bestehende Systeme passt ein klassisches Backend oft besser.
- **„Gehen auch andere Sprachen?“** Gedacht sind sie für TypeScript und JavaScript. WebAssembly wird auch unterstützt, normaler Python- oder Java-Code aber nicht.
- **„Kann man sie lokal testen?“** Ja, mit der Supabase CLI. Für die lokale Supabase-Umgebung braucht man zusätzlich Docker oder eine kompatible Alternative. Weil das mehr Einrichtung braucht, nutzen wir heute das Dashboard.

### Folie 20: Edge Function aufrufen (Modul 5)

**Kernsatz:** Wenn eine Function RLS umgeht, muss sie selbst prüfen, wer sie aufruft.

**Erklären:**

- `supabase.functions.invoke()` schickt standardmäßig eine `POST`-Anfrage. Bei angemeldeten Nutzern ist das Anmelde-Token automatisch dabei.
- `verify_jwt` ist die **Eingangskontrolle**. Sie lässt aber auch Anfragen durch, die nur einen gültigen API-Schlüssel haben. Erst `auth: 'user'` in unserem Code verlangt einen **angemeldeten Nutzer**.
- **`401`** heißt: nicht gültig angemeldet. **`403`** heißt üblicherweise: erkannt, aber nicht erlaubt.
- `service_role` darf RLS umgehen (`BYPASSRLS`), bekommt dadurch aber keine Tabellenrechte. Deshalb kommt zuerst `42501`. Unser `GRANT` erlaubt nur `insert`, weil mehr nicht nötig ist. Das nennt man **Prinzip der geringsten Rechte**.
- **CORS:** App und Function haben verschiedene Adressen. Der Browser fragt deshalb bei unserem Aufruf vorher mit einer `OPTIONS`-Anfrage nach, ob er erlaubt ist (**Preflight**). Darum kümmert sich `withSupabase`.

**Typische Fragen:**

- **„Schützt CORS die Function vor Fremden?“** Nein. CORS wird nur von Browsern beachtet. Mit einem eigenen Skript kann man die Function trotzdem aufrufen. Schutz bietet erst die Anmeldeprüfung.
- **„Woher kommt der Secret Key?“** Supabase stellt ihn der Function auf dem Server als Umgebungsvariable bereit. Er gehört nicht in den Code.

### Folien 21 und 22: Daten prüfen und Rechte wählen (Modul 6)

**Kernsatz:** Traue nie Daten aus dem Browser, und arbeite nur mit den Rechten, die du wirklich brauchst.

**Erklären:**

- Eine Prüfung **in der App** ist für schnelle Hinweise da. Eine Prüfung **auf dem Server** sorgt für Sicherheit. Oft braucht man beides.
- Unsere Function übernimmt nur `content`. Schickt jemand zusätzlich eine `user_id` oder einen Namen mit, wird das ignoriert. Würde man **alle Felder ungeprüft speichern**, könnte jemand zum Beispiel eine fremde `user_id` eintragen. Diese Lücke heißt **Mass Assignment**.
- Mit `ctx.supabase` gelten die Rechte des Nutzers. Ein Programmierfehler kann dann meist weniger Schaden anrichten, weil **RLS zusätzlich schützt**. Das funktioniert nur, wenn die RLS-Regeln richtig sind.
- Mit `ctx.supabaseAdmin` fehlt dieser Schutz. Fragt man damit Daten eines Nutzers ab, muss man selbst nach seiner ID aus dem **geprüften Token** filtern (`ctx.userClaims.id`). Auf eine ID aus der Anfrage darf man sich dabei nicht verlassen.

| Statuscode | Bedeutung bei uns |
| --- | --- |
| `200` | Alles hat geklappt. |
| `400` | Die gesendeten Daten sind ungültig. |
| `401` | Die Anmeldung fehlt oder ist ungültig. |
| `404` | Die Function wurde nicht gefunden. |
| `500` | Auf dem Server ist ein Fehler passiert. |

**Zum Nachdenken:** Warum kann man Links trotzdem noch mit „Anpinnen“ speichern? Weil dieser Weg **nicht über die Function** läuft. Eine Regel ist nur sicher, wenn sie auf jedem Weg gilt. Dafür gibt es zwei Möglichkeiten:

1. Die Regel als `check` oder Trigger **in der Datenbank** anlegen.
2. `authenticated` das direkte Anlegen verbieten. Notizen legt dann nur noch die Function mit dem Secret Key an. Mit `ctx.supabase` geht das nicht mehr, denn dort braucht der Nutzer dieses Recht selbst.

**Typische Fragen:**

- **„Wann brauche ich `supabaseAdmin` überhaupt?“** Für Aufgaben, die der Nutzer selbst nicht darf, zum Beispiel Admin-Aufgaben oder das Speichern einer bestätigten Zahlung. Aber erst, nachdem der Code die Berechtigung geprüft hat.
- **„Warum nicht die genaue Fehlermeldung anzeigen?“** Sie kann Interna verraten, zum Beispiel Namen von Tabellen. Im echten Projekt stehen Details nur in den Logs. Nutzer sehen eine allgemeine Meldung. Passwörter, Tokens und unnötige persönliche Daten gehören auch nicht in die Logs.

### Folien 23 und 24: Webhook, Secret und Endlosschleife (Modul 7)

**Kernsatz:** Bei einem Webhook fragt man nicht ständig nach Neuigkeiten, sondern wird automatisch benachrichtigt.

**Erklären:** Ständiges Nachfragen heißt **Polling**. Das ist, als würde man alle fünf Minuten zum Briefkasten laufen. Ein **Webhook** ist wie eine Türklingel: Er meldet sich, wenn etwas passiert.

**So läuft es bei uns ab:**

1. Jemand speichert eine Notiz.
2. Ein **Trigger** in Postgres stellt mit der Erweiterung **`pg_net`** eine HTTP-Anfrage in eine Warteschlange.
3. Sobald die Notiz endgültig gespeichert ist (**Commit**), wird die Anfrage im Hintergrund gesendet. Das Speichern wartet nicht auf die Antwort. Das nennt man **asynchron**.
4. Die Function prüft zuerst das Secret und danach die Daten.
5. Die Antwort des Bots wird als neue Notiz gespeichert und löst den Webhook **noch einmal** aus.
6. Diese Notiz hat keine `user_id`. Deshalb beendet die Function diesen Aufruf, ohne zu antworten.

**Warum ein eigenes Secret?** Die Datenbank meldet sich nicht als Nutzer an. Mit dem Secret kann die Function trotzdem prüfen, ob der Aufruf von unserem Webhook kommt. Wer es kennt, könnte aber auch erfundene Ereignisse schicken. Deshalb bleibt es geheim und wird bei Verdacht **ausgetauscht**.

**Wie entsteht die Endlosschleife?** Antwort speichern → Webhook → neue Antwort speichern → Webhook → und so weiter. Supabase begrenzt zwar, wie oft sich Functions gegenseitig **direkt** aufrufen dürfen. Unsere Schleife läuft aber über die Datenbank. **Verlasst euch deshalb nicht auf diese Grenze**, sondern auf die Prüfung im Code.

**Wenn Zeit ist:**

- **Idempotenz:** Verarbeitet man ein Ereignis doppelt, soll das Ergebnis trotzdem nur einmal entstehen. Bei Zahlungen ist das besonders wichtig. Dafür speichert man zum Beispiel die Ereignis-ID mit einer `unique`-Regel. Unser Bot hat diesen Schutz nicht.
- **Zuverlässigkeit:** Schlägt unser Webhook fehl, versucht er es nicht automatisch noch einmal. Antworten speichert `pg_net` standardmäßig nur sechs Stunden. Für wichtige Aufgaben braucht man eine **Warteschlange** mit Wiederholungen.
- **Signaturen:** Dienste wie Stripe unterschreiben ihre Webhooks. Dann prüft man diese Signatur statt eines einfachen Secrets im Header. So erkennt man auch, ob der Inhalt verändert wurde.

**Typische Fragen:**

- **„Was ist der Unterschied zwischen Realtime und einem Webhook?“** Realtime informiert **verbundene Clients**, bei uns die Browser. Ein Webhook ruft **Servercode** auf, auch wenn kein Browser geöffnet ist.
- **„Was ist der Unterschied zwischen einem Trigger und einem Webhook?“** Ein Trigger startet Code **in der Datenbank**. Unser Webhook ist ein Trigger, der eine **HTTP-Anfrage nach außen** vorbereitet.
- **„Kann man Functions auch nach Zeitplan starten?“** Ja, zum Beispiel jede Nacht mit `pg_cron` und `pg_net`.

---

## Teil 4: Einordnung

### Folie 25: Wann passt Supabase?

**Kernsatz:** Nicht die Technik allein entscheidet, sondern auch Team, Daten und Vorgaben.

**Fragen für die Diskussion:**

- Passen unsere Daten gut in Tabellen mit Beziehungen?
- Wer schreibt, prüft und testet die RLS-Regeln?
- Welche bestehenden Systeme müssen wir anbinden?
- Dürfen die Daten in die Cloud? Wenn ja, in welche Region?
- Was passiert bei einem Ausfall, und wie kämen wir wieder weg?

**Wichtig zur Region:** Die Region Frankfurt legt fest, wo die Datenbank liegt. Edge Functions können standardmäßig **auch in anderen Regionen** laufen. Die Wahl der Region allein beantwortet deshalb noch keine Datenschutzfragen. Klärt vor dem Einsatz echter Daten mit den zuständigen Stellen auch die Auftragsverarbeitung, weitere beteiligte Dienstleister und die Logs.

### Folie 26: Kosten und Grenzen

**Kernsatz:** Der Free-Tarif eignet sich gut zum Lernen. Für den echten Betrieb zählt mehr als nur der Grundpreis.

**Erklären:** Dazu gehören weitere Projekte, mehr Rechenleistung, Speicher, Datenverkehr und Function-Aufrufe. Automatische tägliche Backups gibt es **ab dem Pro-Tarif**. Dort bleiben sie sieben Tage verfügbar. Datenbank-Backups enthalten **nicht die Dateien aus Storage**, sondern nur deren Metadaten.

**Beispiel für Edge Functions:** Im Pro-Tarif sind 2 Millionen Aufrufe im Monat enthalten. Bei 5 Millionen sind das **3 Millionen mehr**. Bei 2 Dollar je Million kosten sie **6 Dollar** zusätzlich.

### Folie 27: Von der Übung zum echten Projekt

**Kernsatz:** In der Schulung klicken wir im Dashboard. Im echten Projekt muss jede Änderung nachvollziehbar und wiederholbar sein.

**Erklären:**

- **Migrationen** sind SQL-Dateien, die Änderungen an der Datenbank beschreiben. Sie sind wie **Git für den Aufbau der Datenbank**. Damit kann man zum Beispiel Test- und Produktivsystem gleich aufbauen. Ein Backup der Daten sind sie nicht.
- **Getrennte Projekte** für Entwicklung und Produktion verhindern, dass man beim Testen echte Daten ändert.
- **RLS testen:** immer mit mindestens **zwei Nutzern und ohne Anmeldung**, auch mit verbotenen Zugriffen.
- **Überwachen:** Fehler und ungewöhnlich viele Function-Aufrufe beobachten.
- **Wiederherstellen üben:** Ob ein Backup wirklich hilft, weiß man erst, wenn man es einmal wiederhergestellt hat.

---

## Kleines Wörterbuch

| Begriff | Kurz erklärt |
| --- | --- |
| **API** | Schnittstelle, über die Programme miteinander sprechen |
| **JWT** | Signiertes Token, zum Beispiel mit der Nutzer-ID |
| **Postgres-Rolle** | Legt fest, mit welchen Rechten eine Anfrage läuft |
| **Policy** | Eine RLS-Regel |
| **Deno** | Laufzeitumgebung für JavaScript und TypeScript |
| **Isolate** | Kleine, abgeschottete Umgebung, in der eine Function läuft |
| **Kaltstart** | Aufruf, für den erst ein neues Isolate starten muss |
| **CORS** | Regelt, ob eine Webseite im Browser Antworten von einer anderen Adresse lesen darf |
| **Webhook** | Automatische HTTP-Anfrage nach einem Ereignis |
| **Trigger** | Code, den die Datenbank bei einer Änderung automatisch ausführt |
| **Secret** | Geheimer Wert, der nur auf den Server gehört |
| **Idempotent** | Mehrmals ausgeführt, aber mit demselben Ergebnis wie einmal |
| **Migration** | Versionierte Änderung am Aufbau der Datenbank |

## Wenn du eine Antwort nicht weißt

Sag zum Beispiel: **„Das weiß ich gerade nicht sicher. Ich schreibe es auf und schaue nach der Schulung in der Doku nach.“** Das ist besser als zu raten, vor allem bei Sicherheit, Datenschutz und Kosten.

## Quellen

- **Überblick:** [Architektur](https://supabase.com/docs/guides/getting-started/architecture) · [API-Schlüssel](https://supabase.com/docs/guides/getting-started/api-keys) · [Selbst betreiben](https://supabase.com/docs/guides/self-hosting)
- **Anmeldung:** [Sitzungen](https://supabase.com/docs/guides/auth/sessions) · [JWT](https://supabase.com/docs/guides/auth/jwts) · [Signaturschlüssel](https://supabase.com/docs/guides/auth/signing-keys)
- **Datenbank:** [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) · [RLS in Postgres](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) · [Realtime](https://supabase.com/docs/guides/realtime/postgres-changes) · [Backups](https://supabase.com/docs/guides/platform/backups)
- **Edge Functions:** [Überblick](https://supabase.com/docs/guides/functions) · [Aufbau](https://supabase.com/docs/guides/functions/architecture) · [Grenzen](https://supabase.com/docs/guides/functions/limits) · [Absichern](https://supabase.com/docs/guides/functions/auth) · [`verify_jwt`](https://supabase.com/docs/guides/functions/auth-headers) · [Regionen](https://supabase.com/docs/guides/functions/regional-invocation) · [Verschachtelte Aufrufe](https://supabase.com/docs/guides/functions/recursive-functions)
- **Webhooks und Preise:** [Database Webhooks](https://supabase.com/docs/guides/database/webhooks) · [pg_net](https://supabase.com/docs/guides/database/extensions/pg_net) · [Preise](https://supabase.com/pricing)
