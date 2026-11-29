// Baut ein Realtime-Ereignis in die vorhandene Liste ein (neueste Notiz zuerst).
export function applyChange(notes, { eventType, new: next, old }) {
  if (eventType === 'DELETE') return notes.filter((note) => note.id !== old.id)
  if (eventType === 'UPDATE') return notes.map((note) => (note.id === next.id ? next : note))
  if (eventType === 'INSERT' && !notes.some((note) => note.id === next.id)) return [next, ...notes]
  return notes
}
