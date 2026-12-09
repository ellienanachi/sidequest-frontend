import { useState } from 'react'
import { Link } from 'react-router'
import { firstName } from '../../../utils/format.js'
import MyQuestCard from './MyQuestCard.jsx'
import RequestList from './RequestList.jsx'
import PayForm from './PayForm.jsx'
import ReviewForm from './ReviewForm.jsx'
import { postedStatus } from './myQuestStatus.js'
import { DARK, OUTLINE } from './myQuestStyles.js'

// One quest you posted, with the buttons for where it is now.
export default function PostedQuestCard({ item, onAccept, onDecline, onPay, onDone, onReview, onRepost }) {
  const [reviewing, setReviewing] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const quest = item.quest
  const requests = item.requests
  const picked = item.picked
  const status = postedStatus(item)
  let name = ''
  if (picked) {
    name = picked.adventurer.fullName
  }

  // Every button does the same thing around its action:
  // busy (buttons off), try it, show the error if it fails, not busy again.
  async function handleAccept(request) {
    setBusy(true)
    setError('')
    try {
      await onAccept(item, request)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  async function handleDecline(request) {
    setBusy(true)
    setError('')
    try {
      await onDecline(request)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  async function handlePay(method) {
    setBusy(true)
    setError('')
    try {
      await onPay(item, method)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  async function handleDone() {
    setBusy(true)
    setError('')
    try {
      await onDone(item)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  async function handleRepost() {
    setBusy(true)
    setError('')
    try {
      await onRepost(quest.id)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  async function handleSendReview(rating, comment) {
    setBusy(true)
    setError('')
    try {
      await onReview(picked.id, rating, comment)
      setReviewing(false)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  // What the card says, and which buttons it shows, for each status.
  let note = ''
  let showEdit = false
  let showMessage = false
  let showDone = false
  let showRepost = false
  let showReviewButton = false
  let showRequests = false
  let showPayForm = false

  if (status.key === 'pending') {
    note = 'Waiting for an admin to approve it'
    showEdit = true
  } else if (status.key === 'rejected') {
    note = 'Rejected'
    if (item.rejectReason) {
      note = note + ': ' + item.rejectReason
    }
    note = note + ' Your energy was refunded.'
  } else if (status.key === 'cancelled') {
    note = 'You cancelled this quest.'
  } else if (status.key === 'expired') {
    note = 'Nobody took it before the deadline.'
    showRepost = true
  } else if (status.key === 'open') {
    if (requests.length === 0) {
      note = 'On the Quest Board. Waiting for someone to ask.'
    } else if (requests.length === 1) {
      note = '1 person wants to do it'
    } else {
      note = requests.length + ' people want to do it'
    }
    showEdit = true
    showRequests = requests.length > 0
  } else if (status.key === 'in_progress') {
    showMessage = true
    if (picked.status === 'accepted') {
      note = 'You picked ' + name + '. Pay into escrow to start.'
      showPayForm = true
    } else {
      note = 'Accepted by ' + name
      showDone = true
    }
  } else if (status.key === 'completed') {
    note = 'Completed'
    if (picked) {
      note = 'Done by ' + name
    }
    if (picked && item.reviewed) {
      note = note + ' · You reviewed ' + firstName(name)
    }
    showRepost = true
    showReviewButton = picked && !item.reviewed && !reviewing
  }

  const buttons = (
    <>
      {showReviewButton && (
        <button type="button" onClick={() => setReviewing(true)} className={DARK}>
          Leave a review
        </button>
      )}
      {showMessage && (
        <Link to={'/messages?quest=' + quest.id} className={DARK}>
          Message
        </Link>
      )}
      {showEdit && (
        <Link to={'/new-quest?edit=' + quest.id} className={OUTLINE}>
          Edit
        </Link>
      )}
      {showDone && (
        <button type="button" disabled={busy} onClick={handleDone} className={DARK}>
          Mark as done
        </button>
      )}
      {showRepost && (
        <button type="button" disabled={busy} onClick={handleRepost} className={OUTLINE}>
          Repost
        </button>
      )}
      <Link to={'/quests/' + quest.id} className={OUTLINE}>
        View
      </Link>
    </>
  )

  return (
    <MyQuestCard quest={quest} status={status} note={note} actions={buttons}>
      {showRequests && (
        <RequestList requests={requests} busy={busy} onAccept={handleAccept} onDecline={handleDecline} />
      )}
      {showPayForm && <PayForm amount={quest.reward} busy={busy} onPay={handlePay} />}
      {status.key === 'completed' && reviewing && (
        <ReviewForm
          name={firstName(name)}
          busy={busy}
          onCancel={() => setReviewing(false)}
          onSend={handleSendReview}
        />
      )}
      {error && <p className="mt-2 text-base text-[#8a2f2f]">{error}</p>}
    </MyQuestCard>
  )
}