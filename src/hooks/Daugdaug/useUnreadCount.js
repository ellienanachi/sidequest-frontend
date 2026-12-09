// useUnreadCount: the number on the sidebar's Notifications link.
// For now it counts the sample notifications. Settings can switch the badge off.
import { useEffect, useState } from 'react'
import { SAMPLE_NOTIFICATIONS } from '../../data/Daugdaug/notifications.js'
import { loadSettings } from '../../utils/Daugdaug/settings.js'

function countUnread() {
  return loadSettings().questNotifications ? SAMPLE_NOTIFICATIONS.filter((n) => !n.read).length : 0
}

function useUnreadCount() {
  const [count, setCount] = useState(countUnread)

  useEffect(() => {
    // "Mark all as read" says sidequest-notifications. The samples can't really change,
    function allRead() {
      setCount(0)
    }
    function countAgain() {
      setCount(countUnread())
    }
    window.addEventListener('sidequest-notifications', allRead)
    window.addEventListener('sidequest-settings', countAgain)
    return () => {
      window.removeEventListener('sidequest-notifications', allRead)
      window.removeEventListener('sidequest-settings', countAgain)
    }
  }, [])

  return count
}

export default useUnreadCount