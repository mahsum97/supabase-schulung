import { useEffect, useState } from 'react'
import { supabase } from './supabase'

// Liefert den angemeldeten Nutzer. Die Sitzung liegt im localStorage
// und wird von supabase-js automatisch erneuert.
export function useUser() {
  const [state, setState] = useState({ user: null, ready: false })

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setState({ user: session?.user ?? null, ready: true })
    })
    return () => data.subscription.unsubscribe()
  }, [])

  return state
}
