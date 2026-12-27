import type { CSSProperties } from 'react'

const SPARKS = 22

/** Destellos dorados que salen una sola vez desde el nudo del cordón. */
export const Celebration = () => (
  <div aria-hidden="true" className="pointer-events-none absolute top-[64%] left-[70%]">
    {Array.from({ length: SPARKS }, (_, index) => {
      const angle = (index / SPARKS) * Math.PI * 2
      const reach = 90 + (index % 4) * 46
      const flight = { '--x': `${Math.cos(angle) * reach}px`, '--y': `${Math.sin(angle) * reach}px`, '--delay': `${1.05 + (index % 5) * 0.05}s` } as CSSProperties
      return <span key={index} style={flight} className={`spark absolute bg-gold ${index % 3 === 0 ? 'size-1.5 rounded-full' : 'h-3 w-1'}`} />
    })}
  </div>
)
