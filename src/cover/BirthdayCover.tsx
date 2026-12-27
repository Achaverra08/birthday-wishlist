import { useEffect, useRef, useState } from 'react'
import { buttonClass } from '../design-system/Button'
import type { WishlistSettings } from '../wishlist/model'
import { BirthdayCake } from './BirthdayCake'
import { burstFrom, openWithConfetti } from './throwConfetti'

export const BirthdayCover = ({ settings }: { settings: WishlistSettings }) => {
  const [lit, setLit] = useState(true)
  const cake = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const leaving = new AbortController()
    void openWithConfetti(leaving.signal)
    return () => leaving.abort()
  }, [])

  const touchCandles = () => {
    if (lit && cake.current) void burstFrom(cake.current)
    setLit(!lit)
  }

  return (
    <header className="grid items-center gap-x-10 gap-y-8 overflow-x-clip pt-16 pb-16 lg:min-h-[min(100svh,860px)] lg:grid-cols-[minmax(0,11fr)_minmax(0,9fr)] lg:pt-10">
      <div className="flex flex-col gap-7">
        <h1 className="enter foil-title text-[clamp(2.7rem,14.5vw,6.5rem)] leading-[1] tracking-[-0.02em] lg:text-[clamp(4.5rem,7.4vw,6.6rem)]">{settings.title}</h1>
        <div className="enter enter-later flex flex-col gap-3">
          {settings.message && <p className="cover-phrase max-w-[32ch] font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug whitespace-pre-line text-champagne">{settings.message}</p>}
          {settings.intro && <p className="text-muted">{settings.intro}</p>}
        </div>
        <div className="enter enter-last flex flex-wrap gap-3">
          <a href="#regalos" className={buttonClass('primary')}>Ver los regalos</a>
          <a href="#dinero" className={buttonClass('outline')}>Regalar dinero</a>
        </div>
      </div>
      <button ref={cake} type="button" onClick={touchCandles} className="enter enter-later group mx-auto flex w-full max-w-[560px] flex-col items-center gap-3 rounded-md">
        <BirthdayCake lit={lit} />
        <span className="text-champagne underline decoration-gold/60 underline-offset-4 group-hover:text-gold">{lit ? 'Sopla las velas' : 'Deseo pedido. Vuelve a encenderlas'}</span>
      </button>
    </header>
  )
}
