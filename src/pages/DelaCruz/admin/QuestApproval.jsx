// Quest approval (admin): new quests wait here (PENDING) until an admin approves or rejects them.
//   GET  /api/admin/quests?status=PENDING      oldest first, with the poster's real name
//   POST /api/admin/quests/{id}/approve        {"adminId": 7}                PENDING -> OPEN
//   POST /api/admin/quests/{id}/reject         {"adminId": 7, "reason": ...} PENDING -> REJECTED, energy refunded
import { useEffect, useState } from 'react'
import { CURRENT_USER_ID } from '../../../currentUser.js'
import { getJson, postJson } from '../../../utils/api.js'
import FilterPills from '../../../components/Sanchez/admin/FilterPills.jsx'
import AdminQuestCard from '../../../components/DelaCruz/admin/AdminQuestCard.jsx'

const STATUSES = [
  { value: 'PENDING', label: 'Waiting' },
  { value: 'OPEN', label: 'Approved' },
  { value: 'REJECTED', label: 'Rejected' },
]

export default function QuestApproval() {
  const [status, setStatus] = useState('PENDING')
  // Remember which status the list is for, so switching pills shows "Loading" until the new list arrives.
  const [result, setResult] = useState({ status: null, quests: [], error: '' })

  useEffect(() => {
    let ignore = false

    async function loadQueue() {
      try {
        const quests = await getJson('/admin/quests?status=' + status)
        if (!ignore) setResult({ status, quests, error: '' })
      } catch (err) {
        if (!ignore) setResult({ status, quests: [], error: err.message })
      }
    }

    loadQueue()
    return () => {
      ignore = true
    }
  }, [status])

  // A decided quest leaves this list (it now belongs to another status).
  function removeQuest(questId) {
    setResult((old) => ({ ...old, quests: old.quests.filter((q) => q.id !== questId) }))
  }

  async function approve(questId) {
    await postJson('/admin/quests/' + questId + '/approve', { adminId: CURRENT_USER_ID })
    removeQuest(questId)
  }

  async function reject(questId, reason) {
    await postJson('/admin/quests/' + questId + '/reject', { adminId: CURRENT_USER_ID, reason })
    removeQuest(questId)
  }

  const { quests, error } = result
  const loading = result.status !== status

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
