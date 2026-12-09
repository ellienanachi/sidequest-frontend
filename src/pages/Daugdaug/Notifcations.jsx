// Notifications page (static): the sample notifications, newest first, with the All / Unread pills.
import { CheckCheck } from 'lucide-react'
import { SAMPLE_NOTIFICATIONS } from '../../data/Daugdaug/notifications.js'
import NotificationItem from '../../components/Daugdaug/notifications/NotificationItem.jsx'

const PILL = 'rounded-full border-2 border-[#1e3b2f] px-4 py-0.5 text-base'
const unreadCount = SAMPLE_NOTIFICATIONS.filter((n) => !n.read).length

function Notifications() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">Notifications</h1>
        <p className="text-lg">Updates about your quests and requests</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={PILL + ' bg-[#1e3b2f] text-[#f5f0e6]'}>
          All
        </button>
        <button type="button" className={PILL}>
          Unread ({unreadCount})
        </button>
        <button
          type="button"
          className="ml-auto flex items-center gap-2 rounded-full bg-[#1e3b2f] px-5 py-1.5 text-base text-[#f5f0e6]"
        >
          <CheckCheck size={18} /> Mark all as read
        </button>
      </div>

      <section className="rounded-[17px] bg-[#7f8c6a] p-5">
        <ul className="flex flex-col gap-3">
          {SAMPLE_NOTIFICATIONS.map((notification) => (
            <NotificationItem key={notification.id} notification={notification} onMarkRead={() => {}} />
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Notifications