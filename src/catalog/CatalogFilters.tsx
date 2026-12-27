import { PRIORITIES, type Category, type Priority } from '../wishlist/model'

export interface CatalogFilter { categoryId: string; priority: Priority | '' }
export const NO_FILTER: CatalogFilter = { categoryId: '', priority: '' }

interface Props { filter: CatalogFilter; categories: Category[]; summary: string; onChange: (filter: CatalogFilter) => void }

const tab = 'min-h-12 shrink-0 border-b-2 border-transparent text-muted transition-colors hover:text-bright aria-pressed:border-gold aria-pressed:text-bright'

export const CatalogFilters = ({ filter, categories, summary, onChange }: Props) => (
  <div className="enter enter-last flex flex-col gap-5">
    <div role="group" aria-label="Categoría" className="-mx-6 flex gap-7 overflow-x-auto px-6 md:mx-0 md:px-0 shadow-[inset_0_-1px_0_var(--color-line)] [scrollbar-width:none]">
      {[{ id: '', name: 'Todo' }, ...categories].map(({ id, name }) => (
        <button key={id} type="button" className={tab} aria-pressed={filter.categoryId === id} onClick={() => onChange({ ...filter, categoryId: id })}>{name}</button>
      ))}
    </div>
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
      <p aria-live="polite" className="text-muted tabular-nums">{summary}</p>
      <label className="flex items-center gap-3 text-muted">Prioridad
        <select className="h-11 rounded border border-edge bg-surface px-3 text-base text-bright" value={filter.priority} onChange={(e) => onChange({ ...filter, priority: e.target.value as Priority | '' })}>
          <option value="">Todas</option>
          {PRIORITIES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
    </div>
  </div>
)
