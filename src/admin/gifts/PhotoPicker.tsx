import { useState, type ChangeEvent } from 'react'
import { Button } from '../../design-system/Button'
import type { GiftPhotoData } from '../../wishlist/model'
import { useAdminWishlist } from '../../wishlist/WishlistContext'

interface Props { photos: GiftPhotoData[]; giftName: string; onChange: (photos: GiftPhotoData[]) => void }

export const PhotoPicker = ({ photos, giftName, onChange }: Props) => {
  const { uploadPhoto } = useAdminWishlist()
  const [link, setLink] = useState('')
  const [busy, setBusy] = useState(false)
  const toPhoto = (url: string) => ({ url, alt: giftName || 'Foto del regalo' })

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target
    setBusy(true)
    const urls = await Promise.all([...(input.files ?? [])].map(uploadPhoto))
    setBusy(false)
    input.value = ''
    onChange([...photos, ...urls.filter((url) => url !== null).map(toPhoto)])
  }
  const isLinkValid = link.startsWith('https://') && URL.canParse(link)
  const addLink = () => { onChange([...photos, toPhoto(link.trim())]); setLink('') }

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1.5 font-medium">Fotos</legend>
      {photos.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((photo, index) => (
            <li key={photo.url} className="flex flex-col gap-2">
              <img src={photo.url} alt={photo.alt} referrerPolicy="no-referrer" className="aspect-square w-full bg-white object-contain" />
              {index === 0
                ? <p className="flex min-h-11 items-center text-[15px] text-muted">Foto principal</p>
                : <Button look="quiet" onClick={() => onChange([photo, ...photos.filter((other) => other !== photo)])}>Usar primero</Button>}
              <Button look="quiet" onClick={() => onChange(photos.filter((other) => other !== photo))}>Quitar</Button>
            </li>
          ))}
        </ul>
      )}
      <input type="file" multiple accept="image/jpeg,image/png,image/webp" aria-label="Subir fotos" onChange={(event) => void upload(event)} disabled={busy}
        className="text-[15px] text-muted file:mr-4 file:min-h-11 file:rounded file:border file:border-solid file:border-bright file:bg-transparent file:px-4 file:font-medium file:text-bright" />
      <p role="status" className="text-[15px] text-muted">{busy ? 'Subiendo…' : 'JPG, PNG o WebP.'}</p>
      <div className="flex gap-2">
        <input type="url" aria-label="Enlace de una foto" placeholder="O pega el enlace de una foto" value={link} onChange={(e) => setLink(e.target.value)}
          className="h-12 min-w-0 flex-1 rounded border border-edge bg-surface px-3.5" />
        <Button disabled={!isLinkValid} onClick={addLink}>Agregar</Button>
      </div>
    </fieldset>
  )
}
