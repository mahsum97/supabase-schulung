// Setzt die Lösung für ein Modul ein, zum Beispiel: npm run loesung -- 1
// Euer eigener Stand wird vorher nach meine-versuche/ kopiert.
import { copyFileSync, mkdirSync } from 'node:fs'

const FILES = {
  1: '1-database.js',
  2: '2-auth.js',
  4: '4-realtime.js',
  5: '5-storage.js',
  6: '6-edge-function.js',
}
const choice = process.argv[2]
const files = choice === 'alle' ? Object.values(FILES) : [FILES[choice]]

if (choice === '3') {
  console.log('Modul 3 ist SQL: Kopiert loesungen/3c_aufgabe.sql in den SQL-Editor.')
} else if (!files[0]) {
  console.error('Bitte ein Modul angeben: npm run loesung -- 1   (möglich: 1 bis 6 oder alle)')
  process.exitCode = 1
} else {
  mkdirSync('meine-versuche', { recursive: true })
  const stamp = new Date().toISOString().replace(/\D/g, '')
  for (const file of files) {
    copyFileSync(`src/exercises/${file}`, `meine-versuche/${stamp}-${file}`)
    copyFileSync(`loesungen/${file}`, `src/exercises/${file}`)
    console.log(`Lösung eingesetzt: src/exercises/${file}`)
  }
  console.log('Euer bisheriger Stand liegt in meine-versuche/.')
}
