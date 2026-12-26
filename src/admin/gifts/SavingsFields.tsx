import { CheckField, TextField } from '../../design-system/Field'
import type { Savings } from '../../wishlist/model'

interface Props { savings: Savings | null; canEnable: boolean; onChange: (savings: Savings | null) => void }

export const SavingsFields = ({ savings, canEnable, onChange }: Props) => (
  <fieldset className="flex flex-col gap-3">
    <legend className="mb-1.5 font-medium">Meta de ahorro</legend>
    <CheckField label="Varias personas pueden aportar" checked={savings !== null} disabled={!savings && !canEnable}
      onChange={(e) => onChange(e.target.checked ? { goal: 0, saved: 0 } : null)} />
    {!savings && !canEnable && <p className="text-[15px] text-muted">Libera la reserva para convertirlo en una meta.</p>}
    {savings && (
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Meta en pesos" type="number" inputMode="numeric" min={1} step={1} required value={savings.goal || ''}
          onChange={(e) => onChange({ ...savings, goal: Number(e.target.value) })} />
        <TextField label="Ya reunido" hint="Lo ven todos. Actualízalo con cada aporte." type="number" inputMode="numeric" min={0} step={1} required
          value={savings.saved} onChange={(e) => onChange({ ...savings, saved: Number(e.target.value) })} />
      </div>
    )}
  </fieldset>
)
