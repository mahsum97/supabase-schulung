import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // Ohne diese Datei würde Vite still die Werte aus .env.local nehmen, also das eigene Projekt.
  if (mode === 'team' && !existsSync('.env.team.local')) {
    throw new Error('Die Datei .env.team.local fehlt. Bitte zuerst ausführen: npm run check -- team')
  }

  return {
    plugins: [react()],
    server: { port: 5173, strictPort: true },
  }
})
