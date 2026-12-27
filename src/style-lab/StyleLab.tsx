import '@fontsource/anton/latin-400.css'
import '@fontsource/dela-gothic-one/latin-400.css'
import '@fontsource/limelight/latin-400.css'
import { useMemo, useState } from 'react'
import { PublicPage } from '../catalog/PublicPage'
import { PublicWishlistContext, usePublicWishlist } from '../wishlist/WishlistContext'
import { phrases, styles, type StyleId } from './options'
import './styles.css'

const picker = 'h-11 w-full rounded border border-white/40 bg-[#1c1a17] px-3 text-base text-white'

const Decoration = ({ style }: { style: StyleId }) => {
  if (style === 'medianoche') return <div aria-hidden="true" className="sparks">{Array.from({ length: 18 }, (_, i) => <i key={i} />)}</div>
  if (style === 'cancha') {
    return <div aria-hidden="true" className="ticker"><span>{'Aparta el tuyo antes de que vuele. '.repeat(8)}</span></div>
  }
  return null
}

/** Probador temporal de estilos y frases. Usa los regalos reales, pero no guarda reservas. */
const StyleLab = () => {
  const wishlist = usePublicWishlist()
  const [style, setStyle] = useState<StyleId>('medianoche')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [taken, setTaken] = useState<string[]>([])

  const trial = useMemo(() => ({
    ...wishlist,
    settings: { ...wishlist.settings, ...phrases[phraseIndex] },
    gifts: wishlist.gifts.map((gift) => (taken.includes(gift.id) ? { ...gift, isAvailable: false } : gift)),
    reserveGift: async (giftId: string) => { setTaken((all) => [...all, giftId]); return 'reserved' as const },
  }), [wishlist, phraseIndex, taken])

  return (
    <PublicWishlistContext value={trial}>
      <div data-style={style} key={`${style}-${phraseIndex}`} className="min-h-dvh bg-ivory pb-36 text-ink">
        <Decoration style={style} />
        <PublicPage />
      </div>
      <div className="fixed inset-x-0 bottom-0 z-20 bg-[#1c1a17] px-4 pt-3 pb-4 text-white">
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3">
          <label className="flex min-w-0 flex-col gap-1 text-sm">Estilo
            <select className={picker} value={style} onChange={(e) => { setStyle(e.target.value as StyleId); window.scrollTo(0, 0) }}>
              {styles.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          <label className="flex min-w-0 flex-col gap-1 text-sm">Frase
            <select className={picker} value={phraseIndex} onChange={(e) => { setPhraseIndex(Number(e.target.value)); window.scrollTo(0, 0) }}>
              {phrases.map(({ title }, i) => <option key={title} value={i}>{title}</option>)}
            </select>
          </label>
          <p className="col-span-2 text-sm text-white/80">Es una prueba: aparta lo que quieras, nada se guarda.</p>
        </div>
      </div>
    </PublicWishlistContext>
  )
}

export default StyleLab
