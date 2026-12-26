import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Button, buttonClass } from '../../design-system/Button'
import { ConfirmButton } from '../../design-system/ConfirmButton'
import { CheckField, SelectField, TextArea, TextField } from '../../design-system/Field'
import { PRIORITIES, type AdminGift, type GiftDraft, type Priority } from '../../wishlist/model'
import { useAdminWishlist } from '../../wishlist/WishlistContext'
import { PhotoPicker } from './PhotoPicker'
import { SavingsFields } from './SavingsFields'
import { SpecsEditor } from './SpecsEditor'

const emptyDraft: GiftDraft = {
  name: '', description: '', approxPrice: null, specs: [], purchaseUrl: null,
  categoryId: null, priority: 'medium', photos: [], savings: null, isPublished: true,
}

const toDraft = ({ id: _i, status: _s, reservation: _r, ...draft }: AdminGift): GiftDraft => draft

const DeleteGift = ({ gift, onDeleted }: { gift: AdminGift; onDeleted: () => void }) => {
  const { deleteGift } = useAdminWishlist()
  if (gift.status === 'reserved') {
    return <p className="text-[15px] text-muted">Para eliminar este regalo, primero libera la reserva o márcalo como recibido.</p>
  }
  const remove = async () => {
    if (await deleteGift(gift.id)) onDeleted()
  }
  return <ConfirmButton look="danger" label="Eliminar regalo" question={`¿Eliminar «${gift.name}»?`} detail="No se puede deshacer." onConfirm={remove} />
}

export const GiftFormPage = () => {
  const { giftId } = useParams()
  const navigate = useNavigate()
  const { gifts, categories, saveGift } = useAdminWishlist()
  const gift = gifts.find(({ id }) => id === giftId)
  const [draft, setDraft] = useState<GiftDraft>(gift ? toDraft(gift) : emptyDraft)
  const [busy, setBusy] = useState(false)
  const change = (edit: Partial<GiftDraft>) => setDraft((current) => ({ ...current, ...edit }))

  if (giftId && !gift) {
    return <p className="text-lg">Este regalo ya no existe. <Link to="/admin" className="underline">Volver a los regalos</Link></p>
  }

  const backToGifts = () => navigate('/admin')
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    const saved = await saveGift(gift?.id ?? null, { ...draft, specs: draft.specs.filter(({ label, value }) => label.trim() && value.trim()) })
    setBusy(false)
    if (saved) backToGifts()
  }

  return (
    <div className="flex max-w-2xl flex-col gap-8">
      <h1 className="text-[2.75rem] leading-tight">{gift ? 'Editar regalo' : 'Agregar regalo'}</h1>
      <form onSubmit={submit} className="flex flex-col gap-6">
        <TextField label="Nombre" required maxLength={120} value={draft.name} onChange={(e) => change({ name: e.target.value })} />
        <TextArea label="Descripción" maxLength={1000} value={draft.description} onChange={(e) => change({ description: e.target.value })} />
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField label="Precio aproximado" hint="En pesos. Déjalo vacío si no lo sabes." type="number" inputMode="numeric" min={0} step={1}
            value={draft.approxPrice ?? ''} onChange={(e) => change({ approxPrice: e.target.value === '' ? null : Number(e.target.value) })} />
          <TextField label="Enlace de compra" type="url" pattern="https?://.+" placeholder="https://"
            value={draft.purchaseUrl ?? ''} onChange={(e) => change({ purchaseUrl: e.target.value || null })} />
          <SelectField label="Categoría" value={draft.categoryId ?? ''} onChange={(e) => change({ categoryId: e.target.value || null })}>
            <option value="">Sin categoría</option>
            {categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </SelectField>
          <SelectField label="Prioridad" value={draft.priority} onChange={(e) => change({ priority: e.target.value as Priority })}>
            {PRIORITIES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </SelectField>
        </div>
        <SavingsFields savings={draft.savings} canEnable={gift?.status !== 'reserved'} onChange={(savings) => change({ savings })} />
        <PhotoPicker photos={draft.photos} giftName={draft.name} onChange={(photos) => change({ photos })} />
        <SpecsEditor specs={draft.specs} onChange={(specs) => change({ specs })} />
        <CheckField label="Mostrar en la lista pública" checked={draft.isPublished} onChange={(e) => change({ isPublished: e.target.checked })} />
        <div className="flex flex-wrap gap-3">
          <Button look="primary" type="submit" disabled={busy}>{busy ? 'Guardando…' : 'Guardar regalo'}</Button>
          <Link to="/admin" className={buttonClass('outline')}>Cancelar</Link>
        </div>
      </form>
      {gift && <div className="border-t border-line pt-6"><DeleteGift gift={gift} onDeleted={backToGifts} /></div>}
    </div>
  )
}
