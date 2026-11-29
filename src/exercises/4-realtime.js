import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// MODUL 4: Realtime
// (Modul 3 besteht nur aus SQL, deshalb gibt es keine Datei mit der Nummer 3.)

// 4) Auf alle Änderungen an der Tabelle notes hören.
//    onChange bekommt jede Änderung, onStatus den Verbindungsstatus.
//
//    const channel = supabase
//      .channel('notes-changes')
//      .on('postgres_changes', { event: '*', schema: 'public', table: 'notes' }, onChange)
//      .subscribe(onStatus)
//
//    Am Ende eine Funktion zurückgeben, die den Kanal wieder schließt:
//    return () => supabase.removeChannel(channel)
export function subscribeToNotes(onChange, onStatus) {
  todo('4')
}
