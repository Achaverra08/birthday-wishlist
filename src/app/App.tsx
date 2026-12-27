import { lazy, Suspense, type ComponentType, type ReactNode } from 'react'
import { BrowserRouter, Link, Navigate, Outlet, Route, Routes } from 'react-router'
import { AdminLayout } from '../admin/AdminLayout'
import { CategoriesPage } from '../admin/categories/CategoriesPage'
import { GiftFormPage } from '../admin/gifts/GiftFormPage'
import { GiftsPage } from '../admin/gifts/GiftsPage'
import { PaymentMethodsPage } from '../admin/payment-methods/PaymentMethodsPage'
import { useAdminSession } from '../admin/session/AdminSessionContext'
import { SignInPage } from '../admin/session/SignInPage'
import { WishlistSettingsPage } from '../admin/wishlist-settings/WishlistSettingsPage'
import { PublicPage } from '../catalog/PublicPage'

type Provider = ComponentType<{ children: ReactNode }>
export interface Providers { PublicProvider: Provider; SessionProvider: Provider; AdminProvider: Provider }

const StyleLab = lazy(() => import('../style-lab/StyleLab'))

const NotFound = () => (
  <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-4 px-6">
    <h1 className="text-4xl">Esta página no existe</h1>
    <Link to="/" className="underline underline-offset-4">Ir a la lista de regalos</Link>
  </main>
)

const RequireAdmin = ({ children }: { children: ReactNode }) => {
  const { status } = useAdminSession()
  if (status === 'loading') return <p role="status" className="p-6 text-muted">Comprobando tu sesión…</p>
  return status === 'signed_in' ? children : <Navigate to="/admin/entrar" replace />
}

export const App = ({ PublicProvider, SessionProvider, AdminProvider }: Providers) => (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <Routes>
      <Route path="/" element={<PublicProvider><PublicPage /></PublicProvider>} />
      <Route path="/estilos" element={<PublicProvider><Suspense fallback={null}><StyleLab /></Suspense></PublicProvider>} />
      <Route path="/admin" element={<SessionProvider><Outlet /></SessionProvider>}>
        <Route path="entrar" element={<SignInPage />} />
        <Route element={<RequireAdmin><AdminProvider><AdminLayout /></AdminProvider></RequireAdmin>}>
          <Route index element={<GiftsPage />} />
          <Route path="regalos/nuevo" element={<GiftFormPage key="new" />} />
          <Route path="regalos/:giftId" element={<GiftFormPage />} />
          <Route path="categorias" element={<CategoriesPage />} />
          <Route path="dinero" element={<PaymentMethodsPage />} />
          <Route path="textos" element={<WishlistSettingsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
)
