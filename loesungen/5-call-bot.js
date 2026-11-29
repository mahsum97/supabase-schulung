import { supabase } from '../lib/supabase'

// MODUL 5: Edge Function aufrufen (Lösung)

export async function callBot() {
  return supabase.functions.invoke('pinnwand-bot')
}
