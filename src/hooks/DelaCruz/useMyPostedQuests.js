//   GET /api/quests?posterId={you}
import { useEffect, useState } from 'react'
import { getJson } from '../../utils/api.js'

export default function useMyPostedQuests(userId) {
  const [quests, setQuests] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadPosted() {
      try {
        const data = await getJson('/quests?posterId=' + userId)
        if (!ignore) setQuests(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      }
    }

    loadPosted()
    return () => {
      ignore = true
    }
  }, [userId])

  return { quests, error }
}