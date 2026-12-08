import { Link } from 'react-router'
import { Expand, Info, MapPin } from 'lucide-react'
import { SAMPLE_POSTED, SAMPLE_QUESTS, SAMPLE_RANK } from '../../data/DelaCruz/quests.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import RankProgress from '../../components/Sanchez/profile/RankProgress.jsx'
import QuestRow from '../../components/DelaCruz/dashboard/QuestRow.jsx'
import AwaitingList from '../../components/DelaCruz/dashboard/AwaitingList.jsx'

const PLACE = 'rounded-full border-2 border-[#1e3b2f] px-4 py-0.5 text-base'

const DARK_BUTTON =
  'flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#1e3b2f] px-4 py-3 text-lg text-[#f5f0e6] hover:bg-[#2c5143]'

const near = SAMPLE_QUESTS.slice(0, 3)

const places = [...new Set(SAMPLE_QUESTS.map((quest) => quest.location))]
const waiting = SAMPLE_POSTED.filter((quest) => quest.status === 'PENDING')

export default function Dashboard() {
  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="flex min-w-0 flex-col">
        <SearchBar />
        <p className="mt-6 font-display text-[40px] leading-tight text-[#1e3b2f]">HELLO! Welcome Back,</p>
        <h1 className="font-display text-[96px] leading-none text-[#7f8c6a]">Juan</h1>
        <p className="mb-5 text-lg">What do you want to do right now?</p>

        <section className="rounded-[17px] bg-[#7f8c6a] p-6">
          <h2 className="font-display text-[32px] text-[#1e3b2f]">Here are THREE Quests for you:</h2>
          <div className="mt-2 mb-5 flex flex-wrap items-center gap-2">
            <Link to="/quests" className="flex items-center gap-1 rounded-full bg-[#1e3b2f] px-4 py-0.5 text-base text-[#f5f0e6]">
              Show All <Expand size={15} />
            </Link>
            <MapPin size={18} className="ml-2 text-[#1e3b2f]" aria-hidden="true" />
            {['', ...places].map((place) => (
              <button
                key={place || 'anywhere'}
                type="button"
                className={PLACE + (place === '' ? ' bg-[#1e3b2f] text-[#f5f0e6]' : ' text-[#1e3b2f]')}
              >
                {place || 'Anywhere'}
              </button>
            ))}
          </div>
          <ul className="flex flex-col gap-4">
            {near.map((quest) => (
              <QuestRow key={quest.id} quest={quest} />
            ))}
          </ul>
        </section>
      </div>

      <aside className="flex flex-col gap-6">
        <RankProgress rank={SAMPLE_RANK}>
          <Link to="/profile" className={DARK_BUTTON + ' mt-5'}>
            <Info size={18} /> More details on tiers
          </Link>
        </RankProgress>
        <AwaitingList quests={waiting} />
        <Link to="/my-quests" className={DARK_BUTTON}>
          View all quests details
        </Link>
      </aside>
    </div>
  )
}