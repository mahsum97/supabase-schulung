// Setzt die Lösung für ein Modul ein, zum Beispiel: npm run loesung -- 1
// Euer eigener Stand wird vorher nach meine-versuche/ kopiert.
import { copyFileSync, mkdirSync } from 'node:fs'
import { basename } from 'node:path'

const app = (file) => ({ from: `loesungen/${file}`, to: `src/exercises/${file}` })

const SOLUTIONS = {
  1: [app('1-database.js')],
  2: [app('2-auth.js')],
  4: [app('4-realtime.js')],
  5: [app('5-call-bot.js')],
  6: [app('6-bot-request.js'), { from: 'loesungen/bot-auftrag.ts', to: 'supabase/functions/bot-auftrag/index.ts' }],
  bonus: [app('bonus-storage.js')],
}

const HINTS = {
  3: 'Modul 3 ist SQL: Kopiert loesungen/3c_aufgabe.sql in den SQL-Editor.',
  7: 'Modul 7 hat keine Lösungsdatei: supabase/functions/bot-antwort/index.ts funktioniert auch ohne eigene Regel.',
}

const choice = process.argv[2]
const files = choice === 'alle' ? Object.values(SOLUTIONS).flat() : SOLUTIONS[choice]

if (HINTS[choice]) {
  console.log(HINTS[choice])
} else if (!files) {
  console.error('Bitte ein Modul angeben: npm run loesung -- 1   (möglich: 1 bis 7, bonus oder alle)')
  process.exitCode = 1
} else {
  mkdirSync('meine-versuche', { recursive: true })
  const stamp = new Date().toISOString().replace(/\D/g, '')
  for (const { from, to } of files) {
    copyFileSync(to, `meine-versuche/${stamp}-${basename(from)}`)
    copyFileSync(from, to)
    console.log(`Lösung eingesetzt: ${to}`)
  }
  console.log('Euer bisheriger Stand liegt in meine-versuche/.')
  if (files.some(({ to }) => to.startsWith('supabase/'))) {
    console.log('Wichtig: Geänderte Edge Functions müsst ihr im Dashboard noch einmal veröffentlichen.')
  }
}
