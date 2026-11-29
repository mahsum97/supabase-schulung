import { supabase } from '../lib/supabase'

// MODUL 5: Dateien (Lösung)
const BUCKET = 'note-images'

export async function uploadImage(file, userId) {
  const path = `${userId}/${crypto.randomUUID()}`
  return supabase.storage.from(BUCKET).upload(path, file)
}

export function getImageUrl(path) {
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl
}

export async function removeImage(path) {
  return supabase.storage.from(BUCKET).remove([path])
}
