import { supabase } from './client'
import type { VisitTotals } from '../wishlist/model'
import {
  ADMIN_GIFT_COLUMNS, CATEGORY_COLUMNS, GIFT_COLUMNS, PAYMENT_COLUMNS, toAdminGift, toCategory, toPaymentMethod, toPublicGift,
  type AdminGiftRowData, type CategoryRowData, type GiftRowData, type PaymentRowData,
} from './rows'

const unwrap = <T>({ data, error }: { data: unknown; error: unknown }) => {
  if (error) throw error
  return data as T
}

const loadCommon = async () => {
  const [settings, categories] = await Promise.all([
    supabase.from('wishlist_settings').select('title,intro,message').single(),
    supabase.from('categories').select(CATEGORY_COLUMNS).order('position').order('name'),
  ])
  return {
    settings: unwrap<{ title: string; intro: string; message: string }>(settings),
    categories: unwrap<CategoryRowData[]>(categories).map(toCategory),
  }
}

export const loadPublicWishlist = async () => {
  const [common, gifts, payments] = await Promise.all([
    loadCommon(),
    supabase.from('gifts').select(GIFT_COLUMNS).eq('is_published', true).order('position'),
    supabase.from('payment_methods').select(PAYMENT_COLUMNS).eq('is_visible', true).order('position'),
  ])
  return {
    ...common,
    gifts: unwrap<GiftRowData[]>(gifts).map(toPublicGift),
    paymentMethods: unwrap<PaymentRowData[]>(payments).map(toPaymentMethod),
  }
}

export const loadAdminWishlist = async () => {
  const [common, gifts, payments, visits] = await Promise.all([
    loadCommon(),
    supabase.from('gifts').select(ADMIN_GIFT_COLUMNS).order('position'),
    supabase.from('payment_methods').select(PAYMENT_COLUMNS).order('position'),
    supabase.rpc('visit_totals'),
  ])
  return {
    ...common,
    gifts: unwrap<AdminGiftRowData[]>(gifts).map(toAdminGift),
    paymentMethods: unwrap<PaymentRowData[]>(payments).map(toPaymentMethod),
    visits: unwrap<VisitTotals>(visits),
  }
}
