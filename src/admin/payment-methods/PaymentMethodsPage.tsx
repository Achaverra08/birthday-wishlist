import { useState } from 'react'
import { Button } from '../../design-system/Button'
import { useAdminWishlist } from '../../wishlist/WishlistContext'
import { PaymentMethodForm } from './PaymentMethodForm'

export const PaymentMethodsPage = () => {
  const { paymentMethods } = useAdminWishlist()
  const [editing, setEditing] = useState<string | null>(null)
  const done = () => setEditing(null)
  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[2.75rem] leading-tight">Datos para dinero</h1>
        <Button look="primary" disabled={editing === 'new'} onClick={() => setEditing('new')}>Agregar cuenta</Button>
      </div>
      <p className="max-w-prose text-muted">Cualquiera que tenga el enlace de la lista verá estos datos.</p>
      <div className="border-t border-bright">
        {editing === 'new' && <PaymentMethodForm onDone={done} />}
        {paymentMethods.map((method) => editing === method.id
          ? <PaymentMethodForm key={method.id} method={method} onDone={done} />
          : (
            <div key={method.id} className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line py-4">
              <div className="min-w-0 flex-[1_1_220px] break-words">
                <p className="font-semibold">{method.provider}{!method.isVisible && ' (oculto)'}</p>
                <p className="text-[15px] text-muted">{[method.accountType, method.accountNumber, method.holderName].filter(Boolean).join(', ')}</p>
              </div>
              <Button look="quiet" onClick={() => setEditing(method.id)}>Editar</Button>
            </div>
          ))}
        {paymentMethods.length === 0 && editing !== 'new' && <p className="pt-6 text-lg">Sin cuentas, la sección de dinero no aparece en la lista pública.</p>}
      </div>
    </div>
  )
}
