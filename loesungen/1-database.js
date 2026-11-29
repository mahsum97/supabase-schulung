import { supabase } from '../lib/supabase'

// MODUL 1: Datenbank und API (Lösung)

export async function loadNotes() {
  return supabase.from('notes').select('*').order('created_at', { ascending: false })
}

export async function createNote(note) {
  return supabase.from('notes').insert(note).select().single()
}

export async function changeColor(id, color) {
  return supabase.from('notes').update({ color }).eq('id', id).select()
}

export async function deleteNote(id) {
  return supabase.from('notes').delete().eq('id', id).select()
}
