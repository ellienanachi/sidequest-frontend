import { SAMPLE_CATEGORIES, SAMPLE_QUESTS } from '../../data/DelaCruz/quests.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import CategoryPills from '../../components/DelaCruz/quests/CategoryPills.jsx'
import QuestTile from '../../components/DelaCruz/quests/QuestTile.jsx'
import AdBox from '../../components/DelaCruz/quests/AdBox.jsx'

export default function QuestBoard() {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_180px]">
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">QUESTS</h1>
          <SearchBar />
        </div>

        <CategoryPills categories={SAMPLE_CATEGORIES} selectedId={null} onSelect={() => {}} nearMe={false} onToggleNearMe={() => {}} />
        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-3">
          {SAMPLE_QUESTS.map((quest) => (
            <QuestTile key={quest.id} quest={quest} />
          ))}
        </ul>
      </div>
      <AdBox />
    </div>
  )
}