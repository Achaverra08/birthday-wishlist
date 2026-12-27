import type { FormEvent } from 'react'
import { Button } from '../../design-system/Button'
import { ConfirmButton } from '../../design-system/ConfirmButton'
import { CheckField, TextField } from '../../design-system/Field'
import type { Category } from '../../wishlist/model'
import { useAdminWishlist } from '../../wishlist/WishlistContext'

const readCategory = (form: HTMLFormElement): Omit<Category, 'id'> => {
  const data = new FormData(form)
  return { name: String(data.get('name')), intro: String(data.get('intro')), hasOwnSection: data.has('ownSection') }
}

const Fields = ({ category }: { category?: Category }) => (
  <>
    <div className="grid gap-4 sm:grid-cols-2">
      <TextField label="Nombre" name="name" required maxLength={40} defaultValue={category?.name} />
      <TextField label="Presentación, opcional" name="intro" maxLength={200} defaultValue={category?.intro} />
    </div>
    <CheckField label="Mostrar en una sección aparte" name="ownSection" defaultChecked={category?.hasOwnSection} />
  </>
)

const CategoryRow = ({ category }: { category: Category }) => {
  const { gifts, saveCategory, deleteCategory } = useAdminWishlist()
  const used = gifts.filter(({ categoryId }) => categoryId === category.id).length
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void saveCategory(category.id, readCategory(event.currentTarget))
  }
  return (
    <li className="border-b border-line py-5">
      <form onSubmit={save} className="flex flex-col gap-3">
        <Fields category={category} />
        <div className="flex flex-wrap items-center gap-2">
          <Button look="quiet" type="submit">Guardar cambios</Button>
          <ConfirmButton label="Eliminar" question={`¿Eliminar «${category.name}»?`} detail="Sus regalos quedarán sin categoría." onConfirm={() => void deleteCategory(category.id)} />
          <p className="text-[15px] text-muted">{used} {used === 1 ? 'regalo' : 'regalos'}</p>
        </div>
      </form>
    </li>
  )
}

export const CategoriesPage = () => {
  const { categories, saveCategory } = useAdminWishlist()
  const add = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (await saveCategory(null, readCategory(form))) form.reset()
  }
  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <h1 className="text-[2.75rem] leading-tight">Categorías</h1>
      <form aria-label="Nueva categoría" onSubmit={add} className="flex flex-col gap-3">
        <Fields />
        <Button look="primary" type="submit" className="self-start">Agregar categoría</Button>
      </form>
      {categories.length === 0
        ? <p className="text-lg">Agrega una categoría para que tus invitados puedan filtrar la lista.</p>
        : <ul className="border-t border-bright">{categories.map((category) => <CategoryRow key={category.id} category={category} />)}</ul>}
    </div>
  )
}
