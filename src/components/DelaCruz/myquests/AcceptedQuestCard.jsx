import { useState } from 'react'
import { Link } from 'react-router'
import { firstName } from '../../../utils/format.js'
import MyQuestCard from './MyQuestCard.jsx'
import ReviewForm from './ReviewForm.jsx'
import { acceptedStatus } from './myQuestStatus.js'
import { DARK, OUTLINE } from './myQuestStyles.js'

function AcceptedQuestCard({ item, actions }) {
  const [reviewing, setReviewing] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const { quest, acceptance, reviewed } = item
  const status = acceptedStatus(acceptance)
  const giver = firstName(quest.posterName)

  async function run(action) {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  const view = (
    <Link key="view" to={'/quests/' + quest.id} className={OUTLINE}>
      View
    </Link>
  )
  const message = (
    <Link key="message" to={'/messages?quest=' + quest.id} className={DARK}>
      Message
    </Link>
  )

  let note
  let buttons = [view]
  switch (acceptance.status) {
    case 'requested':
      note = 'Waiting for ' + giver + ' to pick someone'
      buttons = [
        <button key="withdraw" type="button" disabled={busy} onClick={() => run(() => actions.withdraw(acceptance))} className={OUTLINE}>
          Withdraw
        </button>,
        view,
      ]
      break
    case 'accepted':
      note = giver + ' picked you! They pay the reward into escrow next.'
      buttons = [message, view]
      break
    case 'in_progress':
      note = 'The reward is in escrow. Do the quest!'
      buttons = [message, view]
      break
    case 'completed':
      note = reviewed ? 'You finished it · You reviewed ' + giver : 'You finished it'
      if (!reviewed && !reviewing) {
        buttons = [
          <button key="review" type="button" onClick={() => setReviewing(true)} className={DARK}>
            Leave a review
          </button>,
          view,
        ]
      }
      break
    case 'rejected':
      note = giver + ' picked someone else this time.'
      break
    default:
      note = 'This request was cancelled.'
  }

  return (
    <MyQuestCard quest={quest} status={status} note={'Posted by ' + quest.posterName + ' · ' + note} actions={buttons}>
      {reviewing && (
        <ReviewForm
          name={giver}
          busy={busy}
          onCancel={() => setReviewing(false)}
          onSend={(rating, comment) =>
            run(async () => {
              await actions.review(acceptance.id, rating, comment)
              setReviewing(false)
            })
          }
        />
      )}
      {error && <p className="mt-2 text-base text-[#8a2f2f]">{error}</p>}
    </MyQuestCard>
  )
}

export default AcceptedQuestCard