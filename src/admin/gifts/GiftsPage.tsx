import { useState } from 'react'
import { Link } from 'react-router'
import { buttonClass } from '../../design-system/Button'
import type { GiftStatus } from '../../wishlist/model'
import { useAdminWishlist } from '../../wishlist/WishlistContext'
import { GiftRow } from './GiftRow'

const filters: { value: GiftStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'available', label: 'Disponibles' },
  { value: 'reserved', label: 'Apartados' },
  { value: 'received', label: 'Recibidos' },
]

export const GiftsPage = () => {
  const { gifts, visits } = useAdminWishlist()
  const [filter, setFilter] = useState<GiftStatus | 'all'>('all')
  const matching = (value: GiftStatus | 'all') => gifts.filter(({ status }) => value === 'all' || status === value)
  const shown = matching(filter)
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[2.75rem] leading-tight">Regalos</h1>
        <Link to="/admin/regalos/nuevo" className={buttonClass('primary')}>Agregar regalo</Link>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-lg"><strong className="font-semibold text-gold">{visits.total} {visits.total === 1 ? 'visita' : 'visitas'}</strong>, {visits.today} hoy</p>
        <p className="text-muted">Cada celular o computador cuenta una vez al día. Donde tengas la sesión abierta no cuenta.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {filters.map(({ value, label }) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}
            className="min-h-11 rounded border border-line px-4 aria-pressed:border-gold aria-pressed:bg-gold aria-pressed:text-ground">
            {label}, {matching(value).length}
          </button>
        ))}
      </div>
      {shown.length === 0
        ? <p className="border-t border-bright pt-6 text-lg">{gifts.length === 0 ? 'Agrega tu primer regalo para empezar la lista.' : 'No hay regalos en este estado.'}</p>
        : <ul className="border-t border-bright">{shown.map((gift) => <GiftRow key={gift.id} gift={gift} />)}</ul>}
    </div>
  )
}
