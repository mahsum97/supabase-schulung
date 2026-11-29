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

// 1c) Die Farbe einer Notiz ändern und die geänderte Zeile zurückgeben.
//     Bausteine: .from('notes') .update({ color }) .eq('id', id) .select()
//     Achtung: Ohne .eq(...) ist nicht festgelegt, welche Zeile gemeint ist.
export async function changeColor(id, color) {
  todo('1c')
}

// 1d) Eine Notiz löschen und die gelöschte Zeile zurückgeben.
//     Bausteine: .from('notes') .delete() .eq('id', id) .select()
export async function deleteNote(id) {
  todo('1d')
}
