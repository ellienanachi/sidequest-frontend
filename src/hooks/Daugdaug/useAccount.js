// useAccount: your own profile row and the account buttons on the Settings page.
import { useEffect, useState } from 'react'
import { deleteJson, getJson, putJson } from '../../utils/api.js'

function useAccount(userId) {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadAccount() {
      try {
        const data = await getJson('/profiles/' + userId)
        if (!ignore) setProfile(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      }
      if (!ignore) setLoading(false)
    }

    loadAccount()
    return () => {
      ignore = true
    }
  }, [userId])

  async function saveDetails(details) {
    const saved = await putJson('/profiles/' + userId, details)
    setProfile(saved)
  }

  async function exportData() {
    const [account, publicProfile, history] = await Promise.all([
      getJson('/profiles/' + userId),
      getJson('/profiles/' + userId + '/public'),
      getJson('/profiles/' + userId + '/quest-history'),
    ])
    const file = new Blob([JSON.stringify({ account, publicProfile, history }, null, 2)], {
      type: 'application/json',
    })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(file)
    link.download = 'sidequest-data.json'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  async function deleteProfile() {
    await deleteJson('/profiles/' + userId)
    setProfile(null)
  }

  return { profile, loading, error, saveDetails, exportData, deleteProfile }
}

export default useAccount;