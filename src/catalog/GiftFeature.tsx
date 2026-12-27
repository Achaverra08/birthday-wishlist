import { Button } from '../design-system/Button'
import { Reveal } from '../design-system/Reveal'
import { formatApproxPrice, type PublicGift } from '../wishlist/model'
import { ContributeAction, SavingsProgress } from '../savings/SavingsGoal'
import { Availability } from './Availability'
import { GiftSpecs, StoreLink } from './GiftDetails'
import { GiftPhoto } from './GiftPhoto'

interface GiftFeatureProps { gift: PublicGift; categoryName?: string; canContribute: boolean; isMirrored: boolean; onChoose: () => void }

export const GiftFeature = ({ gift, categoryName, canContribute, isMirrored, onChoose }: GiftFeatureProps) => (
  <Reveal>
    <article className="gift-feature lit-surface grid overflow-hidden rounded-md border border-line md:grid-cols-2">
      <div className={`grid ${isMirrored ? 'md:order-last' : ''}`}>
        <GiftPhoto photo={gift.photos[0]} shape="aspect-square md:aspect-auto md:min-h-[min(46vw,580px)]" tied={!gift.isAvailable} />
      </div>
      <div className="flex flex-col justify-center gap-6 p-6 sm:p-10 lg:p-14">
        <Availability isAvailable={gift.isAvailable} isSavingsGoal={gift.savings !== null} />
        <div className="flex flex-col gap-3">
          <h3 className="text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.05] break-words">{gift.name}</h3>
          {!gift.savings && <p className="text-xl text-champagne tabular-nums">{formatApproxPrice(gift.approxPrice)}</p>}
        </div>
        {gift.description && <p className="max-w-prose whitespace-pre-line">{gift.description}</p>}
        <GiftSpecs gift={gift} categoryName={categoryName} />
        {gift.savings && <SavingsProgress savings={gift.savings} />}
        {gift.isAvailable && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {gift.savings
              ? <ContributeAction savings={gift.savings} canContribute={canContribute} />
              : <Button look="primary" onClick={onChoose}>Apartar este regalo</Button>}
            <StoreLink url={gift.purchaseUrl} />
          </div>
        )}
      </div>
    </article>
  </Reveal>
)
