import { useState } from 'react'
import { Link } from 'react-router'
import { firstName } from '../../../utils/format.js'
import MyQuestCard from './MyQuestCard.jsx'
import RequestList from './RequestList.jsx'
import PayForm from './PayForm.jsx'
import ReviewForm from './ReviewForm.jsx'
import { postedStatus } from './myQuestStatus.js'
import { DARK, OUTLINE } from './myQuestStyles.js'

export default function PostedQuestCard({ item, actions, onRepost }) {
  const [reviewing, setReviewing] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const { quest, requests, picked, reviewed, rejectReason } = item
  const status = postedStatus(item)
  const name = picked ? picked.adventurer.fullName : ''

  // "Busy, try, show the error, not busy" around every button.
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
  const edit = (
    <Link key="edit" to={'/new-quest?edit=' + quest.id} className={OUTLINE}>
      Edit
    </Link>
  )
  const message = (
    <Link key="message" to={'/messages?quest=' + quest.id} className={DARK}>
      Message
    </Link>
  )
  const repost = (
    <button key="repost" type="button" disabled={busy} onClick={() => run(() => onRepost(quest.id))} className={OUTLINE}>
      Repost
    </button>
  )

  let note = ''
  let buttons = [view]
  let below = null

  switch (status.key) {
    case 'pending':
      note = 'Waiting for an admin to approve it'
      buttons = [edit, view]
      break
    case 'rejected':
      note = 'Rejected' + (rejectReason ? ': ' + rejectReason : '') + ' Your energy was refunded.'
      break
    case 'cancelled':
      note = 'You cancelled this quest.'
      break
    case 'expired':
      note = 'Nobody took it before the deadline.'
      buttons = [repost, view]
      break
    case 'open':
      note =
        requests.length === 0
          ? 'On the Quest Board. Waiting for someone to ask.'
          : requests.length + (requests.length === 1 ? ' person wants' : ' people want') + ' to do it'
      buttons = [edit, view]
      if (requests.length > 0) {
        below = (
          <RequestList
            requests={requests}
            busy={busy}
            onAccept={(request) => run(() => actions.acceptRequest(item, request))}
            onDecline={(request) => run(() => actions.declineRequest(request))}
          />
        )
      }
      break
    case 'in_progress':
      if (picked.status === 'accepted') {
        note = 'You picked ' + name + '. Pay into escrow to start.'
        buttons = [message, view]
        below = <PayForm amount={quest.reward} busy={busy} onPay={(method) => run(() => actions.payIntoEscrow(item, method))} />
      } else {
        note = 'Accepted by ' + name
        buttons = [
          message,
          <button key="done" type="button" disabled={busy} onClick={() => run(() => actions.markDone(item))} className={DARK}>
            Mark as done
          </button>,
          view,
        ]
      }
      break
    case 'completed':
      note = picked ? 'Done by ' + name : 'Completed'
      buttons = [repost, view]
      if (picked && !reviewed && !reviewing) {
        buttons.unshift(
          <button key="review" type="button" onClick={() => setReviewing(true)} className={DARK}>
            Leave a review
          </button>
        )
      }
      if (picked && reviewed) note += ' · You reviewed ' + firstName(name)
      if (reviewing) {
        below = (
          <ReviewForm
            name={firstName(name)}
            busy={busy}
            onCancel={() => setReviewing(false)}
            onSend={(rating, comment) =>
              run(async () => {
                await actions.review(picked.id, rating, comment)
                setReviewing(false)
              })
            }
          />
        )
      }
      break
    default:
      break
  }

  return (
    <MyQuestCard quest={quest} status={status} note={note} actions={buttons}>
      {below}
      {error && <p className="mt-2 text-base text-[#8a2f2f]">{error}</p>}
    </MyQuestCard>
  )
}
