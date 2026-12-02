import { useCallback, useEffect, useState } from 'react'
import { changeColor, createNote, deleteNote, loadNotes } from './exercises/1-database'
import { signIn, signOut, signUp } from './exercises/2-auth'
import { callBot } from './exercises/4-call-bot'
import { sendToBot } from './exercises/5-bot-request'
import { removeImage, uploadImage } from './exercises/bonus-storage'
import { configProblem } from './lib/supabase'
import { useLog } from './lib/useLog'
import { useUser } from './lib/useUser'
import AuthPanel from './components/AuthPanel'
import Composer from './components/Composer'
import Header from './components/Header'
import LogPanel from './components/LogPanel'
import NoteCard from './components/NoteCard'
import SetupScreen from './components/SetupScreen'

export default function App() {
  return configProblem ? <SetupScreen problem={configProblem} /> : <Board />
}

function Board() {
  const { user, ready } = useUser()
  const { entries, log, run } = useLog()
  const [notes, setNotes] = useState([])
  const [botBusy, setBotBusy] = useState(false)

  const userId = user?.id ?? null
  const name = user ? user.user_metadata?.display_name || 'Unbekannt' : 'Gast'

  const refresh = useCallback(async () => {
    const result = await run('SELECT notes', loadNotes)
    setNotes(result.ok ? (result.data ?? []) : [])
  }, [run])

  // Nach jeder An- oder Abmeldung neu laden, denn die Rechte können sich geändert haben.
  useEffect(() => {
    if (ready) refresh()
  }, [ready, userId, refresh])

  async function handleCreate({ content, color, file }) {
    let imagePath = null
    if (file) {
      const upload = await run('UPLOAD Bild', () => uploadImage(file, userId))
      if (!upload.ok) return false
      imagePath = upload.data.path
    }

    const note = { content, color, author_name: name }
    if (imagePath) note.image_path = imagePath

    const result = await run('INSERT notes', () => createNote(note))
    if (result.ok) await refresh()
    else if (imagePath) await run('REMOVE Bild', () => removeImage(imagePath))
    return result.ok
  }

  async function handleColor(note, color) {
    const result = await run('UPDATE notes', () => changeColor(note.id, color))
    if (result.ok) await refresh()
  }

  async function handleDelete(note) {
    const result = await run('DELETE notes', () => deleteNote(note.id))
    if (!result.ok) return
    if (note.image_path && result.data?.length > 0) {
      await run('REMOVE Bild', () => removeImage(note.image_path))
    }
    await refresh()
  }

  // Den Knopf gibt es absichtlich auch ohne Anmeldung. Die Edge Function prüft selbst, wer sie aufruft.
  async function handleBot() {
    setBotBusy(true)
    const result = await run('FUNCTION pinnwand-bot', callBot)
    if (result.ok) await refresh()
    setBotBusy(false)
  }

  // Die Function prüft den Text selbst, deshalb schicken wir ihn unverändert.
  async function handleSendToBot(content) {
    const result = await run('FUNCTION bot-auftrag', () => sendToBot(content))
    if (result.ok) await refresh()
    return result.ok
  }

  async function handleSignUp(values) {
    const result = await run('SIGN UP', () => signUp(values))
    if (result.ok && !result.data?.session) {
      log('warn', 'Noch nicht angemeldet', 'Im Dashboard ist „Confirm email“ noch eingeschaltet. Siehe Modul 2.')
    }
  }

  return (
    <>
      <Header user={user} name={name} />
      <main className="layout">
        <section className="board" aria-label="Pinnwand">
          <Composer canUpload={Boolean(userId)} onCreate={handleCreate} onSendToBot={handleSendToBot} />
          <div className="board-head">
            <h2>Notizen</h2>
            <div className="board-actions">
              <button type="button" className="quiet" disabled={botBusy} onClick={handleBot}>
                Bot rufen (Modul 4)
              </button>
              <button type="button" className="quiet" onClick={refresh}>
                Neu laden
              </button>
            </div>
          </div>
          {notes.length === 0 ? (
            <p className="empty">Keine Notizen sichtbar. Der Grund steht im Protokoll.</p>
          ) : (
            <div className="notes">
              {notes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  isOwn={Boolean(userId) && note.user_id === userId}
                  onColor={(color) => handleColor(note, color)}
                  onDelete={() => handleDelete(note)}
                />
              ))}
            </div>
          )}
        </section>
        <aside className="side">
          <AuthPanel
            user={user}
            name={name}
            onSignUp={handleSignUp}
            onSignIn={(values) => run('SIGN IN', () => signIn(values))}
            onSignOut={() => run('SIGN OUT', signOut)}
          />
          <LogPanel entries={entries} />
        </aside>
      </main>
    </>
  )
}
