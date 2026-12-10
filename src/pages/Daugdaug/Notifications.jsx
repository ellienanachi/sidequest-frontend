// Notifications page: your notifications, newest first, with All / Unread pills.

import { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { CheckCheck } from 'lucide-react'
import { CURRENT_USER_ID } from '../../currentUser.js'
import { getJson, patchJson } from '../../utils/api.js'
import { SettingsContext } from '../../SettingsContext.js'
import NotificationItem from '../../components/Daugdaug/notifications/NotificationItem.jsx'

const PILL = 'rounded-full border-2 border-[#1e3b2f] px-4 py-0.5 text-base'

function Notifications() {
  const { settings } = useContext(SettingsContext)
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all') // 'all' or 'unread'

  useEffect(() => {
    let ignore = false

    async function loadNotifications() {
      try {
        const data = await getJson('/notifications/user/' + CURRENT_USER_ID)
        if (!ignore) setNotifications(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      }
      if (!ignore) setLoading(false)
    }

    loadNotifications()
    return () => {
      ignore = true
    }
  }, [])

  async function markRead(id) {
    await patchJson('/notifications/' + id + '/read')
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  async function markAllRead() {
    for (const n of notifications) {
      if (!n.read) {
        await patchJson('/notifications/' + n.id + '/read')
      }
    }
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  const unread = notifications.filter((n) => !n.read)
  let shown = notifications
  let emptyText =
    'No notifications yet. You hear here when someone asks for your quest, accepts you, or an admin checks your quest.'
  if (filter === 'unread') {
    shown = unread
    emptyText = 'You’re all caught up.'
  }
  const unreadCount = unread.length

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">Notifications</h1>
        <p className="text-lg">Updates about your quests and requests</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setFilter('all')} className={PILL + (filter === 'all' ? ' bg-[#1e3b2f] text-[#f5f0e6]' : '')}>
          All
        </button>
        <button type="button" onClick={() => setFilter('unread')} className={PILL + (filter === 'unread' ? ' bg-[#1e3b2f] text-[#f5f0e6]' : '')}>
          Unread ({unreadCount})
        </button>
        <button
          type="button"
          onClick={markAllRead}
          disabled={unreadCount === 0}
          className="ml-auto flex items-center gap-2 rounded-full bg-[#1e3b2f] px-5 py-1.5 text-base text-[#f5f0e6] disabled:opacity-40"
        >
          <CheckCheck size={18} /> Mark all as read
        </button>
      </div>

      {!settings.questNotifications && (
        <p className="rounded-[17px] bg-[#ddd6c3] px-5 py-3 text-base">
          Quest notifications are off in <Link to="/settings/preferences" className="underline">Settings</Link>, so the
          sidebar shows no count. They still arrive here.
        </p>
      )}

      <section className="rounded-[17px] bg-[#7f8c6a] p-5">
        {loading && <p className="text-lg text-[#f5f0e6]">Loading notifications...</p>}
        {error && <p className="text-lg text-[#8a2f2f]">{error}</p>}
        {!loading && !error && shown.length === 0 && (
          <p className="rounded-[17px] bg-[#fbf8f2] p-8 text-center text-lg">{emptyText}</p>
        )}
        <ul className="flex flex-col gap-3">
          {shown.map((notification) => (
            <NotificationItem key={notification.id} notification={notification} onMarkRead={markRead} />
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Notifications