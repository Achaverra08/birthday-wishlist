import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AdminSessionContext, type AdminSession } from '../admin/session/AdminSessionContext'
import { supabase } from './client'

const isAdmin = async () => {
  const { data, error } = await supabase.rpc('is_admin')
  if (error) throw error
  return data === true
}

export const SupabaseSessionProvider = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<AdminSession['status']>('loading')

  useEffect(() => {
    // Solo decide qué pantalla mostrar. Los permisos reales los aplica PostgreSQL en cada operación.
    void supabase.auth.getSession()
      .then(async ({ data }) => setStatus(data.session && (await isAdmin()) ? 'signed_in' : 'signed_out'))
      .catch(() => setStatus('signed_out'))
    const { data } = supabase.auth.onAuthStateChange((event) => { if (event === 'SIGNED_OUT') setStatus('signed_out') })
    return () => data.subscription.unsubscribe()
  }, [])

  const session = useMemo<AdminSession>(() => ({
    status,
    signIn: async (email, password) => {
      try {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) return error.code === 'invalid_credentials' ? 'wrong_credentials' : 'failed'
        if (!(await isAdmin())) { await supabase.auth.signOut(); return 'not_admin' }
        setStatus('signed_in')
        return 'ok'
      } catch {
        return 'failed'
      }
    },
    signOut: async () => { await supabase.auth.signOut({ scope: 'local' }); setStatus('signed_out') },
  }), [status])

  return <AdminSessionContext value={session}>{children}</AdminSessionContext>
}
