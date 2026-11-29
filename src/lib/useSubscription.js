import { useEffect } from 'react'

// Ein Realtime-Kanal muss ganz abgebaut sein, bevor derselbe Kanal neu entsteht.
// React startet Effekte im Entwicklungsmodus doppelt, deshalb läuft alles nacheinander.
let queue = Promise.resolve()

export function useSubscription(start, deps) {
  useEffect(() => {
    let active = true
    let stop

    queue = queue
      .then(() => {
        if (active) stop = start(() => active)
      })
      .catch(console.error)

    return () => {
      active = false
      queue = queue.then(() => stop?.()).catch(console.error)
    }
    // Die aufrufende Stelle legt fest, wann neu verbunden wird.
  }, deps)
}
