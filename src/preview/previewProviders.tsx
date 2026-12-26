import { useMemo, useState, type ReactNode } from 'react'
import { AdminSessionContext, type AdminSession } from '../admin/session/AdminSessionContext'
import type { Providers } from '../app/App'
import { PreviewWishlistProvider } from './PreviewWishlistProvider'

/** En la vista de diseño no hay cuentas: cualquier dato entra. Este modo nunca se publica. */
const PreviewSessionProvider = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<AdminSession['status']>('signed_in')
  const session = useMemo<AdminSession>(() => ({
    status,
    signIn: async () => { setStatus('signed_in'); return 'ok' },
    signOut: async () => setStatus('signed_out'),
  }), [status])
  return <AdminSessionContext value={session}>{children}</AdminSessionContext>
}

export const previewProviders: Providers = {
  PublicProvider: PreviewWishlistProvider, SessionProvider: PreviewSessionProvider, AdminProvider: PreviewWishlistProvider,
}
