// Spielt einen Fremden, der nur die URL und den öffentlichen Schlüssel kennt.
// Beides kann jeder im Browser auslesen. Das Skript nutzt nur euer eigenes Projekt aus .env.local.
import { isSecretKey, readConfig, request } from './env.mjs'

const { file, url, key, filled } = readConfig()
if (!filled || isSecretKey(key)) {
  console.error(`Bitte zuerst URL und Publishable Key in ${file} eintragen (Hilfe: npm run check).`)
  process.exit(1)
}

const headers = { apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }

await attempt('Alle Notizen lesen', `${url}/rest/v1/notes?select=author_name,content`)
await attempt('Eine Notiz einschleusen', `${url}/rest/v1/notes`, {
  method: 'POST',
  body: JSON.stringify({ content: 'Ich war hier, ganz ohne Anmeldung!', color: 'pink', author_name: 'Fremder' }),
})
console.log()

async function attempt(title, address, options) {
  console.log(`\n${title}`)
  try {
    const response = await request(address, { headers, ...options })
    const text = await response.text()
    const body = text ? JSON.parse(text) : null

    if (!response.ok) {
      console.log(`  Abgelehnt (${response.status}): ${body?.message ?? 'ohne Begründung'}`)
    } else if (!Array.isArray(body)) {
      console.log('  Gelungen. Klickt in der App auf „Neu laden“.')
    } else if (body.length === 0) {
      console.log('  Kein Fehler, aber auch keine Daten.')
    } else {
      console.log(`  Gelungen. Gelesene Notizen: ${body.length}`)
      for (const note of body) console.log(`  - ${note.author_name}: ${note.content}`)
    }
  } catch (error) {
    console.log(`  Keine Verbindung (${error.cause?.code ?? error.message}). Hilfe: npm run check`)
  }
}
