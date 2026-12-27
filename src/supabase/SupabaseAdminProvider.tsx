import { useMemo, useState, type ReactNode } from 'react'
import { LoadState } from '../design-system/LoadState'
import { AdminWishlistContext, type AdminWishlist } from '../wishlist/WishlistContext'
import { supabase } from './client'
import { loadAdminWishlist } from './loadWishlist'
import { removePhotos, uploadPhoto } from './photoStorage'
import { fromDraft } from './rows'
import { useLiveData } from './useLiveData'

const explain = (error: { code?: string }) => {
  if (error.code === '23505') return 'Ya existe una categoría con ese nombre.'
  if (error.code === '42501') return 'Tu sesión no tiene permiso. Cierra sesión y vuelve a entrar.'
  if (error.code === '23514') return 'Hay un dato que no es válido. Revisa los enlaces y los montos.'
  return 'No se pudo guardar. Revisa tu conexión e inténtalo de nuevo.'
}

type Result = PromiseLike<{ error: { code?: string } | null; data?: unknown }>

export const SupabaseAdminProvider = ({ children }: { children: ReactNode }) => {
  const { data, failed, refresh } = useLiveData(loadAdminWishlist)
  const [problem, setProblem] = useState('')

  const wishlist = useMemo<AdminWishlist | null>(() => {
    if (!data) return null
    const save = async (operation: Result) => {
      const { error } = await operation
      setProblem(error ? explain(error) : '')
      if (error) console.error(error)
      await refresh()
      return !error
    }
    const photosOf = (id: string | null) => data.gifts.find((gift) => gift.id === id)?.photos.map(({ url }) => url) ?? []
    return {
      ...data,
      saveGift: async (id, draft) => {
        const saved = await save(supabase.rpc('save_gift', { p_id: id, p_gift: fromDraft(draft), p_photos: draft.photos }))
        if (saved) await removePhotos(photosOf(id).filter((url) => !draft.photos.some((photo) => photo.url === url)))
        return saved
      },
      deleteGift: async (id) => {
        const deleted = await save(supabase.from('gifts').delete().eq('id', id))
        if (deleted) await removePhotos(photosOf(id))
        return deleted
      },
      releaseReservation: (id) => save(supabase.rpc('release_reservation', { p_gift_id: id })),
      markReceived: (id) => save(supabase.rpc('mark_gift_received', { p_gift_id: id })),
      undoReceived: (id) => save(supabase.rpc('undo_gift_received', { p_gift_id: id })),
      saveCategory: (id, { name, intro, hasOwnSection }) => {
        const row = { name: name.trim(), intro: intro.trim(), has_own_section: hasOwnSection }
        return save(id ? supabase.from('categories').update(row).eq('id', id) : supabase.from('categories').insert(row))
      },
      deleteCategory: (id) => save(supabase.from('categories').delete().eq('id', id)),
      savePaymentMethod: async (id, method) => {
        const row = {
          provider: method.provider, account_type: method.accountType, account_number: method.accountNumber,
          holder_name: method.holderName, qr_url: method.qrUrl, is_visible: method.isVisible,
        }
        const previousQr = data.paymentMethods.find((other) => other.id === id)?.qrUrl
        const saved = await save(id ? supabase.from('payment_methods').update(row).eq('id', id) : supabase.from('payment_methods').insert(row))
        if (saved && previousQr && previousQr !== method.qrUrl) await removePhotos([previousQr])
        return saved
      },
      deletePaymentMethod: async (id) => {
        const qr = data.paymentMethods.find((method) => method.id === id)?.qrUrl
        const deleted = await save(supabase.from('payment_methods').delete().eq('id', id))
        if (deleted && qr) await removePhotos([qr])
        return deleted
      },
      saveSettings: (settings) => save(supabase.from('wishlist_settings').update(settings).eq('id', true)),
      uploadPhoto: async (file) => {
        try {
          setProblem('')
          return await uploadPhoto(file)
        } catch (error) {
          console.error(error)
          setProblem('No se pudo subir la imagen. Usa un archivo JPG, PNG o WebP.')
          return null
        }
      },
    }
  }, [data, refresh])

  if (!wishlist) return <LoadState failed={failed} onRetry={() => void refresh()} />
  return (
    <AdminWishlistContext value={wishlist}>
      {problem && <p role="alert" className="sticky top-0 z-10 bg-danger px-6 py-3 text-ground">{problem}</p>}
      {children}
    </AdminWishlistContext>
  )
}
