import { Link } from 'react-router'
import { GiftPhoto } from '../../catalog/GiftPhoto'
import { Button, buttonClass } from '../../design-system/Button'
import { ConfirmButton } from '../../design-system/ConfirmButton'
import { formatApproxPrice, formatPesos, PRIORITIES, type AdminGift } from '../../wishlist/model'
import { useAdminWishlist } from '../../wishlist/WishlistContext'

const statuses = {
  available: { label: 'Disponible', look: '' },
  reserved: { label: 'Apartado', look: 'text-champagne' },
  received: { label: 'Recibido', look: 'text-[#b4c4a4]' },
}

export const GiftRow = ({ gift }: { gift: AdminGift }) => {
  const { releaseReservation, markReceived, undoReceived } = useAdminWishlist()
  const status = statuses[gift.status]
  return (
    <li className="grid gap-x-4 gap-y-3 border-b border-line py-4 lg:grid-cols-[minmax(0,2.4fr)_5rem_7rem_minmax(0,2fr)_auto] lg:items-center">
      <div className="flex min-w-0 items-center gap-3.5">
        <div className="shrink-0"><GiftPhoto photo={gift.photos[0]} shape="size-14" /></div>
        <div className="min-w-0">
          <p className="font-semibold break-words">{gift.name}</p>
          <p className="text-[15px] text-muted">{gift.savings ? `Meta: ${formatPesos(gift.savings.saved)} de ${formatPesos(gift.savings.goal)}` : formatApproxPrice(gift.approxPrice)}{!gift.isPublished && '. Oculto'}</p>
        </div>
      </div>
      <div className="flex gap-x-5 lg:contents">
        <p className={`font-medium lg:order-1 ${status.look}`}>{status.label}</p>
        <p><span className="text-muted lg:hidden">Prioridad </span>{PRIORITIES.find(({ value }) => value === gift.priority)?.label}</p>
      </div>
      <div className={`min-w-0 break-words lg:order-2 ${gift.reservation ? '' : 'hidden lg:block'}`}>
        {gift.reservation
          ? <><p>{gift.reservation.name}</p><p className="text-[15px] text-muted">{gift.reservation.contact}</p></>
          : <p className="text-muted">{gift.savings ? 'Recibe aportes' : 'Nadie lo ha apartado'}</p>}
      </div>
      <div className="flex flex-wrap gap-2 lg:order-3 lg:w-[21.5rem] lg:justify-end">
        {gift.status === 'reserved' && <ConfirmButton label="Liberar" question={`¿Liberar «${gift.name}»?`} detail="Volverá a estar disponible para todos." onConfirm={() => void releaseReservation(gift.id)} />}
        {gift.status === 'received'
          ? <Button look="quiet" onClick={() => void undoReceived(gift.id)}>Deshacer recibido</Button>
          : <Button look="quiet" onClick={() => void markReceived(gift.id)}>Marcar recibido</Button>}
        <Link to={`/admin/regalos/${gift.id}`} className={buttonClass('quiet')}>Editar</Link>
      </div>
    </li>
  )
}
