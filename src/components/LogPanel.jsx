const KIND_TEXT = { ok: 'OK', warn: 'Hinweis', error: 'Fehler', todo: 'Offen', live: 'Live' }

export default function LogPanel({ entries }) {
  return (
    <section className="panel">
      <h2>Protokoll</h2>
      <p className="muted">Hier steht, was Supabase auf jede Aktion antwortet.</p>
      <ol className="log">
        {entries.map((entry) => (
          <li key={entry.id} className={`log-${entry.kind}`}>
            <div className="log-head">
              <span className="log-kind">{KIND_TEXT[entry.kind]}</span>
              <strong>{entry.label}</strong>
              <time>{entry.time}</time>
            </div>
            <p>{entry.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
