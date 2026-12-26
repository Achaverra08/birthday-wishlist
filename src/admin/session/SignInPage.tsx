import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router'
import { Button } from '../../design-system/Button'
import { TextField } from '../../design-system/Field'
import { useAdminSession, type SignInOutcome } from './AdminSessionContext'

const problems: Partial<Record<SignInOutcome, string>> = {
  wrong_credentials: 'El correo o la contraseña no coinciden.',
  not_admin: 'Esta cuenta no administra la lista.',
  failed: 'No pudimos iniciar sesión. Revisa tu conexión e inténtalo de nuevo.',
}

export const SignInPage = () => {
  const { status, signIn } = useAdminSession()
  const [outcome, setOutcome] = useState<SignInOutcome | null>(null)
  const [busy, setBusy] = useState(false)

  if (status === 'signed_in') return <Navigate to="/admin" replace />

  const enter = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBusy(true)
    setOutcome(await signIn(String(data.get('email')), String(data.get('password'))))
    setBusy(false)
  }
  const problem = outcome && problems[outcome]
  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center gap-8 px-6 py-12">
      <h1 className="text-4xl">Panel de la lista</h1>
      <form onSubmit={enter} className="flex flex-col gap-5">
        <TextField label="Correo" name="email" type="email" autoComplete="username" required />
        <TextField label="Contraseña" name="password" type="password" autoComplete="current-password" required />
        {problem && <p role="alert" className="font-medium text-danger">{problem}</p>}
        <Button look="primary" type="submit" disabled={busy}>{busy ? 'Entrando…' : 'Iniciar sesión'}</Button>
      </form>
    </main>
  )
}
