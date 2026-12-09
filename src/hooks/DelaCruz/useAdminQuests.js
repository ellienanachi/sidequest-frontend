//   GET  /api/admin/quests?status=PENDING      oldest first, with the poster's real name
//   POST /api/admin/quests/{id}/approve        {"adminId": 7}               PENDING -> OPEN
//   POST /api/admin/quests/{id}/reject         {"adminId": 7, "reason": ...} PENDING -> REJECTED, energy refunded
import { useEffect, useState } from 'react'
import { getJson, postJson } from '../../utils/api.js'

export default function useAdminQuests(status, adminId) {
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
    await postJson('/admin/quests/' + questId + '/approve', { adminId })
    removeQuest(questId)
  }

  async function reject(questId, reason) {
    await postJson('/admin/quests/' + questId + '/reject', { adminId, reason })
    removeQuest(questId)
  }

  return { quests: result.quests, loading: result.status !== status, error: result.error, approve, reject }
}
