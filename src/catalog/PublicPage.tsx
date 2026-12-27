import { useState } from 'react'
import { flushSync } from 'react-dom'
import { Reveal } from '../design-system/Reveal'
import { Button } from '../design-system/Button'
import { MoneyGifts } from '../money-gifts/MoneyGifts'
import { BirthdayCover } from '../cover/BirthdayCover'
import { ReservationDialog } from '../reservation/ReservationDialog'
import { ShareOnWhatsApp } from '../sharing/ShareOnWhatsApp'
import type { PublicGift } from '../wishlist/model'
import { usePublicWishlist } from '../wishlist/WishlistContext'
import { arrangeSections } from './arrangeSections'
import { CatalogFilters, NO_FILTER, type CatalogFilter } from './CatalogFilters'
import { GiftCard } from './GiftCard'
import { GiftFeature } from './GiftFeature'

const summarize = (gifts: PublicGift[]) => {
  const free = gifts.filter((gift) => gift.isAvailable).length
  return `${gifts.length} ${gifts.length === 1 ? 'regalo' : 'regalos'}, ${free} ${free === 1 ? 'disponible' : 'disponibles'}`
}

export const PublicPage = () => {
  const { settings, categories, gifts, paymentMethods, countVisit } = usePublicWishlist()
  const [filter, setFilter] = useState(NO_FILTER)
  const [chosen, setChosen] = useState<PublicGift | null>(null)

  /** Funde una selección con la siguiente donde el navegador lo permite. */
  const applyFilter = (next: CatalogFilter) => {
    if (!document.startViewTransition) return setFilter(next)
    document.startViewTransition(() => flushSync(() => setFilter(next)))
  }

  const canContribute = paymentMethods.length > 0
  const shown = gifts.filter((gift) =>
    (!filter.categoryId || gift.categoryId === filter.categoryId) && (!filter.priority || gift.priority === filter.priority))
  const categoryName = (gift: PublicGift) => categories.find(({ id }) => id === gift.categoryId)?.name

  return (
    <div className="showcase-light bg-no-repeat">
      <div className="mx-auto max-w-[1240px] px-6">
        <BirthdayCover settings={settings} onEnter={countVisit} />
        <div id="regalos" className="scroll-mt-6" />
        <CatalogFilters filter={filter} categories={categories} summary={summarize(shown)} onChange={applyFilter} />
        <main className="flex flex-col gap-24 pt-14 pb-28 md:gap-32">
          {gifts.length === 0 && <p className="text-lg">Todavía no hay regalos en la lista. Vuelve pronto.</p>}
          {gifts.length > 0 && shown.length === 0 && (
            <div className="flex flex-col items-start gap-4">
              <p className="text-lg">Ningún regalo coincide con estos filtros.</p>
              <Button onClick={() => applyFilter(NO_FILTER)}>Ver todos los regalos</Button>
            </div>
          )}
          {arrangeSections(shown, categories).map(({ key, heading, intro, isFeatured, gifts: group }) => (
            <section key={key} className="flex flex-col gap-8 md:gap-10">
              <Reveal className="flex flex-col gap-3">
                <h2 className="text-4xl md:text-5xl">{heading}</h2>
                {intro && <p className="max-w-prose text-lg text-muted">{intro}</p>}
              </Reveal>
              {isFeatured || group.length === 1
                ? <div className="flex flex-col gap-8 md:gap-12">{group.map((gift, index) => <GiftFeature key={gift.id} gift={gift} isMirrored={index % 2 === 1} categoryName={categoryName(gift)} canContribute={canContribute} onChoose={() => setChosen(gift)} />)}</div>
                : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">{group.map((gift) => <GiftCard key={gift.id} gift={gift} canContribute={canContribute} onChoose={() => setChosen(gift)} />)}</div>}
            </section>
          ))}
        </main>
      </div>
      <MoneyGifts methods={paymentMethods} />
      <Reveal className="mx-auto flex max-w-[1240px] flex-col items-center gap-4 px-6 pt-24 text-center">
        <p className="foil-title font-display text-[clamp(3.2rem,12vw,7rem)] leading-[1.1]">Los amo</p>
        <p className="max-w-[36ch] text-lg text-muted">Gracias por estar en mi vida. Con o sin regalo, ustedes ya son lo mejor de mi cumpleaños.</p>
      </Reveal>
      <footer className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 pt-16 pb-20">
        <p className="font-display text-3xl">¿Conoces a alguien que quiera ver la lista?</p>
        <ShareOnWhatsApp title={settings.title} />
      </footer>
      {chosen && <ReservationDialog gift={chosen} categoryName={categoryName(chosen)} onClose={() => setChosen(null)} />}
    </div>
  )
}
