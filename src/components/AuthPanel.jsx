import { useState } from 'react'

export default function AuthPanel({ user, name, onSignUp, onSignIn, onSignOut }) {
  const [mode, setMode] = useState('signUp')
  const [busy, setBusy] = useState(false)
  const isSignUp = mode === 'signUp'

  if (user) {
    return (
      <section className="panel">
        <h2>Angemeldet als {name}</h2>
        <p className="muted">
          Deine Nutzer-ID. Das ist der Wert von <code>auth.uid()</code>:
        </p>
        <p>
          <code className="wrap">{user.id}</code>
        </p>
        <button type="button" onClick={onSignOut}>
          Abmelden
        </button>
      </section>
    )
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const { email, password, name: displayName } = Object.fromEntries(new FormData(event.currentTarget))
    setBusy(true)
    if (isSignUp) await onSignUp({ email, password, name: displayName.trim() })
    else await onSignIn({ email, password })
    setBusy(false)
  }

  return (
    <section className="panel">
      <div className="tabs">
        <button type="button" aria-pressed={isSignUp} onClick={() => setMode('signUp')}>
          Registrieren
        </button>
        <button type="button" aria-pressed={!isSignUp} onClick={() => setMode('signIn')}>
          Anmelden
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        {isSignUp && (
          <label>
            Anzeigename
            <input name="name" required pattern=".*\S.*" maxLength={40} autoComplete="nickname" />
          </label>
        )}
        <label>
          E-Mail
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          Passwort (mindestens 6 Zeichen)
          <input
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
          />
        </label>
        <p className="muted">Nehmt ein Passwort, das ihr nur für diese Schulung verwendet.</p>
        <button type="submit" className="primary" disabled={busy}>
          {isSignUp ? 'Konto anlegen' : 'Jetzt anmelden'}
        </button>
      </form>
    </section>
  )
}
