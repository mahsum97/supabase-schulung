import { copyFileSync, existsSync, readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'

// Liest .env.local (oder .env.team.local) und legt die Datei bei Bedarf an.
export function readConfig(mode) {
  const file = mode === 'team' ? '.env.team.local' : '.env.local'
  if (!existsSync(file)) {
    copyFileSync('.env.example', file)
    console.log(`Die Datei ${file} wurde neu angelegt.`)
  }

  const env = parseEnv(readFileSync(file, 'utf8'))
  const url = (env.VITE_SUPABASE_URL ?? '').trim().replace(/\/$/, '')
  const key = (env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '').trim()
  const filled =
    URL.canParse(url) && !url.includes('DEINE-PROJEKT-ID') && key !== '' && !key.includes('HIER_EINFUEGEN')
  return { file, url, key, filled }
}

export function isSecretKey(key) {
  if (key.startsWith('sb_secret_')) return true
  try {
    return JSON.parse(Buffer.from(key.split('.')[1], 'base64url')).role === 'service_role'
  } catch {
    return false
  }
}

export function request(url, options) {
  return fetch(url, { ...options, signal: AbortSignal.timeout(10_000) })
}
