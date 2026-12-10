// Settings page: /settings/account, /preferences, /appearance, /privacy, /security.

import { useContext, useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { CURRENT_USER_ID, getMe, logOut } from '../../currentUser.js'
import { SettingsContext } from '../../SettingsContext.js'
import { deleteJson, getJson, putJson } from '../../utils/api.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import SettingsMenu from '../../components/Daugdaug/settings/SettingsMenu.jsx'
import SettingsPanel from '../../components/Daugdaug/settings/SettingsPanel.jsx'
import AccountSettings from '../../components/Daugdaug/settings/settingsSections/AccountSettings.jsx'
import PreferenceSettings from '../../components/Daugdaug/settings/settingsSections/PreferenceSettings.jsx'
import AppearanceSettings from '../../components/Daugdaug/settings/settingsSections/AppearanceSettings.jsx'
import PrivacySettings from '../../components/Daugdaug/settings/settingsSections/PrivacySettings.jsx'
import SecuritySettings from '../../components/Daugdaug/settings/settingsSections/SecuritySettings.jsx'

// The heading of each tab.
const TITLES = {
  account: { title: 'Account settings', subtitle: 'Update your personal information.' },
  preferences: { title: 'Preferences', subtitle: 'Customize how Side Quest works for you.' },
  appearance: { title: 'Appearance', subtitle: 'Choose how Side Quest looks on this device.' },
  privacy: { title: 'Privacy', subtitle: 'Choose what you share and who can see it.' },
  security: { title: 'Security', subtitle: 'Keep your account safe and in your control.' },
}

function Settings() {
  // /settings/privacy gives tab = 'privacy'. Plain /settings opens Account.
  let tab = useParams().tab
  if (!tab) {
    tab = 'account'
  }
  const me = getMe()
  const { settings, saveSettings } = useContext(SettingsContext)

  // Your profile row (program and year level). Owner-only endpoints, so they need the login cookie.
  const [profile, setProfile] = useState(null)
  const [accountError, setAccountError] = useState('')
  const [draft, setDraft] = useState(settings) // the switches as you change them, before Save
  const [details, setDetails] = useState(null) // program and year as you type them; null = not touched
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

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

  // An address like /settings/hello is not a tab: go to Account.
  if (!TITLES[tab]) {
    return <Navigate to="/settings/account" replace />
  }

  // Puts everything the backend knows about you in one JSON file and downloads it.
  async function exportData() {
    const account = await getJson('/profiles/' + CURRENT_USER_ID)
    const publicProfile = await getJson('/profiles/' + CURRENT_USER_ID + '/public')
    const history = await getJson('/profiles/' + CURRENT_USER_ID + '/quest-history')
    const text = JSON.stringify({ account, publicProfile, history }, null, 2)

    // The browser downloads a file when you click a link to it, so make one and click it.
    const file = new Blob([text], { type: 'application/json' })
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

  // What the Program and Year boxes show: what you typed, or else what the backend has.
  let shownDetails = details
  if (shownDetails === null) {
    shownDetails = { program: '', yearLevel: '' }
    if (profile) {
      shownDetails = { program: profile.program || '', yearLevel: String(profile.yearLevel || '') }
    }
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

  // The line at the bottom of the panel: "Saved.", an error, or nothing.
  let panelStatus = status
  if (!panelStatus && accountError && tab === 'account') {
    panelStatus = accountError
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">SETTINGS</h1>
        <SearchBar value={search} onChange={setSearch} onSubmit={() => {}} placeholder="Search settings" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <SettingsMenu search={search} />
        <SettingsPanel
          title={TITLES[tab].title}
          subtitle={TITLES[tab].subtitle}
          status={panelStatus}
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