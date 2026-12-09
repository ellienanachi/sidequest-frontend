import { useState } from 'react'
import { Link } from 'react-router'
import { firstName } from '../../../utils/format.js'
import MyQuestCard from './MyQuestCard.jsx'
import ReviewForm from './ReviewForm.jsx'
import { acceptedStatus } from './myQuestStatus.js'
import { DARK, OUTLINE } from './myQuestStyles.js'

// One quest you asked to do, with the buttons for where your request is now.
function AcceptedQuestCard({ item, onWithdraw, onReview }) {
  const [reviewing, setReviewing] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const quest = item.quest
  const acceptance = item.acceptance
  const status = acceptedStatus(acceptance)
  const giver = firstName(quest.posterName)

  async function handleWithdraw() {
    setBusy(true)
    setError('')
    try {
      await onWithdraw(acceptance)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  async function handleSendReview(rating, comment) {
    setBusy(true)
    setError('')
    try {
      await onReview(acceptance.id, rating, comment)
      setReviewing(false)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  // What the card says, and which buttons it shows, for each request status.
  let note
  let showWithdraw = false
  let showMessage = false
  let showReviewButton = false

  if (acceptance.status === 'requested') {
    note = 'Waiting for ' + giver + ' to pick someone'
    showWithdraw = true
  } else if (acceptance.status === 'accepted') {
    note = giver + ' picked you! They pay the reward into escrow next.'
    showMessage = true
  } else if (acceptance.status === 'in_progress') {
    note = 'The reward is in escrow. Do the quest!'
    showMessage = true
  } else if (acceptance.status === 'completed') {
    if (item.reviewed) {
      note = 'You finished it · You reviewed ' + giver
    } else {
      note = 'You finished it'
      showReviewButton = !reviewing
    }
  } else if (acceptance.status === 'rejected') {
    note = giver + ' picked someone else this time.'
  } else {
    note = 'This request was cancelled.'
  }

  const buttons = (
    <>
      {showReviewButton && (
        <button type="button" onClick={() => setReviewing(true)} className={DARK}>
          Leave a review
        </button>
      )}
      {showWithdraw && (
        <button type="button" disabled={busy} onClick={handleWithdraw} className={OUTLINE}>
          Withdraw
        </button>
      )}
      {showMessage && (
        <Link to={'/messages?quest=' + quest.id} className={DARK}>
          Message
        </Link>
      )}
      <Link to={'/quests/' + quest.id} className={OUTLINE}>
        View
      </Link>
    </>
  )

  return (
    <MyQuestCard quest={quest} status={status} note={'Posted by ' + quest.posterName + ' · ' + note} actions={buttons}>
      {reviewing && (
        <ReviewForm name={giver} busy={busy} onCancel={() => setReviewing(false)} onSend={handleSendReview} />
      )}
      {error && <p className="mt-2 text-base text-[#8a2f2f]">{error}</p>}
    </MyQuestCard>
  )
}

export default AcceptedQuestCard