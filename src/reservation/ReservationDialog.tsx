import { X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { GiftSpecs, PurchaseOptions } from '../catalog/GiftDetails'
import { GiftPhoto } from '../catalog/GiftPhoto'
import { Button } from '../design-system/Button'
import { TextField } from '../design-system/Field'
import { describePrice, type PublicGift, type ReservationOutcome } from '../wishlist/model'
import { usePublicWishlist } from '../wishlist/WishlistContext'
import { Celebration } from './Celebration'

/** Lo que tarda la ventana en desvanecerse, igual que en styles.css. */
const LEAVE_MS = 220

type Step = 'form' | 'sending' | 'failed' | ReservationOutcome

const problems: Partial<Record<Step, string>> = {
  invalid_data: 'Revisa tu nombre y escribe un celular o correo válido.',
  limit_reached: 'Ya tienes 3 regalos apartados con este contacto. Escríbele a Andrés si quieres apartar otro.',
  failed: 'No pudimos confirmar la reserva. Revisa tu conexión e inténtalo de nuevo.',
}

const Message = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div role="status" className="step flex flex-col gap-4"><h2 className="text-4xl leading-tight">{title}</h2>{children}</div>
)

interface Props { gift: PublicGift; categoryName?: string; onClose: () => void }

export const ReservationDialog = ({ gift, categoryName, onClose }: Props) => {
  const { reserveGift } = usePublicWishlist()
  const dialog = useRef<HTMLDialogElement>(null)
  const [requestId] = useState(() => crypto.randomUUID())
  const [step, setStep] = useState<Step>('form')

  useEffect(() => { dialog.current?.showModal() }, [])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setStep('sending')
    try {
      setStep(await reserveGift(gift.id, requestId, { name: String(data.get('name')).trim(), contact: String(data.get('contact')).trim() }))
    } catch {
      setStep('failed')
    }
  }

  const close = () => {
    dialog.current?.setAttribute('data-leaving', '')
    setTimeout(() => dialog.current?.close(), LEAVE_MS)
  }
  const problem = problems[step]
  const settled = step === 'reserved' || step === 'unavailable'

  return (
    <dialog ref={dialog} onClose={onClose} onCancel={(event) => { event.preventDefault(); close() }} aria-label={`Apartar ${gift.name}`}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-surface text-bright md:m-auto md:h-auto md:max-h-[90dvh] md:max-w-[1000px] md:rounded-md md:border md:border-line">
      <div className="grid min-h-full grid-rows-[auto_1fr] md:grid-cols-2 md:grid-rows-1">
        <div className="relative">
          <GiftPhoto photo={gift.photos[0]} shape="h-80 md:h-full md:min-h-[600px]" tied={step === 'reserved'} animated />
          {step === 'reserved' && <Celebration />}
        </div>
        <div className={`flex flex-col gap-5 p-6 md:p-10 ${settled ? 'md:justify-center' : ''}`}>
          {!settled && <>
            <div className="flex flex-col gap-1">
              <h2 className="text-3xl leading-tight break-words">{gift.name}</h2>
              <p className="text-muted tabular-nums">{describePrice(gift)}</p>
            </div>
            {gift.priority !== 'high' && <>
              {gift.description && <p className="whitespace-pre-line">{gift.description}</p>}
              <GiftSpecs gift={gift} categoryName={categoryName} />
              <PurchaseOptions options={gift.purchaseOptions} />
            </>}
            <form onSubmit={submit} className="flex flex-1 flex-col gap-4">
              <TextField label="Tu nombre" name="name" autoComplete="name" required minLength={2} maxLength={80} />
              <TextField label="Celular o correo" name="contact" required minLength={7} maxLength={120} />
              <p className="text-[15px] text-muted">Solo Andrés verá tus datos. Los demás verán que el regalo ya está apartado, sin saber por quién.</p>
              {problem && <p role="alert" className="font-medium text-danger">{problem}</p>}
              <Button look="primary" type="submit" className="mt-auto" disabled={step === 'sending'}>
                {step === 'sending' ? 'Apartando…' : 'Apartar este regalo'}
              </Button>
            </form>
          </>}
          {step === 'reserved' && (
            <Message title="Regalo apartado">
              <p className="text-lg">Gracias. {gift.name} queda a tu nombre y nadie más podrá elegirlo.</p>
              <p className="text-muted">Si cambias de idea, escríbele a Andrés para que lo libere.</p>
              <PurchaseOptions options={gift.purchaseOptions} />
              <Button look="primary" onClick={close}>Volver a la lista</Button>
            </Message>
          )}
          {step === 'unavailable' && (
            <Message title="Este regalo ya no está disponible">
              <p className="text-lg">Otra persona lo apartó hace un momento. No guardamos tus datos. Puedes elegir otro de la lista.</p>
              <Button look="primary" onClick={close}>Ver los demás regalos</Button>
            </Message>
          )}
        </div>
      </div>
      <button type="button" aria-label="Cerrar" onClick={close} className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-ground/85 text-champagne transition-colors hover:bg-gold hover:text-ground">
        <X size={20} aria-hidden="true" />
      </button>
    </dialog>
  )
}
