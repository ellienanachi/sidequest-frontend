import { useState } from 'react'
import { SAMPLE_POSTED, SAMPLE_POSTERS, SAMPLE_QUESTS } from '../../data/DelaCruz/quests.js'
import { SAMPLE_CONVERSATIONS } from '../../data/Sanchez/messages.js'

const ALL_QUESTS = [...SAMPLE_QUESTS, ...SAMPLE_POSTED]

function useQuestDetails(questId, me) {

  const [changes, setChanges] = useState({})
  const mine = changes[questId] || {}

  function change(more) {
    setChanges((old) => ({ ...old, [questId]: { ...old[questId], ...more } }))
  }

  const sample = ALL_QUESTS.find((q) => q.id === questId)
  if (!sample) {
    return { loading: false, error: 'Quest ' + questId + ' not found' }
  }

  const quest = mine.status ? { ...sample, status: mine.status } : sample

  async function request() {
    change({ acceptances: [{ id: Date.now(), questId, adventurerId: me.id, status: 'requested' }] })
  }

  async function toggleSave() {
    change({ saved: mine.saved ? null : { id: Date.now(), userId: me.id, questId } })
  }

  async function cancel() {
    change({ status: 'CANCELLED' })
  }

  // The real repost makes a new quest. Here we hand back the same one so the page has somewhere to go.
  async function repost() {
    return quest
  }

  async function report(reason) {
    console.log('Report (sent to the backend in the database step):', { questId, reason })
  }

  return {
    questId,
    quest,
    poster: SAMPLE_POSTERS[quest.posterId],
    acceptances: mine.acceptances || [],
    chat: SAMPLE_CONVERSATIONS.find((c) => c.questId === questId) || null,
    saved: mine.saved || null,
    error: '',
    loading: false,
    request,
    toggleSave,
    cancel,
    repost,
    report,
  }
}

export default useQuestDetails