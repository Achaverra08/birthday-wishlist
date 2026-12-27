import type { PublicGift } from '../wishlist/model'

export const GiftSpecs = ({ gift, categoryName }: { gift: PublicGift; categoryName?: string }) => {
  const rows = categoryName ? [...gift.specs, { label: 'Categoría', value: categoryName }] : gift.specs
  if (rows.length === 0) return null
  return (
    <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 border-y border-line py-4">
      {rows.map(({ label, value }) => (
        <div key={label} className="contents"><dt className="text-muted">{label}</dt><dd className="break-words">{value}</dd></div>
      ))}
    </dl>
  )
}

export const StoreLink = ({ url }: { url: string | null }) => url && (
  <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-champagne underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold">
    Ver en la tienda
  </a>
)
