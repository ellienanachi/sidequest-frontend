import { MapPin } from 'lucide-react'

const PILL = 'rounded-full border-2 border-[#1e3b2f] px-4 py-0.5 text-base'
const ON = PILL + ' bg-[#1e3b2f] text-[#f5f0e6]'
const OFF = PILL + ' text-[#1e3b2f] hover:bg-[#ddd6c3]'

export default function CategoryPills({ categories, selectedId, onSelect, nearMe, onToggleNearMe }) {
  const firstThree = categories.slice(0, 3)
  const rest = categories.slice(3)
  const restSelected = rest.some((c) => c.id === selectedId)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={onToggleNearMe} className={(nearMe ? ON : OFF) + ' flex items-center gap-1'}>
        Relocate <MapPin size={15} />
      </button>
      <button type="button" onClick={() => onSelect(null)} className={selectedId === null ? ON : OFF}>
        All
      </button>
      {firstThree.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onSelect(category.id)}
          className={category.id === selectedId ? ON : OFF}
        >
          {category.name}
        </button>
      ))}
      {rest.length > 0 && (
        <select
          aria-label="More categories"
          value={restSelected ? selectedId : ''}
          onChange={(e) => onSelect(e.target.value ? Number(e.target.value) : null)}
          className={(restSelected ? ON : OFF) + ' bg-transparent'}
        >
          <option value="">More categories</option>
          {rest.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      )}
    </div>
  )
}
