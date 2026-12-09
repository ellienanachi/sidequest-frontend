//   GET   /api/quests                                every quest (yours, and the ones you asked to do)
//   GET   /api/quest-acceptances/adventurer/{you}    quests you asked to do
//   GET   /api/quest-acceptances/quest/{id}          who asked to do each of your quests
//   GET   /api/payments/payer/{you}                  your escrow payments
//   GET   /api/notifications/user/{you}              why an admin rejected a quest (it's in the message)
//   GET   /api/profiles/{id}/public                  names, and whether you already reviewed someone
//   PATCH /api/quest-acceptances/{id}/status         accept, decline, start, finish, withdraw
//   POST  /api/payments, PATCH /api/payments/{id}/status   pay into escrow, release it
//   POST  /api/notifications                       tell the adventurer about the money (the backend doesn't)
//   POST  /api/reviews                               rate the other person after a completed quest
//   POST  /api/quests/{id}/repost                    post a finished quest again
import { useEffect, useState } from 'react'
import { getJson, patchJson, postJson } from '../../utils/api.js'
import { getPublicProfile, withNames } from '../../utils/lookups.js'
import { tellUser } from '../../utils/notify.js'
import { peso } from '../../utils/format.js'

// The acceptance that "owns" a quest once someone was picked (accepted, doing it, or done).
const PICKED = ['accepted', 'in_progress', 'completed']

// Did `me` already review the other person for this quest? Their public profile lists reviews they got.
function alreadyReviewed(profile, me, questId) {
  return profile.reviews.some((r) => r.reviewerId === me && r.questId === questId)
}

async function loadEverything(me) {
  const [allQuests, mine, payments, notifications] = await Promise.all([
    getJson('/quests'),
    getJson('/quest-acceptances/adventurer/' + me),
    getJson('/payments/payer/' + me),
    getJson('/notifications/user/' + me),
  ])
  const named = await withNames(allQuests)
  const questById = Object.fromEntries(named.map((q) => [q.id, q]))

  // Quests you posted, each with its requests and the person picked.
  const postedQuests = named.filter((q) => q.posterId === me)
  const acceptanceLists = await Promise.all(postedQuests.map((q) => getJson('/quest-acceptances/quest/' + q.id)))
  const posted = await Promise.all(
    postedQuests.map(async (quest, i) => {
      const acceptances = await Promise.all(
        acceptanceLists[i].map(async (a) => ({ ...a, adventurer: await getPublicProfile(a.adventurerId, true) }))
      )
      const picked = acceptances.find((a) => PICKED.includes(a.status)) || null
      const rejection = notifications.find((n) => n.questId === quest.id && n.type === 'quest_rejected')
      return {
        quest,
        requests: acceptances.filter((a) => a.status === 'requested'),
        picked,
        payment: picked ? payments.find((p) => p.acceptanceId === picked.id) || null : null,
        rejectReason: rejection ? rejection.message.split('Reason: ')[1] || '' : '',
        reviewed: picked && picked.status === 'completed' ? alreadyReviewed(picked.adventurer, me, quest.id) : false,
      }
    })
  )

  // Quests you asked to do.
  const accepted = await Promise.all(
    mine
      .filter((a) => questById[a.questId])
      .map(async (acceptance) => {
        const quest = questById[acceptance.questId]
        let reviewed = false
        if (acceptance.status === 'completed') {
          reviewed = alreadyReviewed(await getPublicProfile(quest.posterId, true), me, quest.id)
        }
        return { quest, acceptance, reviewed }
      })
  )

  // Newest first.
  const newest = (x, y) => y.quest.createdAt.localeCompare(x.quest.createdAt)
  return { posted: posted.sort(newest), accepted: accepted.sort(newest) }
}

export default function useMyQuests(me) {
  const [data, setData] = useState({ loaded: false, posted: [], accepted: [], error: '' })
  const [reloadCount, setReloadCount] = useState(0) // +1 loads everything again

  useEffect(() => {
    let ignore = false

    async function load() {
      try {
        const result = await loadEverything(me)
        if (!ignore) setData({ loaded: true, ...result, error: '' })
      } catch (err) {
        if (!ignore) setData({ loaded: true, posted: [], accepted: [], error: err.message })
      }
    }

    load()
    return () => {
      ignore = true
    }
  }, [me, reloadCount])

  function reload() {
    setReloadCount((n) => n + 1)
  }

  function setStatus(acceptanceId, status) {
    return patchJson('/quest-acceptances/' + acceptanceId + '/status', { status })
  }

  // Pick one person. Everyone else who asked is declined, so they hear back too.
  async function acceptRequest(item, acceptance) {
    await setStatus(acceptance.id, 'accepted')
    const others = item.requests.filter((a) => a.id !== acceptance.id)
    await Promise.all(others.map((a) => setStatus(a.id, 'rejected')))
    reload()
  }

  async function declineRequest(acceptance) {
    await setStatus(acceptance.id, 'rejected')
    reload()
  }

  // The backend has no payment gateway: a payment starts "pending", and "held" means it's in escrow.
  async function payIntoEscrow(item, method) {
    let payment = item.payment
    if (!payment) {
      payment = await postJson('/payments', {
        payerId: me,
        acceptanceId: item.picked.id,
        amount: item.quest.reward,
        method,
      })
    }
    if (payment.status === 'pending') {
      await patchJson('/payments/' + payment.id + '/status', { status: 'held' })
      await tellUser(item.picked.adventurerId, item.quest.id, 'payment_held',
        peso(item.quest.reward) + ' for "' + item.quest.title + '" is now held in escrow for you.')
    }
    await setStatus(item.picked.id, 'in_progress')
    reload()
  }

  // The adventurer did it: finish the acceptance and release the money held in escrow.
  async function markDone(item) {
    await setStatus(item.picked.id, 'completed')
    if (item.payment && item.payment.status === 'held') {
      await patchJson('/payments/' + item.payment.id + '/status', { status: 'released' })
      await tellUser(item.picked.adventurerId, item.quest.id, 'payment_released',
        peso(item.payment.amount) + ' for "' + item.quest.title + '" was released to you.')
    }
    reload()
  }

  async function withdraw(acceptance) {
    await setStatus(acceptance.id, 'cancelled')
    reload()
  }

  async function review(acceptanceId, rating, comment) {
    await postJson('/reviews', { acceptanceId, reviewerId: me, rating, comment: comment.trim() || null })
    reload()
  }

  // Returns the new quest, so the page can open it.
  function repost(questId) {
    return postJson('/quests/' + questId + '/repost')
  }

  return {
    posted: data.posted,
    accepted: data.accepted,
    loading: !data.loaded,
    error: data.error,
    acceptRequest,
    declineRequest,
    payIntoEscrow,
    markDone,
    withdraw,
    review,
    repost,
  }
}
