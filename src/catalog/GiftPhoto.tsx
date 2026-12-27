import { Gift } from 'lucide-react'
import { useState } from 'react'
import type { GiftPhotoData } from '../wishlist/model'

const Cord = ({ animated }: { animated: boolean }) => (
  <div aria-hidden="true" data-testid="cord" className="pointer-events-none absolute inset-0">
    <div className={`absolute inset-y-0 left-[70%] -ml-[1.5px] w-[3px] origin-top bg-gold ${animated ? 'animate-cord-down' : ''}`} />
    <div className={`absolute inset-x-0 top-[64%] -mt-[1.5px] h-[3px] origin-left bg-gold ${animated ? 'animate-cord-across' : ''}`} />
    <svg viewBox="0 0 120 90" className={`absolute top-[64%] left-[70%] -mt-[42px] -ml-[60px] h-[90px] w-[120px] origin-[60px_42px] text-gold ${animated ? 'animate-cord-tie' : ''}`}>
      <path d="M60 42C48 16 20 12 16 26s22 22 44 16zM60 42c12-26 40-30 44-16S82 48 60 42zM60 42 42 76M60 42l18 34" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="60" cy="42" r="4.5" fill="currentColor" />
    </svg>
  </div>
)

interface GiftPhotoProps { photo?: GiftPhotoData; shape: string; tied?: boolean; animated?: boolean }

/** La foto completa sobre un fondo claro igual para todas: el blanco o gris de cada tienda se aclara y se funde con él. */
export const GiftPhoto = ({ photo, shape, tied = false, animated = false }: GiftPhotoProps) => {
  const [brokenUrl, setBrokenUrl] = useState('')
  const hasPhoto = photo && photo.url !== brokenUrl
  return (
    <div className={`relative isolate overflow-hidden ${hasPhoto ? 'bg-plinth' : 'bg-[#211f1b]'} ${shape}`}>
      {hasPhoto
        ? <img src={photo.url} alt={photo.alt} loading="lazy" referrerPolicy="no-referrer" onError={() => setBrokenUrl(photo.url)}
            className={`gift-image absolute inset-0 size-full object-contain brightness-110 mix-blend-multiply ${tied && !animated ? 'opacity-45' : ''}`} />
        : <span role="img" aria-label="Sin foto todavía" className="grid size-full place-items-center text-gold"><Gift aria-hidden="true" strokeWidth={1} className="size-1/4 min-h-6 min-w-6 max-w-20" /></span>}
      {tied && <Cord animated={animated} />}
    </div>
  )
}
