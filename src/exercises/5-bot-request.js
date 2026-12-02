import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// MODUL 6: Daten an eine Edge Function senden
// Die Aufgaben 6a und 6c löst ihr im Servercode: supabase/functions/bot-auftrag/index.ts

// 6b) Den Text an die Edge Function "bot-auftrag" schicken.
//     Der Inhalt von body kommt auf dem Server als JSON an.
//     Baustein: supabase.functions.invoke('bot-auftrag', { body: { content } })
//     Beginnt auch hier mit: return supabase...
export async function sendToBot(content) {
  todo('6b')
}
