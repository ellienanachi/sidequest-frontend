// Quest approval (static): the sample quests waiting for an admin.
import { SAMPLE_ADMIN_QUESTS } from '../../../data/DelaCruz/adminQuests.js'
import FilterPills from '../../../components/Sanchez/admin/FilterPills.jsx'
import AdminQuestCard from '../../../components/DelaCruz/admin/AdminQuestCard.jsx'

const STATUSES = [
  { value: 'PENDING', label: 'Waiting' },
  { value: 'OPEN', label: 'Approved' },
  { value: 'REJECTED', label: 'Rejected' },
]

const waiting = SAMPLE_ADMIN_QUESTS.filter((quest) => quest.status === 'PENDING')

export default function QuestApproval() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">Quest approval</h1>
        <p className="text-lg">New quests stay off the Quest Board until you approve them. Oldest first.</p>
      </div>
      <FilterPills label="Quest status" options={STATUSES} value="PENDING" onChange={() => {}} />
      <section className="rounded-[17px] bg-[#7f8c6a] p-4">
        <ul className="flex flex-col gap-3">
          {waiting.map((quest) => (
            <AdminQuestCard key={quest.id} quest={quest} />
          ))}
        </ul>
      </section>
    </div>
  )
}