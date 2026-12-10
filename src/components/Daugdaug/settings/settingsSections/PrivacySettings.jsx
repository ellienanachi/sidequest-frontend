import { useState } from 'react'
import SettingRow from '../SettingsRow'
import SectionTitle from '../SectionTitle'
import SectionToggle from '../SettingsToggle'

const SMALL = 'rounded-full px-4 py-1.5 text-sm disabled:opacity-50'

function PrivacySettings({ draft, onChange, onExport, onDelete }) {

    const [confirming, setConfirming] = useState(false)
    const [busy, setBusy] = useState(false)
    const [message, setMessage] = useState('')

    async function handleExport(){
        setBusy(true)
        setMessage('')
        try{
            await onExport()
            setMessage('Your data was downloaded.')
        }
        catch(err){
            setMessage(err.message)
        }
        setBusy(false)
    }

    async function handleDelete(){
        setBusy(true)
        setMessage('')
        try{
            await onDelete()
            setMessage('Your profile details were deleted.')
        }
        catch(err){
            setMessage(err.message)
        }
        setBusy(false)
        setConfirming(false)
    }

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
                <button type="button" disabled={busy} onClick={handleExport} className={SMALL + ' bg-[#e4e8d4]'}>
                Request export
                </button>
            </SettingRow>
            <SettingRow tone="danger" title="Delete account" description="Removes your program and year level from your profile.">
                {confirming ? (
                <span className="flex gap-2">
                    <button type="button" disabled={busy} onClick={handleDelete} className={SMALL + ' bg-[#8a2f2f] text-[#fbf8f2]'}>
                    Yes, delete
                    </button>
                    <button type="button" onClick={() => setConfirming(false)} className={SMALL + ' bg-[#fbf8f2]'}>
                    Keep
                    </button>
                </span>
                ) : (
                <button type="button" onClick={() => setConfirming(true)} className={SMALL + ' border border-[#8a2f2f] bg-[#fbf8f2] text-[#8a2f2f]'}>
                    Delete account
                </button>
                )}
            </SettingRow>
            {message && <p className="text-sm">{message}</p>}
    </>
  )
}

export default PrivacySettings