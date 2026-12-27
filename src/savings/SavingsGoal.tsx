import { buttonClass } from '../design-system/Button'
import { formatPesos, type Savings } from '../wishlist/model'

export const isGoalMet = ({ goal, saved }: Savings) => saved >= goal

const percentOf = ({ goal, saved }: Savings) => Math.min(100, Math.floor((saved / goal) * 100))

export const SavingsProgress = ({ savings }: { savings: Savings }) => {
  const percent = percentOf(savings)
  return (
    <div className="flex flex-col gap-2">
      <div role="progressbar" aria-label="Ahorro reunido" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-1.5 overflow-hidden rounded-full bg-line">
        <div className="savings-bar h-full rounded-full bg-gradient-to-r from-gold to-champagne" style={{ width: `${percent}%` }} />
      </div>
      {isGoalMet(savings)
        ? <p className="text-champagne">Meta cumplida. ¡Gracias!</p>
        : <>
            <p className="tabular-nums"><strong className="font-semibold">{formatPesos(savings.saved)}</strong> de {formatPesos(savings.goal)}</p>
            <p className="text-muted">Faltan {formatPesos(savings.goal - savings.saved)}</p>
          </>}
    </div>
  )
}

export const ContributeAction = ({ savings, canContribute }: { savings: Savings; canContribute: boolean }) => {
  if (isGoalMet(savings)) return null
  return canContribute
    ? <a href="#dinero" className={buttonClass('primary')}>Aportar a la meta</a>
    : <p className="text-muted">Para aportar, escríbele a Andrés.</p>
}
