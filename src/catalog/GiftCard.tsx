import { Button } from '../design-system/Button'
import { formatApproxPrice, type PublicGift } from '../wishlist/model'
import { ContributeAction, SavingsProgress } from '../savings/SavingsGoal'
import { GiftPhoto } from './GiftPhoto'

interface GiftCardProps { gift: PublicGift; canContribute: boolean; onChoose: () => void }

export const GiftCard = ({ gift, canContribute, onChoose }: GiftCardProps) => (
  <article className="gift-card flex flex-col gap-4">
    <GiftPhoto photo={gift.photos[0]} shape="aspect-square" tied={!gift.isAvailable} />
    <div className="flex flex-col gap-1">
      <h3 className="text-2xl leading-tight break-words">{gift.name}</h3>
      {!gift.savings && <p className="text-muted tabular-nums">{formatApproxPrice(gift.approxPrice)}</p>}
    </div>
    {gift.savings && <SavingsProgress savings={gift.savings} />}
    {gift.isAvailable
      ? gift.savings
        ? <ContributeAction savings={gift.savings} canContribute={canContribute} />
        : <Button className="self-start" onClick={onChoose}>Ver y apartar</Button>
      : <p className="flex min-h-12 items-center font-medium text-gold-ink">{gift.savings ? 'Ya lo recibí' : 'Ya apartado'}</p>}
  </article>
)
