import { useRef } from 'react'
import { Button, type ButtonLook } from './Button'

interface Props { look?: ButtonLook; label: string; question: string; detail: string; className?: string; onConfirm: () => void }

/** Pide confirmación antes de una acción que afecta a otros o no se puede deshacer. */
export const ConfirmButton = ({ look = 'quiet', label, question, detail, className, onConfirm }: Props) => {
  const dialog = useRef<HTMLDialogElement>(null)
  const confirm = () => { dialog.current?.close(); onConfirm() }
  return (
    <>
      <Button look={look} className={className} onClick={() => dialog.current?.showModal()}>{label}</Button>
      <dialog ref={dialog} aria-label={question} className="m-auto w-[min(26rem,calc(100%-3rem))] rounded-md border border-line bg-surface p-6 text-bright">
        <h2 className="text-2xl leading-tight break-words">{question}</h2>
        <p className="mt-3">{detail}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button look="primary" onClick={confirm}>{label}</Button>
          <Button onClick={() => dialog.current?.close()}>Cancelar</Button>
        </div>
      </dialog>
    </>
  )
}
