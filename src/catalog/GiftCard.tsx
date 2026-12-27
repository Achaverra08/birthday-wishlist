import { Button } from '../design-system/Button'
import { Reveal } from '../design-system/Reveal'
import { formatApproxPrice, type PublicGift } from '../wishlist/model'
import { ContributeAction, SavingsProgress } from '../savings/SavingsGoal'
import { Availability } from './Availability'
import { GiftPhoto } from './GiftPhoto'

interface GiftCardProps { gift: PublicGift; canContribute: boolean; onChoose: () => void }

export const GiftCard = ({ gift, canContribute, onChoose }: GiftCardProps) => (
  <Reveal className="flex">
    <article className="gift-card lit-surface flex w-full flex-col overflow-hidden rounded-md border border-line">
      <GiftPhoto photo={gift.photos[0]} shape="aspect-square" tied={!gift.isAvailable} />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <Availability isAvailable={gift.isAvailable} isSavingsGoal={gift.savings !== null} />
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl leading-tight break-words">{gift.name}</h3>
          {!gift.savings && <p className="text-muted tabular-nums">{formatApproxPrice(gift.approxPrice)}</p>}
        </div>
        {gift.savings && <SavingsProgress savings={gift.savings} />}
        {gift.isAvailable && (
          <div className="mt-auto pt-2">
            {gift.savings
              ? <ContributeAction savings={gift.savings} canContribute={canContribute} />
              : <Button className="w-full" onClick={onChoose}>Ver y apartar</Button>}
          </div>
        )}
      </div>
    </article>
  </Reveal>
)
