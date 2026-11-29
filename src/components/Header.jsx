import { isTeamMode, projectId } from '../lib/supabase'

const LIVE_TEXT = {
  on: 'Verbunden',
  waiting: 'Verbindet …',
  todo: 'Noch offen (Modul 4)',
  error: 'Nicht verbunden',
}

export default function Header({ user, name, live, online }) {
  return (
    <header className="header">
      <div>
        <h1>Team-Pinnwand</h1>
        {isTeamMode && <p className="team">Gemeinsames Team-Projekt</p>}
      </div>
      <dl className="facts">
        <Fact label="Projekt">{projectId}</Fact>
        <Fact label="Nutzer">{name}</Fact>
        <Fact label="Postgres-Rolle">
          <code>{user ? 'authenticated' : 'anon'}</code>
        </Fact>
        <Fact label="Realtime">
          <span className={`state state-${live}`}>{LIVE_TEXT[live]}</span>
        </Fact>
        <Fact label="Online">{user ? online.join(', ') || '…' : 'Erst nach der Anmeldung'}</Fact>
      </dl>
    </header>
  )
}

function Fact({ label, children }) {
  return (
    <div className="fact">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}
