# Supabase-Schulung: Team-Pinnwand

In dieser Schulung bauen wir eine kleine Pinnwand mit React und Supabase. Die Oberfläche ist fertig. Ihr ergänzt die Aufrufe an Supabase, die Regeln in der Datenbank und den Servercode. **Der Schwerpunkt liegt auf Edge Functions (Module 5 bis 7).**

| Modul | Thema | Wo arbeitet ihr? |
| --- | --- | --- |
| 0 | Einrichten | Supabase-Dashboard und Terminal |
| 1 | Datenbank und API | `sql/1_datenbank.sql`, `src/exercises/1-database.js` |
| 2 | Anmeldung | Dashboard, `src/exercises/2-auth.js` |
| 3 | Zugriffsregeln (RLS) | `sql/3a…`, `sql/3b…`, `sql/3c_aufgabe.sql` |
| 4 | Realtime | `sql/4_realtime.sql`, `src/exercises/4-realtime.js` |
| **5** | **Edge Function aufrufen** | Dashboard, `supabase/functions/pinnwand-bot/`, `src/exercises/5-call-bot.js`, `sql/5_edge_function.sql` |
| **6** | **Daten senden und prüfen** | Dashboard, `supabase/functions/bot-auftrag/`, `src/exercises/6-bot-request.js` |
| **7** | **Automatisch starten (Webhook)** | Dashboard, `supabase/functions/bot-antwort/` |
| Finale | Alle auf einer Pinnwand | `.env.team.local` |

## Voraussetzungen

- [Node.js](https://nodejs.org) 22.12 oder neuer (`node -v`)
- [Git](https://git-scm.com) (`git --version`)
- Ein Code-Editor, zum Beispiel VS Code
- Ein Konto bei [Supabase](https://supabase.com/dashboard). Im Gratis-Tarif sind höchstens 2 Projekte gleichzeitig aktiv. Ihr braucht einen freien Platz.

## Schnellstart

```bash
git clone https://github.com/mahsum97/supabase-schulung.git
cd supabase-schulung
npm install
npm run check
```

`npm run check` legt die Datei `.env.local` an und meldet, dass dort noch Werte fehlen. Das ist beim ersten Mal richtig. Weiter geht es mit **[Modul 0 in der Anleitung](anleitung/module.md#modul-0-einrichten)**.

## Befehle

| Befehl | Was passiert? |
| --- | --- |
| `npm run dev` | Startet die App auf http://localhost:5173 |
| `npm run check` | Prüft Node.js, Zugangsdaten, Verbindung und Realtime |
| `npm run anonym` | Versucht als Fremder, in eurem Projekt zu lesen und zu schreiben |
| `npm run loesung -- 1` | Setzt die Lösung für Modul 1 ein und sichert vorher euren Stand. Möglich sind auch andere Module, `bonus` und `alle`. |
| `npm run check -- team` | Legt `.env.team.local` an und prüft das Team-Projekt |
| `npm run team` | Startet die App mit dem gemeinsamen Team-Projekt |

## Mehr

- [Anleitung für alle Module](anleitung/module.md)
- [Hilfe bei Problemen](anleitung/hilfe.md)
- [Bonusaufgaben](anleitung/bonus.md)
- Bilder hochladen (Storage) ist eine der Bonusaufgaben.
- Für die Schulungsleitung: [Leitfaden](trainer/leitfaden.md) und [Einladung](trainer/einladung.md)

## Sicherheit

- In die App gehört nur der **Publishable Key** (`sb_publishable_…`). Der **Secret Key** (`sb_secret_…`) umgeht alle Regeln und bleibt auf dem Server.
- Auch das `WEBHOOK_SECRET` aus Modul 7 ist geheim. Es steht nur im Dashboard, nie im Code.
- `.env.local` und `.env.team.local` werden nicht eingecheckt.
- In Modul 1 ist die Tabelle **absichtlich ungeschützt**. Verwendet nur ein neues Testprojekt und keine echten Daten.
