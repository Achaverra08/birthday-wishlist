import { PRIORITIES, type Category, type PublicGift } from '../wishlist/model'

export interface CatalogSection { key: string; heading: string; intro: string; isFeatured: boolean; gifts: PublicGift[] }

/** Primero lo más deseado, luego las categorías con sección propia y al final el resto por prioridad. */
export const arrangeSections = (gifts: PublicGift[], categories: Category[]): CatalogSection[] => {
  const own = categories.filter((category) => category.hasOwnSection)
  const hasOwnSection = (gift: PublicGift) => own.some(({ id }) => id === gift.categoryId)
  const byPriority = PRIORITIES.map(({ value, heading }) => ({
    key: value, heading, intro: '', isFeatured: value === 'high',
    gifts: gifts.filter((gift) => gift.priority === value && !hasOwnSection(gift)),
  }))
  const byCategory = own.map(({ id, name, intro }) => ({
    key: id, heading: name, intro, isFeatured: false, gifts: gifts.filter((gift) => gift.categoryId === id),
  }))
  return [...byPriority.slice(0, 1), ...byCategory, ...byPriority.slice(1)].filter((section) => section.gifts.length > 0)
}
