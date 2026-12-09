// useUnreadCount: the number on the sidebar's Notifications link.

import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { CURRENT_USER_ID } from '../../currentUser.js'
import { getJson } from '../../utils/api.js'
import { loadSettings } from '../../utils/Daugdaug/settings.js'

function useUnreadCount() {
  const [count, setCount] = useState(0)
  const [checks, setChecks] = useState(0) // +1 counts again
  const { pathname } = useLocation()

  useEffect(() => {
    function countAgain() {
      setChecks((n) => n + 1)
    }
    window.addEventListener('sidequest-notifications', countAgain)
    window.addEventListener('sidequest-settings', countAgain)
    return () => {
      window.removeEventListener('sidequest-notifications', countAgain)
      window.removeEventListener('sidequest-settings', countAgain)
    }
  }, [])

  useEffect(() => {
    let ignore = false

    async function loadCount() {
      try {
        // Quest notifications switched off in Settings: no badge.
        const data = loadSettings().questNotifications
          ? await getJson('/notifications/user/' + CURRENT_USER_ID + '/unread-count')
          : { count: 0 }
        if (!ignore) setCount(data.count)
      } catch {
        // No badge if it can't load; the Notifications page shows the error.
      }
    }

    loadCount()
    return () => {
      ignore = true
    }
  }, [pathname, checks])

  return count
}

export default useUnreadCount;