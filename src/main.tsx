import '@fontsource-variable/bodoni-moda/opsz.css'
import '@fontsource-variable/hanken-grotesk'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App, type Providers } from './app/App'
import './app/styles.css'

/** `npm run preview:design` usa datos en memoria. En cualquier otro caso, la app usa Supabase. */
const loadProviders = async (): Promise<Providers> => {
  if (import.meta.env.MODE === 'design') return (await import('./preview/previewProviders')).previewProviders
  return (await import('./supabase/supabaseProviders')).supabaseProviders
}

const root = createRoot(document.getElementById('root')!)

loadProviders()
  .then((providers) => root.render(<StrictMode><App {...providers} /></StrictMode>))
  .catch((error: unknown) => {
    console.error(error)
    root.render(<main className="mx-auto max-w-xl px-6 py-24"><h1 className="text-4xl">La lista todavía no está disponible</h1></main>)
  })
