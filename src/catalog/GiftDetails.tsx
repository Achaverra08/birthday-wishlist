import { formatPesos, type PublicGift, type PurchaseOption } from '../wishlist/model'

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

const storeLink = 'text-champagne underline decoration-gold/60 underline-offset-4 transition-colors hover:text-gold'

export const PurchaseOptions = ({ options }: { options: PurchaseOption[] }) => {
  if (options.length === 0) return null
  return (
    <div className="flex flex-col">
      <h4 className="pb-1 text-muted">Dónde comprarlo</h4>
      <ul>
        {options.map(({ label, url, price }) => (
          <li key={url + label} className="flex items-baseline justify-between gap-5 border-b border-line">
            <a href={url} target="_blank" rel="noopener noreferrer" className={`min-w-0 py-2.5 break-words ${storeLink}`}>{label}</a>
            {price !== null && <span className="shrink-0 text-muted tabular-nums">{formatPesos(price)}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}
