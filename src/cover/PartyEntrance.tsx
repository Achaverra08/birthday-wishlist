import { useEffect, useRef, useState } from 'react'
import { Button } from '../design-system/Button'

const LEAVING = 700

/** La puerta de la fiesta: ese toque es el permiso que pide el navegador para que suene la música. */
export const PartyEntrance = ({ onEnter }: { onEnter: () => void }) => {
  const [isLeaving, setIsLeaving] = useState(false)
  const [isGone, setIsGone] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    dialog.current?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [])

  const enter = () => {
    if (isLeaving) return
    setIsLeaving(true)
    document.documentElement.style.overflow = ''
    onEnter()
    setTimeout(() => setIsGone(true), LEAVING)
  }

  if (isGone) return null
  return (
    <dialog ref={dialog} aria-labelledby="entrance-title" data-leaving={isLeaving || undefined} onCancel={(event) => { event.preventDefault(); enter() }}
      className="party-entrance m-0 h-dvh max-h-none w-full max-w-none bg-ground text-bright">
      <div className="showcase-light flex min-h-full flex-col items-center justify-center gap-9 px-6 text-center">
        <p id="entrance-title" className="foil-title font-display text-[clamp(2.6rem,11vw,5.5rem)] leading-[1.08]">Andrés cumple años</p>
        <Button look="primary" autoFocus onClick={enter} className="entrance-button min-h-14 px-9 text-lg">Entrar a celebrar</Button>
        <p className="text-muted">Súbele al volumen, que hay música</p>
      </div>
    </dialog>
  )
}
