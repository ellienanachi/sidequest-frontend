// useProfile: one student's public profile (name, rank, reviews) for the Profile page
// and the Dashboard's rank card.
//   GET /api/profiles/{userId}/public  everything the page shows
//   PUT /api/profiles/{userId}         change your own program and year level (needs the login)
import { useEffect, useState } from 'react'
import { getJson, putJson } from '../../utils/api.js'

function useProfile(userId) {
  // Remember which user the answer belongs to, so a new userId shows "Loading" again.
  const [result, setResult] = useState({ userId: null, profile: null, error: '' })

  useEffect(() => {
    let ignore = false

    async function loadProfile() {
      try {
        const profile = await getJson('/profiles/' + userId + '/public')
        if (!ignore) setResult({ userId, profile, error: '' })
      } catch (err) {
        if (!ignore) setResult({ userId, profile: null, error: err.message })
      }
    }

    loadProfile()
    return () => {
      ignore = true
    }
  }, [userId])

  async function saveDetails(changes) {
    const saved = await putJson('/profiles/' + userId, changes)
    setResult((old) => ({
      ...old,
      profile: { ...old.profile, program: saved.program, yearLevel: saved.yearLevel },
    }))
  }

  return {
    profile: result.profile,
    loading: result.userId !== userId,
    error: result.error,
    saveDetails,
  }
}

export default useProfile