export type Priority = 'high' | 'medium' | 'low'
export type GiftStatus = 'available' | 'reserved' | 'received'
export type ReservationOutcome = 'reserved' | 'unavailable' | 'invalid_data' | 'limit_reached'

export interface Category {
  id: string
  name: string
  /** Texto que presenta la sección cuando la categoría tiene la suya. */
  intro: string
  hasOwnSection: boolean
}
/** Regalo al que aportan varias personas. Montos en pesos. */
export interface Savings { goal: number; saved: number }
export interface GiftSpec { label: string; value: string }
export interface GiftPhotoData { url: string; alt: string }

/** Lo único que un invitado puede conocer de un regalo. */
export interface PublicGift {
  id: string
  name: string
  description: string
  approxPrice: number | null
  specs: GiftSpec[]
  purchaseUrl: string | null
  categoryId: string | null
  priority: Priority
  photos: GiftPhotoData[]
  savings: Savings | null
  isAvailable: boolean
}

export interface GuestDetails { name: string; contact: string }

export interface AdminGift extends Omit<PublicGift, 'isAvailable'> {
  isPublished: boolean
  status: GiftStatus
  reservation: GuestDetails | null
}

export type GiftDraft = Omit<AdminGift, 'id' | 'status' | 'reservation'>

export interface PaymentMethod {
  id: string
  provider: string
  accountType: string
  accountNumber: string
  holderName: string
  qrUrl: string | null
  isVisible: boolean
}

export interface WishlistSettings { title: string; intro: string; message: string }

export const PRIORITIES: { value: Priority; label: string; heading: string }[] = [
  { value: 'high', label: 'Alta', heading: 'Lo que más quiero' },
  { value: 'medium', label: 'Media', heading: 'También me encantaría' },
  { value: 'low', label: 'Baja', heading: 'Un buen detalle' },
]

const pesos = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 })

export const formatPesos = (amount: number) => pesos.format(amount)

export const formatApproxPrice = (price: number | null) =>
  price === null ? 'Precio variable' : `${pesos.format(price)} aprox.`
