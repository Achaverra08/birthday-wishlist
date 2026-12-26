import { createContext, useContext } from 'react'

export type SignInOutcome = 'ok' | 'wrong_credentials' | 'not_admin' | 'failed'

export interface AdminSession {
  status: 'loading' | 'signed_out' | 'signed_in'
  signIn: (email: string, password: string) => Promise<SignInOutcome>
  signOut: () => Promise<void>
}

export const AdminSessionContext = createContext<AdminSession | null>(null)

export const useAdminSession = () => {
  const session = useContext(AdminSessionContext)
  if (!session) throw new Error('Falta el proveedor de la sesión')
  return session
}
