import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// MODUL 1: Datenbank und API
// Jede Funktion gibt die Antwort von Supabase zurück: { data, error }
// Ersetzt jeweils die Zeile todo(...) durch euren Code und beginnt mit: return supabase...

// 1a) Alle Notizen laden, die neueste zuerst.
//     Bausteine: .from('notes') .select('*') .order('created_at', { ascending: false })
export async function loadNotes() {
  todo('1a')
}

// 1b) Eine Notiz anlegen und die neue Zeile zurückgeben.
//     note sieht so aus: { content, color, author_name }
//     Bausteine: .from('notes') .insert(note) .select() .single()
export async function createNote(note) {
  todo('1b')
}

// Schon fertig: Ändern und Löschen funktionieren genauso.
// Wichtig ist .eq('id', id), denn es legt fest, welche Zeile gemeint ist.
export async function changeColor(id, color) {
  return supabase.from('notes').update({ color }).eq('id', id).select()
}

export async function deleteNote(id) {
  return supabase.from('notes').delete().eq('id', id).select()
}
