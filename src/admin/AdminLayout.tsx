import { Link, NavLink, Outlet } from 'react-router'
import { Button } from '../design-system/Button'
import { useAdminSession } from './session/AdminSessionContext'

const sections = [
  { to: '/admin', label: 'Regalos' },
  { to: '/admin/categorias', label: 'Categorías' },
  { to: '/admin/dinero', label: 'Datos para dinero' },
  { to: '/admin/textos', label: 'Título y mensaje' },
]

export const AdminLayout = () => {
  const { signOut } = useAdminSession()
  return (
    <div className="mx-auto flex max-w-[1228px] flex-col gap-8 px-6 pt-6 pb-16">
      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <nav aria-label="Secciones del panel" className="flex flex-wrap gap-x-6">
          {sections.map(({ to, label }) => (
            <NavLink key={to} to={to} end className={({ isActive }) =>
              `inline-flex min-h-11 items-center border-b-2 ${isActive ? 'border-gold font-semibold' : 'border-transparent hover:border-line'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <Link to="/" className="inline-flex min-h-11 items-center underline underline-offset-4">Ver la lista pública</Link>
          <Button look="quiet" onClick={() => void signOut()}>Cerrar sesión</Button>
        </div>
      </header>
      <main><Outlet /></main>
    </div>
  )
}
