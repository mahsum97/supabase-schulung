import { isTeamMode } from '../lib/supabase'

const FILE = isTeamMode ? '.env.team.local' : '.env.local'
const CHECK = isTeamMode ? 'npm run check -- team' : 'npm run check'

export default function SetupScreen({ problem }) {
  if (problem === 'secret') {
    return (
      <main className="setup setup-danger">
        <h1>Stopp: Das ist ein geheimer Schlüssel</h1>
        <p>
          In <code>{FILE}</code> steht ein Secret Key. Er umgeht alle Schutzregeln und darf nie in ein Frontend.
        </p>
        <ol>
          <li>
            Ersetzt ihn in <code>{FILE}</code> durch den Publishable Key (<code>sb_publishable_…</code>).
          </li>
          <li>Hat ihn schon jemand gesehen? Dann tauscht ihn im Dashboard bei den API Keys aus.</li>
        </ol>
      </main>
    )
  }

  return (
    <main className="setup">
      <h1>Fast fertig: Supabase verbinden</h1>
      {problem === 'url' && (
        <p>
          Die Adresse in <code>{FILE}</code> stimmt nicht. Sie muss so aussehen, ohne Zusatz am Ende:{' '}
          <code>https://abc123.supabase.co</code>
        </p>
      )}
      <ol>
        <li>
          Im Terminal <code>{CHECK}</code> ausführen. Das legt <code>{FILE}</code> an, falls die Datei fehlt.
        </li>
        <li>
          Projekt-URL und Publishable Key eintragen. Bei der Team-Pinnwand bekommt ihr beides von der
          Schulungsleitung, sonst findet ihr es im Supabase-Dashboard oben unter „Connect“.
        </li>
        <li>Die Datei speichern und diese Seite neu laden.</li>
      </ol>
    </main>
  )
}
