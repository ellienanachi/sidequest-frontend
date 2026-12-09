// Settings page (static): /settings/account, /preferences, /appearance, /privacy, /security.
import { Navigate, useParams } from 'react-router'
import { DEFAULT_SETTINGS } from '../../utils/settings'
import { SAMPLE_ACCOUNT } from '../../data/Daugdaug/notifications'
import SearchBar from '../../components/Sanchez/common/SearchBar'
import SettingsMenu from '../../components/Daugdaug/settings/SettingsMenu'
import SettingsPanel from '../../components/Daugdaug/settings/SettingsPanel'
import AccountSettings from '../../components/Daugdaug/settings/settingsSections/AccountSettings'
import PreferenceSettings from '../../components/Daugdaug/settings/settingsSections/PreferenceSettings'
import AppearanceSettings from '../../components/Daugdaug/settings/settingsSections/AppearanceSettings'
import PrivacySettings from '../../components/Daugdaug/settings/settingsSections/PrivacySettings'
import SecuritySettings from '../../components/Daugdaug/settings/settingsSections/SecuritySettings'

const TITLES = {
  account: ['Account settings', 'Update your personal information.'],
  preferences: ['Preferences', 'Customize how Side Quest works for you.'],
  appearance: ['Appearance', 'Choose how Side Quest looks on this device.'],
  privacy: ['Privacy', 'Choose what you share and who can see it.'],
  security: ['Security', 'Keep your account safe and in your control.'],
}

const DETAILS = { program: SAMPLE_ACCOUNT.program, yearLevel: String(SAMPLE_ACCOUNT.yearLevel) }

// placeholder handler function for now
const nothing = () => {}

function Settings() {
  const { tab = 'account' } = useParams()
  if (!TITLES[tab]) return <Navigate to="/settings/account" replace />
  const [title, subtitle] = TITLES[tab]
  const draft = DEFAULT_SETTINGS

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="font-display text-[40px] leading-tight text-[#1e3b2f]">SETTINGS</h1>
        <SearchBar placeholder="Search settings" />
      </div>

      <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <SettingsMenu search="" />
        <SettingsPanel title={title} subtitle={subtitle} status="" busy={false} onCancel={nothing} onSave={nothing}>
          {tab === 'account' && <AccountSettings me={SAMPLE_ACCOUNT} details={DETAILS} onDetailsChange={nothing} />}
          {tab === 'preferences' && <PreferenceSettings draft={draft} onChange={nothing} />}
          {tab === 'appearance' && <AppearanceSettings draft={draft} onChange={nothing} />}
          {tab === 'privacy' && <PrivacySettings draft={draft} onChange={nothing} />}
          {tab === 'security' && <SecuritySettings draft={draft} onChange={nothing} onSignOut={nothing} />}
        </SettingsPanel>
      </div>
    </div>
  )
}

export default Settings;