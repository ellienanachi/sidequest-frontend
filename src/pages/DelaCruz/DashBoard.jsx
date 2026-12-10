import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Expand, MapPin } from 'lucide-react'
import { CURRENT_USER_ID, getMe } from '../../currentUser.js'
import { getJson } from '../../utils/api.js'
import { SettingsContext } from '../../SettingsContext.js'
import { firstName } from '../../utils/format.js'
import { withNames } from '../../utils/lookups.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import RankProgress from '../../components/Sanchez/profile/RankProgress.jsx'
import QuestRow from '../../components/DelaCruz/dashboard/QuestRow.jsx'
import AwaitingList from '../../components/DelaCruz/dashboard/AwaitingList.jsx'

const COUNT_WORDS = ['NO', 'ONE', 'TWO', 'THREE']
const PLACE = 'rounded-full border-2 border-[#1e3b2f] px-4 py-0.5 text-base'

// The place buttons: dark when picked, outlined otherwise.
function placeClass(isPicked) {
  if (isPicked) {
    return PLACE + ' bg-[#1e3b2f] text-[#f5f0e6]'
  }
  return PLACE + ' text-[#1e3b2f] hover:bg-[#f5f0e6]/40'
}

const DARK_BUTTON =
  'flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#1e3b2f] px-4 py-3 text-lg text-[#f5f0e6] hover:bg-[#2c5143]'

export default function Dashboard() {
  const me = getMe()
  const { settings } = useContext(SettingsContext)
  // The place picked in Settings, or else the one saved on the account.
  const myPlace = settings.preferredLocation || me.preferredLocation || ''
  const [quests, setQuests] = useState([]) 
  const [posted, setPosted] = useState([]) // user's own posted quests
  const [profile, setProfile] = useState(null) 
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [location, setLocation] = useState(myPlace) // '' = anywhere

  // runs only at the first render, ignore is js here to avoid memory leak
  useEffect(() => {
    let ignore = false

    async function loadQuests() {
      try {
        const all = await getJson('/quests')
        const named = await withNames(all.filter((quest) => quest.status === 'OPEN'))
        if (!ignore) setQuests(named)
      } catch (err) {
        if (!ignore) setError(err.message)
      } 
      if (!ignore) setLoading(false)
    }

    // These two only fill the side cards, so if they fail the cards just stay empty.
    async function loadMine() {
      try {
        const postedData = await getJson('/quests?posterId=' + CURRENT_USER_ID)
        const profileData = await getJson('/profiles/' + CURRENT_USER_ID + '/public')
        if (!ignore) {
          setPosted(postedData)
          setProfile(profileData)
        }
      } catch (err) {
        console.log(err.message)
      }
    }

    // if it unmounts before data fetching it sets ignore to true
    loadQuests()
    loadMine()
    return () => {
      ignore = true
    }
  }, [])

  //get quests that aren't the user's own
  const others = quests.filter((quest) => quest.posterId !== me.id)
  
  //get quests filtered by location but until 3 only
  const near = others.filter((quest) => !location || quest.location === location).slice(0, 3)


  //make a list of location names without duplicates.
  //the place you picked comes first (right after Anywhere), then your preferred location.
  const places = []
  if (location) {
    places.push(location)
  }
  if (myPlace && !places.includes(myPlace)) {
    places.push(myPlace)
  }
  for (const quest of others) {
    if (!places.includes(quest.location)) {
      places.push(quest.location)
    }
  }

  //get pending quests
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
            <button
              type="button"
              aria-pressed={location === ''}
              onClick={() => setLocation('')}
              className={placeClass(location === '')}
            >
              Anywhere
            </button>

            {/*get the location buttons*/}
            {places.map((place) => (
              <button
                key={place}
                type="button"
                aria-pressed={location === place}
                onClick={() => setLocation(place)}
                className={placeClass(location === place)}
              >
                {place}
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

          {/*get the filtered quests*/}
          <ul className="flex flex-col gap-4">
            {near.map((quest) => (
              <QuestRow key={quest.id} quest={quest} />
            ))}
          </ul>
        </section>
      </div>

      <aside className="flex flex-col gap-6">
        {profile && <RankProgress rank={profile.rank} />}
        <AwaitingList quests={waiting} />
        <Link to="/my-quests" className={DARK_BUTTON}>
          View all quests details
        </Link>
      </aside>
    </div>
  )
}