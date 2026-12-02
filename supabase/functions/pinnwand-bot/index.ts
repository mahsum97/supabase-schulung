// MODUL 4: Edge Function "pinnwand-bot"
// Dieser Code läuft auf dem Server von Supabase, nicht im Browser.
// Im Dashboard muss die Function genau so heißen: pinnwand-bot

import { withSupabase } from 'npm:@supabase/server@1'

// Aufgabe 4a: Ergänzt mindestens einen eigenen Spruch (höchstens 280 Zeichen).
const MESSAGES = [
  'Beep boop! Ich komme direkt vom Server.',
  'Schon eine Pause gemacht? Kaffee hilft bei fast jedem Fehler.',
  'Mein Schlüssel ist geheim. Im Browser findet ihr ihn nicht.',
  //'Das ist mein eigener Spruch!',
]

export default {
  // auth: 'user' lässt nur angemeldete Nutzer durch.
  // Diese Prüfung ist wichtig, denn der Schlüssel unten umgeht RLS.
  fetch: withSupabase({ auth: 'user' }, async (_request, ctx) => {
    // Das steht später im Dashboard in den Logs der Function.
    console.log('Bot gerufen von Nutzer', ctx.userClaims?.id)

    const content = MESSAGES[Math.floor(Math.random() * MESSAGES.length)]

    // ctx.supabase würde die RLS-Regeln des Nutzers beachten.
    // ctx.supabaseAdmin nutzt den Secret Key und umgeht RLS. Einen GRANT braucht er trotzdem.
    const { error } = await ctx.supabaseAdmin
      .from('notes')
      .insert({ content, color: 'pink', author_name: 'Pinnwand-Bot' })

    if (error) {
      console.error(error)
      // Nur für die Schulung: In echten Projekten keine Datenbankfehler an den Browser schicken.
      return Response.json({ code: error.code, message: error.message }, { status: 500 })
    }

    return Response.json({ message: content })
  }),
}
