// useNotifications: your notifications, newest first, and marking them read.

import { useEffect, useState } from 'react'
import { getJson, patchJson } from '../../utils/api.js'

// Tells the sidebar badge to count again.
function announceChange() {
  window.dispatchEvent(new Event('sidequest-notifications'))
}

function useNotifications(userId) {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadNotifications() {
      try {
        const data = await getJson('/notifications/user/' + userId)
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
  }, [userId])

  async function markRead(id) {
    await patchJson('/notifications/' + id + '/read')
    setNotifications((current) => current.map((n) => (n.id === id ? { ...n, read: true } : n)))
    announceChange()
  }

  async function markAllRead() {
    const unread = notifications.filter((n) => !n.read)
    await Promise.all(unread.map((n) => patchJson('/notifications/' + n.id + '/read')))
    setNotifications((current) => current.map((n) => ({ ...n, read: true })))
    announceChange()
  }

  return { notifications, loading, error, markRead, markAllRead }
}

export default useNotifications;