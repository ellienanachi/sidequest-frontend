// useNotifications: your notifications, newest first, and marking them read (sample for now).
import { useState } from 'react'
import { SAMPLE_NOTIFICATIONS } from '../../data/Daugdaug/notifications.js'

// Tells the sidebar badge to count again.
function announceChange() {
  window.dispatchEvent(new Event('sidequest-notifications'))
}

function useNotifications() {
  const [notifications, setNotifications] = useState(SAMPLE_NOTIFICATIONS)

  async function markRead(id) {
    setNotifications((current) => current.map((n) => (n.id === id ? { ...n, read: true } : n)))
    announceChange()
  }

  async function markAllRead() {
    setNotifications((current) => current.map((n) => ({ ...n, read: true })))
    announceChange()
  }

  return { notifications, loading: false, error: '', markRead, markAllRead }
}

export default useNotifications;