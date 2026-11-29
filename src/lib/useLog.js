import { useCallback, useState } from 'react'
import { TodoError } from './todo'

let nextId = 1

// Führt eine Übungsfunktion aus und schreibt das Ergebnis ins Protokoll.
export function useLog() {
  const [entries, setEntries] = useState([])

  const log = useCallback((kind, label, detail) => {
    const entry = { id: nextId++, time: new Date().toLocaleTimeString('de-DE'), kind, label, detail }
    setEntries((current) => [entry, ...current].slice(0, 30))
  }, [])

  const run = useCallback(
    async (label, action) => {
      try {
        const result = await action()
        if (!result) {
          log('error', label, 'Die Funktion gibt nichts zurück. Fehlt ein "return"?')
          return { ok: false }
        }
        if (result.error) {
          log('error', label, await describeError(result.error))
          return { ok: false, error: result.error }
        }
        const { kind, detail } = describeSuccess(label, result.data)
        log(kind, label, detail)
        return { ok: true, data: result.data }
      } catch (error) {
        log(error instanceof TodoError ? 'todo' : 'error', label, error.message)
        return { ok: false, error }
      }
    },
    [log],
  )

  return { entries, log, run }
}

async function describeError(error) {
  // Bei Edge Functions steckt die eigentliche Meldung in der Antwort des Servers.
  if (error.context instanceof Response) {
    const body = await error.context.json().catch(() => null)
    const message = body?.message ?? body?.msg ?? error.message
    return [error.context.status, body?.code, message].filter(Boolean).join(' · ')
  }
  return [error.code, error.message, error.hint].filter(Boolean).join(' · ')
}

function describeSuccess(label, data) {
  if (!Array.isArray(data)) return { kind: 'ok', detail: 'Erfolgreich' }

  if (data.length > 0) return { kind: 'ok', detail: data.length === 1 ? '1 Zeile' : `${data.length} Zeilen` }
  if (label.startsWith('SELECT')) {
    return { kind: 'warn', detail: '0 Zeilen. Entweder ist die Tabelle leer oder RLS blendet alles aus.' }
  }
  if (label.startsWith('REMOVE')) return { kind: 'warn', detail: 'Es wurde keine Datei entfernt.' }
  return {
    kind: 'warn',
    detail: '0 Zeilen betroffen, aber kein Fehler. So sieht es aus, wenn RLS eine Zeile schützt.',
  }
}
