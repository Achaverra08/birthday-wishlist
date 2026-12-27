import { useState } from 'react'
import { Button } from '../design-system/Button'
import { MoneyGifts } from '../money-gifts/MoneyGifts'
import { ReservationDialog } from '../reservation/ReservationDialog'
import { ShareOnWhatsApp } from '../sharing/ShareOnWhatsApp'
import type { PublicGift } from '../wishlist/model'
import { usePublicWishlist } from '../wishlist/WishlistContext'
import { arrangeSections } from './arrangeSections'
import { CatalogFilters, NO_FILTER } from './CatalogFilters'
import { GiftCard } from './GiftCard'
import { GiftFeature } from './GiftFeature'

const summarize = (gifts: PublicGift[]) => {
  const free = gifts.filter((gift) => gift.isAvailable).length
  return `${gifts.length} ${gifts.length === 1 ? 'regalo' : 'regalos'}, ${free} ${free === 1 ? 'disponible' : 'disponibles'}`
}

export const PublicPage = () => {
  const { settings, categories, gifts, paymentMethods } = usePublicWishlist()
  const [filter, setFilter] = useState(NO_FILTER)
  const [chosen, setChosen] = useState<PublicGift | null>(null)

  const canContribute = paymentMethods.length > 0
  const shown = gifts.filter((gift) =>
    (!filter.categoryId || gift.categoryId === filter.categoryId) && (!filter.priority || gift.priority === filter.priority))
  const categoryName = (gift: PublicGift) => categories.find(({ id }) => id === gift.categoryId)?.name

  return (
    <>
      <div className="mx-auto max-w-[1168px] px-6">
        <header className="flex flex-wrap items-end gap-x-16 gap-y-8 pt-14 pb-12">
          <h1 className="hero-title flex-[999_1_460px] text-[clamp(3.5rem,9vw,4.5rem)] leading-[1.02] tracking-tight">{settings.title}</h1>
          <div className="flex flex-[1_1_300px] flex-col gap-3">
            {settings.message && <p className="max-w-[42ch] text-lg whitespace-pre-line">{settings.message}</p>}
            {settings.intro && <p className="text-muted">{settings.intro}</p>}
          </div>
        </header>
        <CatalogFilters filter={filter} categories={categories} summary={summarize(shown)} onChange={setFilter} />
        <main className="flex flex-col gap-20 pt-8 pb-24">
          {gifts.length === 0 && <p className="text-lg">Todavía no hay regalos en la lista. Vuelve pronto.</p>}
          {gifts.length > 0 && shown.length === 0 && (
            <div className="flex flex-col items-start gap-4">
              <p className="text-lg">Ningún regalo coincide con estos filtros.</p>
              <Button onClick={() => setFilter(NO_FILTER)}>Ver todos los regalos</Button>
            </div>
          )}
          {arrangeSections(shown, categories).map(({ key, heading, intro, isFeatured, gifts: group }) => (
            <section key={key} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl">{heading}</h2>
                {intro && <p className="max-w-prose text-lg text-muted">{intro}</p>}
              </div>
              {isFeatured
                ? <div className="flex flex-col gap-16">{group.map((gift) => <GiftFeature key={gift.id} gift={gift} categoryName={categoryName(gift)} canContribute={canContribute} onChoose={() => setChosen(gift)} />)}</div>
                : <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{group.map((gift) => <GiftCard key={gift.id} gift={gift} canContribute={canContribute} onChoose={() => setChosen(gift)} />)}</div>}
            </section>
          ))}
        </main>
      </div>
      {paymentMethods.length > 0 && <MoneyGifts methods={paymentMethods} />}
      <footer className="mx-auto flex max-w-[1168px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 pt-10 pb-14">
        <p className="font-display text-2xl">¿Conoces a alguien que quiera ver la lista?</p>
        <ShareOnWhatsApp title={settings.title} />
      </footer>
      {chosen && <ReservationDialog gift={chosen} categoryName={categoryName(chosen)} onClose={() => setChosen(null)} />}
    </>
  )
}
