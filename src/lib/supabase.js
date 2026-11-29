import { createClient } from '@supabase/supabase-js'

const url = (import.meta.env.VITE_SUPABASE_URL ?? '').trim()
const key = (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? '').trim()

export const isTeamMode = import.meta.env.MODE === 'team'
export const configProblem = findConfigProblem()
export const projectId = configProblem ? '' : new URL(url).hostname.split('.')[0]

// Das ist die ganze Verbindung zu Supabase: eine URL und ein öffentlicher Schlüssel.
export const supabase = configProblem ? null : createClient(url, key)

function findConfigProblem() {
  if (key.startsWith('sb_secret_') || isServiceRoleKey(key)) return 'secret'
  if (!url || !key || url.includes('DEINE-PROJEKT-ID') || key.includes('HIER_EINFUEGEN')) return 'missing'
  try {
    const { protocol, pathname } = new URL(url)
    if (!protocol.startsWith('http') || pathname !== '/') return 'url'
  } catch {
    return 'url'
  }
  return null
}

// Alte Schlüssel sind JWTs. Der alte "service_role"-Schlüssel ist genauso geheim wie sb_secret_.
function isServiceRoleKey(value) {
  try {
    const payload = value.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(payload)).role === 'service_role'
  } catch {
    return false
  }
}
