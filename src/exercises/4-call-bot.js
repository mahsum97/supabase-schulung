import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// MODUL 5: Edge Function aufrufen
// Aufgabe 5a löst ihr im Servercode: supabase/functions/pinnwand-bot/index.ts

// 5b) Die Edge Function "pinnwand-bot" aufrufen.
//     supabase-js schickt das Anmelde-Token automatisch mit.
//     Baustein: supabase.functions.invoke('pinnwand-bot')
//     Beginnt auch hier mit: return supabase...
export async function callBot() {
  todo('5b')
}
