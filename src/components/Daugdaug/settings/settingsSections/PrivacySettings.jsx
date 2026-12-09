import SettingRow from '../SettingsRow'
import SectionTitle from '../SectionTitle'
import SectionToggle from '../SettingsToggle'

const SMALL = 'rounded-full px-4 py-1.5 text-sm disabled:opacity-50'

function PrivacySettings({ draft, onChange }) {
  return (
        <>
            <SectionTitle>Profile &amp; activity</SectionTitle>
            <SettingRow title="Profile visibility" description="Let others see your profile.">
                <SectionToggle label="Profile visibility" checked={draft.profileVisible} onChange={(v) => onChange('profileVisible', v)} />
            </SettingRow>
            <SettingRow title="Completed quests" description="Show completed quests on your profile.">
                <SectionToggle label="Completed quests" checked={draft.showCompleted} onChange={(v) => onChange('showCompleted', v)} />
            </SettingRow>
            <SettingRow title="Precise location" description="Share your exact location on your profile.">
                <SectionToggle label="Precise location" checked={draft.preciseLocation} onChange={(v) => onChange('preciseLocation', v)} />
            </SettingRow>

            <SectionTitle>Your data</SectionTitle>
            <SettingRow title="Download your data" description="Get a copy of your Side Quest information.">
                <button type="button" className={SMALL + ' bg-[#e4e8d4]'}>
                Request export
                </button>
            </SettingRow>
            <SettingRow tone="danger" title="Delete account" description="Removes your program and year level from your profile.">
                <button type="button" className={SMALL + ' border border-[#8a2f2f] bg-[#fbf8f2] text-[#8a2f2f]'}>
                Delete account
                </button>
            </SettingRow>
        </>
    )
}

export default PrivacySettings