import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// MODUL 5: Daten an eine Edge Function senden
// Die Aufgaben 5a und 5c löst ihr im Servercode: supabase/functions/bot-auftrag/index.ts

// 5b) Den Text an die Edge Function "bot-auftrag" schicken.
//     Der Inhalt von body kommt auf dem Server als JSON an.
export async function sendToBot(content) {
  return supabase.functions.invoke('bot-auftrag', { body: { content } })
}
