// MODUL 6: Edge Function "bot-auftrag" (Lösung)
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

    if (content.toLowerCase().includes('http')) return reject('Links sind nicht erlaubt.')

    // ctx.supabase arbeitet mit den Rechten des Nutzers. RLS gilt, und die Notiz gehört dem Nutzer.
    const db = ctx.supabase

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
