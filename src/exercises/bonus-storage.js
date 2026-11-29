import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// BONUS: Dateien
const BUCKET = 'note-images'

// B1) Ein Bild hochladen. Jeder Nutzer hat einen eigenen Ordner, benannt nach seiner ID.
//     Genau das prüft die Regel im Bucket (siehe sql/bonus_storage.sql).
//
//     const path = `${userId}/${crypto.randomUUID()}`
//     return supabase.storage.from(BUCKET).upload(path, file)
export async function uploadImage(file, userId) {
  todo('B1')
}

// B2) Die öffentliche Adresse eines Bildes zurückgeben (nur den Text, kein Objekt).
//     Baustein: supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
export function getImageUrl(path) {
  todo('B2')
}

// Schon fertig: räumt das Bild auf, wenn seine Notiz gelöscht wurde.
export async function removeImage(path) {
  return supabase.storage.from(BUCKET).remove([path])
}
