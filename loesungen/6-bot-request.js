import { supabase } from '../lib/supabase'

// MODUL 6: Daten an eine Edge Function senden (Lösung)

export async function sendToBot(content) {
  return supabase.functions.invoke('bot-auftrag', { body: { content } })
}
