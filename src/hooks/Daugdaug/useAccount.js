// useAccount: your own profile row and the account buttons on the Settings page (sample for now).
import { useState } from 'react'
import { SAMPLE_ACCOUNT } from '../../data/Daugdaug/notifications.js'

function useAccount() {
  const [profile, setProfile] = useState(SAMPLE_ACCOUNT)

  async function saveDetails(details) {
    setProfile({ ...profile, ...details })
  }

  // Downloads what we have as a JSON file
  async function exportData() {
    const file = new Blob([JSON.stringify({ account: profile }, null, 2)], { type: 'application/json' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(file)
    link.download = 'sidequest-data.json'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  async function deleteProfile() {
    setProfile(null)
  }

  return { profile, loading: false, error: '', saveDetails, exportData, deleteProfile }
}

export default useAccount;