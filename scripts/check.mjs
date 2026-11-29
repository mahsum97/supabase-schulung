// Prüft, ob alles für die Schulung bereit ist.
//   npm run check          prüft das eigene Projekt (.env.local)
//   npm run check -- team  prüft das Team-Projekt (.env.team.local)
import { isSecretKey, readConfig, request } from './env.mjs'

const mode = process.argv[2]
let failed = false

const ok = (text) => console.log(`  OK       ${text}`)
const info = (text) => console.log(`  Hinweis  ${text}`)
const bad = (text) => {
  failed = true
  console.log(`  FEHLER   ${text}`)
}

console.log(`\nPrüfung: ${mode === 'team' ? 'Team-Projekt' : 'eigenes Projekt'}\n`)

const [major, minor] = process.versions.node.split('.').map(Number)
if (major > 22 || (major === 22 && minor >= 12)) ok(`Node.js ${process.versions.node}`)
else bad(`Node.js ${process.versions.node} ist zu alt. Nötig ist 22.12 oder neuer.`)

const { file, url, key, filled } = readConfig(mode)
if (!filled) {
  bad(`Bitte URL und Publishable Key in ${file} eintragen.`)
} else if (isSecretKey(key)) {
  bad(`In ${file} steht ein geheimer Schlüssel. Bitte den Publishable Key verwenden.`)
} else {
  ok(`Zugangsdaten in ${file} gefunden`)
  if (await checkAuth()) {
    await checkTable()
    await checkWebSocket()
  }
}

console.log(failed ? '\nBitte die Fehler oben beheben. Tipps: anleitung/hilfe.md\n' : '\nAlles bereit.\n')
process.exitCode = failed ? 1 : 0

async function checkAuth() {
  try {
    const response = await request(`${url}/auth/v1/settings`, { headers: { apikey: key } })
    if (!response.ok) {
      bad(`Supabase lehnt die Anfrage ab (${response.status}). Gehören URL und Schlüssel zum selben Projekt?`)
      return false
    }
    const settings = await response.json()
    ok('Supabase ist erreichbar, der Schlüssel passt')
    if (settings.mailer_autoconfirm) ok('„Confirm email“ ist ausgeschaltet')
    else info('„Confirm email“ ist noch eingeschaltet. Das schalten wir in Modul 2 aus.')
    return true
  } catch (error) {
    bad(`Supabase ist nicht erreichbar (${error.cause?.code ?? error.message}).`)
    info('Mögliche Gründe: falsche URL, pausiertes Projekt, Firewall, VPN oder Proxy.')
    return false
  }
}

async function checkTable() {
  try {
    const response = await request(`${url}/rest/v1/notes?select=id`, { headers: { apikey: key } })
    const body = await response.json()
    if (response.ok && body.length > 0) {
      info(`Ohne Anmeldung sind Notizen lesbar (Anzahl: ${body.length}). Vor Modul 3 ist das richtig.`)
    } else if (response.ok) {
      info('Ohne Anmeldung sind keine Notizen lesbar: Die Tabelle ist leer, oder RLS ist schon aktiv.')
    } else if (body.code === 'PGRST205') {
      info('Die Tabelle notes fehlt noch. Sie entsteht in Modul 1.')
    } else if (body.code === '42501') {
      info('Ohne Anmeldung ist notes gesperrt. Nach Modul 3 ist das richtig, vorher fehlt der GRANT.')
    } else {
      bad(`Unerwartete Antwort der Datenbank-API: ${body.code ?? response.status} ${body.message ?? ''}`)
    }
  } catch (error) {
    bad(`Die Datenbank-API antwortet nicht richtig (${error.message}).`)
  }
}

async function checkWebSocket() {
  const address = `${url.replace(/^http/, 'ws')}/realtime/v1/websocket?apikey=${encodeURIComponent(key)}&vsn=1.0.0`
  const connected = await new Promise((resolve) => {
    const socket = new WebSocket(address)
    const timer = setTimeout(() => finish(false), 10_000)
    function finish(result) {
      clearTimeout(timer)
      resolve(result)
      socket.close()
    }
    socket.addEventListener('open', () => finish(true))
    socket.addEventListener('error', () => finish(false))
  })
  if (connected) ok('Der WebSocket für Realtime funktioniert')
  else bad('Der WebSocket für Realtime klappt nicht. Oft blockiert ihn eine Firewall oder ein Proxy.')
}
