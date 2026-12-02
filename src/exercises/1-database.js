import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// MODUL 1: Datenbank und API
// Jede Funktion gibt die Antwort von Supabase zurück: { data, error }
// Entkommentiert jeweils die Lösung. Die Zeile todo(...) kann stehen bleiben.

// 1a) Alle Notizen laden, die neueste zuerst.
export async function loadNotes() {
  //return supabase.from('notes').select('*').order('created_at', { ascending: false })
}

// 1b) Eine Notiz anlegen und die neue Zeile zurückgeben.
//     note sieht so aus: { content, color, author_name }
export async function createNote(note) {
  //return supabase.from('notes').insert(note).select().single()
}

// Schon fertig: Ändern und Löschen funktionieren genauso.
// Wichtig ist .eq('id', id), denn es legt fest, welche Zeile gemeint ist.
export async function changeColor(id, color) {
  //return supabase.from('notes').update({ color }).eq('id', id).select()
}

export async function deleteNote(id) {
  return supabase.from('notes').delete().eq('id', id).select()
}
