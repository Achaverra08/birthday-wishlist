import { buttonClass } from '../design-system/Button'

export const ShareOnWhatsApp = ({ title }: { title: string }) => {
  const publicUrl = new URL(import.meta.env.BASE_URL, window.location.origin).href
  const text = encodeURIComponent(`${title}: ${publicUrl}`)
  return (
    <a href={`https://wa.me/?text=${text}`} target="_blank" rel="noopener noreferrer" className={buttonClass('outline')}>
      Compartir por WhatsApp
    </a>
  )
}
