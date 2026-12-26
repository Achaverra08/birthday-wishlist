import { PRIORITIES, type Category, type Priority } from '../wishlist/model'

export interface CatalogFilter { categoryId: string; priority: Priority | '' }
export const NO_FILTER: CatalogFilter = { categoryId: '', priority: '' }

interface Props { filter: CatalogFilter; categories: Category[]; summary: string; onChange: (filter: CatalogFilter) => void }

const select = 'h-11 w-full rounded border border-edge bg-ivory px-3 text-base text-ink'
const label = 'flex min-w-0 flex-1 flex-col gap-1 text-[15px] text-muted sm:max-w-44'

export const CatalogFilters = ({ filter, categories, summary, onChange }: Props) => (
  <div className="flex flex-wrap items-end gap-x-4 gap-y-3 border-t border-ink py-4">
    <p aria-live="polite" className="w-full sm:w-auto sm:flex-[4]">{summary}</p>
    <label className={label}>Categoría
      <select className={select} value={filter.categoryId} onChange={(e) => onChange({ ...filter, categoryId: e.target.value })}>
        <option value="">Todas</option>
        {categories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
      </select>
    </label>
    <label className={label}>Prioridad
      <select className={select} value={filter.priority} onChange={(e) => onChange({ ...filter, priority: e.target.value as Priority | '' })}>
        <option value="">Todas</option>
        {PRIORITIES.map(({ value, label: name }) => <option key={value} value={value}>{name}</option>)}
      </select>
    </label>
  </div>
)
