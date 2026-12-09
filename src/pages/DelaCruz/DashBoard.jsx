//   GET /api/quests?posterId={you}   your own quests, for Awaiting Approval (loaded right here)
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Expand, Info, MapPin } from 'lucide-react'
import { CURRENT_USER_ID, getMe } from '../../currentUser.js'
import { getJson } from '../../utils/api.js'
import { firstName } from '../../utils/format.js'
import useOpenQuests from '../../hooks/DelaCruz/useOpenQuests.js'
import useProfile from '../../hooks/Sanchez/useProfile.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import RankProgress from '../../components/Sanchez/profile/RankProgress.jsx'
import QuestRow from '../../components/DelaCruz/dashboard/QuestRow.jsx'
import AwaitingList from '../../components/DelaCruz/dashboard/AwaitingList.jsx'

const COUNT_WORDS = ['NO', 'ONE', 'TWO', 'THREE']
const PLACE = 'rounded-full border-2 border-[#1e3b2f] px-4 py-0.5 text-base'

const DARK_BUTTON =
  'flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#1e3b2f] px-4 py-3 text-lg text-[#f5f0e6] hover:bg-[#2c5143]'

export default function Dashboard() {
  const me = getMe()
  const { quests, loading, error } = useOpenQuests()
  const { profile } = useProfile(CURRENT_USER_ID)
  const [posted, setPosted] = useState([]) // the quests you posted, any status

  useEffect(() => {
    let ignore = false

    async function loadPosted() {
      try {
        const data = await getJson('/quests?posterId=' + CURRENT_USER_ID)
        if (!ignore) setPosted(data)
      } catch {
        // Awaiting Approval just stays empty; the quests above show their own error.
      }
    }

    loadPosted()
    return () => {
      ignore = true
    }
  }, [])

  const [location, setLocation] = useState(me.preferredLocation || '') // '' = anywhere

  // Other people's open quests at the chosen place ('' means anywhere), at most three.
  const others = quests.filter((quest) => quest.posterId !== me.id)
  const near = others.filter((quest) => !location || quest.location === location).slice(0, 3)
  // One button per place: yours first, then every place with an open quest.
  const places = [...new Set([me.preferredLocation, ...others.map((quest) => quest.location)].filter(Boolean))]
  const waiting = posted.filter((quest) => quest.status === 'PENDING')

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="flex min-w-0 flex-col">
        <SearchBar />
        <p className="mt-6 font-display text-[40px] leading-tight text-[#1e3b2f]">HELLO! Welcome Back,</p>
        <h1 className="font-display text-[96px] leading-none text-[#7f8c6a]">{firstName(me.fullName)}</h1>
        <p className="mb-5 text-lg">What do you want to do right now?</p>

        <section className="rounded-[17px] bg-[#7f8c6a] p-6">
          <h2 className="font-display text-[32px] text-[#1e3b2f]">
            Here are {COUNT_WORDS[near.length]} {near.length === 1 ? 'Quest' : 'Quests'} {location ? 'near ' + location : 'for you'}:
          </h2>
          <div className="mt-2 mb-5 flex flex-wrap items-center gap-2">
            <Link to="/quests" className="flex items-center gap-1 rounded-full bg-[#1e3b2f] px-4 py-0.5 text-base text-[#f5f0e6]">
              Show All <Expand size={15} />
            </Link>
            <MapPin size={18} className="ml-2 text-[#1e3b2f]" aria-hidden="true" />
            {['', ...places].map((place) => (
              <button
                key={place || 'anywhere'}
                type="button"
                aria-pressed={location === place}
                onClick={() => setLocation(place)}
                className={PLACE + (location === place ? ' bg-[#1e3b2f] text-[#f5f0e6]' : ' text-[#1e3b2f] hover:bg-[#f5f0e6]/40')}
              >
                {place || 'Anywhere'}
              </button>
            ))}
          </div>

          {loading && <p className="text-lg text-[#f5f0e6]">Loading quests...</p>}
          {error && <p className="text-lg text-[#8a2f2f]">{error}</p>}
          {!loading && !error && near.length === 0 && (
            <p className="rounded-[17px] bg-[#f5f0e6] p-6 text-lg">
              No open quests {location ? 'at ' + location : ''} right now. Try another place, or Show All.
            </p>
          )}
          <ul className="flex flex-col gap-4">
            {near.map((quest) => (
              <QuestRow key={quest.id} quest={quest} />
            ))}
          </ul>
        </section>
      </div>

      <aside className="flex flex-col gap-6">
        {profile && (
          <RankProgress rank={profile.rank}>
            <Link to="/profile" className={DARK_BUTTON + ' mt-5'}>
              <Info size={18} /> More details on tiers
            </Link>
          </RankProgress>
        )}
        <AwaitingList quests={waiting} />
        <Link to="/my-quests" className={DARK_BUTTON}>
          View all quests details
        </Link>
      </aside>
    </div>
  )
}
