export default function SetupScreen({ problem }) {
  if (problem === 'secret') {
    return (
      <main className="setup setup-danger">
        <h1>Stopp: Das ist ein geheimer Schlüssel</h1>
        <p>
          In <code>.env.local</code> steht ein Secret Key. Er umgeht alle Schutzregeln und darf nie in ein Frontend.
        </p>
        <ol>
          <li>
            Ersetzt ihn in <code>.env.local</code> durch den Publishable Key (<code>sb_publishable_…</code>).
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
          Die Adresse in <code>.env.local</code> stimmt nicht. Sie muss so aussehen, ohne Zusatz am Ende:{' '}
          <code>https://abc123.supabase.co</code>
        </p>
      )}
      <ol>
        <li>
          Im Terminal <code>npm run check</code> ausführen. Das legt <code>.env.local</code> an, falls die Datei fehlt.
        </li>
        <li>
          Projekt-URL und Publishable Key eintragen. Beides findet ihr im Supabase-Dashboard oben unter „Connect“.
        </li>
        <li>Die Datei speichern und diese Seite neu laden.</li>
      </ol>
    </main>
  )
}
