import { useState } from 'react'
import { SAMPLE_MY_ACCEPTED, SAMPLE_MY_POSTED } from '../../data/DelaCruz/myQuests.js'

export default function useMyQuests(me) {
  const [posted, setPosted] = useState(SAMPLE_MY_POSTED)
  const [accepted, setAccepted] = useState(SAMPLE_MY_ACCEPTED)

  // Changes one posted quest: change(questId, (item) => newItem).
  function change(questId, update) {
    setPosted((current) => current.map((item) => (item.quest.id === questId ? update(item) : item)))
  }

  async function acceptRequest(item, acceptance) {
    change(item.quest.id, (old) => ({ ...old, requests: [], picked: { ...acceptance, status: 'accepted' } }))
  }

  async function declineRequest(acceptance) {
    change(acceptance.questId, (old) => ({ ...old, requests: old.requests.filter((a) => a.id !== acceptance.id) }))
  }

  // eslint-disable-next-line no-unused-vars
  async function payIntoEscrow(item, method) {
    change(item.quest.id, (old) => ({ ...old, picked: { ...old.picked, status: 'in_progress' } }))
  }

  async function markDone(item) {
    change(item.quest.id, (old) => ({ ...old, picked: { ...old.picked, status: 'completed' } }))
  }

  async function withdraw(acceptance) {
    setAccepted((current) =>
      current.map((item) => (item.acceptance.id === acceptance.id ? { ...item, acceptance: { ...acceptance, status: 'cancelled' } } : item))
    )
  }

  // eslint-disable-next-line no-unused-vars
  async function review(acceptanceId, rating, comment) {
    setPosted((current) => current.map((item) => (item.picked && item.picked.id === acceptanceId ? { ...item, reviewed: true } : item)))
    setAccepted((current) => current.map((item) => (item.acceptance.id === acceptanceId ? { ...item, reviewed: true } : item)))
  }

  // The real repost makes a new quest. Here we hand back the same one so the page has somewhere to go.
  async function repost(questId) {
    return posted.find((item) => item.quest.id === questId).quest
  }

  return {
    posted,
    accepted,
    loading: false,
    error: '',
    acceptRequest,
    declineRequest,
    payIntoEscrow,
    markDone,
    withdraw,
    review,
    repost,
  }
}
