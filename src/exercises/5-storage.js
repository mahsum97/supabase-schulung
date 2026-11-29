import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// MODUL 5: Dateien
const BUCKET = 'note-images'

// 5a) Ein Bild hochladen. Jeder Nutzer hat einen eigenen Ordner, benannt nach seiner ID.
//     Genau das prüft die Regel im Bucket (siehe sql/5_storage.sql).
//
//     const path = `${userId}/${crypto.randomUUID()}`
//     return supabase.storage.from(BUCKET).upload(path, file)
export async function uploadImage(file, userId) {
  todo('5a')
}

// 5b) Die öffentliche Adresse eines Bildes zurückgeben (nur den Text, kein Objekt).
//     Baustein: supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
export function getImageUrl(path) {
  todo('5b')
}

// Schon fertig: räumt das Bild auf, wenn seine Notiz gelöscht wurde.
export async function removeImage(path) {
  return supabase.storage.from(BUCKET).remove([path])
}
