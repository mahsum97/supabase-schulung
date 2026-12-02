// MODUL 6: Edge Function "bot-antwort"
// Diese Function ruft nicht der Browser auf, sondern die Datenbank (über einen Database Webhook).
// Im Dashboard muss die Function genau so heißen: bot-antwort

import { withSupabase } from 'npm:@supabase/server@1'

// Aufgabe 6a: Ergänzt eine eigene Regel. Die Antwort darf höchstens 280 Zeichen lang sein.
// text ist schon komplett kleingeschrieben.
function createReply(text) {
  if (text.includes('kaffee')) return 'Kaffee ist immer eine gute Idee!'
  if (text.includes('pizza')) return 'Für mich bitte mit extra Käse!'
  return 'Ich habe deine Nachricht gelesen. Beep boop!'
}

export default {
  // Die Datenbank hat kein Anmelde-Token. Deshalb steht hier 'none', und wir prüfen ein eigenes Secret.
  fetch: withSupabase({ auth: 'none' }, async (request, ctx) => {
    const secret = Deno.env.get('WEBHOOK_SECRET')
    if (!secret || request.headers.get('x-webhook-secret') !== secret) {
      console.error(secret ? 'Falsches Webhook-Secret' : 'WEBHOOK_SECRET ist nicht eingetragen')
      return Response.json({ message: 'Nicht erlaubt' }, { status: 401 })
    }

    const event = await request.json().catch(() => null)
    const note = event?.record
    if (event?.type !== 'INSERT' || event.table !== 'notes' || !note) return skip('Kein passendes Ereignis')

    // SCHUTZ VOR EINER ENDLOSSCHLEIFE: BITTE NICHT ENTFERNEN!
    // Auch die Antwort des Bots ist eine neue Notiz und löst den Webhook wieder aus.
    // Seine Antworten haben keine user_id. Auf solche Notizen darf er nie antworten.
    if (!note.user_id) return skip('Notiz ohne Nutzer')

    const text = note.content.toLowerCase()
    if (!text.includes('@bot')) return skip('Der Bot wurde nicht angesprochen')

    const { error } = await ctx.supabaseAdmin
      .from('notes')
      .insert({ content: createReply(text), color: 'green', author_name: 'Pinnwand-Bot', user_id: null })

    if (error) {
      console.error(error)
      return Response.json({ message: 'Die Antwort konnte nicht gespeichert werden.' }, { status: 500 })
    }

    console.log('Antwort auf Notiz', note.id)
    return Response.json({ message: 'Beantwortet' })
  }),
}

function skip(reason) {
  console.log('Keine Antwort:', reason)
  return Response.json({ message: reason })
}
