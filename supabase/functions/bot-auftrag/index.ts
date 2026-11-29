// MODUL 6: Edge Function "bot-auftrag"
// Die App schickt einen Text. Die Function prüft ihn und legt erst dann eine Notiz an.
// Im Dashboard muss die Function genau so heißen: bot-auftrag

import { withSupabase } from 'npm:@supabase/server@1'

export default {
  fetch: withSupabase({ auth: 'user' }, async (request, ctx) => {
    // Daten aus dem Browser kann jeder verändern. Deshalb prüft der Server sie selbst.
    const body = await request.json().catch(() => null)
    const content = typeof body?.content === 'string' ? body.content.trim() : ''

    if (content.length < 3 || content.length > 100) {
      return reject('Der Text muss 3 bis 100 Zeichen lang sein.')
    }

    // Aufgabe 6a: Lehnt Texte ab, in denen "http" vorkommt.
    // Bausteine: content.toLowerCase().includes('http')   und   return reject('Links sind nicht erlaubt.')

    // Aufgabe 6c (erst nach dem ersten Test): Ersetzt ctx.supabaseAdmin durch ctx.supabase.
    //   ctx.supabaseAdmin = Secret Key, umgeht RLS. Die Notiz gehört niemandem.
    //   ctx.supabase      = Rechte des Nutzers, RLS gilt. Die Notiz gehört dem Nutzer.
    const db = ctx.supabaseAdmin

    const { error } = await db.from('notes').insert({ content, color: 'blue', author_name: 'Pinnwand-Bot' })

    if (error) {
      console.error(error)
      // Nur für die Schulung: In echten Projekten keine Datenbankfehler an den Browser schicken.
      return Response.json({ code: error.code, message: error.message }, { status: 500 })
    }

    return Response.json({ message: 'Der Bot hat deinen Text angepinnt.' })
  }),
}

function reject(message) {
  return Response.json({ message }, { status: 400 })
}
