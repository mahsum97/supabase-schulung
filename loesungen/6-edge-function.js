import { supabase } from '../lib/supabase'

// MODUL 6: Edge Function (Lösung)

export async function callBot() {
  return supabase.functions.invoke('pinnwand-bot')
}
