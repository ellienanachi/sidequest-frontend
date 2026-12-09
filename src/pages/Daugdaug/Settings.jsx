// Settings page (static): /settings/account, /preferences, /appearance, /privacy, /security.
import { useState } from 'react'
import { Navigate, useParams } from 'react-router'
import { CURRENT_USER_ID, getMe, logOut } from '../../currentUser.js'
import useSettings from '../../hooks/Daugdaug/useSettings.js'
import useAccount from '../../hooks/Daugdaug/useAccount.js'
import SearchBar from '../../components/Sanchez/common/SearchBar.jsx'
import SettingsMenu from '../../components/Daugdaug/settings/SettingsMenu.jsx'
import SettingsPanel from '../../components/Daugdaug/settings/SettingsPanel.jsx'
import AccountSettings from '../../components/Daugdaug/settings/AccountSettings.jsx'
import PreferenceSettings from '../../components/Daugdaug/settings/PreferenceSettings.jsx'
import AppearanceSettings from '../../components/Daugdaug/settings/AppearanceSettings.jsx'
import PrivacySettings from '../../components/Daugdaug/settings/PrivacySettings.jsx'
import SecuritySettings from '../../components/Daugdaug/settings/SecuritySettings.jsx'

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
  const account = useAccount(CURRENT_USER_ID)

  const [draft, setDraft] = useState(settings) // the switches as you change them, before Save
  const [details, setDetails] = useState(null) // program and year as you type them; null = not touched
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  if (!TITLES[tab]) return <Navigate to="/settings/account" replace />

  const shownDetails = details || {
    program: account.profile ? account.profile.program || '':'',
    yearLevel: account.profile ? String(account.profile.yearLevel || '') : '',
  }

  function handleChange(name,value){
    setDraft({...draft, [name]: value})
    setStatus('')
  }

  function handleCancel(){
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
          await account.saveDetails({ program: details.program.trim(), yearLevel: Number(details.yearLevel) })
          setDetails(null)
        }
        setStatus('Saved.')
      } 
      catch (err) {
        setStatus(err.message)
      }
    setBusy(false)
  }

  const [title, subtitle] = TITLES[tab]

  return (
    <>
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
            status={status || (account.error && tab === 'account' ? account.error : '')}
            busy={busy}
            onCancel={handleCancel}
            onSave={handleSave}
          >
            {tab === 'account' && <AccountSettings me={me} details={shownDetails} onDetailsChange={setDetails} />}
            {tab === 'preferences' && <PreferenceSettings draft={draft} onChange={handleChange} />}
            {tab === 'appearance' && <AppearanceSettings draft={draft} onChange={handleChange} />}
            {tab === 'privacy' && (
              <PrivacySettings draft={draft} onChange={handleChange} onExport={account.exportData} onDelete={account.deleteProfile} />
            )}
            {tab === 'security' && <SecuritySettings draft={draft} onChange={handleChange} onSignOut={logOut} />}
          </SettingsPanel>
        </div>
      </div>
    </>
  )
}

export default Settings;