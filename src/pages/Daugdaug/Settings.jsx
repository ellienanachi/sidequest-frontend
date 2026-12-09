// Settings page: /settings/account, /preferences, /appearance, /privacy, /security.

import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { CURRENT_USER_ID, getMe, logOut } from '../../currentUser.js'
import useSettings from '../../hooks/Daugdaug/useSettings.js'
import { deleteJson, getJson, putJson } from '../../utils/api.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import SettingsMenu from '../../components/Daugdaug/settings/SettingsMenu.jsx'
import SettingsPanel from '../../components/Daugdaug/settings/SettingsPanel.jsx'
import AccountSettings from '../../components/Daugdaug/settings/settingsSections/AccountSettings.jsx'
import PreferenceSettings from '../../components/Daugdaug/settings/settingsSections/PreferenceSettings.jsx'
import AppearanceSettings from '../../components/Daugdaug/settings/settingsSections/AppearanceSettings.jsx'
import PrivacySettings from '../../components/Daugdaug/settings/settingsSections/PrivacySettings.jsx'
import SecuritySettings from '../../components/Daugdaug/settings/settingsSections/SecuritySettings.jsx'

const TITLES = {
  account: ['Account settings', 'Update your personal information.'],
  preferences: ['Preferences', 'Customize how Side Quest works for you.'],
  appearance: ['Appearance', 'Choose how Side Quest looks on this device.'],
  privacy: ['Privacy', 'Choose what you share and who can see it.'],
  security: ['Security', 'Keep your account safe and in your control.'],
}

function Settings() {
  const { tab = 'account' } = useParams()
  const me = getMe()
  const { settings, saveSettings } = useSettings()
  // Your profile row (program and year level). Owner-only endpoints, so they need the login cookie.
  const [profile, setProfile] = useState(null)
  const [accountError, setAccountError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadAccount() {
      try {
        const data = await getJson('/profiles/' + CURRENT_USER_ID)
        if (!ignore) setProfile(data)
      } catch (err) {
        if (!ignore) setAccountError(err.message)
      }
    }

    loadAccount()
    return () => {
      ignore = true
    }
  }, [])

  // Puts everything the backend knows about you in one JSON file and downloads it.
  async function exportData() {
    const [account, publicProfile, history] = await Promise.all([
      getJson('/profiles/' + CURRENT_USER_ID),
      getJson('/profiles/' + CURRENT_USER_ID + '/public'),
      getJson('/profiles/' + CURRENT_USER_ID + '/quest-history'),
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
    await deleteJson('/profiles/' + CURRENT_USER_ID)
    setProfile(null)
  }

  const [draft, setDraft] = useState(settings) // the switches as you change them, before Save
  const [details, setDetails] = useState(null) // program and year as you type them; null = not touched
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  if (!TITLES[tab]) return <Navigate to="/settings/account" replace />

  const shownDetails = details || {
    program: profile ? profile.program || '' : '',
    yearLevel: profile ? String(profile.yearLevel || '') : '',
  }

  function handleChange(name, value) {
    setDraft({ ...draft, [name]: value })
    setStatus('')
  }

  function handleCancel() {
    setDraft(settings)
    setDetails(null)
    setStatus('Changes undone.')
  }

  async function handleSave() {
    setBusy(true)
    setStatus('')
    try {
      saveSettings(draft)
      if (details) {
        const saved = await putJson('/profiles/' + CURRENT_USER_ID, {
          program: details.program.trim(),
          yearLevel: Number(details.yearLevel),
        })
        setProfile(saved)
        setDetails(null)
      }
      setStatus('Saved.')
    } catch (err) {
      setStatus(err.message)
    }
    setBusy(false)
  }

  const [title, subtitle] = TITLES[tab]

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">SETTINGS</h1>
        <SearchBar value={search} onChange={setSearch} onSubmit={() => {}} placeholder="Search settings" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <SettingsMenu search={search} />
        <SettingsPanel
          title={title}
          subtitle={subtitle}
          status={status || (accountError && tab === 'account' ? accountError : '')}
          busy={busy}
          onCancel={handleCancel}
          onSave={handleSave}
        >
          {tab === 'account' && <AccountSettings me={me} details={shownDetails} onDetailsChange={setDetails} />}
          {tab === 'preferences' && <PreferenceSettings draft={draft} onChange={handleChange} />}
          {tab === 'appearance' && <AppearanceSettings draft={draft} onChange={handleChange} />}
          {tab === 'privacy' && (
            <PrivacySettings draft={draft} onChange={handleChange} onExport={exportData} onDelete={deleteProfile} />
          )}
          {tab === 'security' && <SecuritySettings draft={draft} onChange={handleChange} onSignOut={logOut} />}
        </SettingsPanel>
      </div>
    </div>
  )
}

export default Settings