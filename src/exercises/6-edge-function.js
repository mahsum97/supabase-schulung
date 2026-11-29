import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// MODUL 6: Edge Function
// Aufgabe 6a löst ihr im Servercode: supabase/functions/pinnwand-bot/index.ts

// 6b) Die Edge Function "pinnwand-bot" aufrufen.
//     supabase-js schickt das Anmelde-Token automatisch mit.
//     Baustein: supabase.functions.invoke('pinnwand-bot')
//     Beginnt auch hier mit: return supabase...
export async function callBot() {
  todo('6b')
}
