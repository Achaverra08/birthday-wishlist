import { useState, type FormEvent } from 'react'
import { Button } from '../../design-system/Button'
import { TextArea, TextField } from '../../design-system/Field'
import { useAdminWishlist } from '../../wishlist/WishlistContext'

export const WishlistSettingsPage = () => {
  const { settings, saveSettings } = useAdminWishlist()
  const [draft, setDraft] = useState(settings)
  const [saved, setSaved] = useState(false)
  const change = (edit: Partial<typeof draft>) => { setDraft((current) => ({ ...current, ...edit })); setSaved(false) }
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setSaved(await saveSettings(draft))
  }
  return (
    <form onSubmit={submit} className="flex max-w-2xl flex-col gap-6">
      <h1 className="text-[2.75rem] leading-tight">Título y mensaje</h1>
      <TextField label="Título de la lista" required maxLength={60} value={draft.title} onChange={(e) => change({ title: e.target.value })} />
      <TextArea label="Mensaje de cumpleaños" maxLength={600} value={draft.message} onChange={(e) => change({ message: e.target.value })} />
      <TextField label="Línea de presentación" hint="Aparece debajo del mensaje. Por ejemplo, la fecha." maxLength={120} value={draft.intro} onChange={(e) => change({ intro: e.target.value })} />
      <div className="flex items-center gap-4">
        <Button look="primary" type="submit">Guardar textos</Button>
        <p role="status">{saved && 'Textos guardados'}</p>
      </div>
    </form>
  )
}
