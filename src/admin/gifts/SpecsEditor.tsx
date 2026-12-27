import { Button } from '../../design-system/Button'
import type { GiftSpec } from '../../wishlist/model'

const input = 'h-12 w-full min-w-0 rounded border border-edge bg-surface px-3.5'

export const SpecsEditor = ({ specs, onChange }: { specs: GiftSpec[]; onChange: (specs: GiftSpec[]) => void }) => {
  const edit = (index: number, change: Partial<GiftSpec>) =>
    onChange(specs.map((spec, i) => (i === index ? { ...spec, ...change } : spec)))
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1.5 font-medium">Especificaciones</legend>
      {specs.map((spec, index) => (
        <div key={index} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2">
          <input aria-label={`Dato ${index + 1}`} placeholder="Talla" className={input} value={spec.label} onChange={(e) => edit(index, { label: e.target.value })} />
          <input aria-label={`Valor ${index + 1}`} placeholder="M" className={input} value={spec.value} onChange={(e) => edit(index, { value: e.target.value })} />
          <Button look="quiet" aria-label={`Quitar dato ${index + 1}`} onClick={() => onChange(specs.filter((_, i) => i !== index))}>Quitar</Button>
        </div>
      ))}
      <Button look="quiet" className="self-start" onClick={() => onChange([...specs, { label: '', value: '' }])}>Agregar especificación</Button>
    </fieldset>
  )
}
