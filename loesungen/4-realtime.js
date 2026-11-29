import { supabase } from '../lib/supabase'

// MODUL 4: Realtime (Lösung)

export function subscribeToNotes(onChange, onStatus) {
  const channel = supabase
    .channel('notes-changes')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'notes' }, onChange)
    .subscribe(onStatus)

  return () => supabase.removeChannel(channel)
}
