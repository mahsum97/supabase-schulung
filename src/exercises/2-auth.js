import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// MODUL 2: Anmeldung
// Wer angemeldet ist, erkennt die App schon selbst (siehe src/lib/useUser.js).
// Entkommentiert jeweils die Lösung. Die Zeile todo(...) kann stehen bleiben.

// 2a) Ein neues Konto anlegen. Der Anzeigename kommt in die Nutzer-Metadaten.
export async function signUp({ email, password, name }) {
  //return supabase.auth.signUp({ email, password, options: { data: { display_name: name } } })
}

// 2b) Mit E-Mail und Passwort anmelden.
export async function signIn({ email, password }) {
  //return supabase.auth.signInWithPassword({ email, password })
}

// 2c) Abmelden.
export async function signOut() {
  //return supabase.auth.signOut()

}
