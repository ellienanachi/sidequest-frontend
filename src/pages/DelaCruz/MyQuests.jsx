// My Quests: quests you posted (/my-quests) and quests you asked to do (/my-quests?tab=accepted),
// with status pills to narrow the list.
//   GET   /api/quests                                every quest (yours, and the ones you asked to do)
//   GET   /api/quest-acceptances/adventurer/{you}    quests you asked to do
//   GET   /api/quest-acceptances/quest/{id}          who asked to do each of your quests
//   GET   /api/payments/payer/{you}                  your escrow payments
//   GET   /api/notifications/user/{you}              why an admin rejected a quest (it's in the message)
//   GET   /api/profiles/{id}/public                  names, and whether you already reviewed someone
//   PATCH /api/quest-acceptances/{id}/status         accept, decline, start, finish, withdraw
//   POST  /api/payments, PATCH /api/payments/{id}/status   pay into escrow, release it
//   POST  /api/notifications                         tell the adventurer about the money (the backend doesn't)
//   POST  /api/reviews                               rate the other person after a completed quest
//   POST  /api/quests/{id}/repost                    post a finished quest again
import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { getMe, saveUser } from '../../currentUser.js'
import { getJson, patchJson, postJson } from '../../utils/api.js'
import { energyForSize, withNames } from '../../utils/lookups.js'
import { tellUser } from '../../utils/notify.js'
import { peso } from '../../utils/format.js'
import PostedQuestCard from '../../components/DelaCruz/myquests/PostedQuestCard.jsx'
import AcceptedQuestCard from '../../components/DelaCruz/myquests/AcceptedQuestCard.jsx'
import {
  ACCEPTED_FILTERS,
  POSTED_FILTERS,
  acceptedStatus,
  postedStatus,
} from '../../components/DelaCruz/myquests/myQuestStatus.js'

const TAB = 'rounded-full border-2 border-[#1e3b2f] px-6 py-1.5 text-lg'
const PILL = 'rounded-full border border-[#1e3b2f] px-3 py-0.5 text-sm'

// Once someone is picked, their request has one of these statuses.
const PICKED = ['accepted', 'in_progress', 'completed']

// Did user `meId` already review someone for this quest? Their public profile lists the reviews they got.
function alreadyReviewed(profile, meId, questId) {
  return profile.reviews.some((review) => review.reviewerId === meId && review.questId === questId)
}

export default function MyQuests() {
  const me = getMe()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [filter, setFilter] = useState('all')

  const [posted, setPosted] = useState([]) // [{ quest, requests, picked, payment, rejectReason, reviewed }]
  const [accepted, setAccepted] = useState([]) // [{ quest, acceptance, reviewed }]
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadCount, setReloadCount] = useState(0) // add 1 to load everything again

  let tab = 'posted'
  if (searchParams.get('tab') === 'accepted') {
    tab = 'accepted'
  }

  useEffect(() => {
    let ignore = false

    async function loadMyQuests() {
      try {
        const allQuests = await withNames(await getJson('/quests'))
        const myRequests = await getJson('/quest-acceptances/adventurer/' + me.id)
        const payments = await getJson('/payments/payer/' + me.id)
        const notifications = await getJson('/notifications/user/' + me.id)

        // 1. Quests you posted, each with who asked to do it and who you picked.
        const postedList = []
        for (const quest of allQuests) {
          if (quest.posterId !== me.id) {
            continue
          }
          const acceptances = await getJson('/quest-acceptances/quest/' + quest.id)
          const requests = []
          let picked = null
          for (const acceptance of acceptances) {
            // Add the person's public profile, for their name and rating.
            acceptance.adventurer = await getJson('/profiles/' + acceptance.adventurerId + '/public')
            if (acceptance.status === 'requested') {
              requests.push(acceptance)
            }
            if (PICKED.includes(acceptance.status)) {
              picked = acceptance
            }
          }

          let payment = null
          if (picked) {
            payment = payments.find((p) => p.acceptanceId === picked.id) || null
          }

          // An admin's rejection notification ends with "Reason: ...".
          let rejectReason = ''
          const rejection = notifications.find((n) => n.questId === quest.id && n.type === 'quest_rejected')
          if (rejection && rejection.message.includes('Reason: ')) {
            rejectReason = rejection.message.split('Reason: ')[1]
          }

          let reviewed = false
          if (picked && picked.status === 'completed') {
            reviewed = alreadyReviewed(picked.adventurer, me.id, quest.id)
          }

          postedList.push({ quest, requests, picked, payment, rejectReason, reviewed })
        }

        // 2. Quests you asked to do.
        const acceptedList = []
        for (const acceptance of myRequests) {
          const quest = allQuests.find((q) => q.id === acceptance.questId)
          if (!quest) {
            continue
          }
          let reviewed = false
          if (acceptance.status === 'completed') {
            const giver = await getJson('/profiles/' + quest.posterId + '/public')
            reviewed = alreadyReviewed(giver, me.id, quest.id)
          }
          acceptedList.push({ quest, acceptance, reviewed })
        }

        // Newest first: a bigger id means the quest was posted later.
        postedList.sort((a, b) => b.quest.id - a.quest.id)
        acceptedList.sort((a, b) => b.quest.id - a.quest.id)

        if (!ignore) {
          setPosted(postedList)
          setAccepted(acceptedList)
          setError('')
        }
      } catch (err) {
        if (!ignore) setError(err.message)
      }
      if (!ignore) setLoading(false)
    }

    loadMyQuests()
    return () => {
      ignore = true
    }
  }, [me.id, reloadCount])

  function reload() {
    setReloadCount(reloadCount + 1)
  }

  function openTab(next) {
    if (next === 'accepted') {
      setSearchParams({ tab: 'accepted' }, { replace: true })
    } else {
      setSearchParams({}, { replace: true })
    }
    setFilter('all')
  }

  // PATCH one request to a new status: accepted, rejected, in_progress, completed or cancelled.
  function setRequestStatus(acceptanceId, status) {
    return patchJson('/quest-acceptances/' + acceptanceId + '/status', { status: status })
  }

  // Pick one person. Everyone else who asked is declined, so they hear back too.
  async function handleAccept(item, request) {
    await setRequestStatus(request.id, 'accepted')
    for (const other of item.requests) {
      if (other.id !== request.id) {
        await setRequestStatus(other.id, 'rejected')
      }
    }
    reload()
  }

  async function handleDecline(request) {
    await setRequestStatus(request.id, 'rejected')
    reload()
  }

  // The backend has no payment gateway: a payment starts "pending", and "held" means it's in escrow.
  async function handlePay(item, method) {
    let payment = item.payment
    if (!payment) {
      payment = await postJson('/payments', {
        payerId: me.id,
        acceptanceId: item.picked.id,
        amount: item.quest.reward,
        method: method,
      })
    }
    if (payment.status === 'pending') {
      await patchJson('/payments/' + payment.id + '/status', { status: 'held' })
      await tellUser(item.picked.adventurerId, item.quest.id, 'payment_held',
        peso(item.quest.reward) + ' for "' + item.quest.title + '" is now held in escrow for you.')
    }
    await setRequestStatus(item.picked.id, 'in_progress')
    reload()
  }

  // The adventurer did it: finish the request and release the money held in escrow.
  async function handleDone(item) {
    await setRequestStatus(item.picked.id, 'completed')
    if (item.payment && item.payment.status === 'held') {
      await patchJson('/payments/' + item.payment.id + '/status', { status: 'released' })
      await tellUser(item.picked.adventurerId, item.quest.id, 'payment_released',
        peso(item.payment.amount) + ' for "' + item.quest.title + '" was released to you.')
    }
    reload()
  }

  async function handleWithdraw(acceptance) {
    await setRequestStatus(acceptance.id, 'cancelled')
    reload()
  }

  async function handleReview(acceptanceId, rating, comment) {
    await postJson('/reviews', {
      acceptanceId: acceptanceId,
      reviewerId: me.id,
      rating: rating,
      comment: comment.trim() || null,
    })
    reload()
  }

  // Reposting costs energy again: update the saved account, then open the new copy.
  async function handleRepost(questId) {
    const copy = await postJson('/quests/' + questId + '/repost')
    saveUser({ ...me, energy: me.energy - energyForSize(copy.size) })
    navigate('/quests/' + copy.id)
  }

  // The pills for this tab, and only the quests that match the chosen pill.
  let filters = POSTED_FILTERS
  let items = posted.filter((item) => filter === 'all' || postedStatus(item).key === filter)
  let emptyText = 'Nothing here. Post a quest from New Quest.'
  if (tab === 'accepted') {
    filters = ACCEPTED_FILTERS
    items = accepted.filter((item) => filter === 'all' || acceptedStatus(item.acceptance).key === filter)
    emptyText = 'Nothing here. Ask to do a quest from the Quest Board.'
  }

  return (
    <div className="flex flex-col gap-3">
      <div>
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">My Quests</h1>
        <p className="text-lg">Quests you posted and quests you accepted</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => openTab('posted')} className={TAB + (tab === 'posted' ? ' bg-[#1e3b2f] text-[#f5f0e6]' : '')}>
          Posted by me
        </button>
        <button type="button" onClick={() => openTab('accepted')} className={TAB + (tab === 'accepted' ? ' bg-[#1e3b2f] text-[#f5f0e6]' : '')}>
          Accepted by me
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={PILL + (filter === f.key ? ' bg-[#1e3b2f] text-[#f5f0e6]' : '')}
          >
            {f.label}
          </button>
        ))}
      </div>

      <section className="rounded-[17px] bg-[#7f8c6a] p-4">
        {loading && <p className="text-lg text-[#f5f0e6]">Loading your quests...</p>}
        {error && <p className="text-lg text-[#8a2f2f]">{error}</p>}
        {!loading && !error && items.length === 0 && (
          <p className="rounded-[17px] bg-[#f5f0e6] p-8 text-center text-lg">{emptyText}</p>
        )}
        <ul className="flex flex-col gap-3">
          {tab === 'posted' &&
            items.map((item) => (
              <PostedQuestCard
                key={item.quest.id}
                item={item}
                onAccept={handleAccept}
                onDecline={handleDecline}
                onPay={handlePay}
                onDone={handleDone}
                onReview={handleReview}
                onRepost={handleRepost}
              />
            ))}
          {tab === 'accepted' &&
            items.map((item) => (
              <AcceptedQuestCard
                key={item.acceptance.id}
                item={item}
                onWithdraw={handleWithdraw}
                onReview={handleReview}
              />
            ))}
        </ul>
      </section>
    </div>
  )
}