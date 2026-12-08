import { Link, useSearchParams } from 'react-router'
import { SAMPLE_MY_ACCEPTED, SAMPLE_MY_POSTED } from '../../data/DelaCruz/myQuests.js'
import PostedQuestCard from '../../components/DelaCruz/myquests/PostedQuestCard.jsx'
import AcceptedQuestCard from '../../components/DelaCruz/myquests/AcceptedQuestCard.jsx'
import { ACCEPTED_FILTERS, POSTED_FILTERS } from '../../components/DelaCruz/myquests/myQuestStatus.js'

const TAB = 'rounded-full border-2 border-[#1e3b2f] px-6 py-1.5 text-lg'
const PILL = 'rounded-full border border-[#1e3b2f] px-3 py-0.5 text-sm'

export default function MyQuests() {

  const [searchParams] = useSearchParams()
  const tab = searchParams.get('tab') === 'accepted' ? 'accepted' : 'posted'
  const filters = tab === 'posted' ? POSTED_FILTERS : ACCEPTED_FILTERS

  return (
    <div className="flex flex-col gap-3">
      <div>
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">My Quests</h1>
        <p className="text-lg">Quests you posted and quests you accepted</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link to="/my-quests" className={TAB + (tab === 'posted' ? ' bg-[#1e3b2f] text-[#f5f0e6]' : '')}>
          Posted by me
        </Link>
        <Link to="/my-quests?tab=accepted" className={TAB + (tab === 'accepted' ? ' bg-[#1e3b2f] text-[#f5f0e6]' : '')}>
          Accepted by me
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f.key} type="button" className={PILL + (f.key === 'all' ? ' bg-[#1e3b2f] text-[#f5f0e6]' : '')}>
            {f.label}
          </button>
        ))}
      </div>

      <section className="rounded-[17px] bg-[#7f8c6a] p-4">
        <ul className="flex flex-col gap-3">
          {tab === 'posted'
            ? SAMPLE_MY_POSTED.map((item) => <PostedQuestCard key={item.quest.id} item={item} />)
            : SAMPLE_MY_ACCEPTED.map((item) => <AcceptedQuestCard key={item.acceptance.id} item={item} />)}
        </ul>
      </section>
    </div>
  )
}
