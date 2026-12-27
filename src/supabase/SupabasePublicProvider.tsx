import { useMemo, type ReactNode } from 'react'
import { LoadState } from '../design-system/LoadState'
import type { ReservationOutcome } from '../wishlist/model'
import { PublicWishlistContext, type PublicWishlist } from '../wishlist/WishlistContext'
import { supabase } from './client'
import { countVisit } from './countVisit'
import { loadPublicWishlist } from './loadWishlist'
import { useLiveData, type GiftChange } from './useLiveData'

type PublicData = Awaited<ReturnType<typeof loadPublicWishlist>>

const applyChange = (data: PublicData, change: GiftChange): PublicData => ({
  ...data,
  gifts: data.gifts.map((gift) => (gift.id === change.gift_id ? { ...gift, isAvailable: change.is_available } : gift)),
})

export const SupabasePublicProvider = ({ children }: { children: ReactNode }) => {
  const { data, failed, refresh } = useLiveData(loadPublicWishlist, applyChange)
  const wishlist = useMemo<PublicWishlist | null>(() => data && {
    ...data,
    countVisit: () => void countVisit(),
    reserveGift: async (giftId, requestId, guest) => {
      const { data: outcome, error } = await supabase.rpc('reserve_gift', {
        p_gift_id: giftId, p_request_id: requestId, p_guest_name: guest.name, p_guest_contact: guest.contact,
      })
      if (error) throw error
      void refresh()
      return outcome as ReservationOutcome
    },
  }, [data, refresh])

  if (!wishlist) return <LoadState failed={failed} onRetry={() => void refresh()} />
  return <PublicWishlistContext value={wishlist}>{children}</PublicWishlistContext>
}
