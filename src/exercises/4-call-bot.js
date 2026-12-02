import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// MODUL 4: Edge Function aufrufen
// Aufgabe 4a löst ihr im Servercode: supabase/functions/pinnwand-bot/index.ts

// 4b) Die Edge Function "pinnwand-bot" aufrufen.
//     supabase-js schickt das Anmelde-Token automatisch mit.
export async function callBot() {
  return supabase.functions.invoke('pinnwand-bot')
}
