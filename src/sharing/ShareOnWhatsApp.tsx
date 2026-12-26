import { buttonClass } from '../design-system/Button'

export const ShareOnWhatsApp = ({ title }: { title: string }) => {
  const publicUrl = import.meta.env.VITE_SITE_URL || window.location.origin
  const text = encodeURIComponent(`${title}: ${publicUrl}`)
  return (
    <a href={`https://wa.me/?text=${text}`} target="_blank" rel="noopener noreferrer" className={buttonClass('outline')}>
      Compartir por WhatsApp
    </a>
  )
}
