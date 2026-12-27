import { createContext, useContext } from 'react'
import type {
  AdminGift, Category, GiftDraft, GuestDetails, PaymentMethod, PublicGift, ReservationOutcome, VisitTotals, WishlistSettings,
} from './model'

/** Lo que ve y puede hacer un invitado. */
export interface PublicWishlist {
  settings: WishlistSettings
  categories: Category[]
  gifts: PublicGift[]
  paymentMethods: PaymentMethod[]
  countVisit: () => void
  /** `requestId` identifica el intento: repetirlo no crea otra reserva. */
  reserveGift: (giftId: string, requestId: string, guest: GuestDetails) => Promise<ReservationOutcome>
}

/** Lo que ve y puede hacer el administrador. Cada operación responde si se pudo guardar. */
export interface AdminWishlist {
  settings: WishlistSettings
  categories: Category[]
  gifts: AdminGift[]
  paymentMethods: PaymentMethod[]
  visits: VisitTotals
  saveGift: (id: string | null, draft: GiftDraft) => Promise<boolean>
  deleteGift: (id: string) => Promise<boolean>
  releaseReservation: (giftId: string) => Promise<boolean>
  markReceived: (giftId: string) => Promise<boolean>
  undoReceived: (giftId: string) => Promise<boolean>
  saveCategory: (id: string | null, category: Omit<Category, 'id'>) => Promise<boolean>
  deleteCategory: (id: string) => Promise<boolean>
  savePaymentMethod: (id: string | null, method: Omit<PaymentMethod, 'id'>) => Promise<boolean>
  deletePaymentMethod: (id: string) => Promise<boolean>
  /** Sube una imagen y devuelve su dirección, o null si falló. */
  uploadPhoto: (file: File) => Promise<string | null>
  saveSettings: (settings: WishlistSettings) => Promise<boolean>
}

export const PublicWishlistContext = createContext<PublicWishlist | null>(null)
export const AdminWishlistContext = createContext<AdminWishlist | null>(null)

export const usePublicWishlist = () => {
  const wishlist = useContext(PublicWishlistContext)
  if (!wishlist) throw new Error('Falta el proveedor de la lista pública')
  return wishlist
}

export const useAdminWishlist = () => {
  const wishlist = useContext(AdminWishlistContext)
  if (!wishlist) throw new Error('Falta el proveedor del panel')
  return wishlist
}
