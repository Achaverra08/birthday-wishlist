import { isGoalMet } from '../savings/SavingsGoal'
import type { Savings } from '../wishlist/model'

interface Props { isAvailable: boolean; savings: Savings | null }

const labelOf = ({ isAvailable, savings }: Props) => {
  if (savings && !isAvailable) return 'Ya lo recibí'
  if (savings) return isGoalMet(savings) ? 'Completo' : 'Recibe aportes'
  return isAvailable ? 'Disponible' : 'Ya apartado'
}

/** El punto respira mientras el regalo está libre y se apaga cuando alguien lo aparta. */
export const Availability = (props: Props) => (
  <p key={String(props.isAvailable)} className={`availability flex items-center gap-2.5 text-[15px] ${props.isAvailable ? 'text-champagne' : 'text-muted'}`}>
    <span aria-hidden="true" className="relative size-2">
      {props.isAvailable && <span className="availability-ring absolute inset-0 rounded-full bg-gold" />}
      <span className={`absolute inset-0 rounded-full ${props.isAvailable ? 'bg-gold' : 'border border-edge'}`} />
    </span>
    {labelOf(props)}
  </p>
)
