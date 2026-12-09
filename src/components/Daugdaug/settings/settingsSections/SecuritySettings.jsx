// SecuritySettings: sign-in protection and this device's session.
// The backend has no password change or two-step verification yet, so those buttons are off.
import { Shield } from 'lucide-react'
import SettingRow from '../SettingsRow'
import SectionTitle from '../SectionTitle'
import SettingsToggle from '../SettingsToggle'

const SMALL = 'rounded-full bg-[#e4e8d4] px-4 py-1.5 text-sm disabled:cursor-not-allowed disabled:opacity-60'

function SecuritySettings({ draft, onChange, onSignOut }) {
  return (
        <>
            <SectionTitle>Sign-in protection</SectionTitle>
            <SettingRow title="Change password" description="Update your account password. (Coming soon)">
                <button type="button" disabled className={SMALL}>
                Change
                </button>
            </SettingRow>
            <SettingRow tone="soft" title="Two-step verification" description="Add an extra layer of protection at sign-in. (Coming soon)">
                <button type="button" disabled className={SMALL + ' bg-[#fbf8f2]'}>
                Set up
                </button>
            </SettingRow>
            <SettingRow title="Login alerts" description="Get an email when a new device signs in.">
                <SettingsToggle label="Login alerts" checked={draft.loginAlerts} onChange={(v) => onChange('loginAlerts', v)} />
            </SettingRow>

            <SectionTitle>Sessions &amp; devices</SectionTitle>
            <SettingRow title={<span className="flex items-center gap-2"><Shield size={16} /> This device</span>} description="You are currently signed in here.">
                <span className="rounded-full bg-[#e4e8d4] px-4 py-1 text-sm">Current</span>
            </SettingRow>
            <button type="button" onClick={onSignOut} className="self-start rounded-full border border-[#1e3b2f] px-5 py-1.5 text-sm">
                Sign out of this device
            </button>
        </>
    )
}

export default SecuritySettings