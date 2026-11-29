import { supabase } from './supabase'

// Fertig, nur zum Lesen: Presence zeigt, wer gerade online ist.
// Das läuft nur über Realtime, es wird nichts in der Datenbank gespeichert.
export function trackPresence({ userId, name }, onChange) {
  const channel = supabase.channel('online-users', { config: { presence: { key: userId } } })

  channel
    .on('presence', { event: 'sync' }, () => {
      const people = Object.values(channel.presenceState()).map(([first]) => first.name)
      onChange(people.sort((a, b) => a.localeCompare(b, 'de')))
    })
    .subscribe((status) => {
      if (status === 'SUBSCRIBED') channel.track({ name })
    })

  return () => supabase.removeChannel(channel)
}
