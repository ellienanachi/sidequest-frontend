import { useState } from 'react'
import { SAMPLE_ADMIN_QUESTS } from '../../data/DelaCruz/adminQuests.js'

export default function useAdminQuests(status, adminId) {
  const [quests, setQuests] = useState(SAMPLE_ADMIN_QUESTS)

  function decide(questId, newStatus) {
    setQuests((current) => current.map((q) => (q.id === questId ? { ...q, status: newStatus } : q)))
  }

  async function approve(questId) {
    decide(questId, 'OPEN')
  }

  // The real one sends the reason to the quest giver. Here we only move the quest.
  async function reject(questId, reason) {
    decide(questId, 'REJECTED')
  }

  return { quests: quests.filter((q) => q.status === status), loading: false, error: '', approve, reject }
}