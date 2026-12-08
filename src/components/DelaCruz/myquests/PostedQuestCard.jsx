import { Link } from 'react-router'
import { firstName } from '../../../utils/format.js'
import MyQuestCard from './MyQuestCard.jsx'
import RequestList from './RequestList.jsx'
import PayForm from './PayForm.jsx'
import { postedStatus } from './myQuestStatus.js'
import { DARK, OUTLINE } from './myQuestStyles.js'

const nothing = () => {}

export default function PostedQuestCard({ item }) {
  const { quest, requests, picked, reviewed, rejectReason } = item
  const status = postedStatus(item)
  const name = picked ? picked.adventurer.fullName : ''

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
    case 'open':
      note = requests.length === 0 ? 'On the Quest Board. Waiting for someone to ask.' : requests.length + ' wants to do it'
      buttons = [edit, view]
      if (requests.length > 0) below = <RequestList requests={requests} busy={false} onAccept={nothing} onDecline={nothing} />
      break
    case 'in_progress':
      if (picked.status === 'accepted') {
        note = 'You picked ' + name + '. Pay into escrow to start.'
        buttons = [message, view]
        below = <PayForm amount={quest.reward} />
      } else {
        note = 'Accepted by ' + name
        buttons = [
          message,
          <button key="done" type="button" className={DARK}>
            Mark as done
          </button>,
          view,
        ]
      }
      break
    case 'completed':
      note = 'Done by ' + name + (reviewed ? ' · You reviewed ' + firstName(name) : '')
      buttons = [
        <button key="repost" type="button" className={OUTLINE}>
          Repost
        </button>,
        view,
      ]
      if (!reviewed) {
        buttons.unshift(
          <button key="review" type="button" className={DARK}>
            Leave a review
          </button>
        )
      }
      break
    default:
      break
  }

  return (
    <MyQuestCard quest={quest} status={status} note={note} actions={buttons}>
      {below}
    </MyQuestCard>
  )
}
