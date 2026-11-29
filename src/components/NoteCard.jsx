import { getImageUrl } from '../exercises/bonus-storage'
import ColorPicker from './ColorPicker'

// Die Knöpfe gibt es absichtlich bei ALLEN Notizen, auch bei fremden.
// Den Schutz übernimmt die Datenbank (Modul 3), nicht die Oberfläche.
export default function NoteCard({ note, isOwn, onColor, onDelete }) {
  return (
    <article className={`note ${note.color}`}>
      {note.image_path && <NoteImage path={note.image_path} />}
      <p className="note-text">{note.content}</p>
      <p className="note-meta">
        {note.author_name}
        {isOwn && ' (du)'}
        {!note.user_id && ' (gehört niemandem)'}
      </p>
      <div className="note-actions">
        <ColorPicker value={note.color} onChange={onColor} />
        <button type="button" className="quiet" onClick={onDelete}>
          Löschen
        </button>
      </div>
    </article>
  )
}

function NoteImage({ path }) {
  let url = null
  try {
    url = getImageUrl(path)
  } catch {
    // Aufgabe B2 ist noch offen.
  }
  if (!url) return <p className="note-hint">Diese Notiz hat ein Bild. Es erscheint nach Aufgabe B2.</p>
  return <img src={url} alt="Angehängtes Bild" loading="lazy" />
}
