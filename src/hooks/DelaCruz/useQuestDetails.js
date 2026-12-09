//   GET    /api/quests/{id}                                        the quest
//   GET    /api/quest-acceptances/quest/{id}                       who asked to do it
//   GET    /api/messages/conversations?userId=                     to link your chat about it
//   GET    /api/saved-quests/user/{you}                            is it bookmarked?
//   GET    /api/profiles/{posterId}/public                         the quest giver's rating
//   POST   /api/quest-acceptances                                  Request Listing
//   POST   /api/saved-quests, DELETE /api/saved-quests/{id}        the bookmark
//   POST   /api/quests/{id}/cancel, /repost                        your own quest
//   POST   /api/reports                                            Report this quest
import { useEffect, useState } from 'react'
import { deleteJson, getJson, postJson } from '../../utils/api.js'
import { getPublicProfile, withNames } from '../../utils/lookups.js'
import { tellUser } from '../../utils/notify.js'

const EMPTY = { questId: null, quest: null, poster: null, acceptances: [], chat: null, saved: null, error: '' }

export default function useQuestDetails(questId, me) {
  const [data, setData] = useState(EMPTY)
  const [reloadCount, setReloadCount] = useState(0) // +1 loads everything again

  useEffect(() => {
    let ignore = false

    async function loadQuest() {
      try {
        const [quest, acceptances, conversations, savedList] = await Promise.all([
          getJson('/quests/' + questId),
          getJson('/quest-acceptances/quest/' + questId),
          getJson('/messages/conversations?userId=' + me.id),
          getJson('/saved-quests/user/' + me.id),
        ])
        const [named] = await withNames([quest])
        const poster = await getPublicProfile(quest.posterId, true)
        if (!ignore) {
          setData({
            questId,
            quest: named,
            poster,
            acceptances,
            chat: conversations.find((c) => c.questId === questId) || null,
            saved: savedList.find((s) => s.questId === questId) || null,
            error: '',
          })
        }
      } catch (err) {
        if (!ignore) setData({ ...EMPTY, questId, error: err.message })
      }
    }

    loadQuest()
    return () => {
      ignore = true
    }
  }, [questId, me.id, reloadCount])

  function reload() {
    setReloadCount((count) => count + 1)
  }

  async function request() {
    const { quest } = data
    await postJson('/quest-acceptances', { questId, adventurerId: me.id, status: 'requested' })
    // The backend only alerts the adventurer, so tell the quest giver here.
    await tellUser(
      quest.posterId,
      questId,
      'quest_requested',
      me.fullName + ' wants to do your quest "' + quest.title + '". Accept or decline it in My Quests.'
    )
    reload()
  }

  async function toggleSave() {
    if (data.saved) {
      await deleteJson('/saved-quests/' + data.saved.id)
      setData((old) => ({ ...old, saved: null }))
    } else {
      const saved = await postJson('/saved-quests', { userId: me.id, questId })
      setData((old) => ({ ...old, saved }))
    }
  }

  async function cancel() {
    await postJson('/quests/' + questId + '/cancel')
    reload()
  }

  // A new copy, due in 7 days, that waits for admin approval again. The page opens it.
  function repost() {
    return postJson('/quests/' + questId + '/repost')
  }

  async function report(reason) {
    await postJson('/reports', { reporterId: me.id, targetType: 'QUEST', targetId: questId, reason })
  }

  return {
    ...data,
    loading: data.questId !== questId,
    request,
    toggleSave,
    cancel,
    repost,
    report,
  }
}