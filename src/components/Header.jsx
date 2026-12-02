import { projectId } from '../lib/supabase'

export default function Header({ user, name }) {
  return (
    <header className="header">
      <h1>Pinnwand</h1>
      <dl className="facts">
        <Fact label="Projekt">{projectId}</Fact>
        <Fact label="Nutzer">{name}</Fact>
        <Fact label="Postgres-Rolle">
          <code>{user ? 'authenticated' : 'anon'}</code>
        </Fact>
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
