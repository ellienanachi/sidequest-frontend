// My Quests: quests you posted (/my-quests) and quests you asked to do (/my-quests?tab=accepted),
// with status pills to narrow the list.
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { CURRENT_USER_ID, getMe, saveUser } from '../../currentUser.js'
import { energyForSize } from '../../utils/lookups.js'
import useMyQuests from '../../hooks/DelaCruz/useMyQuests.js'
import PostedQuestCard from '../../components/DelaCruz/myquests/PostedQuestCard.jsx'
import AcceptedQuestCard from '../../components/DelaCruz/myquests/AcceptedQuestCard.jsx'
import {
  ACCEPTED_FILTERS,
  POSTED_FILTERS,
  acceptedStatus,
  postedStatus,
} from '../../components/DelaCruz/myquests/myQuestStatus.js'

const TAB = 'rounded-full border-2 border-[#1e3b2f] px-6 py-1.5 text-lg'
const PILL = 'rounded-full border border-[#1e3b2f] px-3 py-0.5 text-sm'

export default function MyQuests() {
  const me = getMe()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const tab = searchParams.get('tab') === 'accepted' ? 'accepted' : 'posted'
  const [filter, setFilter] = useState('all')
  const myQuests = useMyQuests(CURRENT_USER_ID)

  function openTab(next) {
    setSearchParams(next === 'accepted' ? { tab: 'accepted' } : {}, { replace: true })
    setFilter('all')
  }

  // Reposting costs energy again: update the saved account, then open the new copy.
  async function handleRepost(questId) {
    const copy = await myQuests.repost(questId)
    saveUser({ ...me, energy: me.energy - energyForSize(copy.size) })
    navigate('/quests/' + copy.id)
  }

  const filters = tab === 'posted' ? POSTED_FILTERS : ACCEPTED_FILTERS
  const items =
    tab === 'posted'
      ? myQuests.posted.filter((item) => filter === 'all' || postedStatus(item).key === filter)
      : myQuests.accepted.filter((item) => filter === 'all' || acceptedStatus(item.acceptance).key === filter)

  return (
    <div className="flex flex-col gap-3">
      <div>
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">My Quests</h1>
        <p className="text-lg">Quests you posted and quests you accepted</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => openTab('posted')} className={TAB + (tab === 'posted' ? ' bg-[#1e3b2f] text-[#f5f0e6]' : '')}>
          Posted by me
        </button>
        <button type="button" onClick={() => openTab('accepted')} className={TAB + (tab === 'accepted' ? ' bg-[#1e3b2f] text-[#f5f0e6]' : '')}>
          Accepted by me
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={PILL + (filter === f.key ? ' bg-[#1e3b2f] text-[#f5f0e6]' : '')}
          >
            {f.label}
          </button>
        ))}
      </div>

      <section className="rounded-[17px] bg-[#7f8c6a] p-4">
        {myQuests.loading && <p className="text-lg text-[#f5f0e6]">Loading your quests...</p>}
        {myQuests.error && <p className="text-lg text-[#8a2f2f]">{myQuests.error}</p>}
        {!myQuests.loading && !myQuests.error && items.length === 0 && (
          <p className="rounded-[17px] bg-[#f5f0e6] p-8 text-center text-lg">
            {tab === 'posted'
              ? 'Nothing here. Post a quest from New Quest.'
              : 'Nothing here. Ask to do a quest from the Quest Board.'}
          </p>
        )}
        <ul className="flex flex-col gap-3">
          {tab === 'posted'
            ? items.map((item) => (
                <PostedQuestCard key={item.quest.id} item={item} actions={myQuests} onRepost={handleRepost} />
              ))
            : items.map((item) => <AcceptedQuestCard key={item.acceptance.id} item={item} actions={myQuests} />)}
        </ul>
      </section>
    </div>
  )
}