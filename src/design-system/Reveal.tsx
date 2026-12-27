import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Muestra su contenido la primera vez que entra en pantalla. */
export const Reveal = ({ children, className = '' }: { children: ReactNode; className?: string }) => {
  const box = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (!box.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      setSeen(true)
      observer.disconnect()
    }, { rootMargin: '0px 0px -8% 0px' })
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  return <div ref={box} data-seen={seen} className={`reveal ${className}`}>{children}</div>
}
