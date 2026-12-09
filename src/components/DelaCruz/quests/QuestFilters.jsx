import { SIZES } from '../../../utils/lookups.js'
import { peso, titleCase } from '../../../utils/format.js'

const FIELD = 'rounded-full border-2 border-[#1e3b2f] bg-[#f5f0e6] px-4 py-1 text-base outline-none'

export default function QuestFilters({ filters, onChange, onClear }) {

  function handleChange(e) {
    onChange({ ...filters, [e.target.name]: e.target.value })
  }

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-[17px] bg-[#ddd6c3] p-3">
      <select name="size" value={filters.size} onChange={handleChange} className={FIELD} aria-label="Size">
        <option value="">Any size</option>
        {SIZES.map((s) => (
          <option key={s.size} value={s.size}>
            {titleCase(s.size)} ({peso(s.minReward)}
            {s.maxReward ? '–' + peso(s.maxReward) : '+'})
          </option>
        ))}
      </select>
      <input type="number" min="0" name="minReward" value={filters.minReward} onChange={handleChange} placeholder="Min ₱" aria-label="Minimum reward" className={FIELD + ' w-28'} />
      <input type="number" min="0" name="maxReward" value={filters.maxReward} onChange={handleChange} placeholder="Max ₱" aria-label="Maximum reward" className={FIELD + ' w-28'} />
      <button type="button" onClick={onClear} className="px-3 text-base underline">
        Clear filters
      </button>
    </div>
  )
}