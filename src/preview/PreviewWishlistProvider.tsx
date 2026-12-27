import { useMemo, useState, type ReactNode } from 'react'
import type { AdminGift, PublicGift } from '../wishlist/model'
import {
  AdminWishlistContext, PublicWishlistContext, type AdminWishlist, type PublicWishlist,
} from '../wishlist/WishlistContext'
import { previewCategories, previewGifts, previewPaymentMethods, previewSettings } from './previewContent'

const toPublicGift = ({ status, reservation: _r, isPublished: _p, ...gift }: AdminGift): PublicGift =>
  ({ ...gift, isAvailable: status === 'available' })

const upsert = <T extends { id: string }>(list: T[], item: T) =>
  list.some(({ id }) => id === item.id) ? list.map((old) => (old.id === item.id ? item : old)) : [...list, item]

/** Mantiene todo en memoria para revisar el diseño sin tocar la base de datos. */
export const PreviewWishlistProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState(previewSettings)
  const [categories, setCategories] = useState(previewCategories)
  const [gifts, setGifts] = useState(previewGifts)
  const [paymentMethods, setPaymentMethods] = useState(previewPaymentMethods)

  const admin = useMemo<AdminWishlist>(() => {
    const change = (id: string, edit: (gift: AdminGift) => AdminGift) =>
      setGifts((all) => all.map((gift) => (gift.id === id ? edit(gift) : gift)))
    const done = async (apply: () => void) => { apply(); return true }
    const drop = <T extends { id: string }>(id: string) => (all: T[]) => all.filter((item) => item.id !== id)
    return {
      settings, categories, gifts, paymentMethods,
      visits: { total: 23, today: 4 },
      saveGift: (id, draft) => done(() => setGifts((all) => {
        const current = all.find((gift) => gift.id === id)
        return upsert(all, {
          id: id ?? crypto.randomUUID(), status: current?.status ?? 'available',
          reservation: current?.reservation ?? null, ...draft,
        })
      })),
      deleteGift: (id) => done(() => setGifts(drop(id))),
      releaseReservation: (id) => done(() => change(id, (gift) => ({ ...gift, status: 'available', reservation: null }))),
      markReceived: (id) => done(() => change(id, (gift) => ({ ...gift, status: 'received' }))),
      undoReceived: (id) => done(() => change(id, (gift) => ({ ...gift, status: gift.reservation ? 'reserved' : 'available' }))),
      saveCategory: (id, category) => done(() => setCategories((all) => upsert(all, { id: id ?? crypto.randomUUID(), ...category }))),
      deleteCategory: (id) => done(() => {
        setCategories(drop(id))
        setGifts((all) => all.map((gift) => (gift.categoryId === id ? { ...gift, categoryId: null } : gift)))
      }),
      savePaymentMethod: (id, method) => done(() => setPaymentMethods((all) => upsert(all, { id: id ?? crypto.randomUUID(), ...method }))),
      deletePaymentMethod: (id) => done(() => setPaymentMethods(drop(id))),
      saveSettings: (next) => done(() => setSettings(next)),
      uploadPhoto: async (file) => URL.createObjectURL(file),
    }
  }, [settings, categories, gifts, paymentMethods])

  const visitor = useMemo<PublicWishlist>(() => ({
    settings, categories,
    gifts: gifts.filter((gift) => gift.isPublished).map(toPublicGift),
    paymentMethods: paymentMethods.filter((method) => method.isVisible),
    countVisit: () => {},
    reserveGift: async (id, _requestId, guest) => {
      if (gifts.find((gift) => gift.id === id)?.status !== 'available') return 'unavailable'
      setGifts((all) => all.map((gift) => (gift.id === id ? { ...gift, status: 'reserved', reservation: guest } : gift)))
      return 'reserved'
    },
  }), [settings, categories, gifts, paymentMethods])

  return (
    <AdminWishlistContext value={admin}>
      <PublicWishlistContext value={visitor}>{children}</PublicWishlistContext>
    </AdminWishlistContext>
  )
}
