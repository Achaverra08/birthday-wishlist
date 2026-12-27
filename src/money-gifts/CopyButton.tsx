import { useState } from 'react'

const labels = { idle: 'Copiar', copied: 'Copiado', failed: 'No se pudo' }

export const CopyButton = ({ value, what }: { value: string; what: string }) => {
  const [state, setState] = useState<keyof typeof labels>('idle')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setState('copied')
    } catch {
      setState('failed')
    }
    setTimeout(() => setState('idle'), 2000)
  }
  return (
    <button type="button" onClick={copy} aria-label={`${labels[state]} ${what}`}
      className="min-h-11 min-w-[104px] rounded border border-gold/60 text-champagne px-4 font-medium transition-colors hover:border-gold hover:bg-gold hover:text-ground">
      {labels[state]}
    </button>
  )
}
