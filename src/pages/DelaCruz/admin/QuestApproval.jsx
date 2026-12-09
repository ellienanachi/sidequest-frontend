import { useState } from 'react'
import { CURRENT_USER_ID } from '../../../currentUser.js'
import useAdminQuests from '../../../hooks/DelaCruz/useAdminQuests.js'
import FilterPills from '../../../components/Sanchez/admin/FilterPills.jsx'
import AdminQuestCard from '../../../components/DelaCruz/admin/AdminQuestCard.jsx'

const STATUSES = [
  { value: 'PENDING', label: 'Waiting' },
  { value: 'OPEN', label: 'Approved' },
  { value: 'REJECTED', label: 'Rejected' },
]

export default function QuestApproval() {
  const [status, setStatus] = useState('PENDING')
  const { quests, loading, error, approve, reject } = useAdminQuests(status, CURRENT_USER_ID)

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">Quest approval</h1>
        <p className="text-lg">New quests stay off the Quest Board until you approve them. Oldest first.</p>
      </div>
      <FilterPills label="Quest status" options={STATUSES} value={status} onChange={setStatus} />
      <section className="rounded-[17px] bg-[#7f8c6a] p-4">
        {loading && <p className="text-lg text-[#f5f0e6]">Loading quests...</p>}
        {error && <p className="text-lg text-[#8a2f2f]">{error}</p>}
        {!loading && !error && quests.length === 0 && (
          <p className="rounded-[17px] bg-[#f5f0e6] p-8 text-center text-lg">
            {status === 'PENDING' ? 'All caught up. No quests are waiting.' : 'No quests here.'}
          </p>
        )}
        <ul className="flex flex-col gap-3">
          {quests.map((quest) => (
            <AdminQuestCard
              key={quest.id}
              quest={quest}
              onApprove={() => approve(quest.id)}
              onReject={(reason) => reject(quest.id, reason)}
            />
          ))}
        </ul>
      </section>
    </div>
  )
}