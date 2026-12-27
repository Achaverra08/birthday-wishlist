import { useState, type FormEvent } from 'react'
import { Button } from '../../design-system/Button'
import { ConfirmButton } from '../../design-system/ConfirmButton'
import { CheckField, TextField } from '../../design-system/Field'
import type { PaymentMethod } from '../../wishlist/model'
import { useAdminWishlist } from '../../wishlist/WishlistContext'

const empty: Omit<PaymentMethod, 'id'> = {
  provider: '', accountType: '', accountNumber: '', holderName: '', qrUrl: null, isVisible: true,
}

export const PaymentMethodForm = ({ method, onDone }: { method?: PaymentMethod; onDone: () => void }) => {
  const { savePaymentMethod, deletePaymentMethod, uploadPhoto } = useAdminWishlist()
  const [draft, setDraft] = useState<Omit<PaymentMethod, 'id'>>(method ?? empty)
  const change = (edit: Partial<PaymentMethod>) => setDraft((current) => ({ ...current, ...edit }))
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const { provider, accountType, accountNumber, holderName, qrUrl, isVisible } = draft
    if (await savePaymentMethod(method?.id ?? null, { provider, accountType, accountNumber, holderName, qrUrl, isVisible })) onDone()
  }
  const pickQr = async (file?: File) => {
    const qrUrl = file && (await uploadPhoto(file))
    if (qrUrl) change({ qrUrl })
  }
  const remove = async () => {
    if (!method) return
    if (await deletePaymentMethod(method.id)) onDone()
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-5 border-b border-line py-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Banco o plataforma" required maxLength={60} value={draft.provider} onChange={(e) => change({ provider: e.target.value })} />
        <TextField label="Tipo de cuenta" maxLength={40} value={draft.accountType} onChange={(e) => change({ accountType: e.target.value })} />
        <TextField label="Número de cuenta o celular" required maxLength={40} value={draft.accountNumber} onChange={(e) => change({ accountNumber: e.target.value })} />
        <TextField label="Titular" required maxLength={80} value={draft.holderName} onChange={(e) => change({ holderName: e.target.value })} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="font-medium">Código QR, opcional</span>
        {draft.qrUrl && <div className="flex items-end gap-3"><img src={draft.qrUrl} alt="Código QR" className="size-32 bg-white object-contain" /><Button look="quiet" onClick={() => change({ qrUrl: null })}>Quitar</Button></div>}
        <input type="file" aria-label="Subir código QR" accept="image/jpeg,image/png,image/webp" className="text-[15px] text-muted file:mr-4 file:min-h-11 file:rounded file:border file:border-solid file:border-bright file:bg-transparent file:px-4 file:font-medium file:text-bright"
          onChange={(e) => void pickQr(e.target.files?.[0])} />
      </div>
      <CheckField label="Mostrar en la lista pública" checked={draft.isVisible} onChange={(e) => change({ isVisible: e.target.checked })} />
      <div className="flex flex-wrap gap-3">
        <Button look="primary" type="submit">Guardar datos</Button>
        <Button onClick={onDone}>Cancelar</Button>
        {method && <ConfirmButton look="danger" className="sm:ml-auto" label="Eliminar" question={`¿Eliminar los datos de «${method.provider}»?`} detail="Dejarán de aparecer en la lista pública." onConfirm={remove} />}
      </div>
    </form>
  )
}
