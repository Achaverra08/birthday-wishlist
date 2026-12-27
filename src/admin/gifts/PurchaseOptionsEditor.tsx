import { Button } from '../../design-system/Button'
import type { PurchaseOption } from '../../wishlist/model'

const input = 'h-12 w-full min-w-0 rounded border border-edge bg-surface px-3.5'

interface Props { options: PurchaseOption[]; onChange: (options: PurchaseOption[]) => void }

export const PurchaseOptionsEditor = ({ options, onChange }: Props) => {
  const edit = (index: number, change: Partial<PurchaseOption>) =>
    onChange(options.map((option, i) => (i === index ? { ...option, ...change } : option)))
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1.5 font-medium">Dónde comprarlo</legend>
      {options.map((option, index) => (
        <div key={index} className="grid gap-2 border-b border-line pb-3 sm:grid-cols-[1fr_9rem_auto] sm:items-center">
          <input aria-label={`Tienda ${index + 1}`} placeholder="Marca o tienda" required maxLength={80} className={input} value={option.label} onChange={(e) => edit(index, { label: e.target.value })} />
          <input aria-label={`Precio en la tienda ${index + 1}`} placeholder="Precio" type="number" inputMode="numeric" min={0} step={1} className={input} value={option.price ?? ''} onChange={(e) => edit(index, { price: e.target.value === '' ? null : Number(e.target.value) })} />
          <Button look="quiet" aria-label={`Quitar tienda ${index + 1}`} onClick={() => onChange(options.filter((_, i) => i !== index))}>Quitar</Button>
          <input aria-label={`Enlace ${index + 1}`} placeholder="https://" type="url" pattern="https?://.+" required maxLength={600} className={`${input} sm:col-span-3`} value={option.url} onChange={(e) => edit(index, { url: e.target.value })} />
        </div>
      ))}
      {options.length < 10 && <Button look="quiet" className="self-start" onClick={() => onChange([...options, { label: '', url: '', price: null }])}>Agregar tienda</Button>}
    </fieldset>
  )
}
