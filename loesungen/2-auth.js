import { supabase } from '../lib/supabase'

// MODUL 2: Anmeldung (Lösung)

export async function signUp({ email, password, name }) {
  return supabase.auth.signUp({ email, password, options: { data: { display_name: name } } })
}

export async function signIn({ email, password }) {
  return supabase.auth.signInWithPassword({ email, password })
}

export async function signOut() {
  return supabase.auth.signOut()
}
