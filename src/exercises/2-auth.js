import { supabase } from '../lib/supabase'
import { todo } from '../lib/todo'

// MODUL 2: Anmeldung
// Wer angemeldet ist, erkennt die App schon selbst (siehe src/lib/useUser.js).
// Ersetzt jeweils die Zeile todo(...) und beginnt mit: return supabase...

// 2a) Ein neues Konto anlegen. Der Anzeigename kommt in die Nutzer-Metadaten.
//     Baustein: supabase.auth.signUp({ email, password, options: { data: { display_name: name } } })
export async function signUp({ email, password, name }) {
  todo('2a')
}

// 2b) Mit E-Mail und Passwort anmelden.
//     Baustein: supabase.auth.signInWithPassword({ email, password })
export async function signIn({ email, password }) {
  todo('2b')
}

// 2c) Abmelden.
//     Baustein: supabase.auth.signOut()
export async function signOut() {
  todo('2c')
}
