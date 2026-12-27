import { Button } from '../design-system/Button'
import { formatApproxPrice, type PublicGift } from '../wishlist/model'
import { ContributeAction, SavingsProgress } from '../savings/SavingsGoal'
import { GiftSpecs, StoreLink } from './GiftDetails'
import { GiftPhoto } from './GiftPhoto'

interface GiftFeatureProps { gift: PublicGift; categoryName?: string; canContribute: boolean; onChoose: () => void }

export const GiftFeature = ({ gift, categoryName, canContribute, onChoose }: GiftFeatureProps) => (
  <article className="gift-feature grid items-start gap-8 md:grid-cols-[3fr_2fr] md:gap-12">
    <GiftPhoto photo={gift.photos[0]} shape="aspect-[5/4]" tied={!gift.isAvailable} />
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <h3 className="text-4xl leading-tight break-words">{gift.name}</h3>
        {!gift.savings && <p className="text-lg tabular-nums">{formatApproxPrice(gift.approxPrice)}</p>}
      </div>
      {gift.description && <p className="max-w-prose whitespace-pre-line">{gift.description}</p>}
      <GiftSpecs gift={gift} categoryName={categoryName} />
      {gift.savings && <SavingsProgress savings={gift.savings} />}
      {gift.isAvailable
        ? <div className="flex flex-wrap items-center gap-x-6 gap-y-3">{gift.savings ? <ContributeAction savings={gift.savings} canContribute={canContribute} /> : <Button look="primary" onClick={onChoose}>Apartar este regalo</Button>}<StoreLink url={gift.purchaseUrl} /></div>
        : <p className="font-medium text-gold-ink">{gift.savings ? 'Ya lo recibí' : 'Ya apartado'}</p>}
    </div>
  </article>
)
