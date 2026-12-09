// NotificationItem: one notification card.
import { Link } from 'react-router'
import { Ban, Banknote, Bell, CircleCheck, CircleX, Flag, Hand, Handshake, Lock, Wallet } from 'lucide-react'
import { dateTime } from '../../../utils/format.js'

const ICONS = {
  quest_approved: CircleCheck,
  quest_rejected: CircleX,
  quest_requested: Hand,
  quest_accepted: Handshake,
  quest_in_progress: Lock,
  quest_completed: Flag,
  quest_cancelled: Ban,
  payment_held: Wallet,
  payment_released: Banknote,
}

function NotificationItem({ notification, onMarkRead }) {
  const Icon = ICONS[notification.type] || Bell

  return (
    <li
      className={
        'flex gap-4 rounded-[17px] bg-[#fbf8f2] p-4 ' + (notification.read ? '' : 'ring-4 ring-[#c8b48a]')
      }
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#1e3b2f] text-[#f5f0e6]">
        <Icon size={22} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-lg">{notification.message}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 text-[15px] text-[#526044]">
          {dateTime(notification.createdAt)}
          {notification.questId > 0 && (
            <Link to={'/quests/' + notification.questId} className="text-[#1e3b2f] underline">
              See quest
            </Link>
          )}
          {!notification.read && (
            <button type="button" onClick={() => onMarkRead(notification.id)} className="text-[#1e3b2f] underline">
              Mark as read
            </button>
          )}
        </p>
      </div>
      {!notification.read && (
        <span className="self-start rounded-full bg-[#c8b48a] px-3 text-[15px] text-[#1e3b2f]">New</span>
      )}
    </li>
  )
}

export default NotificationItem