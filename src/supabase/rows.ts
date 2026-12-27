import type { AdminGift, Category, GiftDraft, GiftSpec, GiftStatus, PaymentMethod, Priority, PublicGift, PurchaseOption } from '../wishlist/model'

/** Forma de las filas que devuelve Supabase y su traducción al lenguaje de la app. */
export interface GiftRowData {
  id: string
  name: string
  description: string
  approx_price: number | null
  specs: GiftSpec[]
  purchase_options: PurchaseOption[]
  category_id: string | null
  priority: Priority
  is_published: boolean
  savings_goal: number | null
  savings_current: number
  is_available: boolean
  gift_photos: { url: string; alt: string; position: number }[]
}
export interface AdminGiftRowData extends GiftRowData {
  status: GiftStatus
  reservations: { guest_name: string; guest_contact: string; released_at: string | null }[]
}
export interface CategoryRowData { id: string; name: string; intro: string; has_own_section: boolean }
export interface PaymentRowData {
  id: string; provider: string; account_type: string; account_number: string
  holder_name: string; qr_url: string | null; is_visible: boolean
}

export const GIFT_COLUMNS = 'id,name,description,approx_price,specs,purchase_options,category_id,priority,is_published,savings_goal,savings_current,is_available,gift_photos(url,alt,position)'
export const ADMIN_GIFT_COLUMNS = `${GIFT_COLUMNS},status,reservations(guest_name,guest_contact,released_at)`
export const CATEGORY_COLUMNS = 'id,name,intro,has_own_section'
export const PAYMENT_COLUMNS = 'id,provider,account_type,account_number,holder_name,qr_url,is_visible'

const toGift = (row: GiftRowData): Omit<PublicGift, 'isAvailable'> => ({
  id: row.id,
  name: row.name,
  description: row.description,
  approxPrice: row.approx_price,
  specs: row.specs,
  purchaseOptions: row.purchase_options,
  categoryId: row.category_id,
  priority: row.priority,
  savings: row.savings_goal === null ? null : { goal: row.savings_goal, saved: row.savings_current },
  photos: [...row.gift_photos].sort((a, b) => a.position - b.position).map(({ url, alt }) => ({ url, alt })),
})

export const toPublicGift = (row: GiftRowData): PublicGift => ({ ...toGift(row), isAvailable: row.is_available })

export const toAdminGift = (row: AdminGiftRowData): AdminGift => {
  const active = row.reservations.find((reservation) => reservation.released_at === null)
  return {
    ...toGift(row),
    isPublished: row.is_published,
    status: row.status,
    reservation: active ? { name: active.guest_name, contact: active.guest_contact } : null,
  }
}

export const fromDraft = (draft: GiftDraft) => ({
  name: draft.name.trim(),
  description: draft.description.trim(),
  approx_price: draft.approxPrice,
  specs: draft.specs,
  purchase_options: draft.purchaseOptions,
  category_id: draft.categoryId,
  priority: draft.priority,
  is_published: draft.isPublished,
  savings_goal: draft.savings?.goal ?? null,
  savings_current: draft.savings?.saved ?? 0,
})

export const toCategory = (row: CategoryRowData): Category =>
  ({ id: row.id, name: row.name, intro: row.intro, hasOwnSection: row.has_own_section })

export const toPaymentMethod = (row: PaymentRowData): PaymentMethod => ({
  id: row.id, provider: row.provider, accountType: row.account_type, accountNumber: row.account_number,
  holderName: row.holder_name, qrUrl: row.qr_url, isVisible: row.is_visible,
})
