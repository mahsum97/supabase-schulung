import { useRef, useState } from 'react'
import ColorPicker from './ColorPicker'

export default function Composer({ canUpload, onCreate }) {
  const [content, setContent] = useState('')
  const [color, setColor] = useState('yellow')
  const [busy, setBusy] = useState(false)
  const fileInput = useRef(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setBusy(true)
    const created = await onCreate({ content: content.trim(), color, file: fileInput.current?.files[0] })
    setBusy(false)
    if (!created) return
    setContent('')
    if (fileInput.current) fileInput.current.value = ''
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <label>
        Neue Notiz
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={2}
          maxLength={280}
          placeholder="Was möchtest du anpinnen?"
        />
      </label>
      <div className="composer-row">
        <ColorPicker value={color} onChange={setColor} />
        {canUpload ? (
          <label className="file">
            Bild (Modul 5, höchstens 2 MB)
            <input ref={fileInput} type="file" accept="image/png,image/jpeg,image/webp,image/gif" />
          </label>
        ) : (
          <p className="muted">Bilder sind erst nach der Anmeldung möglich.</p>
        )}
        <button type="submit" className="primary" disabled={busy || !content.trim()}>
          Anpinnen
        </button>
      </div>
    </form>
  )
}
