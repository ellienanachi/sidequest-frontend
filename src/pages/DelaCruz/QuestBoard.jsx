import { useContext, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { getMe } from '../../currentUser.js'
import { getJson } from '../../utils/api.js'
import { SettingsContext } from '../../SettingsContext.js'
import { getCategories, withNames } from '../../utils/lookups.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import CategoryPills from '../../components/DelaCruz/quests/CategoryPills.jsx'
import QuestFilters from '../../components/DelaCruz/quests/QuestFilters.jsx'
import QuestTile from '../../components/DelaCruz/quests/QuestTile.jsx'
import AdBox from '../../components/DelaCruz/quests/AdBox.jsx'

const NO_FILTERS = { size: '', minReward: '', maxReward: '' }

export default function QuestBoard() {
  const me = getMe()
  const { settings } = useContext(SettingsContext)
  const [searchParams] = useSearchParams()
  const [quests, setQuests] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState(searchParams.get('q') || '')
  const [categoryId, setCategoryId] = useState(null) // null = All
  const [nearMe, setNearMe] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState(NO_FILTERS)

  useEffect(() => {
    let ignore = false

    async function loadQuests() {
      try {
        const all = await getJson('/quests')
        const open = all.filter((quest) => quest.status === 'OPEN')
        const named = await withNames(open)
        const categoryData = await getCategories()
        if (!ignore) {
          setQuests(named)
          setCategories(categoryData)
        }
      } catch (err) {
        if (!ignore) setError(err.message)
      }
      if (!ignore) setLoading(false)
    }

    loadQuests()
    return () => {
      ignore = true
    }
  }, [])

  const myPlace = settings.preferredLocation || me.preferredLocation || ''

  function matches(quest) {
    const text = search.trim().toLowerCase()
    if (text && !(quest.title + ' ' + quest.description).toLowerCase().includes(text)) return false
    if (categoryId !== null && quest.categoryId !== categoryId) return false
    if (nearMe && myPlace && quest.location !== myPlace) return false
    if (filters.size && quest.size !== filters.size) return false
    if (filters.minReward && quest.reward < Number(filters.minReward)) return false
    if (filters.maxReward && quest.reward > Number(filters.maxReward)) return false
    return true
  }

  const shown = quests.filter(matches)

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_180px]">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">QUESTS</h1>
          <SearchBar
            value={search}
            onChange={setSearch}
            onSubmit={() => {}}
            onFilterClick={() => setShowFilters(!showFilters)}
            filterActive={showFilters}
          />
        </div>
        <CategoryPills
          categories={categories}
          selectedId={categoryId}
          onSelect={setCategoryId}
          nearMe={nearMe}
          onToggleNearMe={() => setNearMe(!nearMe)}
        />
        {showFilters && <QuestFilters filters={filters} onChange={setFilters} onClear={() => setFilters(NO_FILTERS)} />}
        {nearMe && myPlace && <p className="text-base">Showing quests at {myPlace}.</p>}
        {nearMe && !myPlace && <p className="text-base">Choose a preferred location in Settings first.</p>}

        {loading && <p className="text-lg">Loading quests...</p>}
        {error && <p className="text-lg text-[#8a2f2f]">Couldn’t load quests ({error}).</p>}
        {!loading && !error && shown.length === 0 && (
          <p className="rounded-[17px] border-2 border-dashed border-[#7f8c6a] p-10 text-center text-lg">
            No quests match. Try fewer filters.
          </p>
        )}
        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-3">
          {shown.map((quest) => (
            <QuestTile key={quest.id} quest={quest} />
          ))}
        </ul>
      </div>
      <AdBox />
    </div>
  )
}